"use client";
import { PanchangData } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";

interface PanchangModalProps {
  data: PanchangData;
  onClose: () => void;
}

const rows = [
  { label: "Tithi", labelHi: "तिथि", icon: "🌙" },
  { label: "Nakshatra", labelHi: "नक्षत्र", icon: "⭐" },
  { label: "Yoga", labelHi: "योग", icon: "🔱" },
  { label: "Karana", labelHi: "करण", icon: "🌀" },
  { label: "Vara", labelHi: "वार", icon: "📆" },
  { label: "Paksha", labelHi: "पक्ष", icon: "🌓" },
  { label: "Sun Rashi", labelHi: "सूर्य राशि", icon: "☀️" },
  { label: "Moon Rashi", labelHi: "चंद्र राशि", icon: "🌕" },
];

export default function PanchangModal({ data, onClose }: PanchangModalProps) {
  const { lang } = useLanguage();

  const values: Record<string, { value: string; extra?: string }> = {
    Tithi: { value: `${data.tithi.paksha} ${data.tithi.name}`, extra: `Ends at ${data.tithi.endTime}` },
    Nakshatra: { value: data.nakshatra.name, extra: `Lord: ${data.nakshatra.lord} | Ends at ${data.nakshatra.endTime}` },
    Yoga: { value: data.yoga.name, extra: `Ends at ${data.yoga.endTime}` },
    Karana: { value: data.karana.name, extra: `Ends at ${data.karana.endTime}` },
    Vara: { value: data.vara.name },
    Paksha: { value: data.paksha.name },
    "Sun Rashi": { value: data.sunRashi.name },
    "Moon Rashi": { value: data.moonRashi.name },
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-[#120e09] border border-yellow-700/50 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-yellow-900/40">
          <div>
            <div className={`font-heading text-yellow-400 text-lg font-bold tracking-wider ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" ? "पूरा पंचांग" : "Complete Panchang"}
            </div>
            <div className="text-yellow-600/70 text-xs">Indore (Madhya Pradesh)</div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-yellow-900/30 hover:bg-yellow-900/60 text-yellow-400 flex items-center justify-center transition-all text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          {rows.map((row) => {
            const val = values[row.label];
            return (
              <div
                key={row.label}
                className="flex items-start gap-4 p-3 rounded-xl bg-[#1a1208] border border-yellow-900/30 hover:border-yellow-700/40 transition-colors"
              >
                <span className="text-xl mt-0.5">{row.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`font-heading text-yellow-400 text-sm font-semibold ${lang === "hi" ? "font-hindi" : ""}`}>
                      {lang === "hi" ? row.labelHi : row.label}
                    </span>
                  </div>
                  <div className="text-yellow-100 text-sm font-medium">{val?.value}</div>
                  {val?.extra && (
                    <div className="text-yellow-600/50 text-xs mt-0.5">{val.extra}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Shubh Info */}
        <div className="mx-6 mb-6 p-4 rounded-xl bg-gradient-to-br from-green-950/40 to-green-900/20 border border-green-800/30">
          <div className="font-heading text-green-400 text-xs uppercase tracking-wider mb-2">Shubh Vivaran</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="text-yellow-200/60">Panchang Type: <span className="text-yellow-300">Vedic / Drik</span></div>
            <div className="text-yellow-200/60">Amavasya: <span className="text-yellow-300">No</span></div>
            <div className="text-yellow-200/60">Purnima: <span className="text-yellow-300">No</span></div>
            <div className="text-yellow-200/60">Ekadashi: <span className="text-yellow-300">No</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
