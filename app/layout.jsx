import { Space_Grotesk, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "./components/ClientLayoutWrapper";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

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
  metadataBase: new URL("https://gdgtsecoffical.dpdns.org"),
  title: { default: "GDG TSEC", template: "%s | GDG TSEC" },
  description:
    "Google Developer Groups – TSEC. Learn, build, grow with GDG TSEC.",
  keywords: ["GDG", "Google Developer Groups", "TSEC", "Hackathon", "Hacksync"],
  authors: [{ name: "GDG TSEC" }],
  creator: "GDG TSEC",
  alternates: { canonical: "/" },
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
    siteName: "GDG TSEC",
    title: "GDG TSEC",
    description: "Official GDG TSEC website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "GDG TSEC" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GDG TSEC",
    description: "Official GDG TSEC website",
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
        <link rel="preload" as="image" href="/Logo.png" />
        <link rel="preload" as="image" href="/og.png" />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${ibmPlexMono.variable} bg-paper text-ink font-body antialiased selection:bg-lime selection:text-ink-solid`}
      >
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
        <Analytics />
        <SpeedInsights />

        <Script
          id="ld-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "GDG TSEC",
              url: "https://gdgtsecoffical.dpdns.org/",
              logo: "https://gdgtsecoffical.dpdns.org/Logo.png",
              sameAs: [
                "https://www.linkedin.com/company/gdg-tsec/",
                "https://chat.whatsapp.com/BsLBWWGIAcz379C9BSRuIM",
              ],
            }),
          }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "GDG TSEC",
              url: "https://gdgtsecoffical.dpdns.org/",
            }),
          }}
        />
      </body>
    </html>
  );
}
