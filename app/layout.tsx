import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const site = siteUrl();

const TITLE =
  "BioBrigade — AI Bioinformatics & Molecular Docking Platform | India & Europe";
const DESCRIPTION =
  "Cloud bioinformatics for research labs, hospitals and biotech teams in India and Europe: AI molecular docking, plant R-gene analysis, genomics and AMR tools in one platform — no servers, no DevOps.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: TITLE,
    template: "%s · BioBrigade",
  },
  description: DESCRIPTION,
  applicationName: "BioBrigade",
  keywords: [
    "BioBrigade",
    "bioinformatics platform",
    "cloud bioinformatics",
    "AI bioinformatics",
    "molecular docking online",
    "computational biology services",
    "bioinformatics services India",
    "bioinformatics company India",
    "bioinformatics services Europe",
    "drug discovery AI platform",
    "plant R-gene analysis",
    "antimicrobial resistance analysis",
    "genomics platform",
    "BioPipeline",
    "RGNav",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "BioBrigade",
    title: TITLE,
    description: DESCRIPTION,
    url: site,
    locale: "en_IN",
    alternateLocale: ["en_GB"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F0E3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BioBrigade",
    url: site,
    logo: `${site}/biobrigade-logo.jpg`,
    email: "contact@biobrigade.in",
    sameAs: ["https://www.linkedin.com/company/122224239/"],
    description: DESCRIPTION,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Europe" },
    ],
    knowsAbout: [
      "Bioinformatics",
      "Molecular docking",
      "Computational biology",
      "Genomics",
      "Plant resistance genes",
      "Antimicrobial resistance",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "contact@biobrigade.in",
      areaServed: ["IN", "EU", "GB"],
      availableLanguage: ["English"],
    },
  };
  const siteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BioBrigade",
    url: site,
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BioBrigade",
    applicationCategory: "ScientificApplication",
    operatingSystem: "Web",
    url: site,
    description: DESCRIPTION,
  };
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        />
      </body>
    </html>
  );
}
