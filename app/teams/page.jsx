import TeamsClient from "./TeamsClient";
import { TEAM_MEMBERS, TEAM_2027 } from "./teamsData";
import { createPageMetadata, SITE_URL } from "../../lib/site";

export const metadata = createPageMetadata({
  title: "Teams & Committee",
  description:
    "Meet the student leads, department heads, and committee members powering GDG TSEC across Technical, Marketing, Editorial, Design, and Operations for 2027 and 2026.",
  path: "/teams",
  keywords: [
    "GDG TSEC team",
    "GDG TSEC committee 2027",
    "GDG TSEC leads",
    "TSEC student developer committee",
  ],
});

const TEAM_2027_MEMBERS = [
  ...TEAM_2027.leads,
  ...TEAM_2027.departments.flatMap((dept) => [
    dept.head,
    ...dept.scoms,
    ...dept.jcoms,
  ]),
].filter((m) => m.name !== "JCOM");

const TEAM_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GDG TSEC",
  url: SITE_URL,
  member: [...TEAM_2027_MEMBERS, ...TEAM_MEMBERS].map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.title,
    ...(m.linkedin || m.github
      ? { sameAs: [m.linkedin, m.github].filter(Boolean) }
      : {}),
  })),
};

export default function TeamsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TEAM_SCHEMA) }}
      />
      <TeamsClient />
    </>
  );
}
