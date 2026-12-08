"use client";

import React, { memo } from "react";
import { IoArrowForward, IoCalendarOutline } from "react-icons/io5";

const ACCENT_THEMES = [
  {
    titleClass: "text-blue-400",
    glowClass: "from-blue-600/20 via-transparent to-transparent",
    borderClass: "border-blue-500/30",
    buttonClass: "bg-blue-600 hover:bg-blue-500",
    barClass: "bg-blue-500",
    rippleBorder: "border-blue-400/75",
  },
  {
    titleClass: "text-red-400",
    glowClass: "from-red-600/20 via-transparent to-transparent",
    borderClass: "border-red-500/30",
    buttonClass: "bg-red-600 hover:bg-red-500",
    barClass: "bg-red-500",
    rippleBorder: "border-red-400/75",
  },
  {
    titleClass: "text-yellow-400",
    glowClass: "from-yellow-500/20 via-transparent to-transparent",
    borderClass: "border-yellow-500/30",
    buttonClass: "bg-yellow-500 hover:bg-yellow-400 text-black",
    barClass: "bg-yellow-400",
    rippleBorder: "border-yellow-400/75",
  },
  {
    titleClass: "text-green-400",
    glowClass: "from-green-600/20 via-transparent to-transparent",
    borderClass: "border-green-500/30",
    buttonClass: "bg-green-600 hover:bg-green-500",
    barClass: "bg-green-500",
    rippleBorder: "border-green-400/75",
  },
];

function getStatusBadgeStyle(status) {
  if (status === "Register Now") {
    return "bg-emerald-500/20 text-emerald-300 border-emerald-400/40";
  }
  if (status === "UPCOMING") {
    return "bg-yellow-500/20 text-yellow-300 border-yellow-400/40";
  }
  return "bg-blue-500/20 text-blue-300 border-blue-400/40";
}

/**
 * Curved full-viewport rectangular event card driven directly by GSAP ScrollTrigger.
 * Keeps React free of per-frame scroll updates and uses `visibility` toggling
 * managed by the GSAP timeline to avoid GPU overdraw and layout reflows.
 */
function EventParallaxCard({ event, index, total }) {
  const theme = ACCENT_THEMES[index % ACCENT_THEMES.length];
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const counterLabel = `${String(index + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <article
      style={{ zIndex: (index + 1) * 10 }}
      className="event-card absolute inset-1.5 sm:inset-3 bg-neutral-950 rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-white/15 overflow-hidden flex flex-col justify-between will-change-transform"
    >
      {/* Ambient GDG gradient */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glowClass}`}
      />

      {/* Lightweight single-ring center-to-corner ripple driven by GSAP */}
      {!isFirst && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden rounded-[inherit]">
          <div
            className={`event-card-ripple w-56 h-56 rounded-full border-2 ${theme.rippleBorder} opacity-0 will-change-transform`}
          />
        </div>
      )}

      {/* Dimming scrim while next card overlaps above */}
      <div className="event-card-dim pointer-events-none absolute inset-0 bg-black opacity-0 z-30 rounded-[inherit]" />

      {/* Card content respecting Navbar & Chatbot safe areas */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pt-24 sm:pt-28 pb-8 sm:pb-10 flex flex-col justify-between">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${theme.barClass}`} />
            <span className="font-mono text-xs sm:text-sm tracking-widest text-gray-400">
              EVENT {counterLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              <IoCalendarOutline className="text-gray-400" />
              {event.date}
            </span>
            <span
              className={`inline-flex items-center px-3 py-1 text-xs sm:text-sm font-semibold rounded-full border ${getStatusBadgeStyle(
                event.status
              )}`}
            >
              {event.status}
            </span>
          </div>
        </div>

        {/* Main split content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center my-auto py-4">
          {/* Poster / Image with horizontal parallax */}
          <div className="lg:col-span-6 lg:order-2 w-full">
            <div
              className={`relative w-full h-[25dvh] sm:h-[33dvh] lg:h-[50dvh] max-h-[480px] rounded-2xl border ${theme.borderClass} bg-black/60 overflow-hidden`}
            >
              <img
                src={event.imgSrc}
                alt={`Poster for ${event.title}`}
                decoding="async"
                loading="eager"
                className="event-card-img w-[114%] max-w-none -ml-[7%] h-full object-cover will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
            </div>
          </div>

          {/* Event details */}
          <div className="lg:col-span-6 lg:order-1 flex flex-col items-start text-left">
            <h2
              className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 ${theme.titleClass}`}
            >
              {event.title}
            </h2>

            <p className="text-gray-300 text-sm sm:text-lg lg:text-xl leading-relaxed max-w-xl mb-6 sm:mb-8">
              {event.details}
            </p>

            {event.link ? (
              <a
                href={event.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm sm:text-base font-bold text-white transition-transform duration-200 hover:scale-[1.03] ${theme.buttonClass}`}
              >
                <span>
                  {event.status === "Register Now"
                    ? "Register Now"
                    : "Visit Event Page"}
                </span>
                <IoArrowForward />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-gray-400 bg-white/5 border border-white/10">
                {event.status === "UPCOMING"
                  ? "Registration opening soon"
                  : "GDG TSEC Archive"}
              </span>
            )}
          </div>
        </div>

        {/* Bottom hint strip */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-white/10">
          <span>GDG TSEC</span>
          <span className="pr-14 sm:pr-24">
            {isLast ? "Scroll down to continue ↓" : "Scroll to slide →"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default memo(EventParallaxCard);
