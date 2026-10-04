import { SunTimings } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";

interface SunTimingsProps {
  data: SunTimings;
}

export default function SunTimingsSection({ data }: SunTimingsProps) {
  const { lang } = useLanguage();

  const timings = [
    {
      icon: "🌅",
      label: lang === "hi" ? "सूर्योदय" : "Sunrise",
      key: "sunrise",
      border: "border-orange-200",
      text: "text-orange-500",
      sub: "text-stone-400",
    },
    {
      icon: "☀️",
      label: lang === "hi" ? "मध्याह्न" : "Solar Noon",
      key: "solarNoon",
      border: "border-yellow-200",
      text: "text-yellow-600",
      sub: "text-stone-400",
    },
    {
      icon: "🌇",
      label: lang === "hi" ? "सूर्यास्त" : "Sunset",
      key: "sunset",
      border: "border-red-200",
      text: "text-red-500",
      sub: "text-stone-400",
    },
    {
      icon: "🌕",
      label: lang === "hi" ? "चंद्रोदय" : "Moonrise",
      key: "moonrise",
      border: "border-blue-200",
      text: "text-blue-500",
      sub: "text-stone-400",
    },
    {
      icon: "🌑",
      label: lang === "hi" ? "चंद्रास्त" : "Moonset",
      key: "moonset",
      border: "border-indigo-200",
      text: "text-indigo-500",
      sub: "text-stone-400",
    },
  ];

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="text-yellow-700 text-center text-xs uppercase tracking-[0.25em] mb-7 flex items-center gap-3 font-semibold">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-300/60" />
        {lang === "hi" ? "सूर्य और चंद्रमा का समय" : "Sun & Moon Timings"}
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-300/60" />
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {timings.map((t) => (
          <div
            key={t.key}
            className={`
              bg-white rounded-2xl border ${t.border}
              p-5 text-center
              transition-all duration-200
              hover:shadow-md hover:scale-[1.02]
              cursor-default
            `}
          >
            <div className="text-3xl mb-2 leading-none">{t.icon}</div>

            <div className={`text-lg font-bold ${t.text}`}>
              {data[t.key as keyof SunTimings]}
            </div>

            <div className={`text-[11px] mt-1.5 font-medium uppercase tracking-widest ${t.sub} ${lang === "hi" ? "font-hindi normal-case" : ""}`}>
              {t.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
