import SponsorsClient from "./SponsorsClient";
import { createPageMetadata, SITE_URL } from "../../lib/site";

export const metadata = createPageMetadata({
  title: "Sponsors & Ecosystem Partners",
  description:
    "Explore the ecosystem partners and sponsors backing GDG TSEC hackathons and student community programs in Mumbai — including Devfolio, ETHIndia, Unstop, Wolfram, and more.",
  path: "/sponsors",
  keywords: [
    "GDG TSEC sponsors",
    "Hacksync sponsors",
    "TSEC hackathon partners",
    "Devfolio ETHIndia TSEC",
  ],
});

const SPONSORS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GDG TSEC Ecosystem Partners & Sponsors",
  url: `${SITE_URL}/sponsors`,
  itemListElement: [
    "Devfolio",
    "ETHIndia",
    "Unstop",
    "Wolfram",
    "Taskade",
    "Redfox Security",
    "Collegepond",
    "Black Simba",
    "TC Global",
    "Fragomen",
    "TheDevArmy",
    "Fyre GIG",
  ].map((partnerName, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Organization",
      name: partnerName,
    },
  })),
};

export default function SponsorsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SPONSORS_SCHEMA) }}
      />
      <SponsorsClient />
    </>
  );
}
