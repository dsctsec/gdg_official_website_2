export const EVENTS = [
  {
    slug: "hacksync-2-0",
    link: "https://hacksync-2026.vercel.app/",
    status: "Register Now",
    date: "January, 2026",
    isoDate: "2026-01-15",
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
    slug: "mock-upp-3-0",
    status: "UPCOMING",
    date: "March, 2026",
    isoDate: "2026-03-15",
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
    slug: "mock-upp-2-0",
    status: "PAST",
    date: "11 March 2025",
    isoDate: "2025-03-11",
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
    slug: "hacksync",
    link: "https://hacksync25.netlify.app/",
    status: "PAST",
    date: "February 2025",
    isoDate: "2025-02-15",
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
    slug: "tech-winter-break",
    status: "PAST",
    date: "28 December 2024",
    isoDate: "2024-12-28",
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
    slug: "build-with-ai",
    status: "PAST",
    date: "9 November 2024",
    isoDate: "2024-11-09",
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
    slug: "mock-upp",
    status: "PAST",
    date: "7 April 2024",
    isoDate: "2024-04-07",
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
    slug: "unlocking-intelligence",
    status: "PAST",
    date: "18 February 2024",
    isoDate: "2024-02-18",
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

export const CATEGORIES = [
  { id: "all", label: "00 / ALL EVENTS" },
  { id: "hackathon", label: "01 / HACKATHONS" },
  { id: "workshop", label: "02 / WORKSHOPS" },
  { id: "session", label: "03 / TECHNICAL SESSIONS" },
];

export function getEventBySlug(slug) {
  return EVENTS.find((event) => event.slug === slug);
}

export function toSchemaEvent(event, baseUrl) {
  return {
    "@type": "Event",
    name: event.title,
    description: event.details,
    startDate: event.isoDate,
    eventStatus:
      event.status === "UPCOMING" || event.status === "Register Now"
        ? "https://schema.org/EventScheduled"
        : "https://schema.org/EventPast",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability:
        event.status === "PAST"
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
      url: event.link || `${baseUrl}/events/${event.slug}`,
    },
    location: {
      "@type": "Place",
      name: "Thadomal Shahani Engineering College",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Advocate Nari Gursahani Marg, 37th Rd, Bandra West",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400050",
        addressCountry: "IN",
      },
    },
    image: `${baseUrl}${event.imgSrc}`,
    url: `${baseUrl}/events/${event.slug}`,
    organizer: {
      "@type": "Organization",
      name: "GDG TSEC",
      url: baseUrl,
    },
  };
}
