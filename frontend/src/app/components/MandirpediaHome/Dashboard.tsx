"use client";

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SunTimingsSection from "./components/SunTimingsSection";
import PanchangSection from "./components/PanchangSection";
import ChogadhiyaSection from "./components/ChogadhiyaSection";
import RahuKaalSection from "./components/RahuKaalSection";
import RashifalSection from "./components/RashifalSection";
import DevotionalSection from "./components/DevotionalSection";
// import ChalisaSection from "./components/ChalisaSection";
import Footer from "./components/Footer";
import styles from "./MandirpediaHome.module.css";

import {
  fetchAllPanchangData,
  PanchangData,
  SunTimings,
  ChogadhiyaSlot,
  RahuKaal,
  Muhurta,
  HoraSlot
} from "@/utils/panchangApi";

function getTodayDate() {
  const now = new Date();
  return now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Dashboard() {
  const [city, setCity] = useState("Indore");
  const [loading, setLoading] = useState(true);

  const [panchang, setPanchang] = useState<PanchangData | null>(null);
  const [sunTimings, setSunTimings] = useState<SunTimings | null>(null);
  const [chogadhiya, setChogadhiya] = useState<{ day: ChogadhiyaSlot[]; night: ChogadhiyaSlot[] } | null>(null);
  const [hora, setHora] = useState<HoraSlot[] | null>(null);
  const [rahuKaal, setRahuKaal] = useState<RahuKaal | null>(null);
  const [muhurta, setMuhurta] = useState<Muhurta | null>(null);

  const today = getTodayDate();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        // Single API call — gets all panchang data for the city
        const all = await fetchAllPanchangData(city);
        setPanchang(all.panchang);
        setSunTimings(all.sunTimings);
        setChogadhiya(all.chogadhiya);
        setHora(all.hora);
        setRahuKaal(all.rahuKaal);
        setMuhurta(all.muhurta);
      } catch (e) {
        console.error("Panchang API failed:", e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [city]);

  if (!panchang || !sunTimings || !chogadhiya || !hora || !rahuKaal || !muhurta) {
    return (
      <div className={`${styles.shell} min-h-screen flex flex-col items-center justify-center gap-4`}>
        <Navbar />
        <div className="flex flex-col items-center gap-3 mt-20">
          <div className="w-12 h-12 border-4 border-yellow-600/30 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-heading text-yellow-500 text-sm tracking-widest uppercase">Loading Panchang for {city}...</p>
        </div>
      </div>
    );
  }

  const tithi = `${panchang.tithi.paksha} ${panchang.tithi.name} • ${panchang.nakshatra.name} Nakshatra`;

  return (
    <div className={`${styles.shell} min-h-screen`}>
      <Navbar />

      <HeroSection
        city={city}
        date={today}
        tithi={tithi}
        onCityChange={setCity}
      />

      <main className={`relative transition-opacity duration-300 ${loading ? 'opacity-50' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/40 to-transparent" />
        </div>

        <SunTimingsSection data={sunTimings} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        <div id="panchang">
          <PanchangSection data={panchang} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        <div id="chogadhiya">
          <ChogadhiyaSection day={chogadhiya.day} night={chogadhiya.night} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        <div id="rahukaal">
          <RahuKaalSection rahuKaal={rahuKaal} muhurta={muhurta} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        <div id="rashifal">
          <RashifalSection />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        <DevotionalSection />

        {/* <div id="chalisa" className="border-t border-yellow-900/20 mt-4">
          <ChalisaSection />
        </div> */}
      </main>

      <section aria-label="About Mandirpedia" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 border-t border-yellow-900/20">
        <div className="grid md:grid-cols-2 gap-8 text-yellow-700/60 text-xs leading-relaxed">
          <div>
            <h2 className="font-heading text-yellow-500 text-sm font-semibold mb-3 uppercase tracking-widest">What is Mandirpedia?</h2>
            <p className="mb-3">
              Mandirpedia is a Hindu religious and devotional platform providing daily Panchang, Hindu festivals, vrat, Choghadiya, Rahukaal, Shubh Muhurat, Chalisa, Aarti and Bhajans. It is designed for people across India looking for accurate, location-based Vedic calendar information.
            </p>
            <p>
              The platform covers Tithi, Nakshatra, Yoga, Karana and Vara — the five limbs of the traditional Hindu Panchang — along with sunrise, sunset, Moonrise, Moonset, Rahu Kaal, Gulika, Yamaganda, Abhijit Muhurat and complete Choghadiya for both day and night.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-yellow-500 text-sm font-semibold mb-3 uppercase tracking-widest">Key Features</h2>
            <ul className="space-y-1.5">
              <li>📅 <a href="/panchang" className="hover:text-yellow-400 transition-colors underline underline-offset-2">Today's Hindu Panchang</a> — Tithi, Nakshatra, Yoga, Karana, Paksha</li>
              <li>⏰ <a href="/chogadhiya" className="hover:text-yellow-400 transition-colors underline underline-offset-2">Choghadiya Muhurat</a> — Day and Night Choghadiya timings</li>
              <li>🚫 <a href="/rahukaal" className="hover:text-yellow-400 transition-colors underline underline-offset-2">Rahu Kaal, Yamaganda &amp; Gulika</a> — Inauspicious periods</li>
              <li>🌅 Sunrise, Sunset, Moonrise &amp; Moonset — Location-accurate timings</li>
              <li>📿 <a href="/chalisa" className="hover:text-yellow-400 transition-colors underline underline-offset-2">Chalisa</a> — Hanuman Chalisa, Durga Chalisa &amp; more</li>
              <li>🌟 Aarti, Bhajan, Mantra &amp; Vrat Katha — Devotional content</li>
              <li>🔮 <a href="/rashifal" className="hover:text-yellow-400 transition-colors underline underline-offset-2">Rashifal</a> — Daily Hindu horoscope</li>
              <li>📍 Location-based timings — Select your city for accurate Panchang</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
