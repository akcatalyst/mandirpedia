import { SunTimings } from "@/lib/panchangApi";

interface SunTimingsProps {
  data: SunTimings;
}

const timings = [
  { icon: "🌅", label: "Sunrise", labelHi: "सूर्योदय", key: "sunrise", color: "from-orange-900/40 to-orange-950/20", border: "border-orange-700/30", text: "text-orange-300" },
  { icon: "☀️", label: "Solar Noon", labelHi: "मध्याह्न", key: "solarNoon", color: "from-yellow-900/40 to-yellow-950/20", border: "border-yellow-700/30", text: "text-yellow-300" },
  { icon: "🌇", label: "Sunset", labelHi: "सूर्यास्त", key: "sunset", color: "from-red-900/30 to-red-950/20", border: "border-red-800/30", text: "text-red-300" },
  { icon: "🌕", label: "Moonrise", labelHi: "चंद्रोदय", key: "moonrise", color: "from-blue-900/30 to-blue-950/20", border: "border-blue-800/30", text: "text-blue-300" },
  { icon: "🌑", label: "Moonset", labelHi: "चंद्रास्त", key: "moonset", color: "from-indigo-900/30 to-indigo-950/20", border: "border-indigo-800/30", text: "text-indigo-300" },
];

export default function SunTimingsSection({ data }: SunTimingsProps) {
  return (
    <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="font-heading text-yellow-400 text-center text-sm uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
        Sun & Moon Timings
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
            <div className="text-yellow-200/50 text-xs mt-1">{t.label}</div>
            <div className="font-hindi text-yellow-200/40 text-xs">{t.labelHi}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
