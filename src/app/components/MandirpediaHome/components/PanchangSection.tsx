"use client";
import Link from "next/link";
import { PanchangData } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";

interface PanchangSectionProps {
  data: PanchangData;
}

export default function PanchangSection({ data }: PanchangSectionProps) {
  const { lang } = useLanguage();

  const cards = [
    {
      key: "tithi",
      icon: "🌙",
      label: lang === "hi" ? "तिथि" : "Tithi",
      value: lang === "hi" ? `${data.tithi.paksha.replace("Paksha", "पक्ष")} ${data.tithi.nameHi}` : `${data.tithi.paksha} ${data.tithi.name}`,
      sub: lang === "hi" ? `समाप्ति: ${data.tithi.endTime}` : `Ends: ${data.tithi.endTime}`,
    },
    {
      key: "nakshatra",
      icon: "⭐",
      label: lang === "hi" ? "नक्षत्र" : "Nakshatra",
      value: lang === "hi" ? data.nakshatra.nameHi : data.nakshatra.name,
      sub: lang === "hi" ? `स्वामी: ${data.nakshatra.lordHi} | समाप्ति: ${data.nakshatra.endTime}` : `Lord: ${data.nakshatra.lord} | Ends: ${data.nakshatra.endTime}`,
    },
    {
      key: "yoga",
      icon: "🔱",
      label: lang === "hi" ? "योग" : "Yoga",
      value: lang === "hi" ? data.yoga.nameHi : data.yoga.name,
      sub: lang === "hi" ? `समाप्ति: ${data.yoga.endTime}` : `Ends: ${data.yoga.endTime}`,
    },
    {
      key: "karana",
      icon: "🌀",
      label: lang === "hi" ? "करण" : "Karana",
      value: lang === "hi" ? data.karana.nameHi : data.karana.name,
      sub: lang === "hi" ? `समाप्ति: ${data.karana.endTime}` : `Ends: ${data.karana.endTime}`,
    },
    {
      key: "vara",
      icon: "📆",
      label: lang === "hi" ? "वार" : "Vara (Day)",
      value: lang === "hi" ? data.vara.nameHi : data.vara.name,
      sub: lang === "hi" ? "सप्ताह का दिन" : "Weekday",
    },
    {
      key: "paksha",
      icon: "🌓",
      label: lang === "hi" ? "पक्ष" : "Paksha",
      value: lang === "hi" ? data.paksha.nameHi : data.paksha.name,
      sub: lang === "hi" ? "पखवाड़ा" : "Fortnight",
    },
    {
      key: "sunRashi",
      icon: "☀️",
      label: lang === "hi" ? "सूर्य राशि" : "Sun Rashi",
      value: lang === "hi" ? data.sunRashi.nameHi : data.sunRashi.name,
      sub: lang === "hi" ? "सूर्य की स्थिति" : "Solar Position",
    },
    {
      key: "moonRashi",
      icon: "🌕",
      label: lang === "hi" ? "चंद्र राशि" : "Moon Rashi",
      value: lang === "hi" ? data.moonRashi.nameHi : data.moonRashi.name,
      sub: lang === "hi" ? "चंद्रमा की स्थिति" : "Lunar Position",
    },
  ];

  return (
    <>
      <section id="panchang" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3">
            <span className="w-8 h-px bg-yellow-700/60" />
            {lang === "hi" ? "आज का पंचांग" : "Aaj Ka Panchang"}
          </h2>
          <Link
            href="/panchang"
            className="text-xs font-heading uppercase tracking-wider text-yellow-500 border border-yellow-700/40 px-3 py-1.5 rounded-lg hover:bg-yellow-400/10 transition-all"
          >
            {lang === "hi" ? "पूरा पंचांग →" : "Full Panchang →"}
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cards.map((card) => (
            <Link
              key={card.key}
              href="/panchang"
              className="bg-[#1a1208] hover:bg-[#221a0d] border border-yellow-900/40 hover:border-yellow-600/50 rounded-xl p-4 text-left transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/10 hover:-translate-y-0.5 group block"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{card.icon}</span>
                <div className="font-heading text-yellow-600/80 text-[10px] uppercase tracking-wider">
                  {card.label}
                </div>
              </div>
              <div className={`font-heading text-yellow-200 text-sm font-semibold group-hover:text-yellow-400 transition-colors ${lang === "hi" ? "font-hindi" : ""}`}>
                {card.value}
              </div>
              <div className={`text-yellow-600/50 text-[10px] mt-1 truncate ${lang === "hi" ? "font-hindi" : ""}`}>{card.sub}</div>
            </Link>
          ))}
        </div>

        <div className="mt-4 text-center">
          <Link
            href="/panchang"
            className="text-xs text-yellow-500/70 hover:text-yellow-400 transition-colors underline underline-offset-2"
          >
            View complete panchang details →
          </Link>
        </div>
      </section>
    </>
  );
}
