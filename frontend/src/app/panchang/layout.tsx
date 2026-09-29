import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Today's Hindu Panchang | Tithi, Nakshatra, Yoga & Karana",
  description:
    "Daily Hindu Panchang for your city — Tithi, Nakshatra, Yoga, Karana, sunrise, sunset, moonrise and moonset, in English and Hindi.",
  alternates: { canonical: "/panchang" },
  openGraph: {
    title: "Today's Hindu Panchang | Tithi, Nakshatra, Yoga & Karana",
    description:
      "Daily Hindu Panchang for your city — Tithi, Nakshatra, Yoga, Karana, sunrise, sunset, moonrise and moonset, in English and Hindi.",
    url: "/panchang",
  },
};

export default function PanchangLayout({ children }: { children: React.ReactNode }) {
  return children;
}
