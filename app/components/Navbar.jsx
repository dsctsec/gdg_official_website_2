"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../../lib/utils";
import { ThemeToggle } from "./ThemeProvider";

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

  return (
    <header className="sticky top-0 z-[70] w-full bg-paper/95 backdrop-blur-sm border-b border-ink-line">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 sm:py-4 flex items-center justify-between gap-6">
        {/* Left: GDG TSEC Logo */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <img
              src="/Logo.png"
              alt="GDG TSEC"
              className="h-10 w-[54px] object-contain"
            />
          </Link>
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
