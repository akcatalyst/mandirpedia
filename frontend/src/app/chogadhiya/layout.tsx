import { Metadata } from "next";

const TITLE = "Today’s Choghadiya – Choghadiya Timings, Shubh Muhurat & Auspicious Time";
const DESCRIPTION =
  "Check today’s Choghadiya timings with Shubh, Labh, Amrit, Char, Kaal, Rog and Udveg periods. Find auspicious time for travel, business, puja and important activities.";
const CANONICAL = "https://mandirpedia.com/chogadhiya";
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
          name: "Today's Choghadiya",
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
        alt: "Today's Choghadiya timings and Shubh Muhurat on Mandirpedia",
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

export default function ChogadhiyaLayout({ children }: { children: React.ReactNode }) {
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
