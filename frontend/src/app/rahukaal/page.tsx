"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CitySelectorModal from "@/components/CitySelectorModal";
import { fetchAllPanchangData, RahuKaal, Muhurta } from "@/lib/panchangApi";

function fmtDate() {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

export default function RahukaalPage() {
  const [city, setCity] = useState("New Delhi");
  const [cityModal, setCityModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [rahuKaal, setRahuKaal] = useState<RahuKaal | null>(null);
  const [muhurta, setMuhurta] = useState<Muhurta | null>(null);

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
    <div className="min-h-screen bg-[#0a0704]">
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
          Rahukaal Today
        </h1>
        <p className="text-yellow-100/60 text-sm mt-2">{fmtDate()} • {city}</p>
      </section>

      {/* Loading spinner */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-yellow-800/40 border-t-yellow-500 rounded-full animate-spin" />
          <p className="font-hindi text-yellow-600/60 text-sm">Loading…</p>
        </div>
      )}

      {!loading && rahuKaal && muhurta && (
        <main className={`max-w-5xl mx-auto px-4 pb-16 transition-opacity duration-300`}>
          
          {/* Main Big Card */}
          <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-2xl p-8 text-center shadow-lg">
            <div className="text-yellow-600/60 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              Today's Rahukaal
            </div>
            <div className="text-4xl md:text-5xl font-bold text-red-500 mb-4 tracking-tight">
              {rahuKaal.rahuKaal.startTime} – {rahuKaal.rahuKaal.endTime}
            </div>
            <div className="text-yellow-100/50 text-sm">
              Avoid starting new ventures, journeys, or signing contracts during this period.
            </div>
          </div>

          {/* All Inauspicious Periods */}
          <div className="mt-12">
            <h2 className="font-serif text-2xl font-semibold text-yellow-500 mb-6">All Inauspicious Periods</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className="text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2">
                  Rahukaal
                </div>
                <div className="text-xl font-bold text-red-500 mb-2">
                  {rahuKaal.rahuKaal.startTime} – {rahuKaal.rahuKaal.endTime}
                </div>
                <div className="text-yellow-100/40 text-xs">Avoid new ventures</div>
              </div>

              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className="text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2">
                  Yamaganda
                </div>
                <div className="text-xl font-bold text-red-500 mb-2">
                  {rahuKaal.yamaganda.startTime} – {rahuKaal.yamaganda.endTime}
                </div>
              </div>

              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className="text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2">
                  Gulika
                </div>
                <div className="text-xl font-bold text-red-500 mb-2">
                  {rahuKaal.gulika.startTime} – {rahuKaal.gulika.endTime}
                </div>
              </div>

            </div>
          </div>

          {/* Auspicious Alternatives */}
          <div className="mt-12">
            <h2 className="font-serif text-2xl font-semibold text-yellow-500 mb-6">Auspicious Alternatives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className="text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2">
                  Brahma Muhurta
                </div>
                <div className="text-xl font-bold text-emerald-500 mb-2">
                  {muhurta.brahmaMuhurta.startTime} – {muhurta.brahmaMuhurta.endTime}
                </div>
                <div className="text-yellow-100/40 text-xs">Ideal for meditation & study</div>
              </div>

              <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-xl p-5 shadow-sm">
                <div className="text-yellow-600/60 text-[10px] font-semibold uppercase tracking-[0.15em] mb-2">
                  Abhijit Muhurta
                </div>
                <div className="text-xl font-bold text-emerald-500 mb-2">
                  {muhurta.abhijitMuhurta.startTime} – {muhurta.abhijitMuhurta.endTime}
                </div>
                <div className="text-yellow-100/40 text-xs">Most auspicious daily window</div>
              </div>

            </div>
          </div>

          {/* About Section */}
          <div className="mt-12">
            <h2 className="font-serif text-2xl font-semibold text-yellow-500 mb-6">About Rahukaal</h2>
            <div className="bg-[#241510]/80 border border-yellow-900/40 rounded-2xl p-6 md:p-8">
              <div className="prose prose-invert max-w-none text-[15px] leading-relaxed text-yellow-100/80 font-sans">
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

              <h2 className="mt-8 font-serif text-2xl font-semibold text-yellow-50 mb-4">What to Do Instead During Rahukaal</h2>
              <p className="mb-4">
                Many families use the Rahukaal window as a small daily pause. Popular practices include chanting the Durga Saptashati or the Hanuman Chalisa, since both Devi and Hanuman are traditionally invoked to neutralise Rahu's disturbances. Simple japa of the Rahu beeja mantra 'Om Bhram Bhreem Bhraum Sah Rahave Namah' — ideally 108 times — is another common choice. Lighting a mustard-oil lamp in front of the family shrine and offering blue flowers or nilkanth durva is a gentle daily ritual that transforms the window from a 'do-nothing' period into an active spiritual practice.
              </p>
              <p className="mb-6">
                Meditation, pranayama, reading scripture and even quiet reflection on the day ahead are all considered beneficial. Some devotees choose to visit their local temple during Rahukaal specifically — the reasoning is that being in a consecrated space during the unsettled window turns the time to your favour. If you are a working professional, you can also use the ninety minutes for tasks that are not commitments — organising your desk, planning your next day, writing notes, or clearing your inbox without sending out new proposals.
              </p>

              <h2 className="mt-8 font-serif text-2xl font-semibold text-yellow-50 mb-4">Related Windows: Yamaganda and Gulika</h2>
              <p className="mb-4">
                Rahukaal is only one of three inauspicious windows that appear in the Panchang. Yamaganda is a similar daily band ruled by Yama, and Gulika (or Gulika Kaal) is a third band ruled by Saturn's son. All three shift by weekday and are visible in the inauspicious block above. If you have flexibility, avoid starting anything new in any of these three windows; if you must choose, Rahukaal is usually treated as the strongest caution, followed by Yamaganda and then Gulika.
              </p>
              <p className="mb-6">
                On the positive side, the same Panchang also shows Brahma Muhurta before sunrise and Abhijit Muhurta around solar noon — both are widely used as counter-windows for spiritual practice and important beginnings. Many practitioners plan their day so that the most important new activity begins in Abhijit Muhurta, and quiet inward work falls into Rahukaal. This simple pairing makes the Vedic daily rhythm feel less restrictive and more like a natural map of when to push outward and when to draw inward.
              </p>

              <h2 className="mt-8 font-serif text-2xl font-semibold text-yellow-50 mb-4">Why Rahukaal Timing Differs by Location</h2>
              <p className="mb-6">
                A common misconception is that Rahukaal happens at a fixed clock time — for example 'always 1:30 to 3:00 PM on Tuesday'. In reality, the ninety-minute window shifts throughout the year with the changing length of the day, and it also shifts between cities. Sunrise on a given day differs from east to west, so the eight equal parts of daylight begin and end at different clock times. Using a Rahukaal published for a distant city can push you five to fifteen minutes off — enough, in a busy day, to start something new right at the edge of the window. The live Rahukaal above is computed for your selected location specifically, so you can trust the timing and plan your day with confidence.
              </p>

              <h2 className="mt-8 font-serif text-2xl font-semibold text-yellow-50 mb-4">A Balanced Perspective</h2>
              <p>
                Rahukaal is a tool, not a superstition. Approached with balance, it becomes a graceful daily reminder that time itself has quality — that some moments are naturally suited to bold beginnings and others to reflection. Whether you are a devout follower of tradition or a modern professional simply curious about the Vedic almanac, the ninety-minute window above offers a chance each day to slow down, chant a mantra, or simply take a quiet chai break before the next important task. Bookmark this page for daily Rahukaal and use it as a companion — not a constraint — for the flow of your day.
              </p>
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
