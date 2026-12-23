import HomeClient from "./HomeClient";
import { createPageMetadata } from "../lib/site";

export const metadata = createPageMetadata({
  description:
    "Official website of Google Developer Groups on Campus at Thadomal Shahani Engineering College (GDG TSEC), Bandra West, Mumbai — hackathons, workshops, study jams, and student projects.",
  path: "/",
  keywords: [
    "GDG TSEC",
    "Google Developer Groups TSEC",
    "Thadomal Shahani Engineering College",
    "Hacksync TSEC",
    "TSEC Mumbai tech community",
  ],
});

const HOME_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is GDG TSEC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "GDG TSEC is the Google Developer Groups chapter at Thadomal Shahani Engineering College. We're a community of passionate developers, designers, and tech enthusiasts who come together to learn, build, and grow with Google's latest technologies.",
      },
    },
    {
      "@type": "Question",
      name: "Who can join GDG TSEC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "GDG TSEC is open to all students and tech enthusiasts of TSEC regardless of their experience level. Whether you're a beginner just starting your coding journey or an experienced developer, you're welcome to join our community.",
      },
    },
    {
      "@type": "Question",
      name: "What kind of events do we organize?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We organize a variety of events including technical workshops, hackathons, speaker sessions, study jams, and networking events covering Android, Web Development, Cloud, AI/ML, and UI/UX design.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to pay to join GDG TSEC?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, joining GDG TSEC is completely free! All our events and workshops are free of cost because we believe in making technology education accessible to everyone.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_FAQ_SCHEMA) }}
      />
      <HomeClient />
    </>
  );
}
