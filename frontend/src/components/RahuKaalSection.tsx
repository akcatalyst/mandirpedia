import { RahuKaal, Muhurta } from "@/lib/panchangApi";

interface Props {
  rahuKaal: RahuKaal;
  muhurta: Muhurta;
}

export default function RahuKaalSection({ rahuKaal, muhurta }: Props) {
  const inauspicious = [
    { icon: "☿", label: "Rahukaal", labelHi: "राहुकाल", ...rahuKaal.rahuKaal, color: "from-red-950/60 to-red-900/20", border: "border-red-800/40", text: "text-red-300", badge: "bg-red-950 text-red-400 border-red-800/50" },
    { icon: "⚡", label: "Yamaganda", labelHi: "यमगण्ड", ...rahuKaal.yamaganda, color: "from-orange-950/60 to-orange-900/20", border: "border-orange-800/40", text: "text-orange-300", badge: "bg-orange-950 text-orange-400 border-orange-800/50" },
    { icon: "🌑", label: "Gulika Kaal", labelHi: "गुलिक काल", ...rahuKaal.gulika, color: "from-purple-950/60 to-purple-900/20", border: "border-purple-800/40", text: "text-purple-300", badge: "bg-purple-950 text-purple-400 border-purple-800/50" },
  ];

  const auspicious = [
    { icon: "🔱", label: "Brahma Muhurta", labelHi: "ब्रह्म मुहूर्त", ...muhurta.brahmaMuhurta, color: "from-yellow-950/60 to-yellow-900/20", border: "border-yellow-700/40", text: "text-yellow-300" },
    { icon: "✨", label: "Abhijit Muhurta", labelHi: "अभिजित मुहूर्त", ...muhurta.abhijitMuhurta, color: "from-green-950/60 to-green-900/20", border: "border-green-800/40", text: "text-green-300" },
  ];

  return (
    <section id="rahukaal" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Inauspicious */}
      <h2 className="font-heading text-red-400/80 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-5">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-red-900/50" />
        Inauspicious Timings
        <span className="font-hindi text-red-600/60 text-base font-normal">अशुभ काल</span>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-red-900/50" />
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {inauspicious.map((t) => (
          <div
            key={t.label}
            className={`bg-gradient-to-br ${t.color} border ${t.border} rounded-xl p-5 hover:scale-[1.01] transition-transform duration-200`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{t.icon}</span>
                <div>
                  <div className="font-heading text-yellow-200/90 text-sm font-semibold">{t.label}</div>
                  <div className="font-hindi text-yellow-600/50 text-xs">{t.labelHi}</div>
                </div>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${t.badge}`}>
                Avoid
              </span>
            </div>
            <div className={`font-heading text-base font-bold ${t.text}`}>
              {t.startTime} – {t.endTime}
            </div>
          </div>
        ))}
      </div>

      {/* Auspicious Muhurta */}
      <h2 className="font-heading text-green-400/80 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-5">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-green-900/50" />
        Auspicious Muhurta
        <span className="font-hindi text-green-600/60 text-base font-normal">शुभ मुहूर्त</span>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-green-900/50" />
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {auspicious.map((t) => (
          <div
            key={t.label}
            className={`bg-gradient-to-br ${t.color} border ${t.border} rounded-xl p-5 hover:scale-[1.01] transition-transform duration-200`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{t.icon}</span>
              <div>
                <div className="font-heading text-yellow-200/90 text-sm font-semibold">{t.label}</div>
                <div className="font-hindi text-yellow-600/50 text-xs">{t.labelHi}</div>
              </div>
              <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-green-950 text-green-400 border border-green-800/50 font-semibold">
                ✓ Good
              </span>
            </div>
            <div className={`font-heading text-base font-bold ${t.text}`}>
              {t.startTime} – {t.endTime}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
