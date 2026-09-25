"use client";
import { RashifalData } from "@/utils/panchangApi";

interface Props {
  data: RashifalData;
  onClose: () => void;
}

export default function RashiDetailModal({ data, onClose }: Props) {
  const scoreColor =
    data.score >= 80 ? "text-green-400" :
    data.score >= 70 ? "text-yellow-400" : "text-orange-400";

  const scoreBarColor =
    data.score >= 80 ? "bg-green-500" :
    data.score >= 70 ? "bg-yellow-500" : "bg-orange-500";

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-[#120e09] border border-yellow-700/50 rounded-2xl max-w-lg w-full max-h-[88vh] overflow-y-auto shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-yellow-900/40 bg-gradient-to-r from-yellow-900/20 to-transparent">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{data.symbol}</span>
            <div>
              <div className="font-heading text-yellow-400 text-xl font-bold">{data.rashi}</div>
              <div className="font-hindi text-yellow-600/70 text-sm">{data.rashiHindi} • Lord: {data.lord}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-yellow-900/30 hover:bg-yellow-900/60 text-yellow-400 flex items-center justify-center transition-all text-sm font-bold shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Score */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-heading text-yellow-400 text-xs uppercase tracking-wider">Today's Score</span>
              <span className={`font-heading text-lg font-bold ${scoreColor}`}>{data.score}/100</span>
            </div>
            <div className="w-full bg-yellow-950 rounded-full h-2">
              <div className={`h-2 rounded-full ${scoreBarColor}`} style={{ width: `${data.score}%` }} />
            </div>
          </div>

          {/* Main Prediction */}
          <div className="bg-[#1a1208] border border-yellow-900/30 rounded-xl p-4">
            <div className="font-heading text-yellow-400 text-xs uppercase tracking-wider mb-2">📖 Aaj Ka Rashifal</div>
            <p className="font-hindi text-yellow-100/80 text-sm leading-relaxed">{data.prediction}</p>
          </div>

          {/* Sections */}
          <div className="grid grid-cols-1 gap-3">
            {[
              { icon: "💼", label: "Career", labelHi: "करियर", value: data.career },
              { icon: "❤️", label: "Love & Relationship", labelHi: "प्रेम", value: data.love },
              { icon: "🏥", label: "Health", labelHi: "स्वास्थ्य", value: data.health },
            ].map((s) => (
              <div key={s.label} className="bg-[#1a1208] border border-yellow-900/30 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <span>{s.icon}</span>
                  <span className="font-heading text-yellow-400 text-xs uppercase tracking-wider">{s.label}</span>
                  <span className="font-hindi text-yellow-700/50 text-xs">({s.labelHi})</span>
                </div>
                <p className="font-hindi text-yellow-100/70 text-sm">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Lucky */}
          <div className="bg-gradient-to-br from-yellow-950/40 to-yellow-900/20 border border-yellow-700/30 rounded-xl p-4">
            <div className="font-heading text-yellow-400 text-xs uppercase tracking-wider mb-3">🍀 Lucky Elements</div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Color", labelHi: "रंग", value: data.lucky.color },
                { label: "Number", labelHi: "अंक", value: data.lucky.number },
                { label: "Day", labelHi: "दिन", value: data.lucky.day },
              ].map((l) => (
                <div key={l.label} className="bg-yellow-900/20 rounded-lg p-2">
                  <div className="text-yellow-200 font-semibold text-sm">{l.value}</div>
                  <div className="text-yellow-600/60 text-[10px]">{l.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
