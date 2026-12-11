"use client";
import React from "react";
import Link from "next/link";
import {
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoWhatsapp,
  IoMail,
  IoLocation,
} from "react-icons/io5";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-ink bg-paper-deep text-ink">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-ink-line">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-3 w-fit">
              <img
                src="/Logo.png"
                alt="GDG TSEC"
                className="h-12 w-16 object-contain"
              />
              <div>
                <span className="font-display text-lg font-bold tracking-tight text-ink block leading-none">
                  Google Developer Groups
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block mt-1">
                  Thadomal Shahani Engineering College
                </span>
              </div>
            </Link>

            <p className="font-body text-sm text-ink-muted max-w-sm leading-relaxed">
              A student-led community of developers, designers, and innovators
              building together at Thadomal Shahani Engineering College, Mumbai.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/gdg_tsec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="btn-water btn-water-coral p-2.5 border border-ink bg-paper rounded-[3px] text-ink"
              >
                <IoLogoInstagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/gdg-tsec/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="btn-water btn-water-violet p-2.5 border border-ink bg-paper rounded-[3px] text-ink"
              >
                <IoLogoLinkedin size={18} />
              </a>
              <a
                href="https://chat.whatsapp.com/BsLBWWGIAcz379C9BSRuIM"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="btn-water btn-water-lime p-2.5 border border-ink bg-paper rounded-[3px] text-ink"
              >
                <IoLogoWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Index Links */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-4">
              INDEX // PAGES
            </h4>
            <ul className="space-y-2.5 font-body text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "Teams", href: "/teams" },
                { label: "Events", href: "/events" },
                { label: "Sponsors", href: "/sponsors" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-item-link text-ink hover:text-ink-muted transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-4">
              COORDINATES // REACH OUT
            </h4>
            <ul className="space-y-3 font-body text-sm">
              <li>
                <a
                  href="mailto:dsctsec@gmail.com"
                  className="inline-flex items-center gap-2.5 text-ink hover:underline underline-offset-4"
                >
                  <IoMail size={16} />
                  <span>dsctsec@gmail.com</span>
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 text-ink-muted hover:text-ink"
                >
                  <IoLocation size={16} />
                  <span>TSEC, Bandra West, Mumbai — 400050</span>
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href="https://gdg.community.dev/gdg-on-campus-thadomal-shahani-engineering-college-mumbai-india/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-water btn-water-ink inline-flex items-center gap-2 border border-ink bg-lime px-3.5 py-2 rounded-[3px] font-mono text-xs uppercase tracking-wider font-medium text-ink-solid"
                >
                  Official GDG Chapter ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-ink-muted">
          <span>
            © {currentYear} GDG TSEC · THADOMAL SHAHANI ENGINEERING COLLEGE
          </span>
          <span>19.0644° N, 72.8358° E · BUILT BY GDG TECH TEAM</span>
        </div>
      </div>
    </footer>
  );
}
