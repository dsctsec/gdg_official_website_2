"use client";

import React, { useState, useRef } from "react";
import Script from "next/script";
import { motion } from "framer-motion";

const SUBJECT_OPTIONS = [
  {
    label: "General enquiry",
    accent: "bg-lime",
    wave: "M0,24 Q40,6 80,24 T160,24 T240,24 T320,24",
  },
  {
    label: "Collaboration",
    accent: "bg-aqua",
    wave: "M0,24 Q20,4 40,24 T80,24 T120,24 T160,24 T200,24 T240,24 T280,24 T320,24",
  },
  {
    label: "Sponsorship",
    accent: "bg-amber",
    wave: "M0,24 Q80,2 160,24 T320,24",
  },
  {
    label: "Event-related enquiry",
    accent: "bg-coral",
    wave: "M0,24 L40,8 L80,40 L120,8 L160,40 L200,8 L240,40 L280,8 L320,24",
  },
  {
    label: "Workshop / Speaking opportunity",
    accent: "bg-violet",
    wave: "M0,24 Q30,10 60,24 T120,24 T180,24 T240,24 T300,24 L320,24",
  },
  {
    label: "Other",
    accent: "bg-lime",
    wave: "M0,24 Q53,16 106,24 T212,24 T320,24",
  },
];

export default function ContactPage() {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECT_OPTIONS[0]);
  const [messageVal, setMessageVal] = useState("");
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const [waveReadout, setWaveReadout] = useState("AMP: 1.00 · FREQ: BASE");
  const primaryWaveRef = useRef(null);
  const secondaryWaveRef = useRef(null);
  const msgRef = useRef(null);

  const handleWaveMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xNorm = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const yNorm = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const amp = Math.round(12 + (1 - yNorm) * 34);
    const phase = Math.round(xNorm * 80);

    if (primaryWaveRef.current) {
      primaryWaveRef.current.setAttribute(
        "d",
        `M0,50 Q${150 + phase},${50 - amp} 300,50 T600,50 T900,50 T1200,50`
      );
    }
    if (secondaryWaveRef.current) {
      secondaryWaveRef.current.setAttribute(
        "d",
        `M0,50 Q${150 - phase / 2},${50 + amp * 0.7} 300,50 T600,50 T900,50 T1200,50`
      );
    }
    setWaveReadout(`AMP: ${(amp / 25).toFixed(2)} · PHASE: ${phase}°`);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("dsctsec@gmail.com").then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");

    try {
      const formData = new FormData(e.target);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      setStatus(result.success ? "success" : "error");

      if (result.success) {
        e.target.reset();
        setMessageVal("");
        if (msgRef.current) msgRef.current.style.height = "auto";
        setTimeout(() => setStatus("idle"), 3500);
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <Script
        id="contact-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            mainEntity: {
              "@type": "Organization",
              name: "GDG TSEC",
              email: "dsctsec@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
                streetAddress:
                  "Thadomal Shahani Engineering College, Bandra West",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "General Inquiries",
                email: "dsctsec@gmail.com",
              },
            },
          }),
        }}
      />

      <div className="text-ink overflow-x-clip">
        {/* Establishing Connection Signal Bar */}
        <div className="border-b border-ink bg-obsidian text-paper-solid">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-2 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-lime" />
              <span className="font-mono text-xs tracking-widest uppercase">
                GDG TSEC / COMMUNICATION CHANNEL
              </span>
            </div>
            <div className="hidden sm:block flex-1 max-w-md h-px bg-white/25 signal-bar-track">
              <div className="h-full w-full bg-lime signal-sweep" />
            </div>
            <div className="flex items-center gap-4 font-mono text-xs">
              <span className="text-lime uppercase tracking-wider">HELLO?</span>
              <span className="text-paper-solid/75 uppercase tracking-wider hidden md:inline">
                SIGNAL LOCKED · 24.04 HZ
              </span>
            </div>
          </div>
        </div>

        {/* 01. HERO — "WE'RE ALL EARS." */}
        <section className="relative border-b border-ink">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-line pb-5 mb-12">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-semibold tracking-widest uppercase bg-obsidian text-paper-solid border border-ink px-2.5 py-1 rounded-[3px]">
                  OPEN CHANNEL / 001
                </span>
                <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                  THE OPEN FREQUENCY
                </span>
              </div>
              <div className="flex items-center gap-2.5 bg-lime text-ink-solid px-3 py-1 rounded-[3px] border border-ink">
                <span className="w-2 h-2 rounded-full bg-ink-solid" />
                <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                  OPEN TO CONVERSATIONS
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="hidden lg:flex lg:col-span-1 flex-col items-start justify-between h-full py-2">
                <span className="vertical-label font-mono text-xs tracking-widest uppercase text-ink-muted">
                  TRANSMIT YOUR THOUGHTS →
                </span>
                <span className="font-mono text-xs text-ink-muted mt-12">
                  01/05
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <p className="font-mono text-sm uppercase tracking-widest text-ink-muted mb-4">
                  // HAVE AN IDEA?
                </p>
                <h1 className="font-display font-bold text-6xl sm:text-7xl lg:text-8xl tracking-tight leading-none text-ink">
                  WE&apos;RE
                  <br />
                  <span className="inline-block bg-lime text-ink-solid border border-ink px-3 py-1 mt-1">
                    ALL EARS.
                  </span>
                </h1>
                <p className="font-body text-lg sm:text-xl text-ink-muted max-w-xl leading-relaxed mt-8">
                  Questions, collaborations, wild ideas or just a hello.
                  There&apos;s always room for another conversation.
                </p>
              </motion.div>

              <div className="lg:col-span-4 flex flex-col justify-between lg:border-l border-ink-line lg:pl-8 py-2">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block mb-3">
                    CORE FREQUENCY
                  </span>
                  <p className="font-display text-2xl font-medium leading-snug text-ink">
                    “There&apos;s always a signal worth connecting to.”
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-ink-line flex items-center justify-between gap-4">
                  <a
                    href="#transmission-form"
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider bg-ink text-paper hover:bg-lime hover:text-ink-solid transition-colors px-4 py-3 rounded-[3px] border border-ink"
                  >
                    SEND A TRANSMISSION ↓
                  </a>
                  <a
                    href="#channels"
                    className="font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4 hover:text-ink-muted"
                  >
                    DIRECT LINES
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Pointer-Responsive SVG Waveform */}
            <div className="mt-14 pt-8 border-t border-ink-line">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  LIVE FREQUENCY MONITOR — MOVE POINTER TO MODULATE
                </span>
                <span className="font-mono text-xs text-ink font-medium">
                  {waveReadout}
                </span>
              </div>
              <div
                onMouseMove={handleWaveMove}
                className="w-full h-24 bg-paper-deep border border-ink rounded-[3px] relative overflow-hidden cursor-crosshair"
              >
                <svg
                  viewBox="0 0 1200 100"
                  preserveAspectRatio="none"
                  className="w-full h-full"
                >
                  <line
                    x1="0"
                    y1="50"
                    x2="1200"
                    y2="50"
                    stroke="var(--theme-ink-line)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <path
                    ref={secondaryWaveRef}
                    d="M0,50 Q150,20 300,50 T600,50 T900,50 T1200,50"
                    fill="none"
                    stroke="var(--theme-violet)"
                    strokeWidth="1.5"
                  />
                  <path
                    ref={primaryWaveRef}
                    d="M0,50 Q150,10 300,50 T600,50 T900,50 T1200,50"
                    fill="none"
                    stroke="var(--theme-ink)"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* 02. CONTACT FORM — "SEND A TRANSMISSION" */}
        <section id="transmission-form" className="border-b border-ink">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Editorial Column */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest bg-coral text-ink-solid border border-ink px-2.5 py-1 rounded-[3px]">
                      02 // INPUT
                    </span>
                    <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                      DIRECT DISPATCH
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-none text-ink">
                    SEND A
                    <br />
                    TRANSMISSION
                  </h2>
                  <p className="font-body text-base text-ink-muted leading-relaxed mt-5">
                    Pick a topic, drop your details, and tell us what you&apos;re
                    building or thinking about. No ticket numbers — real
                    students on the other side.
                  </p>

                  {/* Dynamic Subject Waveform Indicator */}
                  <div className="mt-8 p-5 bg-paper-deep border border-ink rounded-[3px]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                        ACTIVE TOPIC SIGNAL
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold text-ink-solid border border-ink px-2 py-0.5 rounded-[3px] ${selectedSubject.accent}`}
                      >
                        {selectedSubject.label.toUpperCase()}
                      </span>
                    </div>
                    <svg viewBox="0 0 320 48" className="w-full h-12">
                      <path
                        d={selectedSubject.wave}
                        fill="none"
                        stroke="var(--theme-ink)"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-ink-line font-mono text-xs text-ink-muted space-y-2">
                  <p>REQUIRED FIELDS MARKED WITH *</p>
                  <p>
                    DIRECT MAILBOX:{" "}
                    <span className="text-ink font-semibold">
                      dsctsec@gmail.com
                    </span>
                  </p>
                </div>
              </div>

              {/* Right Editorial Form */}
              <div className="lg:col-span-8 lg:border-l border-ink-line lg:pl-12">
                <form onSubmit={handleSubmit} className="space-y-10">
                  <input
                    type="hidden"
                    name="access_key"
                    value={process.env.NEXT_PUBLIC_API_KEY || ""}
                  />
                  <input
                    type="hidden"
                    name="subject"
                    value={selectedSubject.label}
                  />

                  {/* Subject Selector Chips */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-widest text-ink-muted mb-4">
                      01 / SUBJECT FREQUENCY
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {SUBJECT_OPTIONS.map((opt) => {
                        const active = selectedSubject.label === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setSelectedSubject(opt)}
                            className={`font-mono text-xs uppercase tracking-wider px-3.5 py-2 rounded-[3px] border transition-colors ${
                              active
                                ? "bg-obsidian text-lime border-ink dark:border-lime/70"
                                : "bg-paper text-ink border-ink hover:bg-paper-deep"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block font-mono text-xs uppercase tracking-widest text-ink-muted mb-2"
                      >
                        02 / FULL NAME *
                      </label>
                      <input
                        id="full-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        className="editorial-input w-full py-3.5 font-body text-lg text-ink placeholder:text-ink-muted/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email-address"
                        className="block font-mono text-xs uppercase tracking-widest text-ink-muted mb-2"
                      >
                        03 / EMAIL ADDRESS *
                      </label>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="editorial-input w-full py-3.5 font-body text-lg text-ink placeholder:text-ink-muted/60"
                      />
                    </div>
                  </div>

                  {/* Auto-expanding Message Textarea */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="message-body"
                        className="block font-mono text-xs uppercase tracking-widest text-ink-muted"
                      >
                        04 / YOUR MESSAGE *
                      </label>
                      <span className="font-mono text-xs text-ink-muted">
                        {messageVal.length} CHARS
                      </span>
                    </div>
                    <textarea
                      ref={msgRef}
                      id="message-body"
                      name="message"
                      rows={3}
                      required
                      value={messageVal}
                      onChange={(e) => {
                        setMessageVal(e.target.value);
                        e.target.style.height = "auto";
                        e.target.style.height = `${e.target.scrollHeight}px`;
                      }}
                      placeholder="Tell us about your idea, event question, or collaboration..."
                      className="editorial-input w-full py-3.5 font-body text-lg text-ink placeholder:text-ink-muted/60 resize-none overflow-hidden"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-water btn-water-lime bg-ink text-paper font-mono text-sm font-semibold uppercase tracking-wider px-8 py-4 rounded-[3px] inline-flex items-center gap-3 border border-ink disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>
                        {status === "loading"
                          ? "TRANSMITTING..."
                          : "SEND MESSAGE"}
                      </span>
                      <span aria-hidden="true">↗</span>
                    </button>
                    <a
                      href={`mailto:dsctsec@gmail.com?subject=${encodeURIComponent(
                        `[GDG TSEC] ${selectedSubject.label}`
                      )}`}
                      className="font-mono text-xs text-ink-muted hover:text-ink underline underline-offset-4"
                    >
                      OR OPEN EMAIL CLIENT DIRECTLY ↗
                    </a>
                  </div>

                  {status === "success" && (
                    <div className="border border-ink bg-lime p-4 font-mono text-xs uppercase tracking-wider text-ink-solid">
                      TRANSMISSION RECEIVED — WE&apos;LL GET BACK TO YOU SOON.
                    </div>
                  )}
                  {status === "error" && (
                    <div className="border border-ink bg-coral p-4 font-mono text-xs uppercase tracking-wider text-ink-solid">
                      TRANSMISSION FAILED — PLEASE TRY AGAIN OR MAIL
                      dsctsec@gmail.com.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 03. CONTACT CHANNELS — "CHOOSE YOUR FREQUENCY" */}
        <section id="channels" className="border-b border-ink">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest bg-aqua text-ink-solid border border-ink px-2.5 py-1 rounded-[3px]">
                  03 // CHANNELS
                </span>
                <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-none text-ink mt-4">
                  CHOOSE YOUR FREQUENCY
                </h2>
              </div>
              <p className="font-body text-base text-ink-muted max-w-md">
                Prefer a direct line? Reach GDG TSEC through our verified
                community channels.
              </p>
            </div>

            <div className="border-t border-ink">
              {/* CH-01: Email */}
              <div className="channel-row group border-b border-ink py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-paper-deep transition-colors px-3 sm:px-4">
                <div className="md:col-span-2 flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-muted">
                    CH—01
                  </span>
                  <svg
                    viewBox="0 0 40 32"
                    className="w-10 h-8 overflow-visible"
                    aria-hidden="true"
                  >
                    <rect
                      x="2"
                      y="6"
                      width="36"
                      height="24"
                      fill="var(--theme-paper)"
                      stroke="var(--theme-ink)"
                      strokeWidth="1.8"
                    />
                    <polygon
                      className="envelope-flap"
                      points="2,6 20,19 38,6"
                      fill="#C6F36B"
                      stroke="var(--theme-ink)"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>
                <div className="md:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
                    DIRECT EMAIL
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1 break-all">
                    dsctsec@gmail.com
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="font-body text-sm text-ink-muted">
                    Best for sponsorships, speaker proposals, and official
                    chapter enquiries.
                  </p>
                </div>
                <div className="md:col-span-2 flex md:justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-water btn-water-lime font-mono text-xs uppercase tracking-wider border border-ink bg-paper text-ink px-3 py-2 rounded-[3px]"
                  >
                    {copied ? "COPIED" : "COPY"}
                  </button>
                  <a
                    href="mailto:dsctsec@gmail.com"
                    className="btn-water btn-water-lime font-mono text-xs uppercase tracking-wider bg-ink text-paper px-3.5 py-2 rounded-[3px] border border-ink"
                  >
                    MAIL ↗
                  </a>
                </div>
              </div>

              {/* CH-02: LinkedIn */}
              <div className="group border-b border-ink py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-paper-deep transition-colors px-3 sm:px-4">
                <div className="md:col-span-2 flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-muted">
                    CH—02
                  </span>
                  <span className="w-8 h-8 rounded-[3px] bg-violet text-ink-solid font-mono text-xs font-bold flex items-center justify-center border border-ink">
                    in
                  </span>
                </div>
                <div className="md:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
                    LINKEDIN
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">
                    Follow our updates
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="font-body text-sm text-ink-muted">
                    Chapter announcements, event recaps, speaker highlights, and
                    community milestones.
                  </p>
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  <a
                    href="https://www.linkedin.com/company/gdg-tsec/?originalSubdomain=in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-water btn-water-violet font-mono text-xs uppercase tracking-wider bg-paper border border-ink text-ink px-4 py-2 rounded-[3px]"
                  >
                    CONNECT ↗
                  </a>
                </div>
              </div>

              {/* CH-03: Instagram */}
              <div className="group border-b border-ink py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-paper-deep transition-colors px-3 sm:px-4">
                <div className="md:col-span-2 flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-muted">CH—03</span>
                  <span className="w-8 h-8 rounded-[3px] bg-coral text-ink-solid font-mono text-lg font-bold flex items-center justify-center border border-ink" aria-hidden="true">
                    ◎
                  </span>
                </div>
                <div className="md:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">INSTAGRAM</span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">See our campus moments</h3>
                </div>
                <div className="md:col-span-4">
                  <p className="font-body text-sm text-ink-muted">Photos, reels, and updates from the GDG TSEC community.</p>
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  <a
                    href="https://www.instagram.com/gdg_tsec/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-water btn-water-coral font-mono text-xs uppercase tracking-wider bg-paper border border-ink text-ink px-4 py-2 rounded-[3px]"
                  >
                    FOLLOW ↗
                  </a>
                </div>
              </div>

              {/* CH-04: WhatsApp Group */}
              <div className="group border-b border-ink py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-paper-deep transition-colors px-3 sm:px-4">
                <div className="md:col-span-2 flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-muted">
                    CH—04
                  </span>
                  <span className="w-8 h-8 rounded-[3px] bg-lime text-ink-solid font-mono text-xs font-bold flex items-center justify-center border border-ink">
                    WA
                  </span>
                </div>
                <div className="md:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block">
                    WHATSAPP GROUP
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">
                    Join our community
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="font-body text-sm text-ink-muted">
                    Real-time workshop alerts, hackathon teammate matching, and
                    quick peer discussions.
                  </p>
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  <a
                    href="https://chat.whatsapp.com/BsLBWWGIAcz379C9BSRuIM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-water btn-water-lime font-mono text-xs uppercase tracking-wider bg-paper border border-ink text-ink px-4 py-2 rounded-[3px]"
                  >
                    JOIN GROUP ↗
                  </a>
                </div>
              </div>
            </div>

            {/* 04. LOCATION + CAMPUS MAP */}
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-paper-deep border border-ink p-6 sm:p-8 rounded-[3px]">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest bg-amber text-ink-solid border border-ink px-2.5 py-1 rounded-[3px]">
                    04 // LOCATION
                  </span>
                  <h3 className="font-display font-bold text-3xl tracking-tight text-ink mt-4">
                    WHERE THE CONVERSATIONS HAPPEN
                  </h3>
                  <p className="font-body text-lg text-ink mt-2">
                    Thadomal Shahani Engineering College, Mumbai
                  </p>
                  <p className="font-body text-sm text-ink-muted mt-1">
                    Advocate Nari Gursahani Marg, 37th Rd, Bandra West, Mumbai
                    400050
                  </p>
                </div>
                <div className="border-t border-ink-line pt-4 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                    CAMPUS NODE
                  </span>
                  <span className="font-display font-bold text-xl text-ink">
                    TSEC · MUMBAI
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 border border-ink bg-paper p-2">
                <iframe
                  title="Thadomal Shahani Engineering College Map"
                  src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d120671.48411950935!2d72.75345847992571!3d19.064446407214863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3be7c91130392c07%3A0x3c47bf391c8de931!2sAdvocate%20Nari%20Gursahani%20Marg%2C%2037th%20Rd%2C%20off%20Linking%20Road%2C%20TPS%20III%2C%20Bandra%20West%2C%20Mumbai%2C%20400050!3m2!1d19.0644642!2d72.8358329!5e0!3m2!1sen!2sin!4v1756120463116!5m2!1sen!2sin"
                  className="w-full h-[280px] sm:h-[320px] border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 05. SIGNATURE INTERACTIVE SECTION — "A SIGNAL TRAVELS" */}
        <section className="bg-obsidian text-paper-solid border-b border-ink overflow-hidden">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24">
            <div className="flex items-center justify-between mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                05 // A SIGNAL TRAVELS
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-paper-solid/75">
                INTERACTIVE RESONANCE
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-paper-solid">
                ONE MESSAGE.
              </p>
              <p className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-lime">
                ONE CONNECTION.
              </p>
              <p className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-paper-solid">
                A THOUSAND POSSIBILITIES.
              </p>
            </div>

            <div className="mt-14 pt-8 border-t border-white/20">
              <svg viewBox="0 0 1200 120" className="w-full h-24 sm:h-28" aria-hidden="true">
                <path
                  d="M0,60 Q100,15 200,60 T400,60 T600,60 T800,60 T1000,60 T1200,60"
                  fill="none"
                  stroke="#595854"
                  strokeWidth="1.5"
                />
                <path
                  className="wave-float"
                  d="M0,60 Q150,5 300,60 T600,60 T900,60 T1200,60"
                  fill="none"
                  stroke="#C6F36B"
                  strokeWidth="2.5"
                />
                <circle
                  className="particle-travel"
                  cx="120"
                  cy="60"
                  r="4"
                  fill="#C6F36B"
                />
                <circle
                  className="particle-travel"
                  cx="460"
                  cy="60"
                  r="4"
                  fill="#68D5D0"
                />
                <circle
                  className="particle-travel"
                  cx="820"
                  cy="60"
                  r="4"
                  fill="#FF735C"
                />
              </svg>
            </div>
          </div>
        </section>

        {/* 06. CLOSING SECTION — "YOUR MOVE." */}
        <section className="bg-paper">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-muted block mb-4">
                  06 // YOUR MOVE
                </span>
                <h2 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-none text-ink">
                  ENOUGH SCROLLING.
                  <br />
                  <span className="bg-lime text-ink-solid border border-ink px-3 py-1 inline-block mt-1">
                    LET&apos;S TALK.
                  </span>
                </h2>
                <p className="font-body text-lg sm:text-xl text-ink-muted max-w-xl mt-6">
                  Every great collaboration starts somewhere. This could be the
                  beginning.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href="#transmission-form"
                  className="btn-water btn-water-lime bg-ink text-paper font-mono text-sm font-semibold uppercase tracking-wider px-8 py-5 rounded-[3px] border border-ink inline-flex items-center gap-3"
                >
                  START A CONVERSATION ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
