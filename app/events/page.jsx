"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Script from "next/script";
import EventParallaxCard from "../components/EventParallaxCard";

const events = [
  {
    link: "https://hacksync-2026.vercel.app/",
    status: "Register Now",
    date: "January, 2026",
    title: "Hacksync 2.0",
    color: "bg-green-500",
    imgSrc: "/events/staytuned.jpeg",
    details:
      "A 24-hour non-stop hackathon bringing together the brightest minds to build, innovate, and collaborate. Teams will tackle real-world challenges across various domains.",
  },
  {
    status: "UPCOMING",
    date: "March, 2026",
    title: "Mock-upp 3.0",
    color: "bg-yellow-500",
    imgSrc: "/events/staytuned.jpeg",
    details:
      "A frontend-focused hackathon where creativity meets usability. Participants will bring design ideas to life with code in an intense, design-first coding sprint.",
  },
  {
    status: "PAST",
    date: "11 March 2025",
    title: "Mock-upp 2.0",
    color: "bg-red-500",
    imgSrc: "/events/mockupp2.jpeg",
    details:
      "A 5-hour frontend hackathon centered on user experience and rapid prototyping. Designers and developers joined forces to build sleek, functional interfaces in record time.",
  },
  {
    link: "https://hacksync25.netlify.app/",
    status: "PAST",
    date: "February 2025",
    title: "Hacksync",
    color: "bg-blue-500",
    imgSrc: "/events/hacksync.jpeg",
    details:
      "A 48-hour long AI/ML hackathon that challenged participants to solve cutting-edge problems. From intelligent chatbots to data-driven insights, innovation was at the heart of every submission.",
  },
  {
    status: "PAST",
    date: "28 December 2024",
    title: "Tech Winter Break",
    color: "bg-blue-500",
    imgSrc: "/events/winterbreak.jpeg",
    details:
      "An immersive online Web Development workshop to help developers turn ideas into interactive, responsive websites. Participants explored modern tools and frameworks over a winter break packed with code.",
  },
  {
    status: "PAST",
    date: "9 November 2024",
    title: "Build With AI",
    color: "bg-blue-500",
    imgSrc: "/events/buildai.jpeg",
    details:
      "An online AI workshop focused on the capabilities of LLMs. Attendees engaged in live fine-tuning of the Gemma 2 2B model and competed in hands-on coding challenges.",
  },
  {
    status: "PAST",
    date: "7 April 2024",
    title: "Mock upp",
    color: "bg-blue-500",
    imgSrc: "/events/mockupp.jpeg",
    details:
      "An online frontend hackathon with a strong emphasis on design thinking. Participants turned mockups into reality with clean, interactive, and accessible UI designs.",
  },
  {
    status: "PAST",
    date: "18 February 2024",
    title: "Unlocking Intelligence",
    color: "bg-blue-500",
    imgSrc: "/events/unlockint.jpeg",
    details:
      "A thrilling exploration into the future of artificial intelligence. The event featured talks, demos, and discussions about emerging trends and the ethical impact of intelligent systems.",
  },
];

export default function EventsPage() {
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" }
        );
      }

      const stage = stageRef.current;
      if (!stage) return;

      const cards = gsap.utils.toArray(".event-card", stage);
      if (cards.length < 2) return;

      // Initialize off-screen cards hidden for zero GPU overdraw until their turn
      cards.forEach((card, i) => {
        gsap.set(card, {
          xPercent: i === 0 ? 0 : 104,
          scale: 1,
          visibility: i === 0 ? "visible" : "hidden",
          force3D: true,
        });

        const img = card.querySelector(".event-card-img");
        if (img) {
          gsap.set(img, { xPercent: i === 0 ? 0 : 8, force3D: true });
        }

        const ring = card.querySelector(".event-card-ripple");
        if (ring) {
          gsap.set(ring, { scale: 0.2, opacity: 0, force3D: true });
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
            `+=${Math.round(window.innerHeight * (cards.length - 1) * 1.45)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 0; i < cards.length - 1; i++) {
        const curr = cards[i];
        const next = cards[i + 1];
        const currDim = curr.querySelector(".event-card-dim");
        const currImg = curr.querySelector(".event-card-img");
        const nextImg = next.querySelector(".event-card-img");
        const nextRing = next.querySelector(".event-card-ripple");
        const pos = i;

        tl.set(next, { visibility: "visible" }, pos);

        // Next card sweeps horizontally OVER previous card
        tl.to(
          next,
          { xPercent: 0, duration: 1, ease: "none", force3D: true },
          pos
        );

        // Previous card recedes slightly left and scales down underneath
        tl.to(
          curr,
          {
            xPercent: -14,
            scale: 0.94,
            duration: 1,
            ease: "none",
            force3D: true,
          },
          pos
        );

        if (currDim) {
          tl.to(currDim, { opacity: 0.5, duration: 1, ease: "none" }, pos);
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
            { xPercent: -8, duration: 1, ease: "none", force3D: true },
            pos
          );
        }

        if (nextRing) {
          tl.to(
            nextRing,
            { scale: 6.2, duration: 1, ease: "power1.out", force3D: true },
            pos
          );
          tl.to(
            nextRing,
            { opacity: 0.75, duration: 0.45, ease: "power1.out" },
            pos
          );
          tl.to(
            nextRing,
            { opacity: 0, duration: 0.55, ease: "power1.in" },
            pos + 0.45
          );
        }

        // Hide fully covered card to keep only 2 active cards painted at any time
        tl.set(curr, { visibility: "hidden" }, pos + 1);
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

  return (
    <>
      <Script
        id="events-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: events.map((event, index) => ({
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

      <div className="relative w-full overflow-x-clip bg-gradient-to-br from-blue-900/20 via-transparent to-red-900/20 text-white">
        {/* Intro Hero below Navbar */}
        <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 text-center">
          <div ref={heroRef} className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/15 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-blue-300 tracking-wide">
                Hackathons, Workshops &amp; Tech Talks
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6">
              Our <span className="text-blue-500">E</span>
              <span className="text-yellow-500">v</span>
              <span className="text-red-500">e</span>
              <span className="text-blue-500">n</span>
              <span className="text-yellow-500">t</span>
              <span className="text-red-500">s</span>
            </h1>

            <p className="text-gray-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Explore our journey of hackathons, coding sprints, and AI/ML
              sessions built for the TSEC developer community.
            </p>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400">
            <span className="text-xs font-medium tracking-wider uppercase opacity-80">
              Scroll to explore events
            </span>
            <div className="w-6 h-10 border-2 border-gray-400/50 rounded-full flex justify-center bg-white/5">
              <div className="w-1 h-3 bg-gradient-to-b from-blue-500 via-red-500 to-yellow-500 rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </section>

        {/* Full-Viewport GSAP ScrollTrigger Pinned Horizontal Overlapping Stage */}
        <section
          ref={stageRef}
          className="relative h-[100dvh] w-full overflow-hidden bg-black"
        >
          <div className="relative h-full w-full">
            {events.map((event, index) => (
              <EventParallaxCard
                key={event.title}
                event={event}
                index={index}
                total={events.length}
              />
            ))}
          </div>

          {/* Horizontal scroll progress indicator */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[100] h-1 bg-white/10">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-red-500 via-yellow-400 to-green-500 will-change-transform"
            />
          </div>
        </section>
      </div>
    </>
  );
}
