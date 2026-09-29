import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daily Rashifal | Horoscope for All 12 Zodiac Signs",
  description:
    "Today's Rashifal (horoscope) for all 12 zodiac signs — Mesh, Vrishabh, Mithun, Kark, Simha, Kanya, Tula, Vrishchik, Dhanu, Makar, Kumbh and Meen — in English and Hindi.",
  alternates: { canonical: "/rashifal" },
  openGraph: {
    title: "Daily Rashifal | Horoscope for All 12 Zodiac Signs",
    description:
      "Today's Rashifal (horoscope) for all 12 zodiac signs in English and Hindi.",
    url: "/rashifal",
  },
};

export default function RashifalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
