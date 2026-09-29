import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchSharePage } from "@/lib/sharePageApi";
import SharePageView from "@/app/components/SharePage/SharePageView";

interface PageProps {
  params: Promise<{ token: string }>;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://akcatalyst.com";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { token } = await params;
  const page = await fetchSharePage(token);
  if (!page) return { title: "Page Not Found" };

  const canonicalUrl = `${SITE_URL}/p/${token}`;

  // Build the OG image list — prefer hero, fall back to logo, else nothing
  const ogImages: { url: string; alt: string; width?: number; height?: number }[] = [];
  if (page.hero_image_url) {
    ogImages.push({
      url: page.hero_image_url,
      alt: page.title,
      width: 1200,
      height: 630,
    });
  } else if (page.logo_url) {
    ogImages.push({
      url: page.logo_url,
      alt: page.title,
      width: 400,
      height: 400,
    });
  }

  const description = page.subtitle || undefined;

  return {
    // ── Core ──────────────────────────────────────────────────────────────────
    metadataBase: new URL(SITE_URL),
    title: page.title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },

    // ── Open Graph ────────────────────────────────────────────────────────────
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "AKCatalyst",
      locale: "en_IN",
      title: page.title,
      description,
      images: ogImages.length > 0 ? ogImages : undefined,
    },

    // ── Twitter / X Card ─────────────────────────────────────────────────────
    twitter: {
      card: ogImages.length > 0 ? "summary_large_image" : "summary",
      title: page.title,
      description,
      images: ogImages.map((img) => img.url),
    },

    // ── Robots ────────────────────────────────────────────────────────────────
    // Share pages are public landing pages — allow indexing
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function SharePagePublic({ params }: PageProps) {
  const { token } = await params;
  const page = await fetchSharePage(token);

  if (!page) notFound();

  return <SharePageView page={page} />;
}
