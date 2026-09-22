"use client";
import { useState } from "react";

interface Category {
  id: string;
  icon: string;
  title: string;
  titleHi: string;
  count: number;
  description: string;
  color: string;
  border: string;
  items: string[];
}

const CATEGORIES: Category[] = [
  {
    id: "chalisa",
    icon: "📿",
    title: "Chalisa",
    titleHi: "चालीसा",
    count: 70,
    description: "40 verse devotional hymns",
    color: "from-yellow-950/60 to-yellow-900/20",
    border: "border-yellow-700/40",
    items: ["Hanuman Chalisa", "Durga Chalisa", "Shiv Chalisa", "Ganesh Chalisa", "Saraswati Chalisa", "Ram Chalisa"],
  },
  {
    id: "aarti",
    icon: "🪔",
    title: "Aarti",
    titleHi: "आरती",
    count: 45,
    description: "Devotional songs of worship",
    color: "from-orange-950/60 to-orange-900/20",
    border: "border-orange-700/40",
    items: ["Om Jai Jagdish Hare", "Jai Ganesh Jai Ganesh", "Jai Ambe Gauri", "Jai Shiv Omkara", "Shri Ramchandra Kripalu", "Aarti Kunj Bihari Ki"],
  },
  {
    id: "mantra",
    icon: "🔔",
    title: "Mantra",
    titleHi: "मंत्र",
    count: 60,
    description: "Sacred Sanskrit mantras",
    color: "from-purple-950/60 to-purple-900/20",
    border: "border-purple-700/40",
    items: ["Gayatri Mantra", "Maha Mrityunjaya", "Om Namah Shivaya", "Shri Ram Jay Ram", "Om Namo Narayanaya", "Hanuman Moola Mantra"],
  },
  {
    id: "bhajan",
    icon: "🎵",
    title: "Bhajan",
    titleHi: "भजन",
    count: 80,
    description: "Devotional music & songs",
    color: "from-blue-950/60 to-blue-900/20",
    border: "border-blue-700/40",
    items: ["Achyutam Keshavam", "Hey Ram Hey Ram", "Raghupati Raghava", "Jai Ho Ganesh", "Vaishnav Jan To", "Payo Ji Maine"],
  },
  {
    id: "vrat",
    icon: "📖",
    title: "Vrat Katha",
    titleHi: "व्रत कथा",
    count: 30,
    description: "Fasting stories & rituals",
    color: "from-green-950/60 to-green-900/20",
    border: "border-green-700/40",
    items: ["Somvar Vrat Katha", "Mangalvar Vrat Katha", "Ekadashi Vrat Katha", "Satyanarayan Katha", "Santoshi Mata Katha", "Shivratri Vrat Katha"],
  },
];

interface DevotionalModalProps {
  category: Category;
  onClose: () => void;
}

function DevotionalModal({ category, onClose }: DevotionalModalProps) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-[#120e09] border border-yellow-700/50 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-yellow-900/40">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{category.icon}</span>
            <div>
              <div className="font-heading text-yellow-400 text-lg font-bold">{category.title}</div>
              <div className="font-hindi text-yellow-600/70 text-sm">{category.titleHi} • {category.count} available</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-yellow-900/30 hover:bg-yellow-900/60 text-yellow-400 flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-5">
          <div className="space-y-2">
            {category.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-4 py-3 bg-[#1a1208] hover:bg-[#221a0d] border border-yellow-900/30 hover:border-yellow-700/50 rounded-xl transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-yellow-700 group-hover:text-yellow-500 transition-colors">🙏</span>
                  <span className="font-hindi text-yellow-200 text-sm group-hover:text-yellow-100">{item}</span>
                </div>
                <span className="text-yellow-700 group-hover:text-yellow-500 text-sm transition-colors">→</span>
              </div>
            ))}
            <div className="text-center pt-2">
              <span className="text-yellow-600/50 text-xs">... and {category.count - category.items.length} more</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DevotionalSection() {
  const [selected, setSelected] = useState<Category | null>(null);

  return (
    <>
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-3">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
          Devotional Library
          <span className="font-hindi text-yellow-600 text-base font-normal">भक्ति संग्रह</span>
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-800/50" />
        </h2>
        <p className="text-center text-yellow-600/50 text-xs mb-6">Click on any category to explore</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelected(cat)}
              className={`bg-gradient-to-br ${cat.color} border ${cat.border} rounded-xl p-5 text-center hover:scale-[1.03] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-200 cursor-pointer group`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
                {cat.icon}
              </div>
              <div className="font-heading text-yellow-300 text-sm font-semibold mb-0.5">{cat.title}</div>
              <div className="font-hindi text-yellow-600/70 text-xs mb-2">{cat.titleHi}</div>
              <div className="text-xs text-yellow-400/60 bg-yellow-900/20 rounded-full px-2 py-0.5 inline-block">
                {cat.count}+ items
              </div>
              <div className="text-yellow-600/40 text-[10px] mt-2">{cat.description}</div>
            </button>
          ))}
        </div>
      </section>

      {selected && <DevotionalModal category={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
