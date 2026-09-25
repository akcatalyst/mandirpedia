// ================================================================
// CHALISA SECTION — FULLY STATIC DATA
// यह section हमेशा static रहेगा, कोई API नहीं लगेगी इसमें
// ================================================================

"use client";
import { useState } from "react";
import { useLanguage } from "@/app/components/LanguageContext";

interface Chalisa {
  id: number;
  name: string;
  nameHi: string;
  deity: string;
  verses: number;
  icon: string;
}

// ===== 70+ STATIC CHALISA LIST =====
const CHALISA_LIST: Chalisa[] = [
  { id: 1, name: "Hanuman Chalisa", nameHi: "हनुमान चालीसा", deity: "Hanuman", verses: 40, icon: "🐒" },
  { id: 2, name: "Durga Chalisa", nameHi: "दुर्गा चालीसा", deity: "Durga", verses: 40, icon: "🦁" },
  { id: 3, name: "Shiv Chalisa", nameHi: "शिव चालीसा", deity: "Shiva", verses: 40, icon: "🔱" },
  { id: 4, name: "Ganesh Chalisa", nameHi: "गणेश चालीसा", deity: "Ganesha", verses: 40, icon: "🐘" },
  { id: 5, name: "Saraswati Chalisa", nameHi: "सरस्वती चालीसा", deity: "Saraswati", verses: 40, icon: "🎵" },
  { id: 6, name: "Ram Chalisa", nameHi: "राम चालीसा", deity: "Rama", verses: 40, icon: "🏹" },
  { id: 7, name: "Lakshmi Chalisa", nameHi: "लक्ष्मी चालीसा", deity: "Lakshmi", verses: 40, icon: "🌸" },
  { id: 8, name: "Vishnu Chalisa", nameHi: "विष्णु चालीसा", deity: "Vishnu", verses: 40, icon: "🌀" },
  { id: 9, name: "Krishna Chalisa", nameHi: "कृष्ण चालीसा", deity: "Krishna", verses: 40, icon: "🪈" },
  { id: 10, name: "Sai Baba Chalisa", nameHi: "साई बाबा चालीसा", deity: "Sai Baba", verses: 40, icon: "🙏" },
  { id: 11, name: "Santoshi Mata Chalisa", nameHi: "संतोषी माता चालीसा", deity: "Santoshi", verses: 40, icon: "⭐" },
  { id: 12, name: "Kali Chalisa", nameHi: "काली चालीसा", deity: "Kali", verses: 40, icon: "⚡" },
  { id: 13, name: "Radha Chalisa", nameHi: "राधा चालीसा", deity: "Radha", verses: 40, icon: "💐" },
  { id: 14, name: "Tulsi Chalisa", nameHi: "तुलसी चालीसा", deity: "Tulsi", verses: 40, icon: "🌿" },
  { id: 15, name: "Navagraha Chalisa", nameHi: "नवग्रह चालीसा", deity: "Navagraha", verses: 40, icon: "🪐" },
  { id: 16, name: "Subrahmanya Chalisa", nameHi: "सुब्रमण्यम चालीसा", deity: "Murugan", verses: 40, icon: "🪃" },
  { id: 17, name: "Ayyappa Chalisa", nameHi: "अय्यप्पा चालीसा", deity: "Ayyappa", verses: 40, icon: "🌟" },
  { id: 18, name: "Venkateswara Chalisa", nameHi: "वेंकटेश्वर चालीसा", deity: "Balaji", verses: 40, icon: "🏔️" },
  { id: 19, name: "Narsimha Chalisa", nameHi: "नरसिंह चालीसा", deity: "Narasimha", verses: 40, icon: "🦁" },
  { id: 20, name: "Baglamukhi Chalisa", nameHi: "बगलामुखी चालीसा", deity: "Baglamukhi", verses: 40, icon: "💛" },
  { id: 21, name: "Bhairav Chalisa", nameHi: "भैरव चालीसा", deity: "Bhairav", verses: 40, icon: "🐕" },
  { id: 22, name: "Chamunda Chalisa", nameHi: "चामुण्डा चालीसा", deity: "Chamunda", verses: 40, icon: "🌙" },
  { id: 23, name: "Dhanvantari Chalisa", nameHi: "धन्वंतरि चालीसा", deity: "Dhanvantari", verses: 40, icon: "🏥" },
  { id: 24, name: "Indra Chalisa", nameHi: "इंद्र चालीसा", deity: "Indra", verses: 40, icon: "⛈️" },
  { id: 25, name: "Jagannath Chalisa", nameHi: "जगन्नाथ चालीसा", deity: "Jagannath", verses: 40, icon: "🛕" },
  { id: 26, name: "Kamakhya Chalisa", nameHi: "कामाख्या चालीसा", deity: "Kamakhya", verses: 40, icon: "🌺" },
  { id: 27, name: "Mahalakshmi Chalisa", nameHi: "महालक्ष्मी चालीसा", deity: "Mahalakshmi", verses: 40, icon: "💎" },
  { id: 28, name: "Mahakali Chalisa", nameHi: "महाकाली चालीसा", deity: "Mahakali", verses: 40, icon: "🖤" },
  { id: 29, name: "Natraj Chalisa", nameHi: "नटराज चालीसा", deity: "Nataraja", verses: 40, icon: "💃" },
  { id: 30, name: "Navdurga Chalisa", nameHi: "नवदुर्गा चालीसा", deity: "Nav Durga", verses: 40, icon: "9️⃣" },
  { id: 31, name: "Parvati Chalisa", nameHi: "पार्वती चालीसा", deity: "Parvati", verses: 40, icon: "🌹" },
  { id: 32, name: "Parshuram Chalisa", nameHi: "परशुराम चालीसा", deity: "Parshuram", verses: 40, icon: "🪓" },
  { id: 33, name: "Pitru Chalisa", nameHi: "पितृ चालीसा", deity: "Ancestors", verses: 40, icon: "👴" },
  { id: 34, name: "Puran Chalisa", nameHi: "पुराण चालीसा", deity: "Puran", verses: 40, icon: "📜" },
  { id: 35, name: "Ramchandra Chalisa", nameHi: "रामचंद्र चालीसा", deity: "Ramchandra", verses: 40, icon: "🌅" },
  { id: 36, name: "Sherawali Chalisa", nameHi: "शेरावाली चालीसा", deity: "Sherawali", verses: 40, icon: "🦁" },
  { id: 37, name: "Sheetla Chalisa", nameHi: "शीतला चालीसा", deity: "Sheetla", verses: 40, icon: "💧" },
  { id: 38, name: "Shirdi Sai Chalisa", nameHi: "शिर्डी साईं चालीसा", deity: "Shirdi Sai", verses: 40, icon: "✨" },
  { id: 39, name: "Surya Chalisa", nameHi: "सूर्य चालीसा", deity: "Sun", verses: 40, icon: "☀️" },
  { id: 40, name: "Vaishno Devi Chalisa", nameHi: "वैष्णो देवी चालीसा", deity: "Vaishno Devi", verses: 40, icon: "⛰️" },
  { id: 41, name: "Varahi Chalisa", nameHi: "वाराही चालीसा", deity: "Varahi", verses: 40, icon: "🐗" },
  { id: 42, name: "Bharat Mata Chalisa", nameHi: "भारत माता चालीसा", deity: "Bharat Mata", verses: 40, icon: "🇮🇳" },
  { id: 43, name: "Chandra Chalisa", nameHi: "चंद्र चालीसा", deity: "Moon", verses: 40, icon: "🌕" },
  { id: 44, name: "Dattatreya Chalisa", nameHi: "दत्तात्रेय चालीसा", deity: "Dattatreya", verses: 40, icon: "🙌" },
  { id: 45, name: "Guru Chalisa", nameHi: "गुरु चालीसा", deity: "Guru", verses: 40, icon: "👨‍🏫" },
  { id: 46, name: "Mangal Chalisa", nameHi: "मंगल चालीसा", deity: "Mars", verses: 40, icon: "🔴" },
  { id: 47, name: "Budh Chalisa", nameHi: "बुध चालीसा", deity: "Mercury", verses: 40, icon: "💚" },
  { id: 48, name: "Shukra Chalisa", nameHi: "शुक्र चालीसा", deity: "Venus", verses: 40, icon: "💜" },
  { id: 49, name: "Shani Chalisa", nameHi: "शनि चालीसा", deity: "Saturn", verses: 40, icon: "🪐" },
  { id: 50, name: "Rahu Chalisa", nameHi: "राहु चालीसा", deity: "Rahu", verses: 40, icon: "🌑" },
  { id: 51, name: "Ketu Chalisa", nameHi: "केतु चालीसा", deity: "Ketu", verses: 40, icon: "☄️" },
  { id: 52, name: "Brihaspati Chalisa", nameHi: "बृहस्पति चालीसा", deity: "Jupiter", verses: 40, icon: "🟡" },
  { id: 53, name: "Ambe Mata Chalisa", nameHi: "अम्बे माता चालीसा", deity: "Ambe", verses: 40, icon: "🌟" },
  { id: 54, name: "Annapurna Chalisa", nameHi: "अन्नपूर्णा चालीसा", deity: "Annapurna", verses: 40, icon: "🍛" },
  { id: 55, name: "Ardhanarishvara Chalisa", nameHi: "अर्धनारीश्वर चालीसा", deity: "Ardhanarishvara", verses: 40, icon: "⚡" },
  { id: 56, name: "Brahma Chalisa", nameHi: "ब्रह्मा चालीसा", deity: "Brahma", verses: 40, icon: "🪷" },
  { id: 57, name: "Bhuvaneshwari Chalisa", nameHi: "भुवनेश्वरी चालीसा", deity: "Bhuvaneshwari", verses: 40, icon: "🌍" },
  { id: 58, name: "Chinnamasta Chalisa", nameHi: "छिन्नमस्ता चालीसा", deity: "Chinnamasta", verses: 40, icon: "🌸" },
  { id: 59, name: "Dhumavati Chalisa", nameHi: "धूमावती चालीसा", deity: "Dhumavati", verses: 40, icon: "🌫️" },
  { id: 60, name: "Gayatri Chalisa", nameHi: "गायत्री चालीसा", deity: "Gayatri", verses: 40, icon: "💡" },
  { id: 61, name: "Kedarnath Chalisa", nameHi: "केदारनाथ चालीसा", deity: "Kedarnath", verses: 40, icon: "🏔️" },
  { id: 62, name: "Kuber Chalisa", nameHi: "कुबेर चालीसा", deity: "Kuber", verses: 40, icon: "💰" },
  { id: 63, name: "Maatangi Chalisa", nameHi: "मातंगी चालीसा", deity: "Matangi", verses: 40, icon: "🎶" },
  { id: 64, name: "Mahishasur Mardini Chalisa", nameHi: "महिषासुर मर्दिनी चालीसा", deity: "Durga", verses: 40, icon: "🗡️" },
  { id: 65, name: "Naina Devi Chalisa", nameHi: "नैना देवी चालीसा", deity: "Naina Devi", verses: 40, icon: "👁️" },
  { id: 66, name: "Parshvanath Chalisa", nameHi: "पार्श्वनाथ चालीसा", deity: "Parshvanath", verses: 40, icon: "🕊️" },
  { id: 67, name: "Ramakrishna Chalisa", nameHi: "रामकृष्ण चालीसा", deity: "Ramakrishna", verses: 40, icon: "🔆" },
  { id: 68, name: "Tara Chalisa", nameHi: "तारा चालीसा", deity: "Tara", verses: 40, icon: "🌠" },
  { id: 69, name: "Tvarita Chalisa", nameHi: "त्वरिता चालीसा", deity: "Tvarita", verses: 40, icon: "⚡" },
  { id: 70, name: "Tripura Sundari Chalisa", nameHi: "त्रिपुरासुंदरी चालीसा", deity: "Tripura Sundari", verses: 40, icon: "💫" },
  { id: 71, name: "Vitthal Chalisa", nameHi: "विठ्ठल चालीसा", deity: "Vitthal", verses: 40, icon: "🌟" },
  { id: 72, name: "Vishwakarma Chalisa", nameHi: "विश्वकर्मा चालीसा", deity: "Vishwakarma", verses: 40, icon: "🔨" },
  { id: 73, name: "Yantrodharaka Chalisa", nameHi: "यंत्रोधारक चालीसा", deity: "Hanuman", verses: 40, icon: "📿" },
  { id: 74, name: "Zhulelal Chalisa", nameHi: "झूलेलाल चालीसा", deity: "Zhulelal", verses: 40, icon: "🌊" },
];

interface ChalisaDetailModalProps {
  chalisa: Chalisa;
  onClose: () => void;
  lang: "en" | "hi";
}

function ChalisaDetailModal({ chalisa, onClose, lang }: ChalisaDetailModalProps) {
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
            <span className="text-4xl">{chalisa.icon}</span>
            <div>
              <div className={`font-heading text-yellow-400 font-bold ${lang === "hi" ? "font-hindi text-xl" : "text-lg"}`}>
                {lang === "hi" ? chalisa.nameHi : chalisa.name}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-yellow-900/30 hover:bg-yellow-900/60 text-yellow-400 flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#1a1208] border border-yellow-900/30 rounded-xl p-3 text-center">
              <div className="text-yellow-400 font-bold text-lg font-heading">{chalisa.verses}</div>
              <div className={`text-yellow-600/60 text-xs mt-0.5 ${lang === "hi" ? "font-hindi" : ""}`}>{lang === "hi" ? "चौपाइयां" : "Verses (Chaupai)"}</div>
            </div>
            <div className="bg-[#1a1208] border border-yellow-900/30 rounded-xl p-3 text-center">
              <div className={`text-yellow-400 font-bold text-sm font-heading ${lang === "hi" ? "font-hindi text-base" : ""}`}>
                {lang === "hi" ? "देवता" : chalisa.deity}
              </div>
              <div className={`text-yellow-600/60 text-xs mt-0.5 ${lang === "hi" ? "font-hindi" : ""}`}>{lang === "hi" ? "देवता" : "Deity"}</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-950/40 to-yellow-900/20 border border-yellow-700/30 rounded-xl p-4">
            <div className={`font-heading text-yellow-400 text-xs uppercase tracking-wider mb-2 ${lang === "hi" ? "font-hindi text-sm" : ""}`}>{lang === "hi" ? "विवरण" : "About"}</div>
            <p className={`text-yellow-100/70 text-sm leading-relaxed ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" 
                ? `${chalisa.nameHi} भगवान ${chalisa.deity} की स्तुति में रचित एक भक्ति रचना है। इसमें ${chalisa.verses} चौपाइयां हैं। इसका नियमित पाठ करने से मनोकामनाएं पूर्ण होती हैं और जीवन में सुख-समृद्धि आती है।`
                : `${chalisa.name} is a devotional hymn dedicated to ${chalisa.deity}. It contains ${chalisa.verses} verses (chaupais). Regular recitation of this chalisa is believed to bring peace, prosperity, and fulfill desires.`}
            </p>
          </div>

          <button className={`w-full py-3 rounded-xl bg-gradient-to-r from-yellow-700 to-yellow-600 hover:from-yellow-600 hover:to-yellow-500 text-black font-bold font-heading text-sm tracking-wider transition-all duration-200 hover:shadow-lg hover:shadow-yellow-500/20 ${lang === "hi" ? "font-hindi text-base" : ""}`}>
            📿 {lang === "hi" ? "संपूर्ण चालीसा पढ़ें" : "Read Complete Chalisa"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ChalisaSection() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Chalisa | null>(null);
  const { lang } = useLanguage();

  const filtered = CHALISA_LIST.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.nameHi.includes(search) ||
      c.deity.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section id="chalisa" className="py-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-900/20 border border-yellow-700/30 mb-4">
            <span>📿</span>
            <span className={`font-heading text-yellow-500 text-xs uppercase tracking-widest ${lang === "hi" ? "font-hindi text-sm" : ""}`}>{lang === "hi" ? "स्थिर संग्रह" : "Static Section"}</span>
          </div>
          <h2 className={`font-heading text-yellow-400 text-xl md:text-2xl font-bold mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
            {lang === "hi" ? "चालीसा संग्रह" : "Chalisa Sangrah"}
          </h2>
          <p className={`text-yellow-600/50 text-sm ${lang === "hi" ? "font-hindi" : ""}`}>{CHALISA_LIST.length}+ {lang === "hi" ? "चालीसाएं — विवरण पढ़ने के लिए क्लिक करें" : "Chalisas — Click to read details"}</p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-600/50">🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === "hi" ? "चालीसा का नाम या देवता खोजें..." : "Search chalisa by name or deity..."}
              className={`w-full bg-[#1a1208] border border-yellow-900/40 focus:border-yellow-600/60 rounded-xl pl-9 pr-4 py-3 text-yellow-100 placeholder-yellow-700/50 text-sm outline-none transition-all ${lang === "hi" ? "font-hindi" : ""}`}
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filtered.map((chalisa) => (
            <button
              key={chalisa.id}
              onClick={() => setSelected(chalisa)}
              className="bg-[#1a1208] hover:bg-[#221a0d] border border-yellow-900/40 hover:border-yellow-600/50 rounded-xl p-3 text-left transition-all duration-200 hover:shadow-md hover:shadow-yellow-500/10 hover:-translate-y-0.5 group cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl group-hover:scale-110 transition-transform">{chalisa.icon}</span>
                <span className="text-yellow-600/50 text-[10px] ml-auto">#{chalisa.id}</span>
              </div>
              <div className={`font-heading text-yellow-200 text-xs font-semibold group-hover:text-yellow-400 transition-colors leading-tight ${lang === "hi" ? "font-hindi text-base" : ""}`}>
                {lang === "hi" ? chalisa.nameHi : chalisa.name}
              </div>
              <div className={`text-yellow-800/50 text-[9px] mt-1 ${lang === "hi" ? "font-hindi text-[11px]" : ""}`}>{lang === "hi" ? "देवता: " + chalisa.deity : chalisa.deity}</div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-yellow-600/50">
            <div className="text-4xl mb-3">🙏</div>
            <p className={`text-sm ${lang === "hi" ? "font-hindi text-base" : ""}`}>{lang === "hi" ? "कोई चालीसा नहीं मिली" : `No chalisa found for "${search}"`}</p>
          </div>
        )}

        {/* Bottom count */}
        <div className="mt-6 text-center">
          <span className={`text-yellow-700/50 text-xs ${lang === "hi" ? "font-hindi" : ""}`}>
            {lang === "hi" 
              ? `${CHALISA_LIST.length} में से ${filtered.length} चालीसाएं दिखा रहे हैं` 
              : `Showing ${filtered.length} of ${CHALISA_LIST.length} Chalisas`}
          </span>
        </div>
      </section>

      {selected && <ChalisaDetailModal chalisa={selected} onClose={() => setSelected(null)} lang={lang} />}
    </>
  );
}
