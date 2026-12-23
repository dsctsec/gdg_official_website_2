import { EVENTS } from "./events/eventsData";
import { SITE_URL } from "../lib/site";

const SITE_LAST_UPDATED = "2026-12-23T00:00:00.000Z";

export default function sitemap() {
  const staticPages = ["/", "/events", "/teams", "/sponsors", "/contact"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: path === "/" || path === "/events" ? "weekly" : "monthly",
      priority: path === "/" ? 1.0 : 0.8,
    })
  );

  const eventPages = EVENTS.map((event) => ({
    url: `${SITE_URL}/events/${event.slug}`,
    lastModified: new Date(event.isoDate).toISOString(),
    changeFrequency: event.status === "PAST" ? "yearly" : "weekly",
    priority: event.status === "PAST" ? 0.65 : 0.9,
  }));

  return [...staticPages, ...eventPages];
}
