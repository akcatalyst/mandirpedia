"use client";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import RashifalSection from "@/app/components/MandirpediaHome/components/RashifalSection";
import { useLanguage } from "@/app/components/LanguageContext";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

export default function RashifalPage() {
  const { lang } = useLanguage();

  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen flex flex-col`}>
      <Navbar />

      <main className="flex-1 py-10">
        <div className="text-center max-w-3xl mx-auto px-4 mb-8">
          <div className="text-4xl mb-4">🌟</div>
          <h1 className={`font-heading text-4xl font-bold text-yellow-400 mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
            {lang === "hi" ? "दैनिक राशिफल" : "Daily Rashifal"}
          </h1>
        </div>

        <RashifalSection />
      </main>

      <Footer />
    </div>
  );
}
