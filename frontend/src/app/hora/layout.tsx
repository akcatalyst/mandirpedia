import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hora Timings Today | Planetary Hour Calculator",
  description:
    "Today's Hora (planetary hour) timings — day and night hours ruled by each of the nine grahas — for choosing auspicious moments.",
  alternates: { canonical: "/hora" },
  openGraph: {
    title: "Hora Timings Today | Planetary Hour Calculator",
    description:
      "Today's Hora (planetary hour) timings for choosing auspicious moments.",
    url: "/hora",
  },
};

export default function HoraLayout({ children }: { children: React.ReactNode }) {
  return children;
}
