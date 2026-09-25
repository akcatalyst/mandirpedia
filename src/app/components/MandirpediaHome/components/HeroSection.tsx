"use client";

import Image from "next/image";
import { useState } from "react";
import CitySelectorModal from "./CitySelectorModal";

interface HeroSectionProps {
  city: string;
  date: string;
  tithi: string;
  onCityChange?: (city: string) => void;
}

export default function HeroSection({ city, date, tithi, onCityChange }: HeroSectionProps) {
  const [cityPickerOpen, setCityPickerOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-[#381d18] py-10 md:py-14">
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(56,29,24,0.98)_12%,rgba(92,43,30,0.94)_55%,rgba(92,43,30,0.5)_100%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#f2c879]/30 bg-[#f2c879]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#f2c879]">
              <span>ॐ</span>
              Today&apos;s Vedic Almanac
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              Live Hindu Panchang
            </h1>
            <p className="font-hindi mt-3 text-lg text-[#f6dfb4] md:text-xl">
              चौघड़िया • राहुकाल • राशिफल • शुभ मुहूर्त
            </p>

            <div className="mt-7 grid max-w-2xl gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2">
              <div className="bg-[#4d2921]/90 p-4">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#dcae69]">Today</div>
                <div className="mt-1 text-sm font-medium text-white">{date}</div>
              </div>
              <div className="bg-[#4d2921]/90 p-4">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#dcae69]">Tithi & Nakshatra</div>
                <div className="mt-1 text-sm font-medium text-white">{tithi}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCityPickerOpen(true)}
              className="mt-5 inline-flex items-center gap-3 bg-[#e8a43a] px-5 py-3 text-sm font-bold text-[#321c16] transition-colors hover:bg-[#f2b955]"
            >
              <span aria-hidden="true">⌖</span>
              {city}
              <span className="border-l border-[#321c16]/20 pl-3 text-xs font-semibold">Change city</span>
            </button>
          </div>

          <div className="relative min-h-[170px] md:min-h-[330px]">
            <div className="absolute inset-0 overflow-hidden border border-white/15">
              <Image
                src="/images/projects/hanuman_chalisa.png"
                alt="Hanuman Chalisa devotional experience"
                fill
                priority
                sizes="(max-width: 1024px) 40vw, 520px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#5c2b1e]/55 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {cityPickerOpen && onCityChange && (
        <CitySelectorModal
          currentCity={city}
          onSelect={onCityChange}
          onClose={() => setCityPickerOpen(false)}
        />
      )}
    </>
  );
}
