"use client";

import React, { memo } from "react";
import Link from "next/link";
import { IoArrowForward, IoCalendarOutline } from "react-icons/io5";

const EDITORIAL_THEMES = [
  {
    surface: "bg-paper",
    accentBg: "bg-coral",
    buttonClass: "bg-coral text-ink hover:bg-ink hover:text-paper",
    editionText: "01",
  },
  {
    surface: "bg-paper-deep",
    accentBg: "bg-aqua",
    buttonClass: "bg-violet text-ink hover:bg-lime",
    editionText: "02",
  },
  {
    surface: "bg-paper",
    accentBg: "bg-lime",
    buttonClass: "bg-lime text-ink hover:bg-ink hover:text-paper",
    editionText: "03",
  },
  {
    surface: "bg-paper-deep",
    accentBg: "bg-amber",
    buttonClass: "bg-amber text-ink hover:bg-ink hover:text-paper",
    editionText: "04",
  },
];

function getStatusBadgeStyle(status) {
  if (status === "Register Now") {
    return "bg-lime text-ink-solid border-ink";
  }
  if (status === "UPCOMING") {
    return "bg-aqua text-ink-solid border-ink";
  }
  return "bg-paper-deep text-ink-muted border-ink-line";
}

/**
 * Editorial curved full-viewport event card driven by GSAP ScrollTrigger.
 * Styled in the GDG TSEC Swiss Editorial system with GPU-composited horizontal
 * overlapping parallax and isolated paint containment.
 */
function EventParallaxCard({ event, index, total, onInspect }) {
  const theme = EDITORIAL_THEMES[index % EDITORIAL_THEMES.length];
  const isLast = index === total - 1;
  const posterWidthClass = event.imgSrc.endsWith("mockupp2.jpeg")
    ? "max-w-[310px]"
    : event.imgSrc.endsWith("hacksync.jpeg")
      ? "max-w-[320px]"
      : "max-w-[400px]";
  const posterAspectClass = event.imgSrc.endsWith("mockupp2.jpeg")
    ? "aspect-[973/1264]"
    : event.imgSrc.endsWith("hacksync.jpeg")
      ? "aspect-[4/5]"
      : "aspect-square";
  const counterLabel = `${String(index + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <article
      style={{ zIndex: (index + 1) * 10, contain: "layout paint style" }}
      className={`event-card absolute inset-2 sm:inset-4 ${theme.surface} rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-ink overflow-hidden flex flex-col justify-between will-change-transform`}
    >
      {/* Subtle architectural drafting grid inside card */}
      <div className="pointer-events-none absolute inset-0 playground-grid opacity-70" />

      {/* Large background edition watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 font-display text-[120px] sm:text-[180px] font-bold leading-none text-ink/[0.04] select-none"
      >
        {theme.editionText}
      </span>

      {/* Subtle obsidian dimming scrim while next card overlaps above */}
      <div className="event-card-dim pointer-events-none absolute inset-0 bg-[#111111] opacity-0 z-30 rounded-[inherit] will-change-[opacity]" />

      {/* Card content respecting sticky Navbar & Chatbot safe areas */}
      <div className="relative z-10 w-full h-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-14 pt-20 sm:pt-24 pb-8 sm:pb-10 flex flex-col justify-between">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-4">
          <div className="flex items-center gap-3">
            <span
              className={`h-3 w-3 border border-ink ${theme.accentBg}`}
              aria-hidden="true"
            />
            <span className="font-mono text-xs sm:text-sm tracking-widest text-ink-muted uppercase">
              EVENT {counterLabel} · {event.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink bg-paper border border-ink-line px-3 py-1 rounded-[3px]">
              <IoCalendarOutline className="text-ink-muted" />
              {event.date}
            </span>
            <span
              className={`inline-flex items-center px-3 py-1 font-mono text-xs uppercase tracking-wider font-semibold rounded-[3px] border ${getStatusBadgeStyle(
                event.status
              )}`}
            >
              {event.status}
            </span>
          </div>
        </div>

        {/* Main split content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center my-auto py-3">
          {/* Poster / Image with horizontal parallax */}
          <div className="lg:col-span-6 lg:order-2 flex w-full justify-center">
            <div className={`w-full ${posterWidthClass} border border-ink bg-paper p-2 rounded-xl`}>
              <div className={`relative mx-auto w-full ${posterAspectClass} rounded-lg border border-ink-line bg-paper-deep overflow-hidden`}>
                <img
                  src={event.imgSrc}
                  alt={`Poster for ${event.title}`}
                  decoding="async"
                  loading="eager"
                  className="event-card-img h-full w-full object-cover will-change-transform"
                />
              </div>
              <div className="pt-2 px-1 flex items-center justify-between font-mono text-[11px] text-ink-muted uppercase">
                <span>{event.subtitle || "GDG TSEC EXHIBITION"}</span>
                <span>TSEC // MUMBAI</span>
              </div>
            </div>
          </div>

          {/* Event details */}
          <div className="lg:col-span-6 lg:order-1 flex flex-col items-start text-left">
            <span
              className={`inline-block ${theme.accentBg} border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid mb-4`}
            >
              {event.badge}
            </span>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[0.98] mb-4">
              {event.title}
            </h2>

            <p className="font-body text-ink-muted text-sm sm:text-lg leading-relaxed max-w-xl mb-6 sm:mb-8">
              {event.details}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {event.link && (
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-water btn-water-ink inline-flex items-center gap-2 border border-ink px-5 py-2.5 rounded-[3px] font-body text-sm sm:text-base font-semibold ${theme.accentBg} text-ink-solid`}
                >
                  <span>
                    {event.status === "Register Now"
                      ? "Register Now"
                      : "Visit Event Page"}
                  </span>
                  <IoArrowForward />
                </a>
              )}

              <button
                type="button"
                onClick={() => onInspect(event)}
                className="btn-water btn-water-lime inline-flex items-center gap-2 bg-paper text-ink border border-ink px-4 py-2.5 rounded-[3px] font-mono text-xs uppercase tracking-wider"
              >
                <span>Exhibition Detail</span>
                <span aria-hidden="true">→</span>
              </button>

              <Link
                href={`/events/${event.slug}`}
                className="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink underline underline-offset-4 px-1"
              >
                Event Page
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom hint strip */}
        <div className="flex items-center justify-between font-mono text-xs text-ink-muted pt-2 border-t border-ink-line">
          <span>GDG TSEC // ARCHIVE</span>
          <span className="pr-20 sm:pr-28">
            {isLast ? "SCROLL DOWN TO ARCHIVE ↓" : "SCROLL TO SLIDE →"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default memo(EventParallaxCard);
