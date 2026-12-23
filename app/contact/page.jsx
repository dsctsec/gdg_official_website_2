import ContactClient from "./ContactClient";
import { createPageMetadata, SITE_URL } from "../../lib/site";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Reach out to GDG TSEC at Thadomal Shahani Engineering College, Bandra West, Mumbai for sponsorships, speaker sessions, collaborations, or event enquiries.",
  path: "/contact",
  keywords: [
    "Contact GDG TSEC",
    "GDG TSEC email",
    "Sponsor TSEC hackathon",
    "Thadomal Shahani Engineering College Bandra West",
  ],
});

const CONTACT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  mainEntity: {
    "@type": "Organization",
    name: "GDG TSEC",
    url: SITE_URL,
    email: "dsctsec@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Thadomal Shahani Engineering College, Advocate Nari Gursahani Marg, 37th Rd, Bandra West",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400050",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "General Inquiries & Sponsorships",
      email: "dsctsec@gmail.com",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_SCHEMA) }}
      />
      <ContactClient />
    </>
  );
}
