"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CitySelectorModal from "@/components/CitySelectorModal";
import { fetchAllPanchangData, HoraSlot } from "@/lib/panchangApi";

function fmtDate() {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

function SectionHead({ title, hi }: { title: string; hi: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-yellow-700/50" />
      <h2 className="font-heading text-yellow-400 text-xs uppercase tracking-[0.2em]">{title}</h2>
      <span className="font-hindi text-yellow-600/60 text-sm">{hi}</span>
    </div>
  );
}

export default function HoraPage() {
  const [city, setCity] = useState("New Delhi");
  const [cityModal, setCityModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hora, setHora] = useState<HoraSlot[] | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchAllPanchangData(city)
      .then((d) => setHora(d.hora))
      .finally(() => setLoading(false));
  }, [city]);

  const dayHora = hora?.filter((h) => h.meta === "Day") || [];
  const nightHora = hora?.filter((h) => h.meta === "Night") || [];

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
        <div className="text-4xl mb-3">⏳</div>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-yellow-400 mb-2">
          Aaj Ka Hora
        </h1>
        <p className="font-hindi text-yellow-200/60 text-base">आज का होरा मुहूर्त</p>
        <p className="text-yellow-600/60 text-sm mt-2">{fmtDate()}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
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
                <SectionHead title="Day Hora" hi="दिन की होरा" />
                <div className="space-y-3">
                  {dayHora.map((slot, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-indigo-900/10 border border-indigo-900/30">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-indigo-900 text-indigo-400">
                          {i + 1}
                        </span>
                        <div>
                          <div className="font-heading text-base font-bold text-indigo-300">{slot.name}</div>
                          {slot.nameHi && slot.nameHi !== slot.name && (
                            <div className="font-hindi text-yellow-600/70 text-xs mt-0.5">{slot.nameHi}</div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-yellow-200/90 font-mono text-sm">{slot.startTime}</div>
                        <div className="text-yellow-600/50 text-[10px] my-0.5">to</div>
                        <div className="text-yellow-200/90 font-mono text-sm">{slot.endTime}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Night */}
              <div>
                <SectionHead title="Night Hora" hi="रात की होरा" />
                <div className="space-y-3">
                  {nightHora.map((slot, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-purple-900/10 border border-purple-900/30">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-purple-900 text-purple-400">
                          {i + 1}
                        </span>
                        <div>
                          <div className="font-heading text-base font-bold text-purple-300">{slot.name}</div>
                          {slot.nameHi && slot.nameHi !== slot.name && (
                            <div className="font-hindi text-yellow-600/70 text-xs mt-0.5">{slot.nameHi}</div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-yellow-200/90 font-mono text-sm">{slot.startTime}</div>
                        <div className="text-yellow-600/50 text-[10px] my-0.5">to</div>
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
