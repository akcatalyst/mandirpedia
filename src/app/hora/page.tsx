"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import CitySelectorModal from "@/app/components/MandirpediaHome/components/CitySelectorModal";
import { fetchAllPanchangData, HoraSlot } from "@/utils/panchangApi";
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

export default function HoraPage() {
  const [city, setCity] = useState("New Delhi");
  const [cityModal, setCityModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hora, setHora] = useState<HoraSlot[] | null>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    setLoading(true);
    fetchAllPanchangData(city)
      .then((d) => setHora(d.hora))
      .finally(() => setLoading(false));
  }, [city]);

  const dayHora = hora?.filter((h) => h.meta === "Day") || [];
  const nightHora = hora?.filter((h) => h.meta === "Night") || [];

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
        <div className="text-4xl mb-3">⏳</div>
        <h1 className={`font-heading text-3xl md:text-4xl font-bold text-yellow-400 mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
          {lang === "hi" ? "आज का होरा" : "Aaj Ka Hora"}
        </h1>
        <p className="text-yellow-600/60 text-sm mt-2">{fmtDate(lang)}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 py-20">
          <div className="w-12 h-12 border-4 border-yellow-800/40 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-hindi text-yellow-600/60 text-sm">होरा लोड हो रहा है...</p>
        </div>
      )}

      {!loading && hora && (
        <main className={`max-w-5xl mx-auto px-4 pb-16 transition-opacity duration-300`}>
          <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-5 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Day */}
              <div>
                <SectionHead title={lang === "hi" ? "दिन की होरा" : "Day Hora"} lang={lang} />
                <div className="space-y-3">
                  {dayHora.map((slot, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-indigo-900/10 border border-indigo-900/30">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-indigo-900 text-indigo-400">
                          {i + 1}
                        </span>
                        <div>
                          <div className={`font-heading text-base font-bold text-indigo-300 ${lang === "hi" ? "font-hindi" : ""}`}>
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
                  ))}
                </div>
              </div>

              {/* Night */}
              <div>
                <SectionHead title={lang === "hi" ? "रात की होरा" : "Night Hora"} lang={lang} />
                <div className="space-y-3">
                  {nightHora.map((slot, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-purple-900/10 border border-purple-900/30">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-purple-900 text-purple-400">
                          {i + 1}
                        </span>
                        <div>
                          <div className={`font-heading text-base font-bold text-purple-300 ${lang === "hi" ? "font-hindi" : ""}`}>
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
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="mt-12 bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-8 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">About Hora</h2>
            <p className="mb-4">
              Hora (होरा) is a branch of Vedic astrology that deals with the division of time. The word 'Hora' comes from 'Ahoratra' which means day and night. A single day and night consist of 24 Horas, equivalent to 24 hours. The ruling planet of the day also rules the first Hora of that day. Each Hora is ruled by one of the 7 planets (Sun, Moon, Mars, Mercury, Jupiter, Venus, and Saturn) in a specific repeating sequence.
            </p>
            <p className="mb-4">
              Different Horas are considered auspicious or inauspicious for different types of activities. Knowing the ruling planet of the current Hora can help you align your activities with the corresponding planetary energies. For instance, the Hora of Venus is considered good for romance, arts, and buying jewelry, while the Hora of Mars is good for sports, competitions, and physical labor.
            </p>
          </section>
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
