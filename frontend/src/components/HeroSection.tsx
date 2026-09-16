"use client";
import { useState } from "react";
import CitySelectorModal from "./CitySelectorModal";

interface HeroSectionProps {
  city: string;
  date: string;
  tithi: string;
  onCityChange?: (city: string) => void;
}

export default function HeroSection({ city: initialCity, date, tithi, onCityChange }: HeroSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCitySelect = (newCity: string) => {
    setIsModalOpen(false);
    if (onCityChange) {
      onCityChange(newCity);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#120e09] via-[#0a0704] to-[#0a0704] py-10 md:py-14">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-500/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[200px] bg-orange-900/10 rounded-full blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Location bar */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-yellow-500/70 text-sm">📍</span>
          <span className="text-yellow-200/60 text-sm font-medium">{initialCity}</span>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="text-yellow-400 text-xs underline underline-offset-2 hover:text-yellow-300 transition-colors ml-1"
          >
            [Change City]
          </button>
        </div>

        {/* Swastik + Title */}
        <div className="text-center">
          <div className="text-5xl md:text-6xl text-yellow-500 mb-4 animate-float inline-block" style={{ fontFamily: 'serif' }}>
            ॐ
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-400 mb-2 leading-tight">
            Live Hindu Panchang
          </h1>
          <p className="font-hindi text-yellow-200/70 text-base md:text-lg mb-4">
            चौघड़िया • राहुकाल • राशिफल • कुंडली
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-yellow-200/60">
            <span className="flex items-center gap-1">
              <span>📅</span>
              <span className="font-hindi">{date}</span>
            </span>
            <span className="w-1 h-1 rounded-full bg-yellow-700 hidden sm:block" />
            <span className="flex items-center gap-1">
              <span>🙏</span>
              <span className="font-hindi">{tithi}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="mt-10 h-px bg-gradient-to-r from-transparent via-yellow-700/50 to-transparent" />

      {isModalOpen && (
        <CitySelectorModal 
          currentCity={initialCity} 
          onClose={() => setIsModalOpen(false)} 
          onSelect={handleCitySelect} 
        />
      )}
    </section>
  );
}
