"use client";
import { useState } from "react";
import { PanchangData } from "@/lib/panchangApi";
import PanchangModal from "./PanchangModal";

interface PanchangSectionProps {
  data: PanchangData;
}

export default function PanchangSection({ data }: PanchangSectionProps) {
  const [open, setOpen] = useState(false);

  const cards = [
    {
      key: "tithi",
      icon: "🌙",
      label: "Tithi",
      labelHi: "तिथि",
      value: `${data.tithi.paksha} ${data.tithi.name}`,
      sub: `Ends: ${data.tithi.endTime}`,
    },
    {
      key: "nakshatra",
      icon: "⭐",
      label: "Nakshatra",
      labelHi: "नक्षत्र",
      value: data.nakshatra.name,
      sub: `Lord: ${data.nakshatra.lord} | Ends: ${data.nakshatra.endTime}`,
    },
    {
      key: "yoga",
      icon: "🔱",
      label: "Yoga",
      labelHi: "योग",
      value: data.yoga.name,
      sub: `Ends: ${data.yoga.endTime}`,
    },
    {
      key: "karana",
      icon: "🌀",
      label: "Karana",
      labelHi: "करण",
      value: data.karana.name,
      sub: `Ends: ${data.karana.endTime}`,
    },
    {
      key: "vara",
      icon: "📆",
      label: "Vara (Day)",
      labelHi: "वार",
      value: data.vara.name,
      sub: "Weekday",
    },
    {
      key: "paksha",
      icon: "🌓",
      label: "Paksha",
      labelHi: "पक्ष",
      value: data.paksha.name,
      sub: "Fortnight",
    },
    {
      key: "sunRashi",
      icon: "☀️",
      label: "Sun Rashi",
      labelHi: "सूर्य राशि",
      value: data.sunRashi.name,
      sub: "Solar Position",
    },
    {
      key: "moonRashi",
      icon: "🌕",
      label: "Moon Rashi",
      labelHi: "चंद्र राशि",
      value: data.moonRashi.name,
      sub: "Lunar Position",
    },
  ];

  return (
    <>
      <section id="panchang" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3">
            <span className="w-8 h-px bg-yellow-700/60" />
            Aaj Ka Panchang
            <span className="font-hindi text-yellow-600 text-base font-normal">आज का पंचांग</span>
          </h2>
          <button
            onClick={() => setOpen(true)}
            className="text-xs font-heading uppercase tracking-wider text-yellow-500 border border-yellow-700/40 px-3 py-1.5 rounded-lg hover:bg-yellow-400/10 transition-all"
          >
            Full Panchang →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cards.map((card) => (
            <button
              key={card.key}
              onClick={() => setOpen(true)}
              className="bg-[#1a1208] hover:bg-[#221a0d] border border-yellow-900/40 hover:border-yellow-600/50 rounded-xl p-4 text-left transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{card.icon}</span>
                <div>
                  <div className="font-heading text-yellow-600/80 text-[10px] uppercase tracking-wider">
                    {card.label}
                  </div>
                  <div className="font-hindi text-yellow-700/60 text-[9px]">{card.labelHi}</div>
                </div>
              </div>
              <div className="font-heading text-yellow-200 text-sm font-semibold group-hover:text-yellow-400 transition-colors">
                {card.value}
              </div>
              <div className="text-yellow-600/50 text-[10px] mt-1 truncate">{card.sub}</div>
            </button>
          ))}
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => setOpen(true)}
            className="text-xs text-yellow-500/70 hover:text-yellow-400 transition-colors underline underline-offset-2"
          >
            View complete panchang details →
          </button>
        </div>
      </section>

      {open && <PanchangModal data={data} onClose={() => setOpen(false)} />}
    </>
  );
}
