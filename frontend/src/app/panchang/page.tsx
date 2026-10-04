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
  const [showMoreAbout, setShowMoreAbout] = useState(false);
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
          {lang === "hi" ? `आज का पंचांग — ${city}` : `Today's Panchang ${city}`}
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

          {/* ===== ABOUT PANCHANG ===== */}
          <section className="mt-12 bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-8 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">
              {lang === "hi" ? "पंचांग के बारे में" : "About Panchang"}
            </h2>
            <p className="mb-4">
              Today’s Panchang is a daily Hindu calendar that provides important information about the date, Tithi, Nakshatra, Yoga, Karana, sunrise, sunset, Rahu Kaal, Choghadiya, Muhurat and other traditional time periods. Panchang is widely used to understand the Hindu lunar calendar and to plan religious activities, festivals, vrat, puja and auspicious ceremonies.
            </p>
            <p className="mb-4">
              The word Panchang comes from the Sanskrit words Pancha, meaning five, and Anga, meaning parts. The five main elements of Panchang are Tithi, Vara, Nakshatra, Yoga and Karana. Together, these elements describe the position and movement of the Sun and Moon and form the foundation of the traditional Hindu calendar.
            </p>

            {!showMoreAbout ? (
              <button onClick={() => setShowMoreAbout(true)} className="text-yellow-400 hover:text-yellow-300 font-semibold text-sm underline underline-offset-4 mt-2 mb-4 block">
                {lang === "hi" ? "और देखें" : "See More"}
              </button>
            ) : (
              <>
                <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3 mt-8">What Is Panchang?</h2>
            <p className="mb-4">
              Panchang is a traditional Hindu calendar based mainly on the movements of the Sun and Moon. Unlike the Gregorian calendar, which follows fixed dates and months, the Hindu calendar also considers lunar days, lunar constellations and astronomical positions.
            </p>
            <p className="mb-4">
              A daily Panchang helps people find information such as:
            </p>
            <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-1 ml-2">
              <li>Today's Tithi, Nakshatra, Yoga, and Karana</li>
              <li>Today's Hindu day and lunar month</li>
              <li>Sunrise, sunset, Moonrise, and moonset</li>
              <li>Rahu Kaal, Yamaganda, Gulika Kaal</li>
              <li>Abhijit Muhurat and Choghadiya</li>
              <li>Auspicious and inauspicious timings</li>
              <li>Vrat and festival information</li>
            </ul>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Five Main Parts of Panchang</h2>
            <p className="mb-2">
              <strong className="text-yellow-300">1. Tithi:</strong> Represents the lunar day. It is calculated based on the angular distance between the Sun and Moon. There are 30 Tithis in a lunar month, divided into Shukla Paksha (waxing phase) and Krishna Paksha (waning phase).
            </p>
            <p className="mb-2">
              <strong className="text-yellow-300">2. Vara:</strong> Means the weekday. There are seven Varas: Ravivar, Somvar, Mangalvar, Budhvar, Guruvar, Shukravar, and Shanivar. Each day has traditional associations with particular deities and planetary influences.
            </p>
            <p className="mb-2">
              <strong className="text-yellow-300">3. Nakshatra:</strong> Refers to the lunar constellation through which the Moon is passing. The traditional Hindu system recognizes 27 Nakshatras, beginning with Ashwini and ending with Revati.
            </p>
            <p className="mb-2">
              <strong className="text-yellow-300">4. Yoga:</strong> Calculated using the positions of the Sun and Moon. There are 27 traditional Yogas. Each Yoga has a specific duration and changes during the day depending on astronomical calculations.
            </p>
            <p className="mb-8">
              <strong className="text-yellow-300">5. Karana:</strong> Represents half of a Tithi. Since each Tithi contains two Karanas, Karana changes more frequently than Tithi.
            </p>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Shukla Paksha and Krishna Paksha</h2>
            <p className="mb-8">
              The Hindu lunar month is divided into two phases. Shukla Paksha begins after Amavasya and continues until Purnima. During this period, the visible portion of the Moon gradually increases. Krishna Paksha begins after Purnima and continues until Amavasya. During this phase, the visible portion of the Moon gradually decreases. The two Pakshas are important for determining the dates of many Hindu festivals and religious observances.
            </p>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Why Do People Check Today's Panchang?</h2>
            <p className="mb-4">
              People check today's Panchang for several traditional and practical reasons. A daily Panchang can help you find the current Tithi, Nakshatra and lunar month, check the timings of Rahu Kaal and Choghadiya, and identify important Hindu festivals and vrat. Many people also use Panchang when planning:
            </p>
            <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-1 ml-2 grid grid-cols-2">
              <li>Puja and Havan</li>
              <li>Religious ceremonies</li>
              <li>Vrat and fasting</li>
              <li>Weddings</li>
              <li>Griha Pravesh</li>
              <li>Naming and Mundan ceremonies</li>
              <li>Business openings</li>
              <li>Vehicle purchases</li>
            </ul>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Important Daily Elements</h2>
            <div className="space-y-4 mb-8">
              <div>
                <strong className="text-yellow-300 block mb-1">What Is Rahu Kaal?</strong>
                <p>Rahu Kaal is a daily period traditionally considered unsuitable for beginning important new activities. It occurs once every day and its timing changes according to the weekday and local sunrise and sunset.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What Is Choghadiya?</strong>
                <p>Choghadiya divides the day and night into several time periods. It is traditionally used to identify favorable and unfavorable periods for different activities. The main categories include Amrit, Shubh, Labh, Char, Rog, Kaal, and Udveg.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What Is Abhijit Muhurat?</strong>
                <p>Abhijit Muhurat is a traditional auspicious period that generally occurs around midday. It is often considered a favorable time for beginning certain activities.</p>
              </div>
            </div>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Panchang and Hindu Festivals</h2>
            <p className="mb-4">
              Panchang plays an important role in determining the dates of Hindu festivals. Many festivals are based on a particular Tithi, Nakshatra or combination of astronomical factors rather than a fixed Gregorian date. Festivals such as Diwali, Holi, Janmashtami, Navratri, and Mahashivratri are calculated using Hindu calendar principles.
            </p>
            <p className="mb-8">
              Panchang is also commonly used to determine fasting days like Ekadashi, Purnima Vrat, Amavasya Vrat, Pradosh Vrat, and Sankashti Chaturthi.
            </p>

            <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Why Panchang Timings Differ by City</h2>
            <p className="mb-4">
              One of the most important things to understand about Panchang is that timings are location-specific. Sunrise and sunset do not occur at the same time in Delhi, Mumbai, Lucknow, Jaipur, Bengaluru or other cities. As a result, several Panchang timings can change depending on the location.
            </p>
            <p className="mb-8">
              For this reason, a good today's Panchang should allow users to select their city. Muhurat, Rahu Kaal, Choghadiya and other time periods are all affected by local astronomical conditions.
            </p>

            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4 mt-10 border-t border-yellow-900/30 pt-6">Frequently Asked Questions About Today's Panchang</h2>
            <div className="space-y-6">
              <div>
                <strong className="text-yellow-300 block mb-1">What is today's Panchang?</strong>
                <p>Today's Panchang is the daily Hindu calendar containing information about Tithi, Nakshatra, Yoga, Karana, Vara, sunrise, sunset, Rahu Kaal, Choghadiya, Muhurat, festivals and vrat.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What are the five parts of Panchang?</strong>
                <p>The five main parts of Panchang are Tithi, Vara, Nakshatra, Yoga and Karana.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Why is Tithi important in Panchang?</strong>
                <p>Tithi represents the lunar day and is used to determine many Hindu festivals, vrat, religious observances and traditional ceremonies.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Does Panchang change every day?</strong>
                <p>Yes. Panchang details change continuously because they are based on the movements and positions of the Sun and Moon.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Does Panchang depend on location?</strong>
                <p>Yes. Many Panchang timings depend on the location because sunrise, sunset and other astronomical events vary from city to city.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What is Rahu Kaal in Panchang?</strong>
                <p>Rahu Kaal is a daily period traditionally considered unsuitable for starting important new activities. Its timing changes each day and depends on the local sunrise and sunset.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What is Choghadiya?</strong>
                <p>Choghadiya is a traditional system that divides the day and night into different time periods and is used to identify favorable and unfavorable periods for various activities.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">What is Abhijit Muhurat?</strong>
                <p>Abhijit Muhurat is a traditional auspicious period that generally occurs around midday. Its exact timing varies by date and location.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Can Panchang be used to find Hindu festival dates?</strong>
                <p>Yes. Panchang is one of the traditional systems used to determine Hindu festival and vrat dates based on Tithi, Nakshatra and other calendar calculations.</p>
              </div>
              <div>
                <strong className="text-yellow-300 block mb-1">Is today's Panchang the same everywhere in India?</strong>
                <p>The basic Panchang principles remain the same, but exact timings can differ by location. Regional calendar traditions can also affect how lunar months and certain observances are represented.</p>
              </div>
            </div>

            <div className="mt-10 p-5 bg-yellow-900/10 rounded-xl border border-yellow-700/30">
              <h3 className="font-heading text-lg font-bold text-yellow-400 mb-2">Check Today's Panchang</h3>
              <p className="text-sm">
                Checking today's Panchang provides a simple way to understand the Hindu calendar for the day. From Tithi and Nakshatra to Rahu Kaal, Choghadiya, Muhurat, festivals and vrat, Panchang brings important daily Hindu calendar information together in one place. For accurate timings, always select your city or location before using Panchang information for a religious ceremony, fasting, Muhurat or other important activity.
              </p>
            </div>

            <button onClick={() => setShowMoreAbout(false)} className="text-yellow-400 hover:text-yellow-300 font-semibold text-sm underline underline-offset-4 mt-8 block">
              {lang === "hi" ? "कम दिखाएं" : "Show Less"}
            </button>
          </>
        )}
      </section>

        </main>
      )}

      {/* SEO Internal Links */}
      <nav aria-label="Related Panchang pages" className="max-w-5xl mx-auto px-4 py-8 border-t border-yellow-900/20">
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
