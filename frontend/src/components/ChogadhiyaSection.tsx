import Link from "next/link";
import { ChogadhiyaSlot } from "@/lib/panchangApi";


interface ChogadhiyaProps {
  day: ChogadhiyaSlot[];
  night: ChogadhiyaSlot[];
}

const badgeClass = {
  good: "bg-green-950 text-green-400 border border-green-800/50",
  bad: "bg-red-950 text-red-400 border border-red-800/50",
  neutral: "bg-indigo-950 text-indigo-400 border border-indigo-800/50",
};

const nameHindi: Record<string, string> = {
  Amrit: "अमृत", Shubh: "शुभ", Labh: "लाभ", Char: "चर",
  Kaal: "काल", Rog: "रोग", Udveg: "उद्वेग", Vaar: "वार",
};

function ChogadhiyaTable({ slots, title, titleHi }: { slots: ChogadhiyaSlot[]; title: string; titleHi: string }) {
  return (
    <div className="bg-[#1a1208] border border-yellow-900/40 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-yellow-900/30 bg-yellow-900/10">
        <div className="font-heading text-yellow-400 text-sm font-semibold">{title}</div>
        <div className="font-hindi text-yellow-600/60 text-xs">{titleHi}</div>
      </div>
      <div className="divide-y divide-yellow-900/20">
        {slots.map((slot, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-4 py-2.5 hover:bg-yellow-400/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  slot.type === "good" ? "bg-green-900 text-green-400" :
                  slot.type === "bad" ? "bg-red-900 text-red-400" : "bg-indigo-900 text-indigo-400"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <span className="font-heading text-yellow-200 text-sm">{slot.name}</span>
                {nameHindi[slot.name] && (
                  <span className="font-hindi text-yellow-600/50 text-xs ml-2">({nameHindi[slot.name]})</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-600/60 text-xs hidden sm:block">{slot.startTime} – {slot.endTime}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase ${badgeClass[slot.type]}`}>
                {slot.type === "good" ? "✓ Good" : slot.type === "bad" ? "✗ Bad" : "Neutral"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ChogadhiyaSection({ day, night }: ChogadhiyaProps) {
  return (
    <section id="chogadhiya" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-6">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
        Chogadhiya
        <span className="font-hindi text-yellow-600 text-base font-normal">चौघड़िया</span>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-800/50" />
      </h2>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-5 justify-center">
        {[
          { type: "good", label: "Amrit, Shubh, Labh, Char — Auspicious" },
          { type: "bad", label: "Kaal, Rog, Udveg — Inauspicious" },
        ].map((l) => (
          <div key={l.type} className="flex items-center gap-1.5 text-xs text-yellow-600/70">
            <span className={`w-2 h-2 rounded-full ${l.type === "good" ? "bg-green-500" : "bg-red-500"}`} />
            {l.label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChogadhiyaTable slots={day} title="Day Chogadhiya" titleHi="दिन चौघड़िया" />
        <ChogadhiyaTable slots={night} title="Night Chogadhiya" titleHi="रात चौघड़िया" />
      </div>

      <div className="mt-4 text-center">
        <Link href="/chogadhiya" className="text-xs text-yellow-500/60 hover:text-yellow-400 transition-colors underline underline-offset-2">
          View full Chogadhiya details →
        </Link>
      </div>
    </section>
  );
}
