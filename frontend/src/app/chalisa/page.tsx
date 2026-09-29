import { Metadata } from "next";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import ChalisaSection from "@/app/components/MandirpediaHome/components/ChalisaSection";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

export const metadata: Metadata = {
  title: "Chalisa Library | Hanuman Chalisa & Devotional Chants",
  description:
    "Read the Hanuman Chalisa and other devotional Chalisas with full lyrics in English and Hindi, for daily recitation and prayer.",
  alternates: { canonical: "/chalisa" },
  openGraph: {
    title: "Chalisa Library | Hanuman Chalisa & Devotional Chants",
    description:
      "Read the Hanuman Chalisa and other devotional Chalisas with full lyrics in English and Hindi, for daily recitation and prayer.",
    url: "/chalisa",
  },
};

export default function ChalisaPage() {
  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen flex flex-col`}>
      <Navbar />

      <main className="flex-1 py-10">
        <div className="text-center max-w-3xl mx-auto px-4 mb-8">
          <div className="text-4xl mb-4">📿</div>
          <h1 className="font-heading text-4xl font-bold text-yellow-400 mb-2">
            Chalisa Library
          </h1>
          <p className="text-yellow-600/60 font-hindi">
            चालीसा संग्रह
          </p>
        </div>

        <ChalisaSection />
      </main>

      <Footer />
    </div>
  );
}
