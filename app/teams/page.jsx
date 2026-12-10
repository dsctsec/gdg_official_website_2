"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const TEAM_MEMBERS = [
  {
    name: "Ayush Kunder",
    title: "LEAD",
    dept: "Chapter Leadership",
    cover: "/teams/Ayush_Kunder_Lead.jpg",
    linkedin: "https://www.linkedin.com/in/ayushkunder/",
    github: "https://github.com/ayush216310",
    bio: "Leading the GDG TSEC student developer community at Thadomal Shahani Engineering College.",
  },
  {
    name: "Dev Patel",
    title: "CLOUD HEAD",
    dept: "Technical & Cloud",
    cover: "/teams/Dev_Patel_Cloud_Head.JPG",
    linkedin: "https://www.linkedin.com/in/dev-patel-89250b353/",
    github: "https://github.com/Dev-Patel23",
    bio: "Cloud study jams, distributed systems, and hands-on engineering workshops.",
  },
  {
    name: "Anish Dharnidhar",
    title: "TECH HEAD",
    dept: "Technical & Cloud",
    cover: "/teams/Anish_Dharnidhar.jpg",
    linkedin: "https://www.linkedin.com/in/anish-dharnidhar/",
    github: "https://github.com/Anish9320",
    bio: "Architecting web platforms, hackathons, and technical sessions across GDG TSEC.",
  },
  {
    name: "Devansh Mantri",
    title: "DESIGN HEAD",
    dept: "Design",
    cover: "/teams/Devansh_Mantri1.jpeg",
    linkedin: "https://www.linkedin.com/in/devansh-mantri-9b285828b",
    github: "https://github.com/Dave-Ackerman",
    bio: "Directing visual identity, UI/UX craft, and creative storytelling across GDG TSEC.",
  },
  {
    name: "Aarjav Jain",
    title: "EDITORIAL HEAD",
    dept: "Editorial",
    cover: "/teams/Aarjav_Editorial_Head.jpeg",
    linkedin: "https://www.linkedin.com/in/aarjav-jain-b4b909264",
    github: "https://github.com/Aarjav05",
    bio: "Leading editorial direction, community publications, and event narratives.",
  },
  {
    name: "Aditya Rajpal",
    title: "OPERATION HEAD",
    dept: "Operations",
    cover: "/teams/Aditya_Rajpal_Operations_head.JPG",
    linkedin: "https://www.linkedin.com/in/aditya-rajpal-atg77/",
    github: "https://github.com/Adityaaa77/",
    bio: "Orchestrating event logistics, campus execution, and seamless community operations.",
  },
  {
    name: "Rishabh Jain",
    title: "TECH SCOM",
    dept: "Technical & Cloud",
    cover: "/teams/Rishabh_Jain_SCOM_Tech.jpg",
    linkedin: "https://www.linkedin.com/in/rishabhjain610",
    github: "https://github.com/Rishabhjain610",
    bio: "Senior Committee member driving full-stack builds and hackathon tooling.",
  },
  {
    name: "Yashas Vaddi",
    title: "TECH SCOM",
    dept: "Technical & Cloud",
    cover: "/teams/Yashas_vaddi_SCOM.png",
    linkedin: "https://www.linkedin.com/in/yashasvaddi/",
    github: "https://github.com/Yashasvaddi",
    bio: "Senior Committee member building technical workshops and developer experiences.",
  },
  {
    name: "Bhoomi Sakhrani",
    title: "TECH JCOM",
    dept: "Technical & Cloud",
    cover: "/teams/BhoomiSakhrani_Tech_JCOM.JPG",
    linkedin: "https://www.linkedin.com/in/bhoomi-sakhrani/",
    github: "https://github.com/itzBhoomi",
    bio: "Junior Committee developer collaborating on campus projects and web builds.",
  },
  {
    name: "Hammad Shaikh",
    title: "TECH JCOM",
    dept: "Technical & Cloud",
    cover: "/teams/Hammad_Shaikh_JCOM_Tech.JPG",
    linkedin: "https://www.linkedin.com/in/hammad-shaikh047/",
    github: "https://github.com/HammadShaikh-051",
    bio: "Junior Committee developer supporting technical sprints and interactive demos.",
  },
  {
    name: "Aarya Patil",
    title: "EDITORIAL SCOM",
    dept: "Editorial",
    cover: "/teams/Aarya_Patil_Editorial_SCOM.PNG",
    linkedin: "https://www.linkedin.com/in/aarya-patil-526762335/",
    github: "https://github.com/AaryaPatil-24",
    bio: "Senior Editorial member crafting stories, documentation, and speaker features.",
  },
  {
    name: "Achal Verma",
    title: "EDITORIAL JCOM",
    dept: "Editorial",
    cover: "/teams/Achal_Verma_JCOM_EDITORIAL.jpg",
    linkedin:
      "https://www.linkedin.com/in/achal-v-020b1a31b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    github: "https://github.com/4chlError",
    bio: "Junior Editorial writer capturing campus innovation and event recaps.",
  },
  {
    name: "Rachit Sikchi",
    title: "EDITORIAL JCOM",
    dept: "Editorial",
    cover: "/teams/Rachit_Sikchi_JCOM_Editorial.jpg",
    linkedin: "https://www.linkedin.com/in/rachit-sikchi-ba709a356/",
    github: "https://github.com/Robot207",
    bio: "Junior Editorial contributor focused on content strategy and technical storytelling.",
  },
  {
    name: "Gunjan Shambwani",
    title: "DESIGN SCOM",
    dept: "Design",
    cover: "/teams/GUNJAN_SHAMBWANI_SCOM_DESIGN.jpg",
    linkedin: "https://www.linkedin.com/in/gunjan-shambwani-32457a340/",
    github: "https://github.com/gunjan555",
    bio: "Senior Design member shaping visual campaigns, posters, and interface systems.",
  },
  {
    name: "Shreeya Satav",
    title: "DESIGN JCOM",
    dept: "Design",
    cover: "/teams/Shreeya_Satav_JCOM_DESIGN.jpg",
    linkedin: "https://www.linkedin.com/in/shreeya-satav-7a1226379/",
    github: "https://github.com/ShreeyaSS7",
    bio: "Junior Design member exploring UI/UX systems and visual storytelling.",
  },
  {
    name: "Shriya Rane",
    title: "DESIGN JCOM",
    dept: "Design",
    cover: "/teams/Shriya_Rane_JCOM_DESIGN.jpg",
    linkedin: "https://www.linkedin.com/in/shriya-rane-27236030b/",
    github: "https://github.com/account4monazite",
    bio: "Junior Design member crafting brand graphics and event visual identities.",
  },
  {
    name: "Darshil Rathod",
    title: "OPERATION SCOM",
    dept: "Operations",
    cover: "/teams/DarshilRathod_Scom_operations.jpg",
    linkedin: "https://in.linkedin.com/in/darshil-rathod-47a417384",
    github: "https://github.com/darshilrathod95-rgb",
    bio: "Senior Operations coordinator managing event logistics and partner execution.",
  },
  {
    name: "Ved Dange",
    title: "OPERATION SCOM",
    dept: "Operations",
    cover: "/teams/VED_DANGE_SCOM.JPG",
    linkedin: "https://www.linkedin.com/in/veddange/",
    github: "https://github.com/ved1006",
    bio: "Senior Operations member coordinating venues, schedules, and campus outreach.",
  },
  {
    name: "Riya Ratnani",
    title: "OPERATION JCOM",
    dept: "Operations",
    cover: "/teams/Riya_Ratnani_operations_JCOM.jpg",
    linkedin: "https://www.linkedin.com/in/riya-ratnani-b45163326/",
    github: "https://github.com/riyaahhh",
    bio: "Junior Operations member keeping workshops and hackathons running smoothly.",
  },
  {
    name: "Shreya Khandelwal",
    title: "OPERATION JCOM",
    dept: "Operations",
    cover: "/teams/Shreya_Khandelwal.jpeg",
    linkedin: "https://www.linkedin.com/in/shreya-khandelwal-7a419b347/",
    github: "https://github.com/shreya18633",
    bio: "Junior Operations member supporting participant coordination and hospitality.",
  },
  {
    name: "Vinayak Kumar Singh",
    title: "OPERATION JCOM",
    dept: "Operations",
    cover: "/teams/Vinayak_operations_JCOM.JPG",
    linkedin: "https://www.linkedin.com/in/vinu-lucifer-1a0250384/",
    github: "https://github.com/VinuLucifer",
    bio: "Junior Operations member powering stage setup, scheduling, and event flow.",
  },
];

const findMember = (name) => TEAM_MEMBERS.find((m) => m.name === name);

export default function TeamsPage() {
  const [selected, setSelected] = useState(null);
  const heroCollageRef = useRef(null);

  const { scrollYProgress: collageProgress } = useScroll({
    target: heroCollageRef,
    offset: ["start end", "end start"],
  });
  const colSlowY = useTransform(collageProgress, [0, 1], [18, -18]);
  const colFastY = useTransform(collageProgress, [0, 1], [-18, 22]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const lead = findMember("Ayush Kunder");
  const cloudHead = findMember("Dev Patel");
  const techHead = findMember("Anish Dharnidhar");
  const designHead = findMember("Devansh Mantri");
  const editorialHead = findMember("Aarjav Jain");
  const opsHead = findMember("Aditya Rajpal");

  const techTeam = [
    findMember("Rishabh Jain"),
    findMember("Yashas Vaddi"),
    findMember("Bhoomi Sakhrani"),
    findMember("Hammad Shaikh"),
  ];
  const editorialTeam = [
    findMember("Aarya Patil"),
    findMember("Achal Verma"),
    findMember("Rachit Sikchi"),
  ];
  const designTeam = [
    findMember("Gunjan Shambwani"),
    findMember("Shreeya Satav"),
    findMember("Shriya Rane"),
  ];
  const opsTeam = [
    findMember("Darshil Rathod"),
    findMember("Ved Dange"),
    findMember("Riya Ratnani"),
    findMember("Shreya Khandelwal"),
    findMember("Vinayak Kumar Singh"),
  ];

  return (
    <>
      <Script
        id="team-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "GDG TSEC",
            member: TEAM_MEMBERS.map((m) => ({
              "@type": "Person",
              name: m.name,
              jobTitle: m.title,
              sameAs: [m.linkedin, m.github].filter(Boolean),
            })),
          }),
        }}
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 text-ink overflow-x-clip">
        {/* 01. HERO — "THE PEOPLE COME INTO FOCUS" */}
        <section
          aria-labelledby="teams-hero-heading"
          className="pt-8 sm:pt-10 pb-16 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-3 mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              GDG TSEC / THE PEOPLE BEHIND THE COMMUNITY
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              EXHIBITION 02 // 21 COMMITTEE MEMBERS
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left: Vertical Label + Oversized Editorial Headline */}
            <div className="lg:col-span-6 flex gap-4 sm:gap-6">
              <div className="hidden sm:block pt-2 shrink-0">
                <span className="vertical-label font-mono text-xs uppercase tracking-widest text-ink-muted">
                  THE GDG TSEC COMMITTEE
                </span>
              </div>

              <div className="flex flex-col gap-6">
                <motion.h1
                  id="teams-hero-heading"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-ink tracking-tight leading-none"
                >
                  <span className="block text-5xl sm:text-7xl font-bold">
                    Different
                  </span>
                  <span className="block text-5xl sm:text-7xl font-bold mt-1">
                    minds.
                  </span>
                  <span className="flex flex-wrap items-baseline gap-3 sm:gap-4 mt-2">
                    <span className="inline-block text-5xl sm:text-7xl font-bold bg-lime text-ink-solid px-3 py-1 border border-ink">
                      One
                    </span>
                    <span className="text-4xl sm:text-6xl font-normal text-ink-muted">
                      community.
                    </span>
                  </span>
                </motion.h1>

                <p className="font-body text-base sm:text-lg leading-relaxed text-ink-muted max-w-md pt-1">
                  Behind every idea, event and experiment is a team of people
                  who bring it to life.
                </p>

                {/* Chapter Lead Featured Callout */}
                <div className="mt-2 border-t border-ink-line pt-5 flex items-center justify-between gap-4 max-w-md">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
                      CHAPTER LEADERSHIP
                    </span>
                    <span className="font-display text-xl font-semibold text-ink">
                      {lead.name}
                    </span>
                    <span className="font-mono text-xs text-ink-muted block">
                      {lead.title} · GDG TSEC
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(lead)}
                    className="btn-water btn-water-lime inline-flex items-center gap-1.5 border border-ink bg-paper px-3.5 py-2 rounded-[3px] font-mono text-xs uppercase tracking-wider text-ink"
                  >
                    <span>Profile</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Overlapping Parallax Portrait Composition */}
            <div
              ref={heroCollageRef}
              className="lg:col-span-6 relative grid grid-cols-2 gap-4 sm:gap-5 pt-2"
            >
              {/* Subtle geometric backing blocks */}
              <div
                className="hidden sm:block absolute -right-3 -top-3 w-44 h-44 bg-paper-deep border border-ink-line -z-10"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block absolute -left-3 -bottom-3 w-24 h-24 bg-coral border border-ink -z-10"
                aria-hidden="true"
              />

              <motion.div style={{ y: colSlowY }} className="space-y-4">
                {[
                  { member: lead, dot: "bg-lime" },
                  { member: designHead, dot: "bg-violet" },
                ].map(({ member, dot }) => (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() => setSelected(member)}
                    className="member-frame w-full text-left border border-ink bg-paper p-2 hover:bg-paper-deep transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <div className="w-full aspect-[4/5] bg-paper-deep border border-ink-line overflow-hidden relative">
                      <img
                        src={member.cover}
                        alt={member.name}
                        className="member-img w-full h-full object-cover object-top"
                      />
                      <span
                        className={`absolute top-2 right-2 w-3 h-3 ${dot} border border-ink`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="pt-2.5 flex items-baseline justify-between gap-2">
                      <span className="font-display text-sm sm:text-base font-semibold text-ink truncate">
                        {member.name}
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs text-ink-muted shrink-0">
                        {member.title}
                      </span>
                    </div>
                  </button>
                ))}
              </motion.div>

              <motion.div
                style={{ y: colFastY }}
                className="space-y-4 pt-6 sm:pt-10"
              >
                {[
                  { member: cloudHead, dot: "bg-aqua" },
                  { member: editorialHead, dot: "bg-coral" },
                ].map(({ member, dot }) => (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() => setSelected(member)}
                    className="member-frame w-full text-left border border-ink bg-paper p-2 hover:bg-paper-deep transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                  >
                    <div className="w-full aspect-[4/5] bg-paper-deep border border-ink-line overflow-hidden relative">
                      <img
                        src={member.cover}
                        alt={member.name}
                        className="member-img w-full h-full object-cover object-top"
                      />
                      <span
                        className={`absolute top-2 right-2 w-3 h-3 ${dot} border border-ink`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="pt-2.5 flex items-baseline justify-between gap-2">
                      <span className="font-display text-sm sm:text-base font-semibold text-ink truncate">
                        {member.name}
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs text-ink-muted shrink-0">
                        {member.title}
                      </span>
                    </div>
                  </button>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 02. THE DEPARTMENT INDEX */}
        <section
          aria-labelledby="dept-index-heading"
          className="py-12 sm:py-14 border-b border-ink-line"
        >
          <div className="flex items-center justify-between mb-8">
            <h2
              id="dept-index-heading"
              className="font-mono text-xs uppercase tracking-widest text-ink-muted"
            >
              THE DEPARTMENT INDEX — SELECT TO EXPLORE
            </h2>
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              04 DEPARTMENTS
            </span>
          </div>

          <nav
            aria-label="Department Index"
            className="dept-index-list flex flex-col border-t border-ink-line"
          >
            {[
              {
                num: "01 /",
                href: "#dept-technical",
                name: "TECHNICAL & CLOUD",
                tagline: "Turning ideas into things that work.",
                color: "bg-lime",
                hover: "hover:bg-lime/30",
              },
              {
                num: "02 /",
                href: "#dept-editorial",
                name: "EDITORIAL",
                tagline: "Giving every idea a voice.",
                color: "bg-coral",
                hover: "hover:bg-coral/20",
              },
              {
                num: "03 /",
                href: "#dept-design",
                name: "DESIGN",
                tagline: "Making ideas impossible to ignore.",
                color: "bg-violet",
                hover: "hover:bg-violet/20",
              },
              {
                num: "04 /",
                href: "#dept-operations",
                name: "OPERATIONS",
                tagline: "Making every moving part work together.",
                color: "bg-amber",
                hover: "hover:bg-amber/25",
              },
            ].map((dept) => (
              <a
                key={dept.name}
                href={dept.href}
                className={`dept-index-row group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b border-ink-line ${dept.hover} px-3 transition-colors duration-150`}
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="font-mono text-xs sm:text-sm text-ink-muted group-hover:text-ink">
                    {dept.num}
                  </span>
                  <span className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                    {dept.name}
                  </span>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <span className="font-body text-sm sm:text-base text-ink-muted group-hover:text-ink">
                    {dept.tagline}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`w-4 h-4 ${dept.color} border border-ink inline-block`}
                      aria-hidden="true"
                    />
                    <span
                      className="font-mono text-lg text-ink transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </nav>
        </section>

        {/* DEPARTMENT 01: TECHNICAL & CLOUD (Lime #C6F36B) */}
        <section
          id="dept-technical"
          aria-labelledby="tech-heading"
          className="py-16 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block bg-lime border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid mb-3">
                01 / TECHNICAL &amp; CLOUD
              </span>
              <h2
                id="tech-heading"
                className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-none"
              >
                Turning ideas into
                <br />
                things that work.
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              SYS.01 // ENGINEERING &amp; CLOUD
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Heads Column */}
            <div className="lg:col-span-5 border border-ink bg-paper p-5 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-ink-line pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  DEPARTMENT HEADS
                </span>
                <span
                  className="w-3 h-3 bg-lime border border-ink"
                  aria-hidden="true"
                />
              </div>

              {[techHead, cloudHead].map((head, idx) => (
                <div
                  key={head.name}
                  className={`${
                    idx > 0 ? "border-t border-ink-line pt-5" : ""
                  } flex gap-4 items-start`}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(head)}
                    className="member-frame w-24 sm:w-28 aspect-[4/5] bg-paper-deep border border-ink overflow-hidden shrink-0"
                  >
                    <img
                      src={head.cover}
                      alt={head.name}
                      className="member-img w-full h-full object-cover object-top"
                    />
                  </button>
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-xs uppercase tracking-wider bg-lime text-ink-solid px-2 py-0.5 border border-ink w-fit">
                      {head.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(head)}
                      className="text-left font-display text-2xl font-bold text-ink hover:underline underline-offset-4"
                    >
                      {head.name}
                    </button>
                    <p className="font-body text-sm text-ink-muted">
                      {head.bio}
                    </p>
                    <div className="flex items-center gap-4 pt-1 font-mono text-xs text-ink">
                      <a
                        href={head.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-ink-muted"
                      >
                        LinkedIn ↗
                      </a>
                      <a
                        href={head.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-ink-muted"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Committee Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              {techTeam.map((member) => (
                <button
                  key={member.name}
                  type="button"
                  onClick={() => setSelected(member)}
                  className="member-frame text-left border border-ink bg-paper p-2.5 hover:bg-paper-deep transition-colors flex flex-col justify-between"
                >
                  <div className="w-full aspect-[4/5] bg-paper-deep border border-ink-line overflow-hidden">
                    <img
                      src={member.cover}
                      alt={member.name}
                      className="member-img w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-2">
                    <span className="font-display text-base font-semibold text-ink truncate">
                      {member.name}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted shrink-0">
                      {member.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* DEPARTMENT 02: EDITORIAL (Coral #FF735C) */}
        <section
          id="dept-editorial"
          aria-labelledby="editorial-heading"
          className="py-16 border-b border-ink-line"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <span className="inline-block bg-coral border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid mb-3">
                  02 / EDITORIAL DEPARTMENT
                </span>
                <h2
                  id="editorial-heading"
                  className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink"
                >
                  Giving every idea a voice.
                </h2>
                <p className="font-body text-base text-ink-muted max-w-lg mt-3">
                  Documenting campus innovation, technical storytelling, and the
                  human stories behind GDG TSEC.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                {editorialTeam.map((member) => (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() => setSelected(member)}
                    className="member-frame text-left border-t border-ink pt-3 group"
                  >
                    <div className="w-full aspect-[4/5] bg-paper-deep border border-ink overflow-hidden">
                      <img
                        src={member.cover}
                        alt={member.name}
                        className="member-img w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="pt-2.5 flex items-baseline justify-between gap-2">
                      <span className="font-display text-base font-semibold text-ink truncate">
                        {member.name}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted shrink-0">
                        {member.title.replace("EDITORIAL ", "")}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Editorial Head Feature */}
            <div className="lg:col-span-5 border border-ink bg-paper p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase tracking-widest bg-coral px-2 py-0.5 border border-ink text-ink-solid">
                  {editorialHead.title}
                </span>
                <span className="font-mono text-xs text-ink-muted">PUB.02</span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(editorialHead)}
                className="member-frame w-full max-w-[360px] mx-auto aspect-[4/5] bg-paper-deep border border-ink overflow-hidden mb-4 block"
              >
                <img
                  src={editorialHead.cover}
                  alt={editorialHead.name}
                  className="member-img w-full h-full object-cover object-top"
                />
              </button>
              <button
                type="button"
                onClick={() => setSelected(editorialHead)}
                className="font-display text-3xl font-bold text-ink hover:underline underline-offset-4 text-left"
              >
                {editorialHead.name}
              </button>
              <p className="font-body text-sm text-ink-muted mt-1">
                {editorialHead.bio}
              </p>
              <div className="flex items-center gap-4 pt-3 font-mono text-xs text-ink">
                <a
                  href={editorialHead.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ink-muted"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={editorialHead.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ink-muted"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DEPARTMENT 03: DESIGN (Digital Violet #8274EA) */}
        <section
          id="dept-design"
          aria-labelledby="design-heading"
          className="py-16 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-baseline gap-4 sm:gap-6">
              <span className="inline-block bg-violet border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid">
                03 / DESIGN
              </span>
              <h2
                id="design-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink"
              >
                Making ideas impossible to ignore.
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              VIS.03 // IDENTITY &amp; UX
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative p-3 sm:p-4">
              <div
                className="absolute left-0 top-0 w-32 h-32 sm:w-36 sm:h-36 bg-violet border border-ink"
                aria-hidden="true"
              />
              <div className="relative z-10 ml-5 mt-5 border border-ink bg-paper p-4">
                <button
                  type="button"
                  onClick={() => setSelected(designHead)}
                  className="member-frame w-full aspect-[4/5] bg-paper-deep border border-ink-line overflow-hidden mb-4 block"
                >
                  <img
                    src={designHead.cover}
                    alt={designHead.name}
                    className="member-img w-full h-full object-cover object-top"
                  />
                </button>
                <span className="font-mono text-xs uppercase tracking-wider bg-violet text-ink-solid px-2 py-0.5 border border-ink">
                  {designHead.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(designHead)}
                  className="block font-display text-3xl font-bold text-ink mt-2 hover:underline underline-offset-4 text-left"
                >
                  {designHead.name}
                </button>
                <div className="flex items-center gap-4 pt-2 font-mono text-xs text-ink">
                  <a
                    href={designHead.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-ink-muted"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={designHead.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-ink-muted"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
              {designTeam.map((member) => (
                <button
                  key={member.name}
                  type="button"
                  onClick={() => setSelected(member)}
                  className="member-frame text-left border border-ink bg-paper p-2.5 hover:bg-paper-deep transition-colors flex flex-col justify-between"
                >
                  <div className="w-full aspect-[4/5] bg-paper-deep border border-ink-line overflow-hidden">
                    <img
                      src={member.cover}
                      alt={member.name}
                      className="member-img w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-2">
                    <span className="font-display text-base font-semibold text-ink truncate">
                      {member.name}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted shrink-0">
                      {member.title.replace("DESIGN ", "")}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* DEPARTMENT 04: OPERATIONS (Warm Amber #F2C94C) */}
        <section
          id="dept-operations"
          aria-labelledby="operations-heading"
          className="py-16 border-b border-ink-line"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block bg-amber border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid mb-3">
                04 / OPERATIONS DEPARTMENT
              </span>
              <h2
                id="operations-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink"
              >
                Making every moving part work together.
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              OPS.04 // LOGISTICS &amp; EXECUTION
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-ink bg-paper">
            <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between gap-6 bg-paper-deep">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider bg-amber px-2 py-0.5 border border-ink text-ink-solid">
                  {opsHead.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(opsHead)}
                  className="member-frame w-full aspect-[4/5] bg-paper border border-ink overflow-hidden my-4 block"
                >
                  <img
                    src={opsHead.cover}
                    alt={opsHead.name}
                    className="member-img w-full h-full object-cover object-top"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(opsHead)}
                  className="font-display text-3xl font-bold text-ink hover:underline underline-offset-4 text-left"
                >
                  {opsHead.name}
                </button>
                <p className="font-body text-sm text-ink-muted mt-2">
                  {opsHead.bio}
                </p>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs text-ink">
                <a
                  href={opsHead.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ink-muted"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={opsHead.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ink-muted"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 sm:p-5 bg-paper">
              {opsTeam.map((member, idx) => (
                <button
                  key={member.name}
                  type="button"
                  onClick={() => setSelected(member)}
                  className="member-frame text-left border border-ink bg-paper p-3 hover:bg-amber/20 transition-colors duration-150 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-ink-muted block mb-2">
                      OP.0{idx + 1}
                    </span>
                    <div className="w-full aspect-[4/5] bg-paper-deep border border-ink-line overflow-hidden mb-3">
                      <img
                        src={member.cover}
                        alt={member.name}
                        className="member-img w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <div>
                    <span className="font-display text-base font-semibold text-ink block truncate">
                      {member.name}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {member.title}
                    </span>
                  </div>
                </button>
              ))}

              <div className="border border-dashed border-ink bg-paper-deep p-4 flex flex-col justify-between min-h-[200px]">
                <span className="font-mono text-xs text-ink-muted">
                  OP.06 // BACKBONE
                </span>
                <div>
                  <span className="inline-block bg-amber border border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-solid mb-2">
                    EXECUTION
                  </span>
                  <p className="font-display text-xl font-bold text-ink leading-snug">
                    Powering every campus event seamlessly.
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-muted">
                  GDG TSEC · OPS
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 04. PAGE ENDING — COMMUNITY STATEMENT */}
        <section aria-labelledby="ending-heading" className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                GDG TSEC // ONE COMMUNITY
              </span>
              <h2
                id="ending-heading"
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink leading-tight"
              >
                Great things happen when people build together.
              </h2>
              <p className="font-body text-base sm:text-lg text-ink-muted">
                Different perspectives. Different skills. One community.
              </p>
              <div className="pt-2">
                <Link
                  href="/events"
                  className="btn-water btn-water-ink group inline-flex items-center gap-2.5 bg-lime text-ink-solid border border-ink px-6 py-3 rounded-[3px] font-body text-base font-semibold hover:-translate-y-0.5"
                >
                  <span>Explore our events</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 border border-ink bg-paper p-3">
              <div className="w-full aspect-[16/10] overflow-hidden border border-ink-line">
                <img
                  src="/gallery/3.png"
                  alt="GDG TSEC committee members and students collaborating together"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2.5 flex items-center justify-between font-mono text-xs text-ink-muted">
                <span>GDG TSEC WORKSHOP</span>
                <span>MUMBAI</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Editorial Member Profile Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-[2px] p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-member-name"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl bg-paper border border-ink p-6 shadow-[6px_6px_0px_var(--theme-shadow-hard)]"
            >
              <div className="flex items-center justify-between border-b border-ink-line pb-3 mb-5">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  {selected.dept}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close profile modal"
                  className="inline-flex items-center justify-center w-8 h-8 border border-ink bg-paper hover:bg-lime hover:text-ink-solid font-mono text-lg transition-colors"
                >
                  ×
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-5 aspect-[4/5] bg-paper-deep border border-ink overflow-hidden">
                  <img
                    src={selected.cover}
                    alt={selected.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-3">
                  <span className="inline-block bg-lime border border-ink px-2 py-0.5 font-mono text-xs uppercase tracking-wider text-ink-solid w-fit">
                    {selected.title}
                  </span>
                  <h3
                    id="modal-member-name"
                    className="font-display text-3xl font-bold text-ink"
                  >
                    {selected.name}
                  </h3>
                  <p className="font-body text-sm text-ink-muted leading-relaxed">
                    {selected.bio}
                  </p>
                  <div className="flex items-center gap-5 pt-2 font-mono text-xs text-ink">
                    {selected.linkedin && (
                      <a
                        href={selected.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:bg-lime hover:text-ink-solid px-1.5 py-0.5 transition-colors"
                      >
                        LinkedIn ↗
                      </a>
                    )}
                    {selected.github && (
                      <a
                        href={selected.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:bg-lime hover:text-ink-solid px-1.5 py-0.5 transition-colors"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
