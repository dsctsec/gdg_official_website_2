import { Space_Grotesk, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "./components/ClientLayoutWrapper";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  SITE_URL,
  SITE_NAME,
  SITE_FULL_NAME,
  SOCIAL_LINKS,
} from "../lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Google Developer Groups, Mumbai`, template: `%s | ${SITE_NAME}` },
  description:
    "Google Developer Groups on Campus at Thadomal Shahani Engineering College (GDG TSEC), Mumbai — student developer community hosting Hacksync hackathons, AI/ML & cloud workshops, and tech talks.",
  keywords: [
    "GDG TSEC",
    "Google Developer Groups TSEC",
    "Thadomal Shahani Engineering College",
    "GDG Mumbai",
    "Hacksync",
    "Mock-upp",
    "TSEC Hackathon",
    "Student Developer Community Mumbai",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  icons: { icon: "/Logo.png" },
  robots: {
    index: true,
    follow: true,
    googleBot:
      "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_FULL_NAME}`,
    description:
      "Learn, build, and grow with GDG TSEC at Thadomal Shahani Engineering College, Bandra West, Mumbai.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "GDG TSEC — Mumbai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Mumbai`,
    description:
      "Google Developer Groups on Campus at Thadomal Shahani Engineering College, Mumbai.",
    images: ["/og.png"],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "TtCVRJScD-UOsCl5zgJf3NL2maM07UtsS2-WAKXzDao",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1A1A" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var k="gdg-tsec-theme",s=localStorage.getItem(k),d=s==="dark"||(!s&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://lottie.host" />
        <link rel="dns-prefetch" href="https://lottie.host" />
        <link rel="preload" as="image" href="/Logo.png" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable} bg-paper text-ink font-body antialiased selection:bg-lime selection:text-ink-solid`}
      >
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        <Analytics />
        <SpeedInsights />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              alternateName: SITE_FULL_NAME,
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/Logo.png`,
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
              sameAs: [
                SOCIAL_LINKS.community,
                SOCIAL_LINKS.linkedin,
                SOCIAL_LINKS.instagram,
                SOCIAL_LINKS.whatsapp,
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE_NAME,
              alternateName: SITE_FULL_NAME,
              url: `${SITE_URL}/`,
            }),
          }}
        />
      </body>
    </html>
  );
}
