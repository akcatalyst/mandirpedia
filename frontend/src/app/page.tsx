import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SunTimingsSection from "@/components/SunTimingsSection";
import PanchangSection from "@/components/PanchangSection";
import ChogadhiyaSection from "@/components/ChogadhiyaSection";
import RahuKaalSection from "@/components/RahuKaalSection";
import RashifalSection from "@/components/RashifalSection";
import DevotionalSection from "@/components/DevotionalSection";
import ChalisaSection from "@/components/ChalisaSection";
import Footer from "@/components/Footer";

import {
  fetchPanchang,
  fetchSunTimings,
  fetchChogadhiya,
  fetchRahuKaal,
  fetchMuhurta,
} from "@/lib/panchangApi";

// Today's date in Hindi + English
function getTodayDate() {
  const now = new Date();
  return now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function HomePage() {
  // Fetch all dynamic data (replace with real API when ready)
  const [panchang, sunTimings, chogadhiya, rahuKaal, muhurta] = await Promise.all([
    fetchPanchang(),
    fetchSunTimings(),
    fetchChogadhiya(),
    fetchRahuKaal(),
    fetchMuhurta(),
  ]);

  const today = getTodayDate();
  const tithi = `${panchang.tithi.paksha} ${panchang.tithi.name} • ${panchang.nakshatra.name} Nakshatra`;

  return (
    <div className="min-h-screen bg-[#0a0704]">
      {/* ======== NAVBAR ======== */}
      <Navbar />

      {/* ======== HERO ======== */}
      <HeroSection
        city="Indore, Madhya Pradesh (22.72° N, 75.86° E)"
        date={today}
        tithi={tithi}
      />

      {/* ======== MAIN CONTENT ======== */}
      <main className="relative">
        {/* Section separator pattern */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/40 to-transparent" />
        </div>

        {/* ====== SUN & MOON TIMINGS ====== */}
        <SunTimingsSection data={sunTimings} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        {/* ====== PANCHANG ====== */}
        <PanchangSection data={panchang} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        {/* ====== CHOGADHIYA ====== */}
        <ChogadhiyaSection day={chogadhiya.day} night={chogadhiya.night} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        {/* ====== RAHUKAAL + MUHURTA ====== */}
        <RahuKaalSection rahuKaal={rahuKaal} muhurta={muhurta} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        {/* ====== RASHIFAL ====== */}
        <RashifalSection />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-900/30 to-transparent" />
        </div>

        {/* ====== DEVOTIONAL LIBRARY ====== */}
        <DevotionalSection />

        {/* ====== CHALISA (STATIC — ALWAYS AT BOTTOM) ====== */}
        <div className="bg-gradient-to-b from-[#0a0704] to-[#0d0a05] border-t border-yellow-900/20 mt-4">
          <ChalisaSection />
        </div>
      </main>

      {/* ======== FOOTER ======== */}
      <Footer />
    </div>
  );
}
