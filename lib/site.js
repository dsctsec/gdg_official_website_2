export const SITE_URL = "https://www.gdgtsec.in";
export const SITE_NAME = "GDG TSEC";
export const SITE_FULL_NAME =
  "Google Developer Groups – Thadomal Shahani Engineering College";

export const SOCIAL_LINKS = {
  community:
    "https://gdg.community.dev/gdg-on-campus-thadomal-shahani-engineering-college-mumbai-india/",
  linkedin: "https://www.linkedin.com/company/gdg-tsec/",
  instagram:
    "https://www.instagram.com/gdg_tsec?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  whatsapp: "https://chat.whatsapp.com/BsLBWWGIAcz379C9BSRuIM",
};

const DEFAULT_OG = "/og.png";

/**
 * Generates consistent route-level Next.js metadata with explicit canonical URLs.
 */
export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = DEFAULT_OG,
  ogAlt = `${SITE_NAME} — Mumbai`,
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords.length ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
