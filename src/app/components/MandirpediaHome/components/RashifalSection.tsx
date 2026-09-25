"use client";
import { useState } from "react";
import { RashifalData, RASHIFAL_DATA } from "@/utils/panchangApi";
import RashiDetailModal from "./RashiDetailModal";
import { useLanguage } from "@/app/components/LanguageContext";

export default function RashifalSection() {
  const [selected, setSelected] = useState<RashifalData | null>(null);
  const { lang } = useLanguage();

  return (
    <>
      <section id="rashifal" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-6">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
          {lang === "hi" ? "आज का राशिफल" : "Aaj Ka Rashifal"}
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-800/50" />
        </h2>
        <p className="text-yellow-600/60 text-xs text-center mb-6 -mt-3">
          {lang === "hi" ? "अपना पूरा दैनिक राशिफल पढ़ने के लिए किसी भी राशि पर क्लिक करें" : "Click on any Rashi to read your complete daily horoscope"}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {RASHIFAL_DATA.map((rashi) => {
            const scoreColor =
              rashi.score >= 80 ? "text-green-400" :
              rashi.score >= 70 ? "text-yellow-400" : "text-orange-400";

            return (
              <button
                key={rashi.rashi}
                onClick={() => setSelected(rashi)}
                className="bg-[#1a1208] hover:bg-[#221a0d] border border-yellow-900/40 hover:border-yellow-600/60 rounded-xl p-4 text-center transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-0.5 group cursor-pointer"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                  {rashi.symbol}
                </div>
                <div className={`font-heading text-yellow-300 text-sm font-semibold mb-1 ${lang === "hi" ? "font-hindi text-base" : ""}`}>
                  {lang === "hi" ? rashi.rashiHindi : rashi.rashi}
                </div>
                {/* Score bar */}
                <div className="w-full bg-yellow-950/60 rounded-full h-1 mb-1 mt-2">
                  <div
                    className={`h-1 rounded-full transition-all ${
                      rashi.score >= 80 ? "bg-green-500" :
                      rashi.score >= 70 ? "bg-yellow-500" : "bg-orange-500"
                    }`}
                    style={{ width: `${rashi.score}%` }}
                  />
                </div>
                <div className={`text-xs font-bold ${scoreColor}`}>{rashi.score}%</div>
                {/* Preview text */}
                <div className={`mt-2 text-yellow-600/50 text-[10px] line-clamp-2 ${lang === "hi" ? "font-hindi" : ""}`}>
                  {rashi.prediction.substring(0, 50)}...
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {selected && (
        <RashiDetailModal data={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
