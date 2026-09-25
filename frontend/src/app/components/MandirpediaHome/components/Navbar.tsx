"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/components/LanguageContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Panchang", href: "/panchang" },
  { label: "Chogadhiya", href: "/chogadhiya" },
  { label: "Hora", href: "/hora" },
  { label: "Rahukaal", href: "/rahukaal" },
  { label: "Rashifal", href: "/rashifal" },
  { label: "Chalisa", href: "/chalisa" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 border-b border-[#ead8c1] bg-[#fffdf8]/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex h-[68px] items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="flex h-10 w-10 items-center justify-center bg-[#8d3525] text-xl text-white">ॐ</span>
            <div>
              <div className="font-heading text-lg font-bold leading-none text-[#54251d]">
                Mandirpedia
              </div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#a26842]">
                Vedic Almanac
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#704b3c] transition-colors hover:text-[#a23e28]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="hidden items-center gap-1 border border-[#d9c2a9] px-3 py-2 text-xs font-semibold text-[#704b3c] transition-colors hover:bg-[#f5eadc] sm:flex"
            >
              {lang === "hi" ? "हिन्दी" : "English"}
            </button>
            <Link
              href="/login"
              className="hidden px-4 py-2 text-xs font-semibold text-[#704b3c] transition-colors hover:text-[#a23e28] sm:block"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-[#8d3525] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#71291e]"
            >
              Sign Up
            </Link>
            {/* Mobile menu button */}
            <button
              className="p-2 text-[#8d3525] hover:bg-[#f5eadc] md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="flex flex-col gap-1 border-t border-[#ead8c1] py-3 pb-4 md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#704b3c] hover:bg-[#f5eadc] hover:text-[#8d3525]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
