import { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchSharePage } from "@/lib/sharePageApi";
import SharePageView from "@/app/components/SharePage/SharePageView";

interface PageProps {
  params: Promise<{ token: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { token } = await params;
  const page = await fetchSharePage(token);
  if (!page) return { title: "Page Not Found" };

  return {
    title: page.title,
    description: page.subtitle || undefined,
    openGraph: {
      title: page.title,
      description: page.subtitle || undefined,
      images: page.hero_image_url ? [page.hero_image_url] : undefined,
    },
  };
}

export default async function SharePagePublic({ params }: PageProps) {
  const { token } = await params;
  const page = await fetchSharePage(token);

  if (!page) notFound();

  return <SharePageView page={page} />;
}
