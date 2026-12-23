"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const FEATURED_ROW1 = [
  {
    id: "sp-devfolio",
    num: "PARTNER // 01",
    tag: "IDENTITY TAKEOVER",
    category: "HACKATHON ECOSYSTEM",
    name: "Devfolio",
    logo: "/logos/Devfolio.png",
    bgHover: "hover:bg-aqua/25",
    badgeBg: "bg-aqua",
  },
  {
    id: "sp-ethindia",
    num: "PARTNER // 02",
    tag: "ECOSYSTEM",
    category: "WEB3 & BUILDERS",
    name: "ETHIndia",
    logo: "/logos/ETHIndia.png",
    bgHover: "hover:bg-violet/25",
    badgeBg: "bg-violet",
  },
];

const STORY_ROW2 = [
  {
    id: "sp-unstop",
    num: "PARTNER // 03",
    name: "Unstop",
    logo: "/logos/Unstop.png",
    story: "STUDENT COMPETITIONS & HACKATHONS",
    surface: "bg-paper-deep",
  },
  {
    id: "sp-wolfram",
    num: "PARTNER // 04",
    name: "Wolfram",
    logo: "/logos/Wolfram.png",
    story: "COMPUTATION & DEVELOPER TOOLS",
    surface: "bg-paper",
  },
  {
    id: "sp-taskade",
    num: "PARTNER // 05",
    name: "Taskade",
    logo: "/logos/Taskade.png",
    story: "COLLABORATIVE WORKSPACES",
    surface: "bg-paper-deep",
  },
];

const KINETIC_ROW3 = [
  {
    id: "sp-redfox",
    label: "06 // CYBERSECURITY",
    name: "Redfox Security",
    logo: "/logos/Redfox-Security.png",
    hover: "hover:bg-coral/20",
  },
  {
    id: "sp-collegepond",
    label: "07 // EDUCATION",
    name: "Collegepond",
    logo: "/logos/Collegepond.webp",
    hover: "hover:bg-lime/30",
  },
  {
    id: "sp-blacksimba",
    label: "08 // PARTNER",
    name: "Black Simba",
    logo: "/logos/Black Simba.png",
    hover: "hover:bg-amber/25",
  },
  {
    id: "sp-tcglobal",
    label: "09 // GLOBAL EDUCATION",
    name: "TC Global",
    logo: "/logos/TC Global.jpg",
    hover: "hover:bg-aqua/20",
  },
  {
    id: "sp-fragomen",
    label: "10 // PARTNER",
    name: "Fragomen",
    logo: "/logos/FRA.png",
    hover: "hover:bg-violet/20",
  },
  {
    id: "sp-thedevarmy",
    label: "11 // COMMUNITY",
    name: "TheDevArmy",
    logo: "/logos/theDevArmy.png",
    hover: "hover:bg-lime/30",
  },
  {
    id: "sp-fyregig",
    label: "12 // TALENT & GIGS",
    name: "Fyre GIG",
    logo: "/logos/Fyre GIG.png",
    hover: "hover:bg-coral/20",
  },
];

const DIRECTORY = [
  ...FEATURED_ROW1.map((p) => ({ id: p.id, name: p.name })),
  ...STORY_ROW2.map((p) => ({ id: p.id, name: p.name })),
  ...KINETIC_ROW3.map((p) => ({ id: p.id, name: p.name })),
];

export default function SponsorsPage() {
  const [highlightedId, setHighlightedId] = useState(null);
  const netRef = useRef(null);

  // Pointer parallax on Hero Partner Constellation SVG
  useEffect(() => {
    const net = netRef.current;
    if (!net) return;
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const nodes = net.querySelectorAll(".network-node");
    const onMove = (e) => {
      const rect = net.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      nodes.forEach((n) => {
        const s = Number(n.getAttribute("data-speed") || 8);
        n.style.transform = `translate3d(${(relX * s).toFixed(1)}px, ${(
          relY * s
        ).toFixed(1)}px, 0)`;
      });
    };
    const onLeave = () => {
      nodes.forEach((n) => {
        n.style.transform = "translate3d(0px, 0px, 0)";
      });
    };

    net.addEventListener("pointermove", onMove);
    net.addEventListener("pointerleave", onLeave);
    return () => {
      net.removeEventListener("pointermove", onMove);
      net.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const scrollToPartner = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setHighlightedId(id);
      setTimeout(() => setHighlightedId(null), 1600);
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 text-ink overflow-x-clip">
      {/* 01. HERO — "BIG IDEAS NEED BIGGER ALLIES." */}
      <section
        aria-labelledby="sponsors-hero-heading"
        className="pt-8 sm:pt-10 pb-14 border-b border-ink-line"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            GDG TSEC / OUR ECOSYSTEM
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-ink">
            BACKED BY · 12 VERIFIED ECOSYSTEM PARTNERS
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left: Vertical Annotation + Headline */}
          <div className="lg:col-span-7 flex gap-4 sm:gap-6">
            <span className="hidden sm:block vertical-label font-mono text-xs uppercase tracking-widest text-ink-muted pt-2 shrink-0">
              THE PARTNERS WHO MAKE IT POSSIBLE
            </span>

            <div className="flex flex-col gap-6">
              <motion.h1
                id="sponsors-hero-heading"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-ink tracking-tight leading-none"
              >
                <span className="block text-5xl sm:text-7xl font-bold">
                  BIG IDEAS
                </span>
                <span className="block text-5xl sm:text-7xl font-normal text-ink-muted mt-1">
                  NEED BIGGER
                </span>
                <span className="inline-block text-5xl sm:text-7xl font-bold bg-lime text-ink-solid border border-ink px-3 py-1 mt-2">
                  ALLIES.
                </span>
              </motion.h1>

              <p className="font-body text-base sm:text-lg text-ink-muted leading-relaxed max-w-lg">
                The organisations, collaborators, and ecosystem partners that
                help transform student curiosity into hackathons, workshops, and
                real community experiences.
              </p>

              <div className="pt-2 flex items-center gap-4">
                <a
                  href="#exhibition"
                  className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 border border-ink rounded-[3px] bg-paper group-hover:bg-lime group-hover:text-ink-solid transition-colors duration-150 text-sm">
                    ↓
                  </span>
                  <span>SCROLL TO EXPLORE THE EXHIBITION</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Partner Constellation ("The Network Comes Alive") */}
          <div
            ref={netRef}
            id="hero-network"
            className="lg:col-span-5 border border-ink bg-obsidian text-paper-solid p-6 relative min-h-[340px] sm:min-h-[380px] flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                NETWORK // BACKED BY
              </span>
              <span className="font-mono text-xs text-paper-solid">
                ECOSYSTEM GRAPH
              </span>
            </div>

            <svg
              viewBox="0 0 420 240"
              fill="none"
              className="w-full h-auto my-2 relative z-10"
              aria-hidden="true"
            >
              <line
                x1="80"
                y1="60"
                x2="210"
                y2="120"
                stroke="#C6F36B"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line
                x1="330"
                y1="54"
                x2="210"
                y2="120"
                stroke="#68D5D0"
                strokeWidth="1"
              />
              <line
                x1="110"
                y1="185"
                x2="210"
                y2="120"
                stroke="#FF735C"
                strokeWidth="1"
              />
              <line
                x1="320"
                y1="180"
                x2="210"
                y2="120"
                stroke="#F2C94C"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx="210"
                cy="120"
                r="18"
                fill="#F3F0E8"
                stroke="#C6F36B"
                strokeWidth="2"
              />
              <circle cx="210" cy="120" r="5" fill="#171717" />

              <g
                className="network-node transition-transform duration-200 ease-out"
                data-speed="10"
              >
                <rect x="34" y="38" width="96" height="34" rx="2" fill="#F3F0E8" />
                <text
                  x="82"
                  y="59"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                  fill="#171717"
                >
                  Devfolio
                </text>
              </g>
              <g
                className="network-node transition-transform duration-200 ease-out"
                data-speed="-12"
              >
                <rect x="278" y="34" width="104" height="34" rx="2" fill="#F3F0E8" />
                <text
                  x="330"
                  y="55"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                  fill="#171717"
                >
                  ETHIndia
                </text>
              </g>
              <g
                className="network-node transition-transform duration-200 ease-out"
                data-speed="14"
              >
                <rect x="58" y="168" width="98" height="34" rx="2" fill="#F3F0E8" />
                <text
                  x="107"
                  y="189"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                  fill="#171717"
                >
                  Unstop
                </text>
              </g>
              <g
                className="network-node transition-transform duration-200 ease-out"
                data-speed="-10"
              >
                <rect x="268" y="164" width="108" height="34" rx="2" fill="#F3F0E8" />
                <text
                  x="322"
                  y="185"
                  textAnchor="middle"
                  fontFamily="Space Grotesk, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                  fill="#171717"
                >
                  Wolfram
                </text>
              </g>
            </svg>

            <div className="flex items-center justify-between border-t border-white/20 pt-3 relative z-10">
              <span className="font-mono text-xs text-paper-solid">
                GDG TSEC · MUMBAI
              </span>
              <span className="font-mono text-xs text-lime">
                THE ECOSYSTEM OF POSSIBILITIES
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 02. THE SPONSOR EXHIBITION */}
      <section
        id="exhibition"
        aria-labelledby="exhibition-heading"
        className="py-14 border-b border-ink-line"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block mb-2">
              01 // THE SPONSOR EXHIBITION
            </span>
            <h2
              id="exhibition-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink"
            >
              Organisations behind the experiences.
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            CURATED PARTNER WALL
          </span>
        </div>

        {/* Row 1: Asymmetric Dominant Pair (Interaction A: Identity Takeover) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-8">
          {FEATURED_ROW1.map((partner, idx) => (
            <article
              key={partner.id}
              id={partner.id}
              className={`exhibit-takeover ${
                idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
              } border border-ink bg-paper ${
                partner.bgHover
              } p-6 sm:p-8 flex flex-col justify-between gap-8 ${
                highlightedId === partner.id
                  ? "outline-2 outline-ink outline-offset-4"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  {partner.num}
                </span>
                <span
                  className={`inline-block ${partner.badgeBg} border border-ink px-2 py-0.5 font-mono text-xs text-ink-solid`}
                >
                  {partner.tag}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="logo-badge bg-paper-solid border border-ink px-5 py-3.5 inline-flex items-center gap-4">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={160}
                    height={44}
                    className="h-9 sm:h-11 w-auto object-contain"
                  />
                  <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-solid">
                    {partner.name}
                  </span>
                </div>
                <span className="font-mono text-xs text-ink-muted uppercase">
                  {partner.category}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: Spatial Trio (Interaction B: Logo-to-Story Reveal) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-8">
          {STORY_ROW2.map((partner) => (
            <article
              key={partner.id}
              id={partner.id}
              className={`exhibit-story border border-ink ${
                partner.surface
              } p-6 flex flex-col justify-between gap-6 ${
                highlightedId === partner.id
                  ? "outline-2 outline-ink outline-offset-4"
                  : ""
              }`}
            >
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                {partner.num}
              </span>
              <div className="bg-paper-solid border border-ink px-4 py-3.5 w-fit inline-flex items-center gap-3">
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={120}
                  height={32}
                  className="h-8 w-auto object-contain"
                />
                <span className="font-display text-xl sm:text-2xl font-bold text-ink-solid">
                  {partner.name}
                </span>
              </div>
              <div className="story-reveal border-t border-ink-line pt-3">
                <span className="font-mono text-xs text-ink uppercase">
                  {partner.story}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Row 3: Kinetic Typography & Modular Exhibition (Partners 06–12) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KINETIC_ROW3.map((partner) => (
            <article
              key={partner.id}
              id={partner.id}
              className={`exhibit-kinetic border border-ink bg-paper p-5 ${
                partner.hover
              } transition-colors duration-150 flex flex-col justify-between gap-5 ${
                highlightedId === partner.id
                  ? "outline-2 outline-ink outline-offset-4"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-ink-muted">
                  {partner.label}
                </span>
                <div className="w-10 h-10 bg-paper-solid border border-ink-line p-1.5 flex items-center justify-center shrink-0">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={40}
                    height={40}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
              <h3 className="kinetic-title font-display text-2xl font-bold text-ink">
                {partner.name}
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* 03. SPONSOR DIRECTORY — "EXPLORE THE ECOSYSTEM" */}
      <section
        aria-labelledby="directory-heading"
        className="py-14 border-b border-ink-line"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h2
            id="directory-heading"
            className="font-mono text-xs uppercase tracking-widest text-ink-muted"
          >
            02 // EXPLORE THE ECOSYSTEM — PARTNER DIRECTORY
          </h2>
          <span className="font-mono text-xs text-ink-muted uppercase">
            HOVER OR CLICK TO LOCATE IN EXHIBITION
          </span>
        </div>

        <div className="border-t border-ink-line">
          {DIRECTORY.map((item) => (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHighlightedId(item.id)}
              onMouseLeave={() => setHighlightedId(null)}
              onClick={() => scrollToPartner(item.id)}
              className="w-full text-left flex items-center justify-between py-3.5 border-b border-ink-line hover:bg-lime/25 px-3 transition-colors duration-150"
            >
              <span className="font-display text-lg sm:text-xl font-semibold text-ink">
                {item.name}
              </span>
              <span className="font-mono text-xs text-ink-muted uppercase">
                LOCATE IN EXHIBITION ↑
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 04. CLOSING SECTION — "BECOME PART OF THE STORY" */}
      <section aria-labelledby="sponsors-closing-heading" className="py-16">
        <div className="border border-ink bg-paper p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              BECOME PART OF THE STORY
            </span>
            <h2
              id="sponsors-closing-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-tight"
            >
              THE NEXT BIG IDEA COULD START WITH YOU.
            </h2>
            <p className="font-body text-base sm:text-lg text-ink-muted">
              Let&apos;s build something worth remembering.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/contact"
              className="btn-water btn-water-ink group inline-flex items-center gap-3 bg-lime text-ink-solid border border-ink px-7 py-4 rounded-[3px] font-display text-base font-bold uppercase tracking-wider hover:-translate-y-0.5"
            >
              <span>BECOME A PARTNER</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
