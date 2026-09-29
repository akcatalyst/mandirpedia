import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rahu Kaal Today | Inauspicious Time Calculator",
  description:
    "Today's Rahu Kaal, Yamaganda and Gulika Kaal timings for your city — know the inauspicious windows to avoid for important tasks.",
  alternates: { canonical: "/rahukaal" },
  openGraph: {
    title: "Rahu Kaal Today | Inauspicious Time Calculator",
    description:
      "Today's Rahu Kaal, Yamaganda and Gulika Kaal timings for your city.",
    url: "/rahukaal",
  },
};

export default function RahuKaalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
