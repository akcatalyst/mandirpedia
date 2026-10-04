"use client";

interface Category {
  id: string;
  icon: string;
  title: string;
  titleHi: string;
  count: number;
  description: string;
  color: string;
  border: string;
  href: string;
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
    href: "http://blog.mandirpedia.com/",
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
    href: "http://blog.mandirpedia.com/",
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
    href: "http://blog.mandirpedia.com/",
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
    href: "http://blog.mandirpedia.com/",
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
    href: "http://blog.mandirpedia.com/",
  },
];

export default function DevotionalSection() {
  return (
    <section id="devotional" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-3">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
        Devotional Library
        <span className="font-hindi text-yellow-600 text-base font-normal">भक्ति संग्रह</span>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-800/50" />
      </h2>
      <p className="text-center text-yellow-600/50 text-xs mb-6">Explore devotional content on our blog</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat) => (
          <a
            key={cat.id}
            href={cat.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-gradient-to-br ${cat.color} border ${cat.border} rounded-xl p-5 text-center hover:scale-[1.03] hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-200 cursor-pointer group block`}
          >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
              {cat.icon}
            </div>
            <div className="font-heading text-yellow-300 text-sm font-semibold mb-0.5">{cat.title}</div>
            <div className="font-hindi text-yellow-600/70 text-xs mb-2">{cat.titleHi}</div>
            <div className="text-yellow-600/40 text-[10px] mt-2">{cat.description}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
