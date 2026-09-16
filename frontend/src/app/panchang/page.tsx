"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CitySelectorModal from "@/components/CitySelectorModal";
import { fetchAllPanchangData, PanchangData, SunTimings, ChogadhiyaSlot, RahuKaal, Muhurta } from "@/lib/panchangApi";

function fmtDate() {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

// ---- Bilingual label row ----
function Row({ icon, label, hi, en, hiVal, time }: {
  icon: string; label: string; hi: string; en: string; hiVal?: string; time?: string;
}) {
  return (
    <div className="flex items-start justify-between py-3.5 border-b border-yellow-900/25 last:border-0 group hover:bg-yellow-900/10 -mx-2 px-2 rounded-lg transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-xl shrink-0">{icon}</span>
        <div>
          <div className="font-heading text-yellow-600/70 text-[10px] uppercase tracking-widest">{label}</div>
          <div className="font-hindi text-yellow-700/50 text-[9px]">{hi}</div>
        </div>
      </div>
      <div className="text-right">
        <div className="font-heading text-yellow-200 text-sm font-semibold">{en}</div>
        {hiVal && hiVal !== en && <div className="font-hindi text-yellow-500/60 text-[11px]">{hiVal}</div>}
        {time && time !== "N/A" && (
          <div className="text-yellow-700/50 text-[10px] mt-0.5">ends {time}</div>
        )}
      </div>
    </div>
  );
}

// ---- Section header ----
function SectionHead({ title, hi }: { title: string; hi: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-yellow-700/50" />
      <h2 className="font-heading text-yellow-400 text-xs uppercase tracking-[0.2em]">{title}</h2>
      <span className="font-hindi text-yellow-600/60 text-sm">{hi}</span>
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
    <div className="min-h-screen bg-[#0a0704]">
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
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
          Complete Panchang
        </h1>
        <p className="font-hindi text-yellow-200/60 text-base">आज का सम्पूर्ण पंचांग</p>
        <p className="text-yellow-600/60 text-sm mt-2">{fmtDate()}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-yellow-800/40 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-hindi text-yellow-600/60 text-sm">पंचांग लोड हो रहा है...</p>
        </div>
      )}

      {!loading && panchang && sun && chog && rahu && muhurta && (
        <main className={`max-w-5xl mx-auto px-4 pb-16 transition-opacity duration-300`}>

          {/* ===== SUN TIMINGS ===== */}
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/10 border border-yellow-800/30 rounded-2xl p-5 mb-6">
            <SectionHead title="Sun & Solar Timings" hi="सूर्योदय · सूर्यास्त" />
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: "🌅", label: "Sunrise", hi: "सूर्योदय", val: sun.sunrise },
                { icon: "☀️", label: "Solar Noon", hi: "मध्याह्न", val: sun.solarNoon },
                { icon: "🌇", label: "Sunset", hi: "सूर्यास्त", val: sun.sunset },
              ].map((s) => (
                <div key={s.label} className="bg-[#0f0b06]/60 border border-yellow-900/30 rounded-xl p-4 text-center">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="font-heading text-yellow-300 text-lg font-bold">{s.val}</div>
                  <div className="font-heading text-yellow-600/70 text-[10px] uppercase tracking-wider mt-1">{s.label}</div>
                  <div className="font-hindi text-yellow-700/50 text-[10px]">{s.hi}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== PANCHANG 5 LIMBS ===== */}
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5 mb-6">
            <SectionHead title="Pancha Anga — Five Limbs" hi="पंचांग के पाँच अंग" />
            <Row icon="🌙" label="Tithi"    hi="तिथि"    en={`${panchang.tithi.paksha} ${panchang.tithi.name}`}    hiVal={panchang.tithi.nameHi}          time={panchang.tithi.endTime} />
            <Row icon="⭐" label="Nakshatra" hi="नक्षत्र" en={panchang.nakshatra.name}     hiVal={panchang.nakshatra.nameHi}      time={panchang.nakshatra.endTime} />
            <Row icon="🔱" label="Yoga"     hi="योग"     en={panchang.yoga.name}           hiVal={panchang.yoga.nameHi}           time={panchang.yoga.endTime} />
            <Row icon="🌀" label="Karana"   hi="करण"     en={panchang.karana.name}         hiVal={panchang.karana.nameHi}         time={panchang.karana.endTime} />
            <Row icon="📆" label="Vara"     hi="वार"     en={panchang.vara.name}           hiVal={panchang.vara.nameHi} />
          </div>

          {/* ===== MOON + RASHIS ===== */}
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5 mb-6">
            <SectionHead title="Rashi & Paksha" hi="राशि एवं पक्ष" />
            <Row icon="🌓" label="Paksha"     hi="पक्ष"      en={panchang.paksha.name}     hiVal={panchang.paksha.nameHi} />
            <Row icon="☀️" label="Sun Rashi"  hi="सूर्य राशि" en={panchang.sunRashi.name}  hiVal={panchang.sunRashi.nameHi} />
            <Row icon="🌕" label="Moon Rashi" hi="चंद्र राशि" en={panchang.moonRashi.name} hiVal={panchang.moonRashi.nameHi} />
          </div>

          {/* ===== INAUSPICIOUS TIMINGS ===== */}
          <div className="bg-[#0f0b06] border border-red-900/30 rounded-2xl p-5 mb-6">
            <SectionHead title="Inauspicious Timings" hi="अशुभ मुहूर्त" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: "🚫", label: "Rahu Kaal", hi: "राहुकाल",   start: rahu.rahuKaal.startTime,  end: rahu.rahuKaal.endTime,  color: "border-red-800/40 bg-red-900/10" },
                { icon: "⚠️", label: "Yamaganda", hi: "यमगण्ड",   start: rahu.yamaganda.startTime, end: rahu.yamaganda.endTime, color: "border-orange-800/40 bg-orange-900/10" },
                { icon: "🌑", label: "Gulika",    hi: "गुलिक काल", start: rahu.gulika.startTime,    end: rahu.gulika.endTime,    color: "border-yellow-800/40 bg-yellow-900/10" },
              ].map((r) => (
                <div key={r.label} className={`border ${r.color} rounded-xl p-4 text-center`}>
                  <div className="text-2xl mb-1">{r.icon}</div>
                  <div className="font-heading text-yellow-300 font-semibold text-sm">{r.label}</div>
                  <div className="font-hindi text-yellow-600/60 text-[10px] mb-2">{r.hi}</div>
                  <div className="text-yellow-200/90 text-sm font-medium">{r.start}</div>
                  <div className="text-yellow-600/50 text-[10px]">to</div>
                  <div className="text-yellow-200/90 text-sm font-medium">{r.end}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== AUSPICIOUS MUHURTA ===== */}
          <div className="bg-[#0f0b06] border border-green-900/30 rounded-2xl p-5 mb-6">
            <SectionHead title="Auspicious Muhurta" hi="शुभ मुहूर्त" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: "🌄", label: "Brahma Muhurta", hi: "ब्रह्म मुहूर्त",    start: muhurta.brahmaMuhurta.startTime,  end: muhurta.brahmaMuhurta.endTime,  note: "Ideal for meditation & study" },
                { icon: "🏆", label: "Abhijit Muhurta", hi: "अभिजित मुहूर्त",  start: muhurta.abhijitMuhurta.startTime, end: muhurta.abhijitMuhurta.endTime, note: "Best for new beginnings" },
              ].map((m) => (
                <div key={m.label} className="border border-green-900/30 bg-green-900/10 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{m.icon}</span>
                    <div>
                      <div className="font-heading text-green-300 text-sm font-semibold">{m.label}</div>
                      <div className="font-hindi text-green-600/60 text-[10px]">{m.hi}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-yellow-200/80 font-medium">{m.start}</span>
                    <span className="text-yellow-600/50 text-xs">→</span>
                    <span className="text-yellow-200/80 font-medium">{m.end}</span>
                  </div>
                  <div className="text-green-500/50 text-[10px] mt-2 italic">{m.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== CHOGADHIYA ===== */}
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5">
            <SectionHead title="Chogadhiya" hi="चौघड़िया" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Day */}
              <div>
                <div className="font-heading text-yellow-600/70 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="text-sm">🌞</span> Day Chogadhiya
                </div>
                <div className="space-y-1.5">
                  {chog.day.map((slot, i) => {
                    const s = chogType[slot.type] ?? chogType.neutral;
                    return (
                      <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${s.bg} border border-transparent`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                          <span className={`font-heading text-sm font-medium ${s.text}`}>{slot.name}</span>
                          {slot.nameHi && slot.nameHi !== slot.name && (
                            <span className="font-hindi text-yellow-600/50 text-[10px]">({slot.nameHi})</span>
                          )}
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
                <div className="font-heading text-yellow-600/70 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="text-sm">🌙</span> Night Chogadhiya
                </div>
                <div className="space-y-1.5">
                  {chog.night.map((slot, i) => {
                    const s = chogType[slot.type] ?? chogType.neutral;
                    return (
                      <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${s.bg} border border-transparent`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                          <span className={`font-heading text-sm font-medium ${s.text}`}>{slot.name}</span>
                          {slot.nameHi && slot.nameHi !== slot.name && (
                            <span className="font-hindi text-yellow-600/50 text-[10px]">({slot.nameHi})</span>
                          )}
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
