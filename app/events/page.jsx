"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Script from "next/script";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import EventParallaxCard from "../components/EventParallaxCard";

const EVENTS = [
  {
    link: "https://hacksync-2026.vercel.app/",
    status: "Register Now",
    date: "January, 2026",
    title: "Hacksync 2.0",
    category: "hackathon",
    categoryLabel: "HACKATHON",
    badge: "FLAGSHIP HACKATHON",
    badgeColor: "bg-coral",
    subtitle: "24-HOUR NON-STOP HACKATHON",
    transClass: "trans-fragment",
    transLabel: "TRANSITION A // FRAGMENTED IMAGE REASSEMBLY",
    imgSrc: "/events/staytuned.jpeg",
    details:
      "A 24-hour non-stop hackathon bringing together the brightest minds to build, innovate, and collaborate. Teams will tackle real-world challenges across various domains.",
  },
  {
    status: "UPCOMING",
    date: "March, 2026",
    title: "Mock-upp 3.0",
    category: "hackathon",
    categoryLabel: "HACKATHON",
    badge: "DESIGN-FIRST HACKATHON",
    badgeColor: "bg-aqua",
    subtitle: "DESIGN-FIRST CODING SPRINT",
    transClass: "trans-blueprint",
    transLabel: "TRANSITION B // BLUEPRINT REVEAL",
    imgSrc: "/events/staytuned.jpeg",
    details:
      "A frontend-focused hackathon where creativity meets usability. Participants will bring design ideas to life with code in an intense, design-first coding sprint.",
  },
  {
    status: "PAST",
    date: "11 March 2025",
    title: "Mock-upp 2.0",
    category: "hackathon",
    categoryLabel: "HACKATHON",
    badge: "FRONTEND SPRINT",
    badgeColor: "bg-lime",
    subtitle: "5-HOUR UI PROTOTYPING",
    transClass: "trans-typo",
    transLabel: "TRANSITION C // TYPOGRAPHIC MASK",
    imgSrc: "/events/mockupp2.jpeg",
    details:
      "A 5-hour frontend hackathon centered on user experience and rapid prototyping. Designers and developers joined forces to build sleek, functional interfaces in record time.",
  },
  {
    link: "https://hacksync25.netlify.app/",
    status: "PAST",
    date: "February 2025",
    title: "Hacksync",
    category: "hackathon",
    categoryLabel: "HACKATHON",
    badge: "48-HOUR AI/ML HACKATHON",
    badgeColor: "bg-amber",
    subtitle: "AI & ML INNOVATION",
    transClass: "trans-modular",
    transLabel: "TRANSITION D // MODULAR GEOMETRY",
    imgSrc: "/events/hacksync.jpeg",
    details:
      "A 48-hour long AI/ML hackathon that challenged participants to solve cutting-edge problems. From intelligent chatbots to data-driven insights, innovation was at the heart of every submission.",
  },
  {
    status: "PAST",
    date: "28 December 2024",
    title: "Tech Winter Break",
    category: "workshop",
    categoryLabel: "WORKSHOP",
    badge: "WEB DEV WORKSHOP",
    badgeColor: "bg-lime",
    subtitle: "INTERACTIVE WEB SERIES",
    transClass: "trans-typo",
    transLabel: "TRANSITION C // TYPOGRAPHIC MASK",
    imgSrc: "/events/winterbreak.jpeg",
    details:
      "An immersive online Web Development workshop to help developers turn ideas into interactive, responsive websites. Participants explored modern tools and frameworks over a winter break packed with code.",
  },
  {
    status: "PAST",
    date: "9 November 2024",
    title: "Build With AI",
    category: "workshop",
    categoryLabel: "WORKSHOP",
    badge: "LLM & GEN-AI WORKSHOP",
    badgeColor: "bg-coral",
    subtitle: "GEMMA 2 2B FINE-TUNING",
    transClass: "trans-blueprint",
    transLabel: "TRANSITION B // BLUEPRINT REVEAL",
    imgSrc: "/events/buildai.jpeg",
    details:
      "An online AI workshop focused on the capabilities of LLMs. Attendees engaged in live fine-tuning of the Gemma 2 2B model and competed in hands-on coding challenges.",
  },
  {
    status: "PAST",
    date: "7 April 2024",
    title: "Mock upp",
    category: "hackathon",
    categoryLabel: "HACKATHON",
    badge: "DESIGN THINKING SPRINT",
    badgeColor: "bg-violet",
    subtitle: "MOCKUPS TO REALITY",
    transClass: "trans-fragment",
    transLabel: "TRANSITION A // FRAGMENTED IMAGE REASSEMBLY",
    imgSrc: "/events/mockupp.jpeg",
    details:
      "An online frontend hackathon with a strong emphasis on design thinking. Participants turned mockups into reality with clean, interactive, and accessible UI designs.",
  },
  {
    status: "PAST",
    date: "18 February 2024",
    title: "Unlocking Intelligence",
    category: "session",
    categoryLabel: "TECHNICAL SESSION",
    badge: "AI SPEAKER SESSION",
    badgeColor: "bg-amber",
    subtitle: "FUTURE OF INTELLIGENT SYSTEMS",
    transClass: "trans-modular",
    transLabel: "TRANSITION D // MODULAR GEOMETRY",
    imgSrc: "/events/unlockint.jpeg",
    details:
      "A thrilling exploration into the future of artificial intelligence. The event featured talks, demos, and discussions about emerging trends and the ethical impact of intelligent systems.",
  },
];

const CATEGORIES = [
  { id: "all", label: "00 / ALL EVENTS" },
  { id: "hackathon", label: "01 / HACKATHONS" },
  { id: "workshop", label: "02 / WORKSHOPS" },
  { id: "session", label: "03 / TECHNICAL SESSIONS" },
];

export default function EventsPage() {
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const heroCollageRef = useRef(null);

  const [filter, setFilter] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const { scrollYProgress: collageProgress } = useScroll({
    target: heroCollageRef,
    offset: ["start end", "end start"],
  });
  const mainFrameY = useTransform(collageProgress, [0, 1], [14, -14]);
  const frag1Y = useTransform(collageProgress, [0, 1], [-14, 22]);
  const frag2Y = useTransform(collageProgress, [0, 1], [24, -22]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedEvent(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const stage = stageRef.current;
    if (!stage) return;

    // Pre-decode all card poster images off the critical scroll path to prevent mid-slide stalls
    const imgs = stage.querySelectorAll(".event-card-img");
    imgs.forEach((img) => {
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".event-card", stage);
      if (cards.length < 2) return;

      cards.forEach((card, i) => {
        gsap.set(card, {
          xPercent: i === 0 ? 0 : 102,
          scale: 1,
          force3D: true,
        });

        const img = card.querySelector(".event-card-img");
        if (img) {
          gsap.set(img, { xPercent: i === 0 ? 0 : 6, force3D: true });
        }
      });

      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: 0, force3D: true });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () =>
            `+=${Math.round(window.innerHeight * (cards.length - 1) * 1.25)}`,
          pin: true,
          scrub: 0.25,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 0; i < cards.length - 1; i++) {
        const curr = cards[i];
        const next = cards[i + 1];
        const currDim = curr.querySelector(".event-card-dim");
        const currImg = curr.querySelector(".event-card-img");
        const nextImg = next.querySelector(".event-card-img");
        const pos = i;

        tl.to(
          next,
          { xPercent: 0, duration: 1, ease: "none", force3D: true },
          pos
        );

        tl.to(
          curr,
          {
            xPercent: -12,
            scale: 0.95,
            duration: 1,
            ease: "none",
            force3D: true,
          },
          pos
        );

        if (currDim) {
          tl.to(currDim, { opacity: 0.42, duration: 1, ease: "none" }, pos);
        }

        if (nextImg) {
          tl.to(
            nextImg,
            { xPercent: 0, duration: 1, ease: "none", force3D: true },
            pos
          );
        }

        if (currImg) {
          tl.to(
            currImg,
            { xPercent: -6, duration: 1, ease: "none", force3D: true },
            pos
          );
        }
      }

      if (progressBarRef.current) {
        tl.to(
          progressBarRef.current,
          {
            scaleX: 1,
            duration: cards.length - 1,
            ease: "none",
            force3D: true,
          },
          0
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const filteredEvents =
    filter === "all"
      ? EVENTS
      : EVENTS.filter((event) => event.category === filter);

  return (
    <>
      <Script
        id="events-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: EVENTS.map((event, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Event",
                name: event.title,
                description: event.details,
                startDate: event.date,
                eventStatus:
                  event.status === "UPCOMING" || event.status === "Register Now"
                    ? "https://schema.org/EventScheduled"
                    : "https://schema.org/EventPast",
                location: {
                  "@type": "Place",
                  name: "Thadomal Shahani Engineering College",
                  address: "Mumbai, India",
                },
                image: `https://gdgtsecoffical.dpdns.org${event.imgSrc}`,
                organizer: {
                  "@type": "Organization",
                  name: "GDG TSEC",
                },
              },
            })),
          }),
        }}
      />

      <div className="w-full overflow-x-clip text-ink">
        {/* 01. EDITORIAL EVENTS HERO */}
        <section
          aria-labelledby="events-hero-heading"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 pb-14 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-8">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              GDG TSEC / COLLECTIVE EXPERIENCES
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              EVENT ARCHIVE · HACKATHONS / WORKSHOPS / SESSIONS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left: Vertical Index + Headline */}
            <div className="lg:col-span-6 flex gap-4 sm:gap-5">
              <span className="hidden sm:block vertical-label font-mono text-xs uppercase tracking-widest text-ink-muted pt-2 shrink-0">
                GDG TSEC / EVENT ARCHIVE
              </span>

              <div className="flex flex-col gap-5">
                <span
                  className="font-display text-6xl sm:text-8xl font-bold tracking-tight text-ink-muted/40 leading-none select-none"
                  aria-hidden="true"
                >
                  EVENTS
                </span>
                <h1
                  id="events-hero-heading"
                  className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-none -mt-3 sm:-mt-5"
                >
                  Every event
                  <br />
                  <span className="inline-block bg-lime text-ink-solid border border-ink px-3 py-1 mt-1.5">
                    has a story.
                  </span>
                </h1>
                <p className="font-body text-base sm:text-lg text-ink-muted leading-relaxed max-w-md pt-1">
                  From 48-hour AI hackathons to frontend sprints and hands-on
                  study jams — scroll below to step through the full-screen
                  exhibition.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="#horizontal-exhibition"
                    className="btn-water btn-water-lime inline-flex items-center gap-2.5 bg-ink text-paper border border-ink px-5 py-2.5 rounded-[3px] font-mono text-xs uppercase tracking-wider"
                  >
                    <span>Start Parallax Tour</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#event-archive-grid"
                    className="font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4 hover:text-ink-muted"
                  >
                    Jump to Filterable Archive
                  </a>
                </div>
              </div>
            </div>

            {/* Right: HackSync Doomsday Poster */}
            <div
              ref={heroCollageRef}
              className="lg:col-span-6 relative flex min-h-[340px] items-center justify-center sm:min-h-[420px]"
            >
              <motion.div
                style={{ y: mainFrameY }}
                className="mx-auto w-[min(78%,300px)] border border-ink bg-paper p-2 will-change-transform"
              >
                <div className="w-full aspect-[7/10] overflow-hidden border border-ink-line">
                  <img
                    src="/events/hacksync-doomsday.jpg"
                    alt="HackSync Doomsday event poster"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                style={{ y: frag1Y }}
                className="absolute bottom-12 left-[2%] z-10 w-28 border border-ink bg-paper p-1.5 shadow-[3px_3px_0_var(--theme-ink)] will-change-transform sm:bottom-14 sm:left-[8%] sm:w-40"
              >
                <div className="w-full aspect-[16/10] overflow-hidden border border-ink-line">
                  <img
                    src="/events/hacksync.jpeg"
                    alt="HackSync event poster"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="block pt-1 font-mono text-[9px] text-ink sm:text-[11px]">
                  HACKSYNC
                </span>
              </motion.div>

              <motion.div
                style={{ y: frag2Y }}
                className="absolute bottom-2 right-[2%] z-20 w-28 border border-ink bg-paper p-1.5 shadow-[3px_3px_0_var(--theme-ink)] will-change-transform sm:right-[8%] sm:w-40"
              >
                <div className="w-full aspect-[3/4] overflow-hidden border border-ink-line">
                  <img
                    src="/events/mockupp2.jpeg"
                    alt="Mock-Upp 2.0 hackathon poster"
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="block pt-1 font-mono text-[9px] text-ink sm:text-[11px]">
                  MOCK-UPP 2.0
                </span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 02. FULL-VIEWPORT GSAP HORIZONTAL OVERLAPPING PARALLAX STAGE */}
        <section
          id="horizontal-exhibition"
          ref={stageRef}
          aria-label="Full-viewport horizontal events exhibition"
          className="relative h-[100dvh] w-full overflow-hidden bg-paper-deep border-b border-ink"
        >
          <div className="relative h-full w-full">
            {EVENTS.map((event, index) => (
              <EventParallaxCard
                key={event.title}
                event={event}
                index={index}
                total={EVENTS.length}
                onInspect={setSelectedEvent}
              />
            ))}
          </div>

          {/* Horizontal scroll progress indicator */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[100] h-1.5 bg-ink-line">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-google-blue via-google-red via-google-yellow to-google-green will-change-transform"
            />
          </div>
        </section>

        {/* 03. FILTERABLE ARCHIVE GRID & MEMORY STRIP */}
        <section
          id="event-archive-grid"
          aria-labelledby="archive-grid-heading"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-ink-line mb-10">
            <div
              className="flex items-center gap-3 flex-wrap"
              role="tablist"
              aria-label="Filter events by category"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFilter(cat.id)}
                    className={`font-mono text-xs uppercase tracking-widest px-3.5 py-2 border transition-colors duration-150 ${
                      active
                        ? "bg-ink text-paper border-ink"
                        : "bg-paper text-ink border-ink-line hover:border-ink"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
            <span
              id="archive-grid-heading"
              className="font-mono text-xs text-ink-muted uppercase"
            >
              EXHIBITION ARCHIVE ({filteredEvents.length})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredEvents.map((event) => (
              <article
                key={event.title}
                className="border border-ink bg-paper p-4 flex flex-col justify-between gap-4 hover:bg-paper-deep transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-block ${event.badgeColor} border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-solid`}
                    >
                      {event.categoryLabel}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {event.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEvent(event)}
                    className="w-full aspect-[16/10] border border-ink overflow-hidden bg-paper-deep mb-4 block group"
                  >
                    <img
                      src={event.imgSrc}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>

                  <h3 className="font-display text-2xl font-bold text-ink mb-2">
                    {event.title}
                  </h3>
                  <p className="font-body text-sm text-ink-muted leading-relaxed line-clamp-3">
                    {event.details}
                  </p>
                </div>

                <div className="pt-3 border-t border-ink-line flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(event)}
                    className="font-mono text-xs uppercase tracking-wider text-ink hover:bg-lime hover:text-ink-solid px-2 py-1 border border-ink transition-colors"
                  >
                    Inspect →
                  </button>
                  {event.link && (
                    <a
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4"
                    >
                      Link ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04. CLOSING STATEMENT */}
        <section
          aria-labelledby="events-closing-heading"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                NEXT UP AT GDG TSEC
              </span>
              <h2
                id="events-closing-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink leading-tight"
              >
                What&apos;s next is waiting to happen.
              </h2>
              <p className="font-body text-base sm:text-lg text-ink-muted">
                Every great community starts with people willing to show up,
                experiment and build something together.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://hacksync-2026.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-water btn-water-ink group inline-flex items-center gap-2.5 bg-lime text-ink-solid border border-ink px-6 py-3 rounded-[3px] font-body text-base font-semibold hover:-translate-y-0.5"
                >
                  <span>Be part of Hacksync 2.0</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
                <Link
                  href="/contact"
                  className="btn-water btn-water-lime inline-flex items-center gap-2 bg-paper text-ink border border-ink px-6 py-3 rounded-[3px] font-body text-base font-medium"
                >
                  Partner or Speak
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[400px] border border-ink bg-paper p-3 lg:col-span-6">
              <div className="w-full aspect-[515/730] overflow-hidden border border-ink-line">
                <img
                  src="/events/hacksync-doomsday.jpg"
                  alt="HackSync Doomsday event poster, January 20–22, 2027"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Event Detail Exhibition Modal with Signature Transitions */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedEvent(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <div
              className={`w-full max-w-4xl bg-paper border border-ink p-5 sm:p-8 relative shadow-[8px_8px_0px_var(--theme-shadow-hard)] ${selectedEvent.transClass}`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-ink-line pb-4 mb-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-block ${selectedEvent.badgeColor} border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid`}
                  >
                    {selectedEvent.badge}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                    {selectedEvent.date}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  aria-label="Close event exhibition"
                  className="inline-flex items-center justify-center w-9 h-9 border border-ink bg-paper hover:bg-lime hover:text-ink-solid font-mono text-lg transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                <div className="md:col-span-7 border border-ink bg-paper-deep overflow-hidden aspect-[16/10]">
                  <img
                    src={selectedEvent.imgSrc}
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-5 flex flex-col gap-4">
                  <h3
                    id="detail-title"
                    className="font-display text-3xl sm:text-4xl font-bold text-ink leading-none"
                  >
                    {selectedEvent.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-ink-muted leading-relaxed">
                    {selectedEvent.details}
                  </p>
                  {selectedEvent.link && (
                    <a
                      href={selectedEvent.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit inline-flex items-center gap-2 bg-ink text-paper px-4 py-2.5 rounded-[3px] font-mono text-xs uppercase tracking-wider hover:bg-lime hover:text-ink border border-ink transition-colors"
                    >
                      Open Event Page ↗
                    </a>
                  )}
                  <span className="font-mono text-[11px] text-ink-muted uppercase border-t border-ink-line pt-3">
                    {selectedEvent.transLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
