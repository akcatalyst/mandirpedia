import Link from "next/link";
import { RahuKaal, Muhurta } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";

interface Props {
  rahuKaal: RahuKaal;
  muhurta: Muhurta;
}


export default function RahuKaalSection({ rahuKaal, muhurta }: Props) {
  const { lang } = useLanguage();

  const inauspicious = [
    { icon: "☿", label: lang === "hi" ? "राहुकाल" : "Rahukaal", ...rahuKaal.rahuKaal, color: "from-red-950/60 to-red-900/20", border: "border-red-800/40", text: "text-red-300", badge: "bg-red-950 text-red-400 border-red-800/50" },
    { icon: "⚡", label: lang === "hi" ? "यमगण्ड" : "Yamaganda", ...rahuKaal.yamaganda, color: "from-orange-950/60 to-orange-900/20", border: "border-orange-800/40", text: "text-orange-300", badge: "bg-orange-950 text-orange-400 border-orange-800/50" },
    { icon: "🌑", label: lang === "hi" ? "गुलिक काल" : "Gulika Kaal", ...rahuKaal.gulika, color: "from-purple-950/60 to-purple-900/20", border: "border-purple-800/40", text: "text-purple-300", badge: "bg-purple-950 text-purple-400 border-purple-800/50" },
  ];

  const auspicious = [
    { icon: "🔱", label: lang === "hi" ? "ब्रह्म मुहूर्त" : "Brahma Muhurta", ...muhurta.brahmaMuhurta, color: "from-yellow-950/60 to-yellow-900/20", border: "border-yellow-700/40", text: "text-yellow-300" },
    { icon: "✨", label: lang === "hi" ? "अभिजित मुहूर्त" : "Abhijit Muhurta", ...muhurta.abhijitMuhurta, color: "from-green-950/60 to-green-900/20", border: "border-green-800/40", text: "text-green-300" },
  ];

  return (
    <section id="rahukaal" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      {/* Inauspicious */}
      <h2 className="font-heading text-red-400/80 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-5">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-red-900/50" />
        {lang === "hi" ? "अशुभ काल" : "Inauspicious Timings"}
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
                  <div className={`font-heading text-yellow-200/90 text-sm font-semibold ${lang === "hi" ? "font-hindi" : ""}`}>{t.label}</div>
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
        {lang === "hi" ? "शुभ मुहूर्त" : "Auspicious Muhurta"}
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
                <div className={`font-heading text-yellow-200/90 text-sm font-semibold ${lang === "hi" ? "font-hindi" : ""}`}>{t.label}</div>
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

      <div className="mt-6 text-center">
        <Link href="/rahukaal" className={`text-xs text-yellow-500/70 hover:text-yellow-400 transition-colors underline underline-offset-2 ${lang === "hi" ? "font-hindi text-sm" : ""}`}>
          {lang === "hi" ? "पूरा राहुकाल विवरण →" : "View full Rahukaal details →"}
        </Link>
      </div>
    </section>
  );
}
