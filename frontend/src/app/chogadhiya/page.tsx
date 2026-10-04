"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import CitySelectorModal from "@/app/components/MandirpediaHome/components/CitySelectorModal";
import { fetchAllPanchangData, ChogadhiyaSlot, SunTimings } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

function fmtDate(lang: "en" | "hi") {
  return new Date().toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

function SectionHead({ title, lang }: { title: string; lang: "en" | "hi" }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-yellow-700/50" />
      <h2 className={`font-heading text-yellow-400 text-xs uppercase tracking-[0.2em] ${lang === "hi" ? "font-hindi text-sm" : ""}`}>{title}</h2>
    </div>
  );
}

export default function ChogadhiyaPage() {
  const [city, setCity] = useState("New Delhi");
  const [cityModal, setCityModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showMoreAbout, setShowMoreAbout] = useState(false);
  const [chog, setChog] = useState<{ day: ChogadhiyaSlot[]; night: ChogadhiyaSlot[] } | null>(null);
  const [sun, setSun] = useState<SunTimings | null>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    setLoading(true);
    fetchAllPanchangData(city)
      .then((d) => {
        setChog(d.chogadhiya);
        setSun(d.sunTimings);
      })
      .finally(() => setLoading(false));
  }, [city]);

  const chogType: Record<string, { bg: string; text: string; dot: string; icon: string }> = {
    good:    { bg: "bg-green-900/20",  text: "text-green-300",  dot: "bg-green-500", icon: "✅" },
    bad:     { bg: "bg-red-900/20",    text: "text-red-300",    dot: "bg-red-500", icon: "❌" },
    neutral: { bg: "bg-yellow-900/20", text: "text-yellow-300", dot: "bg-yellow-500", icon: "➖" },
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
        <div className="text-4xl mb-3">🕒</div>
        <h1 className={`font-heading text-3xl md:text-4xl font-bold text-yellow-400 mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
          {lang === "hi" ? `आज का चौघड़िया — ${city}` : `Today's Choghadiya ${city}`}
        </h1>
        <p className="text-yellow-600/60 text-sm mt-2">{fmtDate(lang)}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 py-20">
          <div className="w-12 h-12 border-4 border-yellow-800/40 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-hindi text-yellow-600/60 text-sm">चौघड़िया लोड हो रहा है...</p>
        </div>
      )}

      {!loading && chog && sun && (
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

          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Day */}
              <div>
                <SectionHead title={lang === "hi" ? "दिन का चौघड़िया" : "Day Chogadhiya"} lang={lang} />
                <div className="space-y-3">
                  {chog.day.map((slot, i) => {
                    const s = chogType[slot.type] ?? chogType.neutral;
                    return (
                      <div key={i} className={`flex items-center justify-between p-4 rounded-xl ${s.bg} border border-transparent`}>
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{s.icon}</span>
                          <div>
                            <div className={`font-heading text-base font-bold ${s.text} ${lang === "hi" ? "font-hindi" : ""}`}>
                              {lang === "hi" && slot.nameHi ? slot.nameHi : slot.name}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-yellow-200/90 font-mono text-sm">{slot.startTime}</div>
                          <div className={`text-yellow-600/50 text-[10px] my-0.5 ${lang === "hi" ? "font-hindi" : ""}`}>{lang === "hi" ? "से" : "to"}</div>
                          <div className="text-yellow-200/90 font-mono text-sm">{slot.endTime}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Night */}
              <div>
                <SectionHead title={lang === "hi" ? "रात का चौघड़िया" : "Night Chogadhiya"} lang={lang} />
                <div className="space-y-3">
                  {chog.night.map((slot, i) => {
                    const s = chogType[slot.type] ?? chogType.neutral;
                    return (
                      <div key={i} className={`flex items-center justify-between p-4 rounded-xl ${s.bg} border border-transparent`}>
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{s.icon}</span>
                          <div>
                            <div className={`font-heading text-base font-bold ${s.text} ${lang === "hi" ? "font-hindi" : ""}`}>
                              {lang === "hi" && slot.nameHi ? slot.nameHi : slot.name}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-yellow-200/90 font-mono text-sm">{slot.startTime}</div>
                          <div className={`text-yellow-600/50 text-[10px] my-0.5 ${lang === "hi" ? "font-hindi" : ""}`}>{lang === "hi" ? "से" : "to"}</div>
                          <div className="text-yellow-200/90 font-mono text-sm">{slot.endTime}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          {/* ===== ABOUT CHOGHADIYA ===== */}
          <section className="mt-12 bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-8 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">
              {lang === "hi" ? "चौघड़िया के बारे में" : "About Choghadiya"}
            </h2>
            <p className="mb-4">
              Today's Choghadiya is a traditional Hindu timekeeping guide used to identify different periods of the day that are considered auspicious, neutral, or unfavorable for various activities. It is commonly checked before starting a journey, opening a business, beginning a new task, performing a puja, making an important purchase, or planning other significant activities.
            </p>
            <p className="mb-4">
              Choghadiya is especially popular in North and Western India and is often used along with the daily Panchang. Since its calculations are based on sunrise and sunset, Choghadiya timings change every day and vary according to location.
            </p>

            {!showMoreAbout ? (
              <button onClick={() => setShowMoreAbout(true)} className="text-yellow-400 hover:text-yellow-300 font-semibold text-sm underline underline-offset-4 mt-2 mb-4 block">
                {lang === "hi" ? "और देखें" : "See More"}
              </button>
            ) : (
              <>
                <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3 mt-8">What Is Choghadiya?</h2>
            <p className="mb-4">
              Choghadiya, also spelled Chogadia or Choghadiya Muhurat, is a traditional system for dividing the daytime and nighttime into specific time periods. A complete day and night are divided into 16 Choghadiya periods: 8 periods between sunrise and sunset, and 8 periods between sunset and the next sunrise.
            </p>
            <p className="mb-4">
              The seven main Choghadiya categories are:
            </p>
            <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2 grid grid-cols-2">
              <li>Amrit</li>
              <li>Shubh</li>
              <li>Labh</li>
              <li>Char</li>
              <li>Rog</li>
              <li>Kaal</li>
              <li>Udveg</li>
            </ul>
            <p className="mb-8">
              Amrit, Shubh and Labh are generally considered favorable. Char is generally considered suitable for activities involving movement, particularly travel. Rog, Kaal and Udveg are traditionally considered unfavorable for starting many auspicious activities.
            </p>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Seven Types of Choghadiya</h2>
            <div className="space-y-4 mb-8">
              <div>
                <strong className="text-yellow-300 block mb-1">Amrit Choghadiya</strong>
                <p>Amrit is traditionally considered one of the most auspicious Choghadiya periods. The word Amrit means nectar or immortality. This period is traditionally associated with favorable outcomes and is commonly preferred for important activities like ceremonies, travel, and religious work.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Shubh Choghadiya</strong>
                <p>Shubh means auspicious or favorable. It is considered suitable for many positive activities, including ceremonies, beginning studies, and starting important tasks.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Labh Choghadiya</strong>
                <p>Labh means gain or benefit. It is traditionally associated with financial gain, business and progress. It is often considered suitable for commercial activities.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Char Choghadiya</strong>
                <p>Char means movable. It is traditionally associated with movement and travel. It is therefore commonly considered suitable for starting a journey, generally viewed as a neutral period.</p>
              </div>
              <div>
                <strong className="text-red-300 block mb-1">Rog Choghadiya</strong>
                <p>Rog means illness or disease. It is traditionally considered unfavorable for starting important or auspicious activities.</p>
              </div>
              <div>
                <strong className="text-red-300 block mb-1">Kaal Choghadiya</strong>
                <p>Kaal is traditionally associated with time and is generally considered unfavorable for starting auspicious activities.</p>
              </div>
              <div>
                <strong className="text-red-300 block mb-1">Udveg Choghadiya</strong>
                <p>Udveg refers to anxiety, disturbance or agitation. It is traditionally considered unfavorable for many auspicious activities.</p>
              </div>
            </div>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">How Is Choghadiya Calculated?</h2>
            <p className="mb-4">
              Choghadiya is calculated using the local sunrise and sunset. The period from sunrise to sunset is divided into eight equal sections. The period from sunset to the following sunrise is also divided into eight equal sections.
            </p>
            <p className="mb-8">
              Because daylight and nighttime are not exactly the same length throughout the year, the duration of each Choghadiya changes. This is why the exact timing of today's Choghadiya is different from yesterday's or tomorrow's. The calculation also depends on location, so clock timings vary between cities.
            </p>

            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4 mt-10 border-t border-yellow-900/30 pt-6">Frequently Asked Questions About Today's Choghadiya</h2>
            <div className="space-y-6">
              <div>
                <strong className="text-yellow-300 block mb-1">What is today's Choghadiya?</strong>
                <p>Today's Choghadiya is a daily schedule showing traditional time periods classified as Amrit, Shubh, Labh, Char, Rog, Kaal and Udveg. It helps people identify traditionally favorable and unfavorable periods for different activities.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Which Choghadiya is considered the best?</strong>
                <p>Amrit, Shubh and Labh are generally considered favorable Choghadiya periods. The appropriate period can depend on the type of activity and other Panchang factors.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Which Choghadiya is good for travel?</strong>
                <p>Char Choghadiya is traditionally associated with travel and movement. It is commonly considered when selecting a time to begin a journey.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Which Choghadiya is good for business?</strong>
                <p>Labh Choghadiya is traditionally associated with gain and is commonly considered suitable for business and financial activities.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Is Choghadiya the same every day?</strong>
                <p>No. Choghadiya timings change every day because they are calculated using local sunrise and sunset.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Is Choghadiya the same in every city?</strong>
                <p>No. Choghadiya timings vary by location because sunrise and sunset occur at different times in different places.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What is the difference between Choghadiya and Panchang?</strong>
                <p>Panchang is a broader Hindu calendar system containing Tithi, Vara, Nakshatra, Yoga and Karana. Choghadiya is just one traditional system used to divide the day and night into specific periods.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Can Choghadiya be used alone for Muhurat?</strong>
                <p>Choghadiya can be used as one factor when selecting a traditional Muhurat. For important activities, other Panchang and astrological factors may also be considered.</p>
              </div>
            </div>
            
            <div className="mt-10 p-5 bg-yellow-900/10 rounded-xl border border-yellow-700/30">
              <h3 className="font-heading text-lg font-bold text-yellow-400 mb-2">Check Today's Choghadiya</h3>
              <p className="text-sm">
                Today's Choghadiya gives a simple way to understand the traditional time periods available throughout the day and night. For accurate daily timings, Choghadiya should be calculated according to the user's location. When planning an important religious ceremony, business opening, or journey, check Choghadiya together with the complete Panchang.
              </p>
            </div>

            <button onClick={() => setShowMoreAbout(false)} className="text-yellow-400 hover:text-yellow-300 font-semibold text-sm underline underline-offset-4 mt-8 block">
              {lang === "hi" ? "कम दिखाएं" : "Show Less"}
            </button>
          </>
        )}
      </section>        </main>

      )}
      {/* SEO Internal Links */}
      <nav aria-label="Related pages" className="max-w-5xl mx-auto px-4 py-8 border-t border-yellow-900/20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-yellow-700/60">
          <div>
            <div className="font-heading text-yellow-600/80 text-[10px] uppercase tracking-widest mb-2">Panchang</div>
            <ul className="space-y-1.5">
              <li><a href="/panchang" className="hover:text-yellow-400 transition-colors">Today&apos;s Panchang</a></li>
              <li><a href="/chogadhiya" className="hover:text-yellow-400 transition-colors">Choghadiya Muhurat</a></li>
              <li><a href="/rahukaal" className="hover:text-yellow-400 transition-colors">Rahu Kaal Today</a></li>
              <li><a href="/hora" className="hover:text-yellow-400 transition-colors">Hora Calculator</a></li>
            </ul>
          </div>
          <div>
            <div className="font-heading text-yellow-600/80 text-[10px] uppercase tracking-widest mb-2">Vrat &amp; Festivals</div>
            <ul className="space-y-1.5">
              <li><a href="/panchang" className="hover:text-yellow-400 transition-colors">Ekadashi Vrat</a></li>
              <li><a href="/panchang" className="hover:text-yellow-400 transition-colors">Purnima &amp; Amavasya</a></li>
              <li><a href="/panchang" className="hover:text-yellow-400 transition-colors">Hindu Festivals 2026</a></li>
            </ul>
          </div>
          <div>
            <div className="font-heading text-yellow-600/80 text-[10px] uppercase tracking-widest mb-2">Devotional</div>
            <ul className="space-y-1.5">
              <li><a href="/chalisa" className="hover:text-yellow-400 transition-colors">Hanuman Chalisa</a></li>
              <li><a href="/#devotional" className="hover:text-yellow-400 transition-colors">Aarti &amp; Bhajan</a></li>
              <li><a href="/#devotional" className="hover:text-yellow-400 transition-colors">Mantra &amp; Stotra</a></li>
            </ul>
          </div>
          <div>
            <div className="font-heading text-yellow-600/80 text-[10px] uppercase tracking-widest mb-2">Rashifal</div>
            <ul className="space-y-1.5">
              <li><a href="/rashifal" className="hover:text-yellow-400 transition-colors">Daily Rashifal</a></li>
              <li><a href="/rashifal" className="hover:text-yellow-400 transition-colors">Weekly Rashifal</a></li>
            </ul>
          </div>
        </div>
      </nav>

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
