import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EVENTS, getEventBySlug, toSchemaEvent } from "../eventsData";
import { createPageMetadata, SITE_URL } from "../../../lib/site";

export function generateStaticParams() {
  return EVENTS.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return createPageMetadata({
      title: "Event Not Found",
      description: "Requested GDG TSEC event could not be found.",
      path: "/events",
    });
  }

  return createPageMetadata({
    title: `${event.title} — ${event.categoryLabel}`,
    description: `${event.title} (${event.date}) hosted by GDG TSEC at Thadomal Shahani Engineering College, Mumbai. ${event.details}`,
    path: `/events/${event.slug}`,
    ogImage: event.imgSrc,
    ogAlt: `${event.title} — GDG TSEC`,
    keywords: [
      event.title,
      `GDG TSEC ${event.title}`,
      event.badge,
      "TSEC Mumbai",
      "Google Developer Groups TSEC",
    ],
  });
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const eventSchema = {
    "@context": "https://schema.org",
    ...toSchemaEvent(event, SITE_URL),
  };

  const related = EVENTS.filter((item) => item.slug !== event.slug).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14 text-ink">
        {/* Top Breadcrumb Strip */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-line pb-4 mb-10 font-mono text-xs uppercase tracking-widest text-ink-muted"
        >
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-ink">
              HOME
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/events" className="hover:text-ink">
              EVENTS
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{event.title}</span>
          </div>
          <span>{event.date}</span>
        </nav>

        {/* Main Event Feature */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-16 border-b border-ink-line">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-block ${event.badgeColor} border border-ink px-2.5 py-0.5 font-mono text-xs uppercase tracking-widest text-ink-solid`}
              >
                {event.badge}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider px-2.5 py-0.5 border border-ink-line bg-paper-deep text-ink-muted">
                {event.status}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-ink leading-[0.98]">
              {event.title}
            </h1>

            <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              {event.subtitle} · THADOMAL SHAHANI ENGINEERING COLLEGE, MUMBAI
            </p>

            <p className="font-body text-base sm:text-lg text-ink-muted leading-relaxed">
              {event.details}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              {event.link && (
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-water btn-water-ink inline-flex items-center gap-2 bg-lime text-ink-solid border border-ink px-6 py-3 rounded-[3px] font-body text-base font-semibold"
                >
                  <span>
                    {event.status === "Register Now"
                      ? "Register Now"
                      : "Visit Official Event Site"}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <Link
                href="/events"
                className="btn-water btn-water-lime inline-flex items-center gap-2 bg-paper text-ink border border-ink px-5 py-3 rounded-[3px] font-mono text-xs uppercase tracking-wider"
              >
                ← Back to Events Archive
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 border border-ink bg-paper p-2.5">
            <div className="relative w-full aspect-[16/10] overflow-hidden border border-ink-line bg-paper-deep">
              <Image
                src={event.imgSrc}
                alt={`${event.title} poster — GDG TSEC`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
            <div className="pt-2.5 flex items-center justify-between font-mono text-xs text-ink-muted uppercase">
              <span>{event.categoryLabel}</span>
              <span>GDG TSEC · MUMBAI</span>
            </div>
          </div>
        </article>

        {/* Related Events */}
        <section aria-labelledby="more-events-heading" className="pt-14">
          <div className="flex items-center justify-between mb-6">
            <h2
              id="more-events-heading"
              className="font-mono text-xs uppercase tracking-widest text-ink-muted"
            >
              MORE FROM THE EVENT ARCHIVE
            </h2>
            <Link
              href="/events"
              className="font-mono text-xs uppercase tracking-wider text-ink underline underline-offset-4"
            >
              View All Events ↗
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/events/${item.slug}`}
                className="border border-ink bg-paper p-4 hover:bg-paper-deep transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted block mb-2">
                    {item.date} · {item.categoryLabel}
                  </span>
                  <h3 className="font-display text-xl font-bold text-ink mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-ink-muted line-clamp-2">
                    {item.details}
                  </p>
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-ink">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
