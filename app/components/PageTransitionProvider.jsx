"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Renderer, Camera, Transform, Plane, Program, Mesh } from "ogl";

const SPIRAL_PATH_D =
  "m0 0c3.36 0.06 6.6-2.82 7.07-7.07 0.59-4.19-1.79-9.6-7.07-12.93-5.18-3.4-13.27-4.43-21.21-1.21-7.92 3.09-15.48 10.7-18.79 21.21-3.42 10.46-2.3 23.68 4.64 35.36 6.83 11.64 19.57 21.35 35.36 24.64 15.69 3.43 34.14 0.2 49.5-10.5 15.38-10.52 27.21-28.47 30.5-49.5 3.43-20.92-1.92-44.6-16.36-63.64-14.2-19.1-37.37-33.1-63.64-36.36-26.16-3.45-55.05 4.06-77.78 22.22-22.82 17.9-38.98 46.25-42.22 77.78-3.48 31.43 6.2 65.49 28.08 91.92 21.58 26.55 55.16 44.87 91.92 48.08 36.66 3.5 75.94-8.33 106.07-33.93 30.27-25.28 50.74-64.07 53.93-106.07 3.53-41.9-10.46-86.4-39.79-120.21-28.97-33.99-72.97-56.62-120.21-59.79-47.13-3.56-96.85 12.6-134.35 45.65-37.71 32.65-62.51 81.88-65.65 134.35-3.55 52.4 14.72 107.29 51.51 148.49 36.35 41.41 90.75 68.41 148.49 71.51 57.63 3.58 117.75-16.86 162.63-57.37 45.14-40.03 74.29-99.66 77.37-162.63 3.62-62.86-19.02-128.21-63.22-176.78-43.73-48.85-108.57-80.17-176.78-83.22-68.13-3.64-138.65 21.15-190.92 69.08-52.57 47.43-86.06 117.45-89.08 190.92-3.66 73.36 23.29 149.1 74.94 205.06 51.12 56.3 126.35 91.94 205.06 94.94 78.6 3.69 159.56-25.42 219.2-80.8 60.03-54.8 97.82-135.26 100.8-219.2 3.72-83.84-27.56-170.01-86.65-233.35-58.51-63.77-144.14-103.69-233.35-106.65-89.07-3.71-180.46 29.68-247.49 92.51-67.51 62.18-109.54 153.08-112.51 247.49-3.74 94.33 31.82 190.91 98.37 261.63 65.88 71.23 161.96 115.43 261.63 118.37 99.57 3.76 201.36-33.95 275.77-104.23 74.96-69.57 121.31-170.86 124.23-275.77";

const VERTEX_SHADER = `
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float uProgress;
  uniform vec3 uColor;

  float rand(vec2 n) {
    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 ip = floor(p);
    vec2 u = fract(p);
    u = u * u * (3.0 - 2.0 * u);
    float res = mix(
      mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
      mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x),
      u.y
    );
    return res * res;
  }

  void main() {
    float n = noise(vUv * 5.0);
    float edge = 0.185;
    float dissolve = smoothstep(1.0 - uProgress - edge, 1.0 - uProgress + edge, n);
    float alpha = 1.0 - dissolve;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

const ROUTE_TITLES = {
  "/": "GDG TSEC // HOME",
  "/teams": "OUR COMMITTEE",
  "/events": "EVENT ARCHIVE",
  "/sponsors": "ECOSYSTEM ALLIES",
  "/contact": "THE OPEN FREQUENCY",
};

function selectTransition(fromPath, toPath) {
  if (toPath === "/teams") return "split-title";
  if (toPath === "/events") return "morph-wave";
  if (toPath === "/sponsors") return "spiral-draw";
  if (toPath === "/contact") return "polygon-curtain";
  if (toPath === "/") {
    if (fromPath === "/teams" || fromPath === "/sponsors") {
      return "webgl-dissolve";
    }
    return "scale-clip";
  }
  return "scale-clip";
}

export default function PageTransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const pathnameRef = useRef(pathname);
  const isTransitioningRef = useRef(false);
  const activeTypeRef = useRef(null);
  const targetPathRef = useRef(null);
  const pendingEnterResolveRef = useRef(null);

  // Overlay refs
  const scaleCurtainRef = useRef(null);
  const splitOverlayRef = useRef(null);
  const splitTitleRef = useRef(null);
  const morphWrapperRef = useRef(null);
  const morphPathRef = useRef(null);
  const spiralWrapperRef = useRef(null);
  const spiralPathRef = useRef(null);
  const polygonWrapperRef = useRef(null);
  const polygonCurtainRef = useRef(null);
  const webglHostRef = useRef(null);

  // OGL WebGL refs (only rendering when webgl-dissolve is active)
  const oglRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  // Pre-warm route bundles/RSC payloads in background so transitions are instant
  useEffect(() => {
    const routes = Object.keys(ROUTE_TITLES);
    const warmup = () => {
      routes.forEach((route) => {
        if (route !== pathnameRef.current) {
          router.prefetch(route);
        }
      });
    };
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(warmup, { timeout: 1200 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = setTimeout(warmup, 300);
    return () => clearTimeout(timer);
  }, [router]);

  // Register GSAP plugins & custom hop ease once
  useEffect(() => {
    gsap.registerPlugin(
      CustomEase,
      DrawSVGPlugin,
      MorphSVGPlugin,
      SplitText,
      ScrollTrigger
    );
    CustomEase.create("hop", "0.56, 0, 0.35, 0.98");
  }, []);

  // Initialize lightweight OGL canvas for Transition 2 (WebGL Noise Dissolve)
  useEffect(() => {
    const host = webglHostRef.current;
    if (!host) return;

    let renderer;
    let scene;
    let camera;
    let program;

    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      host.appendChild(gl.canvas);
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
      gl.canvas.style.display = "block";

      camera = new Camera(gl, { fov: 45, near: 0.1, far: 1000 });
      camera.position.z = 100;
      scene = new Transform();

      const geometry = new Plane(gl);
      program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        transparent: true,
        uniforms: {
          // Ink Charcoal (#171717) -> normalized RGB
          uColor: { value: [23 / 255, 23 / 255, 23 / 255] },
          uProgress: { value: 1.5 },
        },
      });
      const mesh = new Mesh(gl, { geometry, program });
      mesh.setParent(scene);

      const handleResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h);
        camera.perspective({ aspect: w / h });
        const fovRad = (camera.fov * Math.PI) / 180;
        const viewH = 2 * Math.tan(fovRad / 2) * camera.position.z;
        const viewW = viewH * camera.aspect;
        mesh.scale.set(viewW, viewH, 1);
      };
      handleResize();
      window.addEventListener("resize", handleResize);

      oglRef.current = {
        program,
        renderFrame: () => renderer.render({ scene, camera }),
        cleanup: () => {
          window.removeEventListener("resize", handleResize);
          if (gl.canvas.parentNode === host) {
            host.removeChild(gl.canvas);
          }
        },
      };
    } catch {
      oglRef.current = null;
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (oglRef.current) oglRef.current.cleanup();
      oglRef.current = null;
    };
  }, []);

  const startWebGLRenderLoop = () => {
    if (!oglRef.current) return;
    const step = () => {
      if (oglRef.current) oglRef.current.renderFrame();
      rafRef.current = requestAnimationFrame(step);
    };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(step);
  };

  const stopWebGLRenderLoop = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  // Run the `enter / reveal` half once Next.js mounts the destination pathname
  useEffect(() => {
    if (
      !isTransitioningRef.current ||
      !activeTypeRef.current ||
      pathname !== targetPathRef.current
    ) {
      return;
    }

    const type = activeTypeRef.current;
    const mainEl = document.querySelector("[data-transition-main]");
    window.scrollTo({ top: 0, behavior: "instant" });

    const finishTransition = () => {
      document.body.classList.remove("is__transitioning");
      isTransitioningRef.current = false;
      activeTypeRef.current = null;
      targetPathRef.current = null;
      if (pendingEnterResolveRef.current) {
        pendingEnterResolveRef.current();
        pendingEnterResolveRef.current = null;
      }
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    if (type === "scale-clip") {
      // Transition 1: Scale + Inset Clip Curtain Reveal
      const curtain = scaleCurtainRef.current;
      const tl = gsap.timeline({
        defaults: { duration: 0.38, ease: "power3.inOut" },
        onComplete: () => {
          if (curtain) {
            gsap.set(curtain, { autoAlpha: 0, pointerEvents: "none" });
          }
          if (mainEl) gsap.set(mainEl, { clearProps: "all" });
          tl.kill();
          finishTransition();
        },
      });
      if (mainEl) {
        gsap.set(mainEl, {
          scale: 0.94,
          yPercent: 4,
          opacity: 0.6,
          force3D: true,
        });
        tl.to(mainEl, { scale: 1, yPercent: 0, opacity: 1, ease: "power3.out" }, 0.05);
      }
      if (curtain) {
        tl.to(
          curtain,
          { clipPath: "inset(0% 0% 100% 0%)", ease: "power3.inOut" },
          0
        );
      }
    } else if (type === "webgl-dissolve") {
      // Transition 2: WebGL Procedural Noise Dissolve Reveal
      const host = webglHostRef.current;
      const ogl = oglRef.current;
      if (ogl) {
        const tl = gsap.timeline({
          defaults: { duration: 0.45, ease: "power1.inOut" },
          onComplete: () => {
            stopWebGLRenderLoop();
            if (host) gsap.set(host, { autoAlpha: 0, pointerEvents: "none" });
            tl.kill();
            finishTransition();
          },
        });
        tl.to(ogl.program.uniforms.uProgress, { value: 1.5 });
      } else {
        if (host) gsap.set(host, { autoAlpha: 0, pointerEvents: "none" });
        finishTransition();
      }
    } else if (type === "morph-wave") {
      // Transition 3: Liquid SVG Morph Wave Un-morph upward
      const wrapper = morphWrapperRef.current;
      const path = morphPathRef.current;
      if (wrapper && path) {
        const tl = gsap.timeline({
          defaults: { duration: 0.22, ease: "sine.in" },
          onComplete: () => {
            gsap.set(wrapper, { autoAlpha: 0, pointerEvents: "none" });
            gsap.set(path, {
              attr: { d: "M 0 100 V 100 Q 50 100 100 100 V 100 z" },
            });
            tl.kill();
            finishTransition();
          },
        });
        tl.to(path, {
          morphSVG: "M 0 0 V 50 Q 50 0 100 50 V 0 z",
        }).to(path, {
          morphSVG: "M 0 0 V 0 Q 50 0 100 0 V 0 z",
          ease: "sine.out",
        });
      } else {
        finishTransition();
      }
    } else if (type === "split-title") {
      // Transition 4: Horizontal Slit + SplitText Words Exit + Curtain Wipe Up
      const overlay = splitOverlayRef.current;
      const titleEl = splitTitleRef.current;
      let split = null;
      if (titleEl) {
        split = new SplitText(titleEl, {
          type: "words",
          mask: "words",
          wordsClass: "words",
        });
      }
      const tl = gsap.timeline({
        defaults: { duration: 0.45, ease: "hop" },
        onComplete: () => {
          if (split) split.revert();
          if (overlay) {
            gsap.set(overlay, { autoAlpha: 0, pointerEvents: "none" });
          }
          tl.kill();
          finishTransition();
        },
      });
      if (split && split.words.length) {
        tl.to(split.words, {
          yPercent: -120,
          duration: 0.26,
          stagger: { amount: 0.1 },
          ease: "elastic.in(1, 1)",
        });
      }
      if (overlay) {
        tl.to(
          overlay,
          { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" },
          "<+0.1"
        );
      }
    } else if (type === "spiral-draw") {
      // Transition 5: Concentric Spiral DrawSVG Retract
      const wrapper = spiralWrapperRef.current;
      const path = spiralPathRef.current;
      if (wrapper && path) {
        const tl = gsap.timeline({
          defaults: { duration: 0.42, ease: "sine.inOut" },
          onComplete: () => {
            gsap.set(wrapper, { autoAlpha: 0, pointerEvents: "none" });
            gsap.set(path, { drawSVG: "0% 0%", attr: { "stroke-width": 100 } });
            tl.kill();
            finishTransition();
          },
        });
        tl.to(path, { attr: { "stroke-width": 100 }, duration: 0.24 }).to(
          path,
          { drawSVG: "100% 100%", duration: 0.34 },
          "<+=0.12"
        );
      } else {
        finishTransition();
      }
    } else if (type === "polygon-curtain") {
      // Transition 6: Polygon Expand + Inner Curtain Reveal
      const polyWrap = polygonWrapperRef.current;
      const polyCurtain = polygonCurtainRef.current;
      if (polyWrap && polyCurtain) {
        const tl = gsap.timeline({
          defaults: { duration: 0.48, ease: "hop" },
          onComplete: () => {
            gsap.set(polyWrap, { autoAlpha: 0, pointerEvents: "none" });
            tl.kill();
            finishTransition();
          },
        });
        tl.to(polyCurtain, {
          clipPath: "inset(0 0 100% 0)",
        }).to(
          polyWrap,
          {
            autoAlpha: 0,
            duration: 0.2,
            ease: "power2.out",
          },
          "-=0.14"
        );
      } else {
        finishTransition();
      }
    } else {
      finishTransition();
    }
  }, [pathname]);

  // Global internal link interceptor (Barba-style SPA transition hook for Next.js)
  useEffect(() => {
    const runLeaveAndNavigate = (targetPath) => {
      const currentPath = pathnameRef.current;
      if (
        isTransitioningRef.current ||
        !targetPath ||
        targetPath === currentPath
      ) {
        return;
      }

      const reduced =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(targetPath);
        return;
      }

      // Start prefetching immediately so route payload loads concurrently with leave animation
      router.prefetch(targetPath);

      const type = selectTransition(currentPath, targetPath);
      isTransitioningRef.current = true;
      activeTypeRef.current = type;
      targetPathRef.current = targetPath;
      document.body.classList.add("is__transitioning");

      const mainEl = document.querySelector("[data-transition-main]");

      const proceedToRoute = () => {
        router.push(targetPath);
      };

      // Safety fallback in case navigation fails/hangs
      const safetyTimer = setTimeout(() => {
        if (isTransitioningRef.current && pathnameRef.current !== targetPath) {
          document.body.classList.remove("is__transitioning");
          isTransitioningRef.current = false;
          activeTypeRef.current = null;
          targetPathRef.current = null;
          stopWebGLRenderLoop();
          [
            scaleCurtainRef.current,
            splitOverlayRef.current,
            morphWrapperRef.current,
            spiralWrapperRef.current,
            polygonWrapperRef.current,
            webglHostRef.current,
          ].forEach((el) => {
            if (el) gsap.set(el, { autoAlpha: 0, pointerEvents: "none" });
          });
        }
      }, 2500);

      pendingEnterResolveRef.current = () => clearTimeout(safetyTimer);

      if (type === "scale-clip") {
        // Transition 1 Leave: Scale out active page & sweep curtain up
        const curtain = scaleCurtainRef.current;
        const tl = gsap.timeline({
          defaults: { duration: 0.35, ease: "power3.inOut" },
          onComplete: () => {
            tl.kill();
            proceedToRoute();
          },
        });
        if (curtain) {
          gsap.set(curtain, {
            autoAlpha: 1,
            pointerEvents: "auto",
            clipPath: "inset(100% 0% 0% 0%)",
          });
          tl.to(curtain, { clipPath: "inset(0% 0% 0% 0%)" }, 0);
        }
        if (mainEl) {
          tl.to(
            mainEl,
            { scale: 0.92, opacity: 0.45, yPercent: -3, force3D: true },
            0
          );
        }
      } else if (type === "webgl-dissolve") {
        // Transition 2 Leave: WebGL Noise Dissolve
        const host = webglHostRef.current;
        const ogl = oglRef.current;
        if (host && ogl) {
          gsap.set(host, { autoAlpha: 1, pointerEvents: "auto" });
          ogl.program.uniforms.uProgress.value = 1.5;
          startWebGLRenderLoop();
          const tl = gsap.timeline({
            defaults: { duration: 0.44, ease: "power1.in" },
            onComplete: () => {
              tl.kill();
              proceedToRoute();
            },
          });
          tl.to(ogl.program.uniforms.uProgress, { value: -0.75 });
        } else {
          proceedToRoute();
        }
      } else if (type === "morph-wave") {
        // Transition 3 Leave: Liquid SVG Morph Wave up from bottom
        const wrapper = morphWrapperRef.current;
        const path = morphPathRef.current;
        if (wrapper && path) {
          gsap.set(wrapper, { autoAlpha: 1, pointerEvents: "auto" });
          gsap.set(path, {
            attr: { d: "M 0 100 V 100 Q 50 100 100 100 V 100 z" },
          });
          const tl = gsap.timeline({
            defaults: { duration: 0.22, ease: "sine.in" },
            onComplete: () => {
              tl.kill();
              proceedToRoute();
            },
          });
          tl.to(path, {
            morphSVG: "M 0 100 V 50 Q 50 0 100 50 V 100 z",
          }).to(path, {
            morphSVG: "M 0 100 V 0 Q 50 0 100 0 V 100 z",
            ease: "sine.out",
          });
        } else {
          proceedToRoute();
        }
      } else if (type === "split-title") {
        // Transition 4 Leave: Horizontal Slit -> Fullscreen + Destination Title
        const overlay = splitOverlayRef.current;
        const titleEl = splitTitleRef.current;
        if (titleEl) {
          titleEl.textContent = ROUTE_TITLES[targetPath] || "GDG TSEC";
        }
        if (overlay) {
          const halfPct = 6;
          gsap.set(overlay, {
            autoAlpha: 1,
            pointerEvents: "auto",
            clipPath: `polygon(0% ${50 - halfPct}%, 0% ${50 - halfPct}%, 0% ${
              50 + halfPct
            }%, 0% ${50 + halfPct}%)`,
          });
          const tl = gsap.timeline({
            defaults: { duration: 0.28, ease: "expo.inOut" },
            onComplete: () => {
              tl.kill();
              proceedToRoute();
            },
          });
          tl.to(overlay, {
            clipPath: `polygon(0% ${50 - halfPct}%, 100% ${
              50 - halfPct
            }%, 100% ${50 + halfPct}%, 0% ${50 + halfPct}%)`,
          }).to(overlay, {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          });
        } else {
          proceedToRoute();
        }
      } else if (type === "spiral-draw") {
        // Transition 5 Leave: Concentric Spiral DrawSVG Stroke Bloom
        const wrapper = spiralWrapperRef.current;
        const path = spiralPathRef.current;
        if (wrapper && path) {
          gsap.set(wrapper, { autoAlpha: 1, pointerEvents: "auto" });
          gsap.set(path, {
            drawSVG: "0% 0%",
            attr: { "stroke-width": 100 },
            opacity: 0,
          });
          const tl = gsap.timeline({
            defaults: { duration: 0.48, ease: "sine.inOut" },
            onComplete: () => {
              tl.kill();
              proceedToRoute();
            },
          });
          tl.to(path, { opacity: 1, duration: 0.16 })
            .to(path, { drawSVG: "0% 100%" }, "<")
            .to(
              path,
              { attr: { "stroke-width": 420 }, ease: "sine.inOut" },
              "<+=0.08"
            );
        } else {
          proceedToRoute();
        }
      } else if (type === "polygon-curtain") {
        // Transition 6 Leave: Polygon Expand
        const polyWrap = polygonWrapperRef.current;
        const polyCurtain = polygonCurtainRef.current;
        if (polyWrap && polyCurtain) {
          gsap.set(polyWrap, {
            autoAlpha: 1,
            pointerEvents: "auto",
            clipPath: "polygon(15% 75%, 85% 75%, 85% 75%, 15% 75%)",
          });
          gsap.set(polyCurtain, {
            clipPath: "inset(0 0 0% 0)",
          });
          const tl = gsap.timeline({
            defaults: { duration: 0.4, ease: "hop" },
            onComplete: () => {
              tl.kill();
              proceedToRoute();
            },
          });
          tl.to(polyWrap, {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
          });
        } else {
          proceedToRoute();
        }
      } else {
        proceedToRoute();
      }
    };

    const prefetched = new Set();
    const resolveInternalHref = (anchor) => {
      if (!anchor) return null;
      if (anchor.target && anchor.target !== "_self") return null;
      if (anchor.hasAttribute("download")) return null;
      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return null;
      }
      try {
        const url = new URL(anchor.href, window.location.href);
        if (url.origin !== window.location.origin) return null;
        return url;
      } catch {
        return null;
      }
    };

    const onPointerPrefetch = (e) => {
      const anchor = e.target?.closest?.("a");
      const url = resolveInternalHref(anchor);
      if (!url) return;
      const nextPath = url.pathname;
      if (nextPath !== pathnameRef.current && !prefetched.has(nextPath)) {
        prefetched.add(nextPath);
        router.prefetch(nextPath);
      }
    };

    const onDocumentClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = e.target.closest("a");
      const url = resolveInternalHref(anchor);
      if (!url) return;

      const nextPath = url.pathname;
      if (nextPath === pathnameRef.current) {
        if (!url.hash) e.preventDefault();
        return;
      }

      // Intercept internal page navigation without blocking React onClick handlers (e.g. mobile menu close)
      e.preventDefault();
      runLeaveAndNavigate(nextPath);
    };

    document.addEventListener("pointerover", onPointerPrefetch, true);
    document.addEventListener("focusin", onPointerPrefetch, true);
    document.addEventListener("click", onDocumentClick, true);
    return () => {
      document.removeEventListener("pointerover", onPointerPrefetch, true);
      document.removeEventListener("focusin", onPointerPrefetch, true);
      document.removeEventListener("click", onDocumentClick, true);
    };
  }, [router]);

  return (
    <>
      {children}

      {/* Transition 1 Overlay: Scale + Inset Clip Curtain (Home) */}
      <div
        ref={scaleCurtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] bg-obsidian pointer-events-none opacity-0 invisible border-t-4 border-lime"
      />

      {/* Transition 2 Overlay: WebGL Noise Dissolve Host (OGL Shader) */}
      <div
        ref={webglHostRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] pointer-events-none opacity-0 invisible"
      />

      {/* Transition 3 Overlay: Liquid SVG Morph Wave (Events) */}
      <div
        ref={morphWrapperRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] pointer-events-none opacity-0 invisible"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <path
            ref={morphPathRef}
            fill="#171717"
            stroke="#171717"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            d="M 0 100 V 100 Q 50 100 100 100 V 100 z"
          />
        </svg>
      </div>

      {/* Transition 4 Overlay: Horizontal Split Slit + Title (Teams) */}
      <div
        ref={splitOverlayRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] bg-obsidian pointer-events-none opacity-0 invisible flex items-center justify-center"
      >
        <h2
          ref={splitTitleRef}
          className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-lime text-center px-6"
        >
          OUR COMMITTEE
        </h2>
      </div>

      {/* Transition 5 Overlay: Concentric Spiral DrawSVG Bloom (Sponsors) */}
      <div
        ref={spiralWrapperRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] overflow-hidden pointer-events-none opacity-0 invisible flex items-center justify-center"
      >
        <div className="w-[125%] h-full grid place-items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="-360 -360 760 760"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block"
          >
            <path
              ref={spiralPathRef}
              d={SPIRAL_PATH_D}
              fill="none"
              stroke="#171717"
              strokeWidth="100"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>

      {/* Transition 6 Overlay: Polygon Expand + Curtain Wipe (Contact) */}
      <div
        ref={polygonWrapperRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] bg-lime pointer-events-none opacity-0 invisible flex items-center justify-center"
      >
        <div
          ref={polygonCurtainRef}
          className="absolute inset-0 bg-obsidian flex items-center justify-center"
        >
          <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-lime">
            ESTABLISHING SIGNAL // CONTACT
          </span>
        </div>
      </div>
    </>
  );
}
