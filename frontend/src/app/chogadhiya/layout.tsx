import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choghadiya Muhurat Today | Auspicious Timings",
  description:
    "Today's day and night Choghadiya muhurat — Amrit, Shubh, Labh, Char, Rog, Kaal and Udveg slots — for your city, to pick the best time for travel and work.",
  alternates: { canonical: "/chogadhiya" },
  openGraph: {
    title: "Choghadiya Muhurat Today | Auspicious Timings",
    description:
      "Today's day and night Choghadiya muhurat slots for your city.",
    url: "/chogadhiya",
  },
};

export default function ChogadhiyaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
