"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { motion, useScroll, useTransform } from "framer-motion";
import { Target, Gem, Eye, Network as NetworkIcon } from "lucide-react";

const PILLARS = [
  {
    index: "01",
    tag: "PURPOSE",
    title: "Mission",
    description:
      "Empower students to learn, experiment, and grow together through peer-led engineering and design.",
    accent: "bg-lime",
    icon: Target,
  },
  {
    index: "02",
    tag: "ETHOS",
    title: "Values",
    description:
      "Guided by openness, shared curiosity, and purposeful craft across every workshop and hackathon.",
    accent: "bg-coral",
    icon: Gem,
  },
  {
    index: "03",
    tag: "HORIZON",
    title: "Vision",
    description:
      "Build impactful student-led projects and accelerate interdisciplinary collaboration on campus.",
    accent: "bg-violet",
    icon: Eye,
  },
  {
    index: "04",
    tag: "ECOSYSTEM",
    title: "Network",
    description:
      "Connect developers, designers, and mentors to build lasting bridges beyond college walls.",
    accent: "bg-aqua",
    icon: NetworkIcon,
  },
];

const GALLERY_TOP = [
  { src: "/gallery/2.png", label: "LENS // 01", caption: "TSEC Workshop Lab" },
  { src: "/gallery/3.png", label: "LENS // 02", caption: "Hands-on Session" },
  { src: "/gallery/4.png", label: "LENS // 03", caption: "Team Collaboration" },
  { src: "/gallery/5.png", label: "LENS // 04", caption: "Speaker Spotlight" },
  { src: "/gallery/6.png", label: "LENS // 05", caption: "Hackathon Sprint" },
  { src: "/gallery/7.png", label: "LENS // 06", caption: "Campus Community" },
];

const GALLERY_BOTTOM = [
  { src: "/gallery/11.png", label: "LENS // 07", caption: "Design Critique" },
  { src: "/gallery/14.jpg", label: "LENS // 08", caption: "Demo Day" },
  { src: "/gallery/15.jpg", label: "LENS // 09", caption: "Build Together" },
  { src: "/gallery/16.jpg", label: "LENS // 10", caption: "Study Jam" },
  { src: "/gallery/17.jpg", label: "LENS // 11", caption: "Developer Circle" },
  { src: "/gallery/18.jpg", label: "LENS // 12", caption: "GDG TSEC Moments" },
];

const FAQS = [
  {
    id: "Q.01",
    accent: "bg-lime",
    question: "What is GDG TSEC?",
    answer:
      "GDG TSEC is the Google Developer Groups chapter at Thadomal Shahani Engineering College. We're a community of passionate developers, designers, and tech enthusiasts who come together to learn, build, and grow with Google's latest technologies.",
  },
  {
    id: "Q.02",
    accent: "bg-coral",
    question: "Who can join GDG TSEC?",
    answer:
      "GDG TSEC is open to all students and tech enthusiasts of TSEC regardless of their experience level. Whether you're a beginner just starting your coding journey or an experienced developer, you're welcome to join our community.",
  },
  {
    id: "Q.03",
    accent: "bg-amber",
    question: "What kind of events do we organize?",
    answer:
      "We organize a variety of events including technical workshops, hackathons, speaker sessions, study jams, and networking events covering Android, Web Development, Cloud, AI/ML, and UI/UX design.",
  },
  {
    id: "Q.04",
    accent: "bg-aqua",
    question: "Do I need to pay to join GDG TSEC?",
    answer:
      "No, joining GDG TSEC is completely free! All our events and workshops are free of cost because we believe in making technology education accessible to everyone.",
  },
];

export default function HomePage() {
  const [counters, setCounters] = useState({
    members: 0,
    events: 0,
    domains: 0,
  });
  const [openFaq, setOpenFaq] = useState(0);

  const motifStageRef = useRef(null);
  const aboutRef = useRef(null);

  // Subtle counter reveal on mount
  useEffect(() => {
    const targets = { members: 200, events: 50, domains: 5 };
    const start = performance.now();
    const duration = 900;
    let rafId;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounters({
        members: Math.round(targets.members * eased),
        events: Math.round(targets.events * eased),
        domains: Math.max(1, Math.round(targets.domains * eased)),
      });
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Pointer parallax on the modular sculpture in the Hero
  useEffect(() => {
    const stage = motifStageRef.current;
    if (!stage) return;
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const layers = stage.querySelectorAll(".motif-float");
    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      layers.forEach((layer) => {
        const speed = Number(layer.getAttribute("data-speed") || 12);
        layer.style.transform = `translate3d(${(relX * speed).toFixed(1)}px, ${(
          relY * speed
        ).toFixed(1)}px, 0)`;
      });
    };
    const onLeave = () => {
      layers.forEach((layer) => {
        layer.style.transform = "translate3d(0px, 0px, 0)";
      });
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Scroll parallax for About columns
  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const colOddY = useTransform(aboutProgress, [0, 1], [24, -24]);
  const colEvenY = useTransform(aboutProgress, [0, 1], [-18, 22]);

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />

      <div className="w-full overflow-x-clip text-ink">
        {/* 01. EXPERIMENTAL EDITORIAL HERO */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-8 border-b border-ink-line"
        >
          {/* Top Technical Coordinate Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-7 sm:mb-9">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-ink-muted">
              GOOGLE DEVELOPER GROUPS · THADOMAL SHAHANI ENGINEERING COLLEGE
            </span>
            <div className="flex items-center gap-4 sm:gap-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-ink-muted">
              <span className="hidden sm:inline">EXP.01 // DIGITAL PLAYGROUND</span>
              <span className="text-ink font-medium">
                19.0644° N, 72.8358° E
              </span>
            </div>
          </div>

          <div className="relative grid grid-cols-12 gap-x-4 sm:gap-x-6 items-start py-1">
            {/* Left Vertical Margin Annotation */}
            <div className="hidden md:flex col-span-1 flex-col items-start justify-between h-full pt-3">
              <span className="vertical-label font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                BUILT BY STUDENTS · DRIVEN BY CURIOSITY
              </span>
              <span
                className="font-mono text-[11px] text-ink-muted mt-16"
                aria-hidden="true"
              >
                + 01
              </span>
            </div>

            {/* Central & Overlapping Composition */}
            <div className="col-span-12 md:col-span-11 relative">
              {/* Oversized Asymmetric Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20"
              >
                <h1
                  id="hero-heading"
                  className="font-display text-ink tracking-[-0.035em] leading-[0.94]"
                >
                  <span className="block text-5xl sm:text-7xl lg:text-[94px] font-semibold">
                    Where
                  </span>
                  <span className="block text-5xl sm:text-7xl lg:text-[102px] font-bold">
                    curiosity
                  </span>
                  <span className="flex flex-wrap items-baseline gap-3 sm:gap-6 md:pl-16 lg:pl-28 mt-1.5">
                    <span className="text-4xl sm:text-6xl lg:text-[82px] font-normal text-ink-muted">
                      becomes
                    </span>
                    <span className="relative inline-block text-5xl sm:text-7xl lg:text-[100px] font-bold bg-lime text-ink-solid px-3 sm:px-4 py-1 border border-ink">
                      creation.
                    </span>
                  </span>
                </h1>
              </motion.div>

              {/* Lower Copy + Overlapping Workshop Crop + Interactive Modular Sculpture */}
              <div
                ref={motifStageRef}
                id="tsec-motif-stage"
                className="relative z-10 mt-6 lg:-mt-10 grid grid-cols-1 lg:grid-cols-11 gap-8 lg:gap-6 items-end pt-2"
              >
                {/* Left Editorial Copy + CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="lg:col-span-5 flex flex-col gap-6 pb-2"
                >
                  <p className="font-body text-base sm:text-[18px] leading-[1.55] text-ink-muted max-w-md">
                    A community of developers, designers and innovators learning
                    together, building meaningful projects and exploring
                    what&apos;s next in technology.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#about"
                      className="btn-water btn-water-ink group inline-flex items-center gap-2.5 bg-lime text-ink-solid border border-ink px-5 sm:px-6 py-3 rounded-[3px] font-body text-[15px] font-semibold hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span>Explore our community</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </a>

                    <Link
                      href="/teams"
                      className="btn-water btn-water-lime inline-flex items-center gap-2 bg-paper text-ink border border-ink px-5 sm:px-6 py-3 rounded-[3px] font-body text-[15px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <span>Meet the team</span>
                    </Link>
                  </div>
                </motion.div>

                {/* Right Overlapping Candid Workshop Photo & Reusable Modular Sculpture */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.18,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="lg:col-span-6 relative flex items-end justify-start sm:justify-end min-h-[240px] sm:min-h-[260px]"
                >
                  {/* Candid Campus Workshop Cutout */}
                  <div className="relative w-full max-w-[340px] h-[215px] sm:h-[230px] border border-ink bg-paper-deep overflow-hidden sm:mr-24">
                    <img
                      src="/gallery/2.png"
                      alt="GDG TSEC students collaborating at a campus workshop"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 bg-paper border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                      TSEC // LAB
                    </span>
                  </div>

                  {/* Signature GDG TSEC Modular Sculpture */}
                  <div
                    className="hidden sm:block absolute right-0 -top-20 lg:-top-24 w-[240px] h-[240px] lg:w-[270px] lg:h-[270px] pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 280 280"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full"
                    >
                      <line
                        x1="140"
                        y1="8"
                        x2="140"
                        y2="272"
                        stroke="var(--theme-ink)"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                        opacity="0.35"
                      />
                      <line
                        x1="8"
                        y1="140"
                        x2="272"
                        y2="140"
                        stroke="var(--theme-ink)"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                        opacity="0.35"
                      />

                      {/* 1. Electric Lime Notched Quarter-Arch (Exploration) */}
                      <g
                        className="motif-float transition-transform duration-300 ease-out"
                        data-speed="14"
                      >
                        <path
                          d="M40 140C40 84.77 84.77 40 140 40V110C123.43 110 110 123.43 110 140H40Z"
                          fill="#C6F36B"
                          stroke="var(--theme-border-ink)"
                          strokeWidth="1.5"
                        />
                      </g>

                      {/* 2. Coral Cantilevered Diagonal Bridge (Creation) */}
                      <g
                        className="motif-float transition-transform duration-300 ease-out"
                        data-speed="-16"
                      >
                        <rect
                          x="116"
                          y="74"
                          width="124"
                          height="52"
                          rx="4"
                          transform="rotate(-14 116 74)"
                          fill="#FF735C"
                          stroke="var(--theme-border-ink)"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="152"
                          cy="92"
                          r="7"
                          fill="var(--theme-paper)"
                          stroke="var(--theme-border-ink)"
                          strokeWidth="1.5"
                        />
                      </g>

                      {/* 3. Digital Violet Stepped Prism (Technology) */}
                      <g
                        className="motif-float transition-transform duration-300 ease-out"
                        data-speed="18"
                      >
                        <polygon
                          points="140,140 228,140 228,196 184,196 184,238 140,238"
                          fill="#8274EA"
                          stroke="var(--theme-border-ink)"
                          strokeWidth="1.5"
                        />
                      </g>

                      {/* 4. Aqua Orbiting Node (Community) */}
                      <g
                        className="motif-float transition-transform duration-300 ease-out"
                        data-speed="-10"
                      >
                        <circle
                          cx="88"
                          cy="204"
                          r="34"
                          fill="#68D5D0"
                          stroke="var(--theme-border-ink)"
                          strokeWidth="1.5"
                        />
                        <circle cx="88" cy="204" r="6" fill="#171717" />
                      </g>

                      <path
                        d="M152 92L88 204"
                        stroke="var(--theme-ink)"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom Editorial Metrics Strip */}
          <div className="border-t border-ink-line pt-5 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div
              className="flex flex-wrap items-center gap-6 sm:gap-10"
              aria-label="Community statistics"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl sm:text-[36px] font-bold tracking-tight text-ink tabular-nums">
                  {counters.members}+
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  MEMBERS
                </span>
              </div>
              <div className="hidden sm:block h-6 w-px bg-ink-line" aria-hidden="true" />
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl sm:text-[36px] font-bold tracking-tight text-ink tabular-nums">
                  {counters.events}+
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  EVENTS
                </span>
              </div>
              <div className="hidden sm:block h-6 w-px bg-ink-line" aria-hidden="true" />
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl sm:text-[36px] font-bold tracking-tight text-ink tabular-nums">
                  {counters.domains}+
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                  DOMAINS
                </span>
              </div>
            </div>

            <a
              href="#about"
              className="group inline-flex items-center gap-3 w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-muted group-hover:text-ink transition-colors duration-150">
                02 / ABOUT THE CHAPTER
              </span>
              <span
                className="inline-flex items-center justify-center w-8 h-8 border border-ink rounded-[3px] bg-paper group-hover:bg-lime group-hover:text-ink-solid transition-colors duration-150 font-mono text-sm"
                aria-hidden="true"
              >
                ↓
              </span>
            </a>
          </div>
        </section>

        {/* 02. ABOUT THE CHAPTER — SWISS EDITORIAL PILLARS WITH SCROLL PARALLAX */}
        <section
          id="about"
          ref={aboutRef}
          aria-labelledby="about-heading"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              02 // ABOUT THE CHAPTER
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              LEARN · BUILD · NETWORK
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <h2
                id="about-heading"
                className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-[0.98]"
              >
                What is{" "}
                <span className="inline-block bg-paper-deep border border-ink px-3 py-0.5">
                  <span className="text-google-blue">G</span>
                  <span className="text-google-yellow">D</span>
                  <span className="text-google-red">G</span>
                </span>{" "}
                TSEC?
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-base sm:text-lg text-ink-muted leading-relaxed">
                We are a community of passionate developers, designers, and tech
                enthusiasts building together under the Google Developer Groups
                banner at Thadomal Shahani Engineering College.
              </p>
            </div>
          </div>

          {/* 3-Band Learn / Build / Network Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-ink bg-paper mb-14 divide-y md:divide-y-0 md:divide-x divide-ink">
            {[
              {
                num: "A / 01",
                title: "Learn",
                copy: "Master cutting-edge technologies with hands-on workshops, cloud study jams, and speaker-led sessions.",
                dot: "bg-google-blue",
              },
              {
                num: "B / 02",
                title: "Build",
                copy: "Turn ideas into working software, ship hackathon prototypes, and contribute to open-source initiatives.",
                dot: "bg-google-red",
              },
              {
                num: "C / 03",
                title: "Network",
                copy: "Collaborate with curious peers, alumni builders, and industry engineers across Mumbai's tech ecosystem.",
                dot: "bg-google-green",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 sm:p-8 flex flex-col justify-between gap-4 hover:bg-paper-deep transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-muted">
                    {item.num}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full border border-ink ${item.dot}`}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-ink-muted leading-relaxed">
                    {item.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Staggered Parallax Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const yOffset = idx % 2 === 0 ? colOddY : colEvenY;
              return (
                <motion.article
                  key={pillar.title}
                  style={{ y: yOffset }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="border border-ink bg-paper p-6 flex flex-col justify-between gap-8 will-change-transform"
                >
                  <div className="flex items-center justify-between border-b border-ink-line pb-3">
                    <span className="font-mono text-xs text-ink-muted">
                      {pillar.index} // {pillar.tag}
                    </span>
                    <span
                      className={`w-8 h-8 border border-ink flex items-center justify-center ${pillar.accent}`}
                    >
                      <Icon className="w-4 h-4 text-ink-solid" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm text-ink-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* 03. THE GDG LENS — DUAL-ROW INFINITE MARQUEE WITH HOVER PAUSE & SCALE */}
        <section
          aria-labelledby="lens-heading"
          className="py-16 sm:py-24 border-b border-ink-line overflow-hidden"
        >
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-8">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                03 // THE GDG LENS
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-ink">
                INFINITE GALLERY · HOVER TO INSPECT
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2
                id="lens-heading"
                className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-none"
              >
                Through the{" "}
                <span className="bg-coral text-ink-solid border border-ink px-3 py-0.5 inline-block">
                  Lens.
                </span>
              </h2>
              <p className="font-body text-base sm:text-lg text-ink-muted max-w-md">
                Glimpses of workshops, late-night hackathon builds, and moments
                that shape our campus community.
              </p>
            </div>
          </div>

          {/* Row 1: Right -> Left infinite marquee, pauses on row hover */}
          <div className="lens-row overflow-hidden py-3 mb-2">
            <div className="lens-track-left flex w-max gap-5 pr-5 will-change-transform">
              {[...GALLERY_TOP, ...GALLERY_TOP].map((item, idx) => (
                <div
                  key={`top-${item.label}-${idx}`}
                  className="w-[260px] sm:w-[340px] shrink-0 border border-ink bg-paper p-2 group relative transition-transform duration-300 ease-out hover:scale-[1.06] hover:z-20 hover:shadow-[6px_6px_0px_var(--theme-shadow-hard)]"
                >
                  <div className="w-full aspect-[16/10] overflow-hidden border border-ink-line bg-paper-deep">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-2 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                    <span>{item.label}</span>
                    <span className="text-ink group-hover:bg-lime group-hover:text-ink-solid px-1 transition-colors">
                      {item.caption}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Left -> Right infinite marquee, pauses on row hover */}
          <div className="lens-row overflow-hidden py-3">
            <div className="lens-track-right flex w-max gap-5 pr-5 will-change-transform">
              {[...GALLERY_BOTTOM, ...GALLERY_BOTTOM].map((item, idx) => (
                <div
                  key={`bot-${item.label}-${idx}`}
                  className="w-[260px] sm:w-[340px] shrink-0 border border-ink bg-paper p-2 group relative transition-transform duration-300 ease-out hover:scale-[1.06] hover:z-20 hover:shadow-[6px_6px_0px_var(--theme-shadow-hard)]"
                >
                  <div className="w-full aspect-[16/10] overflow-hidden border border-ink-line bg-paper-deep">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="pt-2 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                    <span>{item.label}</span>
                    <span className="text-ink group-hover:bg-lime group-hover:text-ink-solid px-1 transition-colors">
                      {item.caption}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. FAQ & CLOSING EDITORIAL CALLOUT */}
        <section
          aria-labelledby="faq-heading"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              04 // FREQUENTLY ASKED QUESTIONS
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              GOT QUESTIONS? WE&apos;VE GOT ANSWERS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <h2
                id="faq-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink leading-tight mb-4"
              >
                Frequently Asked{" "}
                <span className="bg-lime text-ink-solid border border-ink px-2 py-0.5 inline-block">
                  Questions
                </span>
              </h2>
              <p className="font-body text-base text-ink-muted leading-relaxed mb-8">
                Everything you need to know about joining GDG TSEC, attending
                workshops, and building with us on campus.
              </p>

              {/* Dark Obsidian Closing CTA Box */}
              <div className="bg-obsidian text-paper-solid border border-ink p-6 sm:p-8 flex flex-col gap-5">
                <span className="font-mono text-xs uppercase tracking-widest text-lime">
                  STILL HAVE QUESTIONS?
                </span>
                <p className="font-display text-2xl font-bold leading-snug">
                  Reach out directly or become part of the official chapter.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="btn-water btn-water-paper inline-flex items-center gap-2 bg-lime text-ink-solid border border-lime px-5 py-2.5 rounded-[3px] font-mono text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Contact Us</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <a
                    href="https://gdg.community.dev/gdg-on-campus-thadomal-shahani-engineering-college-mumbai-india/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-water btn-water-lime inline-flex items-center gap-2 border border-paper-solid/40 text-paper-solid px-5 py-2.5 rounded-[3px] font-mono text-xs uppercase tracking-wider hover:border-lime"
                  >
                    <span>Join Community</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-ink">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.id} className="border-b border-ink">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left py-6 px-3 flex items-center justify-between gap-4 hover:bg-paper-deep transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-xs font-semibold px-2 py-0.5 border border-ink text-ink-solid ${faq.accent}`}
                        >
                          {faq.id}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                          {faq.question}
                        </h3>
                      </div>
                      <span
                        className="w-8 h-8 shrink-0 border border-ink bg-paper flex items-center justify-center font-mono text-lg text-ink transition-transform duration-200"
                        style={{
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                        }}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-3 pb-6 pt-1 font-body text-base text-ink-muted leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
