"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "gdg-tsec-theme";

const ThemeContext = createContext({
  theme: "light",
  mounted: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

function applyThemeToDocument(nextTheme) {
  const root = document.documentElement;
  if (nextTheme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", nextTheme === "dark" ? "#1A1A1A" : "#F3F0E8");
  }
}

function saveThemePreference(nextTheme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage access restrictions
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("light");
  const [mounted, setMounted] = useState(false);

  const themeRef = useRef("light");
  const circleRef = useRef(null);
  const tlRef = useRef(null);
  const activeVtRef = useRef(null);

  useEffect(() => {
    let initial = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        initial = saved;
      } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        initial = "dark";
      }
    } catch {
      // Ignore storage access restrictions
    }

    applyThemeToDocument(initial);
    themeRef.current = initial;
    setThemeState(initial);
    setMounted(true);

    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      if (activeVtRef.current) {
        try {
          activeVtRef.current.skipTransition();
        } catch {
          // Ignore already-finished transition
        }
        activeVtRef.current = null;
      }
      document.documentElement.classList.remove("theme-switching");
    };
  }, []);

  const commitTheme = useCallback((nextTheme) => {
    const resolved = nextTheme === "dark" ? "dark" : "light";
    themeRef.current = resolved;
    applyThemeToDocument(resolved);
    setThemeState(resolved);
    saveThemePreference(resolved);
  }, []);

  const transitionToTheme = useCallback(
    (nextTheme) => {
      const resolved = nextTheme === "dark" ? "dark" : "light";
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        commitTheme(resolved);
        return;
      }

      // Live circular portal reveal using CSS View Transitions API:
      // inside the expanding center circle, the live DOM in the new theme is visible.
      if (
        typeof document !== "undefined" &&
        typeof document.startViewTransition === "function"
      ) {
        if (activeVtRef.current) {
          try {
            activeVtRef.current.skipTransition();
          } catch {
            // Ignore already-finished transition
          }
          activeVtRef.current = null;
        }

        const root = document.documentElement;
        root.classList.add("theme-switching");

        const transition = document.startViewTransition(() => {
          flushSync(() => {
            commitTheme(resolved);
          });
        });
        activeVtRef.current = transition;

        const endRadius =
          Math.hypot(window.innerWidth / 2, window.innerHeight / 2) + 8;

        transition.ready
          .then(() => {
            root.animate(
              {
                clipPath: [
                  "circle(0px at 50% 50%)",
                  `circle(${endRadius}px at 50% 50%)`,
                ],
              },
              {
                duration: 680,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
                fill: "both",
              }
            );
          })
          .catch(() => {
            // Safely ignore skipped/aborted view transitions on rapid toggles
          });

        transition.finished
          .catch(() => {})
          .finally(() => {
            root.classList.remove("theme-switching");
            if (activeVtRef.current === transition) {
              activeVtRef.current = null;
            }
          });
        return;
      }

      // Fallback GSAP center-expanding circle overlay for browsers without View Transitions
      const circle = circleRef.current;
      if (!circle) {
        commitTheme(resolved);
        return;
      }

      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const diameter = Math.ceil(
        Math.hypot(window.innerWidth, window.innerHeight) + 48
      );
      const fillColor = resolved === "dark" ? "#1A1A1A" : "#F3F0E8";

      gsap.set(circle, {
        width: diameter,
        height: diameter,
        backgroundColor: fillColor,
        autoAlpha: 1,
        opacity: 1,
        scale: 0,
        xPercent: -50,
        yPercent: -50,
        force3D: true,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(circle, { autoAlpha: 0, scale: 0 });
          if (tlRef.current === tl) {
            tlRef.current = null;
          }
        },
      });

      tl.to(circle, {
        scale: 1,
        duration: 0.46,
        ease: "power3.inOut",
        force3D: true,
        onComplete: () => {
          commitTheme(resolved);
        },
      }).to(circle, {
        opacity: 0,
        duration: 0.26,
        ease: "power2.out",
      });

      tlRef.current = tl;
    },
    [commitTheme]
  );

  const setTheme = useCallback(
    (nextTheme) => {
      if (nextTheme === themeRef.current) return;
      transitionToTheme(nextTheme);
    },
    [transitionToTheme]
  );

  const toggleTheme = useCallback(() => {
    const next = themeRef.current === "dark" ? "light" : "dark";
    transitionToTheme(next);
  }, [transitionToTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
      <div
        ref={circleRef}
        aria-hidden="true"
        className="fixed left-1/2 top-1/2 z-[80] rounded-full pointer-events-none opacity-0 invisible will-change-transform border border-lime/40"
      />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink bg-paper-deep text-ink hover:bg-lime hover:text-ink-solid transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink shrink-0"
    >
      {mounted ? (
        isDark ? (
          <Sun
            className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
            aria-hidden="true"
          />
        ) : (
          <Moon
            className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12"
            aria-hidden="true"
          />
        )
      ) : (
        <span
          className="w-4 h-4 rounded-full border border-current inline-block"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
