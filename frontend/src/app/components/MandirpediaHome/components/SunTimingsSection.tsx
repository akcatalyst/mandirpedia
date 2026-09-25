import { SunTimings } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";

interface SunTimingsProps {
  data: SunTimings;
}

export default function SunTimingsSection({ data }: SunTimingsProps) {
  const { lang } = useLanguage();

  const timings = [
    { icon: "🌅", label: lang === "hi" ? "सूर्योदय" : "Sunrise", key: "sunrise", color: "from-orange-900/40 to-orange-950/20", border: "border-orange-700/30", text: "text-orange-300" },
    { icon: "☀️", label: lang === "hi" ? "मध्याह्न" : "Solar Noon", key: "solarNoon", color: "from-yellow-900/40 to-yellow-950/20", border: "border-yellow-700/30", text: "text-yellow-300" },
    { icon: "🌇", label: lang === "hi" ? "सूर्यास्त" : "Sunset", key: "sunset", color: "from-red-900/30 to-red-950/20", border: "border-red-800/30", text: "text-red-300" },
    { icon: "🌕", label: lang === "hi" ? "चंद्रोदय" : "Moonrise", key: "moonrise", color: "from-blue-900/30 to-blue-950/20", border: "border-blue-800/30", text: "text-blue-300" },
    { icon: "🌑", label: lang === "hi" ? "चंद्रास्त" : "Moonset", key: "moonset", color: "from-indigo-900/30 to-indigo-950/20", border: "border-indigo-800/30", text: "text-indigo-300" },
  ];

  return (
    <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="font-heading text-yellow-400 text-center text-sm uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
        {lang === "hi" ? "सूर्य और चंद्रमा का समय" : "Sun & Moon Timings"}
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-800/50" />
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {timings.map((t) => (
          <div
            key={t.key}
            className={`bg-gradient-to-br ${t.color} border ${t.border} rounded-xl p-4 text-center hover:scale-[1.02] transition-transform duration-200`}
          >
            <div className="text-2xl mb-2">{t.icon}</div>
            <div className={`font-heading text-lg font-bold ${t.text}`}>
              {data[t.key as keyof SunTimings]}
            </div>
            <div className={`text-yellow-200/50 text-xs mt-1 ${lang === "hi" ? "font-hindi" : ""}`}>
              {t.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
