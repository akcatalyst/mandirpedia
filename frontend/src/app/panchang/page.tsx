"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import CitySelectorModal from "@/app/components/MandirpediaHome/components/CitySelectorModal";
import { fetchAllPanchangData, PanchangData, SunTimings, ChogadhiyaSlot, RahuKaal, Muhurta } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

function fmtDate(lang: "en" | "hi") {
  return new Date().toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

function Row({ icon, label, val, subVal, time, lang }: {
  icon: string; label: string; val: string; subVal?: string; time?: string; lang: "en" | "hi";
}) {
  return (
    <div className="flex items-start justify-between py-3.5 border-b border-yellow-900/25 last:border-0 group hover:bg-yellow-900/10 -mx-2 px-2 rounded-lg transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-xl shrink-0">{icon}</span>
        <div>
          <div className={`font-heading text-yellow-600/70 text-[10px] uppercase tracking-widest ${lang === "hi" ? "font-hindi" : ""}`}>{label}</div>
        </div>
      </div>
      <div className="text-right">
        <div className={`font-heading text-yellow-200 text-sm font-semibold ${lang === "hi" ? "font-hindi text-base" : ""}`}>{val}</div>
        {subVal && <div className={`font-hindi text-yellow-500/60 text-[11px] ${lang === "hi" ? "font-hindi" : ""}`}>{subVal}</div>}
        {time && time !== "N/A" && (
          <div className={`text-yellow-700/50 text-[10px] mt-0.5 ${lang === "hi" ? "font-hindi" : ""}`}>{lang === "hi" ? `समाप्ति ${time}` : `ends ${time}`}</div>
        )}
      </div>
    </div>
  );
}

// ---- Section header ----
function SectionHead({ title, lang }: { title: string; lang: "en" | "hi" }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-yellow-700/50" />
      <h2 className={`font-heading text-yellow-400 text-xs uppercase tracking-[0.2em] ${lang === "hi" ? "font-hindi text-sm" : ""}`}>{title}</h2>
    </div>
  );
}

export default function PanchangPage() {
  const [city, setCity] = useState("New Delhi");
  const [cityModal, setCityModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [panchang, setPanchang] = useState<PanchangData | null>(null);
  const [sun, setSun] = useState<SunTimings | null>(null);
  const [chog, setChog] = useState<{ day: ChogadhiyaSlot[]; night: ChogadhiyaSlot[] } | null>(null);
  const [rahu, setRahu] = useState<RahuKaal | null>(null);
  const [muhurta, setMuhurta] = useState<Muhurta | null>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    setLoading(true);
    fetchAllPanchangData(city)
      .then((d) => {
        setPanchang(d.panchang);
        setSun(d.sunTimings);
        setChog(d.chogadhiya);
        setRahu(d.rahuKaal);
        setMuhurta(d.muhurta);
      })
      .finally(() => setLoading(false));
  }, [city]);

  const chogType: Record<string, { bg: string; text: string; dot: string }> = {
    good:    { bg: "bg-green-900/20",  text: "text-green-300",  dot: "bg-green-500"  },
    bad:     { bg: "bg-red-900/20",    text: "text-red-300",    dot: "bg-red-500"    },
    neutral: { bg: "bg-yellow-900/20", text: "text-yellow-300", dot: "bg-yellow-500" },
  };

  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen`}>
      <Navbar />

      {/* City bar */}
      <div className="border-b border-yellow-900/30 bg-[#0f0b06]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-yellow-200/60">
            <span className="text-yellow-600">📍</span>
            <span className="font-medium text-yellow-200/80">{city}</span>
          </div>
          <button
            onClick={() => setCityModal(true)}
            className="text-xs border border-yellow-700/40 text-yellow-400 px-3 py-1.5 rounded-lg hover:bg-yellow-400/10 transition-all font-heading tracking-wide"
          >
            Change City
          </button>
        </div>
      </div>

      {/* Hero heading */}
      <section className="pt-10 pb-6 text-center max-w-5xl mx-auto px-4">
        <div className="text-4xl mb-3">🕉️</div>
        <h1 className={`font-heading text-3xl md:text-4xl font-bold text-yellow-400 mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
          {lang === "hi" ? "आज का पंचांग" : "Today's Panchang"}
        </h1>
        <p className="text-yellow-600/60 text-sm mt-2">{fmtDate(lang)}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 py-20">
          <div className="w-12 h-12 border-4 border-yellow-800/40 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-hindi text-yellow-600/60 text-sm">पंचांग लोड हो रहा है...</p>
        </div>
      )}

      {!loading && panchang && sun && chog && rahu && muhurta && (
        <main className={`max-w-5xl mx-auto px-4 pb-16 transition-opacity duration-300`}>

          {/* ===== SUN & MOON TIMINGS ===== */}
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/10 border border-yellow-800/30 rounded-2xl p-5 mb-6">
            <SectionHead title={lang === "hi" ? "सूर्य और चंद्रमा का समय" : "Sun & Moon Timings"} lang={lang} />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { icon: "🌅", label: lang === "hi" ? "सूर्योदय" : "Sunrise", val: sun.sunrise },
                { icon: "☀️", label: lang === "hi" ? "मध्याह्न" : "Solar Noon", val: sun.solarNoon },
                { icon: "🌇", label: lang === "hi" ? "सूर्यास्त" : "Sunset", val: sun.sunset },
                { icon: "🌕", label: lang === "hi" ? "चंद्रोदय" : "Moonrise", val: sun.moonrise },
                { icon: "🌑", label: lang === "hi" ? "चंद्रास्त" : "Moonset", val: sun.moonset },
              ].map((s) => (
                <div key={s.label} className="bg-[#0f0b06]/60 border border-yellow-900/30 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="font-heading text-yellow-300 text-lg font-bold">{s.val}</div>
                  <div className={`font-heading text-yellow-600/70 text-[10px] uppercase tracking-wider mt-1 ${lang === "hi" ? "font-hindi" : ""}`}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== PANCHANG 5 LIMBS ===== */}
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5 mb-6">
            <SectionHead title={lang === "hi" ? "पंचांग के पाँच अंग" : "Pancha Anga — Five Limbs"} lang={lang} />
            <Row icon="🌙" label={lang === "hi" ? "तिथि" : "Tithi"} val={lang === "hi" ? `${panchang.tithi.paksha.replace("Paksha", "पक्ष")} ${panchang.tithi.nameHi}` : `${panchang.tithi.paksha} ${panchang.tithi.name}`} time={panchang.tithi.endTime} lang={lang} />
            <Row icon="⭐" label={lang === "hi" ? "नक्षत्र" : "Nakshatra"} val={lang === "hi" ? panchang.nakshatra.nameHi : panchang.nakshatra.name} time={panchang.nakshatra.endTime} lang={lang} />
            <Row icon="🔱" label={lang === "hi" ? "योग" : "Yoga"} val={lang === "hi" ? panchang.yoga.nameHi : panchang.yoga.name} time={panchang.yoga.endTime} lang={lang} />
            <Row icon="🌀" label={lang === "hi" ? "करण" : "Karana"} val={lang === "hi" ? panchang.karana.nameHi : panchang.karana.name} time={panchang.karana.endTime} lang={lang} />
            <Row icon="📆" label={lang === "hi" ? "वार" : "Vara"} val={lang === "hi" ? panchang.vara.nameHi : panchang.vara.name} lang={lang} />
          </div>

          {/* ===== MOON + RASHIS ===== */}
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5 mb-6">
            <SectionHead title={lang === "hi" ? "राशि एवं पक्ष" : "Rashi & Paksha"} lang={lang} />
            <Row icon="🌓" label={lang === "hi" ? "पक्ष" : "Paksha"} val={lang === "hi" ? panchang.paksha.nameHi : panchang.paksha.name} lang={lang} />
            <Row icon="☀️" label={lang === "hi" ? "सूर्य राशि" : "Sun Rashi"} val={lang === "hi" ? panchang.sunRashi.nameHi : panchang.sunRashi.name} lang={lang} />
            <Row icon="🌕" label={lang === "hi" ? "चंद्र राशि" : "Moon Rashi"} val={lang === "hi" ? panchang.moonRashi.nameHi : panchang.moonRashi.name} lang={lang} />
          </div>

          {/* ===== INAUSPICIOUS TIMINGS ===== */}
          <div className="bg-[#0f0b06] border border-red-900/30 rounded-2xl p-5 mb-6">
            <SectionHead title={lang === "hi" ? "अशुभ मुहूर्त" : "Inauspicious Timings"} lang={lang} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: "🚫", label: lang === "hi" ? "राहुकाल" : "Rahu Kaal", start: rahu.rahuKaal.startTime, end: rahu.rahuKaal.endTime, color: "border-red-800/40 bg-red-900/10" },
                { icon: "⚠️", label: lang === "hi" ? "यमगण्ड" : "Yamaganda", start: rahu.yamaganda.startTime, end: rahu.yamaganda.endTime, color: "border-orange-800/40 bg-orange-900/10" },
                { icon: "🌑", label: lang === "hi" ? "गुलिक काल" : "Gulika", start: rahu.gulika.startTime, end: rahu.gulika.endTime, color: "border-yellow-800/40 bg-yellow-900/10" },
              ].map((r) => (
                <div key={r.label} className={`border ${r.color} rounded-xl p-4 text-center`}>
                  <div className="text-2xl mb-1">{r.icon}</div>
                  <div className={`font-heading text-yellow-300 font-semibold text-sm ${lang === "hi" ? "font-hindi text-base" : ""}`}>{r.label}</div>
                  <div className="text-yellow-200/90 text-sm font-medium mt-2">{r.start}</div>
                  <div className="text-yellow-600/50 text-[10px]">{lang === "hi" ? "से" : "to"}</div>
                  <div className="text-yellow-200/90 text-sm font-medium">{r.end}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== AUSPICIOUS MUHURTA ===== */}
          <div className="bg-[#0f0b06] border border-green-900/30 rounded-2xl p-5 mb-6">
            <SectionHead title={lang === "hi" ? "शुभ मुहूर्त" : "Auspicious Muhurta"} lang={lang} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: "🌄", label: lang === "hi" ? "ब्रह्म मुहूर्त" : "Brahma Muhurta", start: muhurta.brahmaMuhurta.startTime, end: muhurta.brahmaMuhurta.endTime, note: lang === "hi" ? "ध्यान और अध्ययन के लिए आदर्श" : "Ideal for meditation & study" },
                { icon: "🏆", label: lang === "hi" ? "अभिजित मुहूर्त" : "Abhijit Muhurta", start: muhurta.abhijitMuhurta.startTime, end: muhurta.abhijitMuhurta.endTime, note: lang === "hi" ? "नई शुरुआत के लिए सर्वोत्तम" : "Best for new beginnings" },
              ].map((m) => (
                <div key={m.label} className="border border-green-900/30 bg-green-900/10 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{m.icon}</span>
                    <div>
                      <div className={`font-heading text-green-300 text-sm font-semibold ${lang === "hi" ? "font-hindi text-base" : ""}`}>{m.label}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-yellow-200/80 font-medium">{m.start}</span>
                    <span className="text-yellow-600/50 text-xs">→</span>
                    <span className="text-yellow-200/80 font-medium">{m.end}</span>
                  </div>
                  <div className={`text-green-500/50 text-[10px] mt-2 italic ${lang === "hi" ? "font-hindi" : ""}`}>{m.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== CHOGADHIYA ===== */}
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5">
            <SectionHead title={lang === "hi" ? "चौघड़िया" : "Chogadhiya"} lang={lang} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Day */}
              <div>
                <div className={`font-heading text-yellow-600/70 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2 ${lang === "hi" ? "font-hindi text-xs" : ""}`}>
                  <span className="text-sm">🌞</span> {lang === "hi" ? "दिन का चौघड़िया" : "Day Chogadhiya"}
                </div>
                <div className="space-y-1.5">
                  {chog.day.map((slot, i) => {
                    const s = chogType[slot.type] ?? chogType.neutral;
                    return (
                      <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${s.bg} border border-transparent`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                          <span className={`font-heading text-sm font-medium ${s.text} ${lang === "hi" ? "font-hindi text-base" : ""}`}>
                            {lang === "hi" && slot.nameHi ? slot.nameHi : slot.name}
                          </span>
                        </div>
                        <div className="text-yellow-600/60 text-[10px] font-mono">
                          {slot.startTime} – {slot.endTime}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Night */}
              <div>
                <div className={`font-heading text-yellow-600/70 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2 ${lang === "hi" ? "font-hindi text-xs" : ""}`}>
                  <span className="text-sm">🌙</span> {lang === "hi" ? "रात का चौघड़िया" : "Night Chogadhiya"}
                </div>
                <div className="space-y-1.5">
                  {chog.night.map((slot, i) => {
                    const s = chogType[slot.type] ?? chogType.neutral;
                    return (
                      <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${s.bg} border border-transparent`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                          <span className={`font-heading text-sm font-medium ${s.text} ${lang === "hi" ? "font-hindi text-base" : ""}`}>
                            {lang === "hi" && slot.nameHi ? slot.nameHi : slot.name}
                          </span>
                        </div>
                        <div className="text-yellow-600/60 text-[10px] font-mono">
                          {slot.startTime} – {slot.endTime}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

        </main>
      )}

      <Footer />

      {cityModal && (
        <CitySelectorModal
          currentCity={city}
          onClose={() => setCityModal(false)}
          onSelect={setCity}
        />
      )}
    </div>
  );
}
