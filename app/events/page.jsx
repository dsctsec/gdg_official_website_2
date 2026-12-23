import EventsClient from "./EventsClient";
import { EVENTS, toSchemaEvent } from "./eventsData";
import { createPageMetadata, SITE_URL } from "../../lib/site";

export const metadata = createPageMetadata({
  title: "Events & Hackathons",
  description:
    "Explore GDG TSEC hackathons, AI/ML study jams, and design-first coding sprints at Thadomal Shahani Engineering College, Mumbai — including Hacksync 2.0 and Mock-upp 3.0.",
  path: "/events",
  keywords: [
    "GDG TSEC events",
    "Hacksync 2.0",
    "Mock-upp 3.0",
    "TSEC hackathon Mumbai",
    "Build With AI TSEC",
  ],
});

const EVENTS_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GDG TSEC Events & Hackathons",
  url: `${SITE_URL}/events`,
  itemListElement: EVENTS.map((event, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: toSchemaEvent(event, SITE_URL),
  })),
};

export default function EventsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(EVENTS_LIST_SCHEMA) }}
      />
      <EventsClient />
    </>
  );
}
