"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import CitySelectorModal from "@/app/components/MandirpediaHome/components/CitySelectorModal";
import { fetchAllPanchangData, RahuKaal, Muhurta } from "@/utils/panchangApi";
import { useLanguage } from "@/app/components/LanguageContext";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

function fmtDate(lang: "en" | "hi") {
  return new Date().toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

export default function RahukaalPage() {
  const [city, setCity] = useState("New Delhi");
  const [cityModal, setCityModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [rahuKaal, setRahuKaal] = useState<RahuKaal | null>(null);
  const [muhurta, setMuhurta] = useState<Muhurta | null>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    setLoading(true);
    fetchAllPanchangData(city)
      .then((d) => {
        setRahuKaal(d.rahuKaal);
        setMuhurta(d.muhurta);
      })
      .finally(() => setLoading(false));
  }, [city]);

  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen`}>
      <Navbar />

      {/* City bar */}
      <div className="border-b border-yellow-900/30 bg-[#0f0b06]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-yellow-200/60">
            <span className="text-yellow-600">📍</span>
            <span className="text-yellow-600/70">Location:</span>
            <span className="font-medium text-yellow-200/80">{city} (Live)</span>
          </div>
          <button
            onClick={() => setCityModal(true)}
            className="text-xs border border-yellow-700/40 text-yellow-400 px-3 py-1.5 rounded-lg hover:bg-yellow-400/10 transition-all font-heading tracking-wide"
          >
            Change city
          </button>
        </div>
      </div>

      {/* Hero heading */}
      <section className="pt-10 pb-6 text-center max-w-5xl mx-auto px-4">
        <h1 className="font-serif text-3xl md:text-5xl font-semibold text-yellow-500 mb-2">
          {lang === "hi" ? "आज का राहुकाल" : "Rahukaal Today"}
        </h1>
        <p className="text-yellow-100/60 text-sm mt-2">{fmtDate(lang)} • {city}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 py-20">
          <div className="w-12 h-12 border-4 border-yellow-800/40 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-hindi text-yellow-600/60 text-sm">Loading…</p>
        </div>
      )}

      {!loading && rahuKaal && muhurta && (
        <main className={`max-w-5xl mx-auto px-4 pb-16 transition-opacity duration-300`}>
          
          {/* Main Big Card */}
          <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-2xl p-8 text-center shadow-lg">
            <div className={`text-yellow-600/60 text-xs font-semibold uppercase tracking-[0.2em] mb-4 ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" ? "आज का राहुकाल" : "Today's Rahukaal"}
            </div>
            <div className="text-4xl md:text-5xl font-bold text-red-500 mb-4 tracking-tight">
              {rahuKaal.rahuKaal.startTime} – {rahuKaal.rahuKaal.endTime}
            </div>
            <div className={`text-yellow-100/50 text-sm ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" ? "इस अवधि के दौरान नए कार्य, यात्रा शुरू करने या अनुबंधों पर हस्ताक्षर करने से बचें।" : "Avoid starting new ventures, journeys, or signing contracts during this period."}
            </div>
          </div>

          {/* All Inauspicious Periods */}
          <div className="mt-12">
            <h2 className={`font-serif text-2xl font-semibold text-yellow-500 mb-6 ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" ? "सभी अशुभ काल" : "All Inauspicious Periods"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className={`text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "राहुकाल" : "Rahukaal"}
                </div>
                <div className="text-xl font-bold text-red-500 mb-2">
                  {rahuKaal.rahuKaal.startTime} – {rahuKaal.rahuKaal.endTime}
                </div>
                <div className={`text-yellow-100/40 text-xs ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "नए कार्यों से बचें" : "Avoid new ventures"}
                </div>
              </div>

              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className={`text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "यमगण्ड" : "Yamaganda"}
                </div>
                <div className="text-xl font-bold text-red-500 mb-2">
                  {rahuKaal.yamaganda.startTime} – {rahuKaal.yamaganda.endTime}
                </div>
              </div>

              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className={`text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "गुलिक काल" : "Gulika"}
                </div>
                <div className="text-xl font-bold text-red-500 mb-2">
                  {rahuKaal.gulika.startTime} – {rahuKaal.gulika.endTime}
                </div>
              </div>

            </div>
          </div>

          {/* Auspicious Alternatives */}
          <div className="mt-12">
            <h2 className={`font-serif text-2xl font-semibold text-yellow-500 mb-6 ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" ? "शुभ मुहूर्त" : "Auspicious Alternatives"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className={`text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "ब्रह्म मुहूर्त" : "Brahma Muhurta"}
                </div>
                <div className="text-xl font-bold text-emerald-500 mb-2">
                  {muhurta.brahmaMuhurta.startTime} – {muhurta.brahmaMuhurta.endTime}
                </div>
                <div className={`text-yellow-100/40 text-xs ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "ध्यान और अध्ययन के लिए आदर्श" : "Ideal for meditation & study"}
                </div>
              </div>

              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className={`text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2 ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "अभिजित मुहूर्त" : "Abhijit Muhurta"}
                </div>
                <div className="text-xl font-bold text-emerald-500 mb-2">
                  {muhurta.abhijitMuhurta.startTime} – {muhurta.abhijitMuhurta.endTime}
                </div>
                <div className={`text-yellow-100/40 text-xs ${lang === "hi" ? "font-hindi" : ""}`}>
                  {lang === "hi" ? "सबसे शुभ दैनिक मुहूर्त" : "Most auspicious daily window"}
                </div>
              </div>

            </div>
          </div>

          {/* About Section */}
          <div className="mt-12">
            <h2 className={`font-serif text-2xl font-semibold text-yellow-500 mb-6 ${lang === "hi" ? "font-hindi" : ""}`}>
              {lang === "hi" ? "राहुकाल के बारे में" : "About Rahukaal"}
            </h2>
            <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-2xl p-6 md:p-8">
              <div className={`prose prose-invert max-w-none text-[15px] leading-relaxed text-yellow-100/80 ${lang === "hi" ? "font-hindi" : "font-sans"}`}>
                
                {lang === "hi" ? (
                  <>
                    <h2 className="mt-6 first:mt-0 font-serif text-2xl font-semibold text-yellow-50 mb-4">आज का राहुकाल</h2>
                    <p className="mb-4">
                      राहुकाल दिन का लगभग 90 मिनट का समय होता है जिसे नए काम की शुरुआत के लिए अशुभ माना जाता है। यह समय हर दिन और हर स्थान के अनुसार बदलता है क्योंकि इसकी गणना सूर्योदय और सूर्यास्त के समय से की जाती है।
                    </p>
                    <p className="mb-6">
                      सूर्योदय से सूर्यास्त तक के समय को आठ समान भागों में बांटा जाता है, और हर दिन का एक भाग राहु को समर्पित होता है। राहु को भ्रम और रुकावटों से जोड़ा जाता है, इसलिए इस समय शुरू किए गए काम में बाधाएं आ सकती हैं।
                    </p>
      
                    <h2 className="mt-8 font-serif text-2xl font-semibold text-yellow-50 mb-4">राहुकाल में क्या न करें</h2>
                    <p className="mb-4">
                      आमतौर पर, लोग राहुकाल में कोई भी नया काम शुरू करने से बचते हैं — जैसे कोई अनुबंध साइन करना, लोन देना, यात्रा शुरू करना, कोई नया उत्पाद लॉन्च करना, या कोई शुभ कार्य करना।
                    </p>
                    <p className="mb-6">
                      यह केवल "शुरुआत" करने के लिए है। यदि आप कोई काम पहले से कर रहे हैं, तो उसे राहुकाल में जारी रखा जा सकता है। रूटीन काम जैसे खाना, साफ-सफाई या सामान्य बातचीत को न्यूट्रल माना जाता है।
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-6 first:mt-0 font-serif text-2xl font-semibold text-yellow-50 mb-4">About Today's Rahukaal</h2>
                    <p className="mb-4">
                      Rahukaal — also written as Rahu Kaal, Rahu Kalam or Rahukalam — is a daily window of roughly ninety minutes that is traditionally considered inauspicious for beginning new work. The window shifts every day of the week and every location, because it is calculated from the exact sunrise and sunset of that place. The Rahukaal shown above is computed from today's sunrise and sunset for your selected location, so the timing you see is genuinely local and will differ slightly from Rahukaal in cities further east or west.
                    </p>
                    <p className="mb-6">
                      The daylight period between sunrise and sunset is divided into eight equal parts. On each weekday, one specific part is assigned to Rahu — the shadow planet of the Vedic tradition. On Monday it is the second part, Saturday the third, Friday the fourth, Wednesday the fifth, Thursday the sixth, Tuesday the seventh and Sunday the eighth. Because Rahu is associated with confusion, delay and unexpected obstacles, activities begun during this window are said to carry a subtle friction — even if they eventually succeed, they tend to require extra effort.
                    </p>
      
                    <h2 className="mt-8 font-serif text-2xl font-semibold text-yellow-50 mb-4">What to Avoid During Rahukaal</h2>
                    <p className="mb-4">
                      Traditionally, people avoid starting anything new during Rahukaal — signing contracts, giving loans, beginning a journey, launching a product, buying a vehicle, filing an important application, opening a business or performing an auspicious ceremony. Purchasing gold, initiating a marriage discussion or making a first payment to a new vendor is also typically postponed. Weddings and long journeys are especially avoided, because they set a tone that Vedic sages felt Rahu could unsettle.
                    </p>
                    <p className="mb-6">
                      The important nuance is the word begin. If a project or a journey is already under way, continuing it through Rahukaal is fine — you are simply carrying momentum, not planting a new seed. Similarly, routine, non-initiating activities such as eating, cleaning, cooking, studying material you have already begun, exercising, sleeping and casual conversation are all considered neutral. Rahukaal is not a curse or a lockdown; it is a caution against new commitments during a naturally unsettled window.
                    </p>
                  </>
                )}

              </div>
          </div>
        </div>
      </main>
      )}

      <Footer />

      {cityModal && (
        <CitySelectorModal
          currentCity={city}
          onClose={() => setCityModal(false)}
          onSelect={setCity}
        />
      )}
    </div>
  );
}
