"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/components/LanguageContext";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Panchang", href: "#panchang" },
  { label: "Chogadhiya", href: "#chogadhiya" },
  { label: "Hora", href: "#" },
  { label: "Rahukaal", href: "#rahukaal" },
  { label: "Rashifal", href: "#rashifal" },
  { label: "Chalisa", href: "#chalisa" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0704]/95 backdrop-blur-xl border-b border-yellow-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🛕</span>
            <div>
              <div className="font-heading text-yellow-400 text-lg font-bold leading-none tracking-wider">
                Mandirpedia
              </div>
              <div className="text-yellow-700 text-[9px] tracking-[0.2em] uppercase font-heading">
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
                className="font-heading text-[11px] uppercase tracking-widest text-yellow-200/70 hover:text-yellow-400 px-3 py-2 rounded-lg hover:bg-yellow-400/10 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg border border-yellow-700/40 text-yellow-400 text-xs font-heading tracking-wider hover:bg-yellow-400/10 transition-all duration-200"
            >
              {lang === "hi" ? "हिन्दी" : "English"}
            </button>
            <Link
              href="/login"
              className="hidden sm:block px-4 py-1.5 rounded-lg border border-yellow-700/50 text-yellow-300 text-xs font-semibold hover:bg-yellow-400/10 transition-all"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-xs font-bold hover:from-yellow-500 hover:to-yellow-400 transition-all shadow-lg shadow-yellow-500/20"
            >
              Sign Up
            </Link>
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg text-yellow-400 hover:bg-yellow-400/10"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-yellow-900/30 py-3 flex flex-col gap-1 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading text-xs uppercase tracking-widest text-yellow-200/70 hover:text-yellow-400 px-3 py-2.5 rounded-lg hover:bg-yellow-400/10 transition-all"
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
