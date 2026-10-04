import { Metadata } from "next";

const TITLE = "Today's Panchang New Delhi 2026";
const DESCRIPTION =
  "Today's Panchang in New Delhi with Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, Choghadiya, Shubh Muhurat, sunrise, sunset and Hindu calendar details.";
const CANONICAL = "https://mandirpedia.com/panchang";
const OG_IMAGE = "/images/projects/hanuman_chalisa.png";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: ["en", "hi"],
      isPartOf: { "@id": "https://mandirpedia.com/#website" },
      breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://mandirpedia.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Today's Panchang",
          item: CANONICAL,
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Mandirpedia",
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Today's Hindu Panchang on Mandirpedia — Tithi, Nakshatra, Choghadiya, Rahu Kaal and Muhurat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function PanchangLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
