"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import CitySelectorModal from "@/app/components/MandirpediaHome/components/CitySelectorModal";
import { fetchAllPanchangData, ChogadhiyaSlot } from "@/utils/panchangApi";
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
  const [chog, setChog] = useState<{ day: ChogadhiyaSlot[]; night: ChogadhiyaSlot[] } | null>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    setLoading(true);
    fetchAllPanchangData(city)
      .then((d) => setChog(d.chogadhiya))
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
          {lang === "hi" ? "आज का चौघड़िया" : "Aaj Ka Chogadhiya"}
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

      {!loading && chog && (
        <main className={`max-w-5xl mx-auto px-4 pb-16 transition-opacity duration-300`}>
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
          <section className="mt-12 bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-8 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">About Chogadhiya Muhurat</h2>
            <p className="mb-4">
              Chogadhiya is one of the most practical parts of the Vedic almanac: it divides the day from sunrise to sunset into eight equal parts, and the night from sunset to the next sunrise into eight more, giving sixteen easy-to-read windows. Each window is labelled Amrit, Shubh, Labh, Char, Kaal, Rog or Udveg, and the label immediately tells you whether the slot is favourable or to be avoided. Because the calculation depends on the exact sunrise and sunset of your chosen location, the Chogadhiya chart above is genuinely local — not a copy of a generic chart repurposed for your city.
            </p>
            <p className="mb-8">
              Merchants have historically relied on Chogadhiya to time the opening of a new account book, the signing of a lease, the dispatch of a shipment or the launch of a new product. Families use it for smaller decisions too — when to leave the house for an interview, when to place an important call, when to start a journey. The strength of Chogadhiya is that you do not need to consult a priest to read it: the labels are self-explanatory, and the slots repeat in a predictable order, so with a few days of practice most people can plan their day from a single glance.
            </p>

            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">The Seven Chogadhiya Names and Their Meaning</h2>
            <p className="mb-4">
              <strong className="text-yellow-300">Amrit</strong> means 'nectar' and is the most auspicious slot of the day — reserved for the most important beginnings, spiritual practice and healing work. <strong className="text-yellow-300">Shubh</strong> means 'auspicious' and is a broadly favourable window for meetings, ceremonies and starting positive work. <strong className="text-yellow-300">Labh</strong> means 'gain' and is especially recommended for financial matters, negotiations and any activity aimed at prosperity. <strong className="text-yellow-300">Char</strong> means 'moving' and is neutral-to-favourable, ideal for travel, deliveries and errands that need momentum without deep commitment.
            </p>
            <p className="mb-8">
              <strong className="text-red-300">Kaal</strong> means 'time' in the sense of Yama, and is avoided for new beginnings. <strong className="text-red-300">Rog</strong> means 'disease' and is traditionally shunned for health-related activities or important launches. <strong className="text-red-300">Udveg</strong> means 'anxiety' or 'unrest' and is best avoided for negotiations, contracts and delicate conversations. It is important to note that Kaal, Rog and Udveg are not 'bad luck' in a superstitious sense — they simply describe an energetic quality that Vedic sages found unsupportive for outward-focused, new-beginning activities. Routine work, cleaning, cooking and rest continue in these slots without concern.
            </p>

            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">Day and Night Chogadhiya</h2>
            <p className="mb-4">
              The Day Chogadhiya table above starts at sunrise and ends at sunset. The Night Chogadhiya table then begins at sunset and runs to the next sunrise. The order of the eight day slots depends on the weekday: for example Sunday begins with Udveg, Monday with Amrit, Tuesday with Rog and so on. This weekday sequencing is why the 'same' clock time can be Amrit today and Kaal tomorrow — the underlying pattern rotates with the ruling planet of the day.
            </p>
            <p className="mb-8">
              Night Chogadhiya follows its own weekday sequence and is especially useful for people whose work runs late — traders during festival seasons, medical professionals, transport operators, artists and priests conducting late-night pujas such as Mahashivratri jaagaran or Diwali Lakshmi puja. Even for daytime workers, the night chart is worth checking when planning a red-eye flight or a late-night return journey.
            </p>

            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">How to Use Chogadhiya to Plan Your Day</h2>
            <p className="mb-4">
              Start by identifying two or three important tasks on your day. For each, ask what quality the task needs: a healing or spiritual task suits Amrit, a financial or commercial task suits Labh, a general new beginning suits Shubh, and travel suits Char. Then scan the day chart above and match the task to the nearest window of the right type that falls outside Rahukaal (the highlighted inauspicious block). If the match is not perfect, prefer a Shubh or Amrit slot even if it is slightly earlier or later than the ideal clock time — the qualitative alignment matters more than a rigid schedule.
            </p>
            <p className="mb-8">
              Many small business owners write down the day's Amrit, Shubh and Labh timings on a slip of paper and keep it near the cash counter or on the phone home screen. This simple habit lets them time cash deposits, discount announcements, social media posts and vendor payments without repeatedly checking an app. If you plan a full week around Chogadhiya, you will notice a pleasant rhythm — a gentle nudge to slow down in Kaal and Rog windows, and a corresponding lift when Amrit and Labh arrive.
            </p>

            <h2 className="font-heading text-2xl font-semibold text-yellow-400 mb-4">When to Ignore Chogadhiya</h2>
            <p>
              Chogadhiya is a planning aid, not a cage. Emergencies — a hospital visit, an urgent call, a family need — always override the chart. Fixed appointments, court hearings, scheduled surgeries and pre-booked flights should be attended at their scheduled time regardless of Chogadhiya; you can still perform a brief Ganesh smaran before the activity to invite auspiciousness. Chogadhiya is at its most powerful when applied to the discretionary parts of your day: the moments where you actually have the freedom to choose 'now or an hour later'. Used with that discretion, the Chogadhiya chart above becomes a quiet daily companion, helping you flow with time rather than against it.
            </p>
          </section>        </main>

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
