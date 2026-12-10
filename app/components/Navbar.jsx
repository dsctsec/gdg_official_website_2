"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../../lib/utils";
import { ThemeToggle } from "./ThemeProvider";

const ROUTE_INDEX = {
  "/": "01",
  "/teams": "02",
  "/events": "03",
  "/sponsors": "04",
  "/contact": "05",
};

const COMMUNITY_URL =
  "https://gdg.community.dev/gdg-on-campus-thadomal-shahani-engineering-college-mumbai-india/";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Teams", href: "/teams" },
    { name: "Events", href: "/events" },
    { name: "Sponsors", href: "/sponsors" },
    { name: "Contact", href: "/contact" },
  ];

  const routeCode = ROUTE_INDEX[pathname] || "01";

  return (
    <header className="sticky top-0 z-[70] w-full bg-paper/95 backdrop-blur-sm border-b border-ink-line">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 sm:py-4 flex items-center justify-between gap-6">
        {/* Left: GDG Four-Color Reference Mark + Wordmark + Route Index */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <svg
              width="30"
              height="20"
              viewBox="0 0 36 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M13.5 3.5L5.2 11.8C4.4 12.6 4.4 13.9 5.2 14.7L6.8 16.3C7.6 17.1 8.9 17.1 9.7 16.3L18 8C18.8 7.2 18.8 5.9 18 5.1L16.4 3.5C15.6 2.7 14.3 2.7 13.5 3.5Z"
                fill="#4285F4"
              />
              <path
                d="M5.2 11.8C4.4 12.6 4.4 13.9 5.2 14.7L13.5 23C14.3 23.8 15.6 23.8 16.4 23L18 21.4C18.8 20.6 18.8 19.3 18 18.5L9.7 10.2C8.9 9.4 7.6 9.4 6.8 10.2L5.2 11.8Z"
                fill="#EA4335"
              />
              <path
                d="M22.5 3.5L30.8 11.8C31.6 12.6 31.6 13.9 30.8 14.7L29.2 16.3C28.4 17.1 27.1 17.1 26.3 16.3L18 8C17.2 7.2 17.2 5.9 18 5.1L19.6 3.5C20.4 2.7 21.7 2.7 22.5 3.5Z"
                fill="#FBBC04"
              />
              <path
                d="M30.8 11.8C31.6 12.6 31.6 13.9 30.8 14.7L22.5 23C21.7 23.8 20.4 23.8 19.6 23L18 21.4C17.2 20.6 17.2 19.3 18 18.5L26.3 10.2C27.1 9.4 28.4 9.4 29.2 10.2L30.8 11.8Z"
                fill="#34A853"
              />
            </svg>
            <span className="font-display text-lg font-semibold tracking-tight text-ink">
              GDG TSEC
            </span>
          </Link>
          <span className="hidden lg:inline-block font-mono text-[11px] uppercase tracking-wider text-ink-muted border-l border-ink-line pl-4">
            MUMBAI // {routeCode}
          </span>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-7 text-[15px] font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  {isActive ? (
                    <Link
                      href={link.href}
                      aria-current="page"
                      className="inline-flex items-center gap-1.5 text-ink-solid bg-lime px-2.5 py-1 rounded-[2px] border border-ink/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-ink-solid inline-block"
                        aria-hidden="true"
                      />
                      <span>{link.name}</span>
                    </Link>
                  ) : (
                    <Link
                      href={link.href}
                      className="nav-item-link text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-water btn-water-violet group inline-flex items-center gap-2 bg-ink text-paper px-4 py-2.5 rounded-[3px] text-[14px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span>Join the community</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </nav>

        {/* Mobile Controls: Theme Toggle + Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            type="button"
            className="inline-flex items-center justify-center w-10 h-10 border border-ink bg-paper hover:bg-lime transition-colors duration-150 rounded-[3px] group"
            aria-controls="mobile-editorial-menu"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            <div className="relative w-5 h-4 flex flex-col justify-between">
              <span
                className={cn(
                  "block h-0.5 w-5 bg-ink group-hover:bg-ink-solid transition-transform duration-200 origin-center",
                  isOpen && "translate-y-[7px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-ink group-hover:bg-ink-solid transition-opacity duration-200",
                  isOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-5 bg-ink group-hover:bg-ink-solid transition-transform duration-200 origin-center",
                  isOpen && "-translate-y-[7px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        id="mobile-editorial-menu"
        className={cn(
          "lg:hidden border-t border-ink bg-paper overflow-hidden transition-all duration-200 ease-out",
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 border-t-0"
        )}
      >
        <div className="px-5 py-5 flex flex-col gap-2">
          <div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted pb-2 border-b border-ink-line flex justify-between">
            <span>NAVIGATION INDEX</span>
            <span>MUMBAI // {routeCode}</span>
          </div>

          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center justify-between py-2.5 px-3 border-b border-ink-line font-display text-lg font-medium transition-colors",
                  isActive
                    ? "bg-lime text-ink-solid border border-ink"
                    : "text-ink-muted hover:text-ink hover:bg-paper-deep"
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "font-mono text-xs",
                      isActive ? "text-ink-solid" : "text-ink-muted"
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <span>{link.name}</span>
                </span>
                <span className="font-mono text-xs" aria-hidden="true">
                  {isActive ? "●" : "→"}
                </span>
              </Link>
            );
          })}

          <a
            href={COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 bg-ink text-paper py-3 px-4 rounded-[3px] font-mono text-xs uppercase tracking-wider hover:bg-violet hover:text-paper-solid transition-colors"
          >
            <span>Join the community ↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
