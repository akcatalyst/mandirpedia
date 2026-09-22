'use client'
import React, { useState, useEffect } from 'react'
import { fetchPanchang, fetchCities, PanchangResponse } from '@/utils/panchangApi'
import { useLanguage } from '@/app/components/LanguageContext'

const t = {
  en: {
    loading: 'Loading Panchang…',
    error: 'Could not load panchang. Please try again.',
    changeCity: 'Change City',
    panchang: 'Today\'s Panchang',
    panchangSub: 'Aaj ka Panchang',
    sun: 'Sun & Solar Timings',
    sunrise: 'Sunrise',
    noon: 'Solar Noon',
    sunset: 'Sunset',
    fiveLimbs: 'Pancha Anga — Five Limbs',
    tithi: 'Tithi',
    nakshatra: 'Nakshatra',
    yoga: 'Yoga',
    karana: 'Karana',
    vara: 'Vara (Day)',
    paksha: 'Paksha',
    rashis: 'Rashi & Paksha',
    sunRashi: 'Sun Rashi',
    moonRashi: 'Moon Rashi',
    inauspicious: 'Inauspicious Timings',
    rahuKaal: 'Rahu Kaal',
    yamaganda: 'Yamaganda',
    gulika: 'Gulika',
    to: 'to',
    auspicious: 'Auspicious Muhurta',
    brahma: 'Brahma Muhurta',
    abhijit: 'Abhijit Muhurta',
    brahmNote: 'Ideal for meditation & study',
    abhijitNote: 'Best for new beginnings',
    chogadhiya: 'Chogadhiya',
    dayChog: 'Day Chogadhiya',
    nightChog: 'Night Chogadhiya',
    good: '✓ Good',
    bad: '✗ Bad',
    neutral: 'Neutral',
    ends: 'ends',
  },
  hi: {
    loading: 'पंचांग लोड हो रहा है…',
    error: 'पंचांग लोड नहीं हो सका। कृपया पुनः प्रयास करें।',
    changeCity: 'शहर बदलें',
    panchang: 'आज का पंचांग',
    panchangSub: 'सम्पूर्ण पंचांग',
    sun: 'सूर्य और सौर समय',
    sunrise: 'सूर्योदय',
    noon: 'मध्याह्न',
    sunset: 'सूर्यास्त',
    fiveLimbs: 'पंचांग के पाँच अंग',
    tithi: 'तिथि',
    nakshatra: 'नक्षत्र',
    yoga: 'योग',
    karana: 'करण',
    vara: 'वार',
    paksha: 'पक्ष',
    rashis: 'राशि एवं पक्ष',
    sunRashi: 'सूर्य राशि',
    moonRashi: 'चंद्र राशि',
    inauspicious: 'अशुभ मुहूर्त',
    rahuKaal: 'राहुकाल',
    yamaganda: 'यमगण्ड',
    gulika: 'गुलिक काल',
    to: 'से',
    auspicious: 'शुभ मुहूर्त',
    brahma: 'ब्रह्म मुहूर्त',
    abhijit: 'अभिजित मुहूर्त',
    brahmNote: 'ध्यान और अध्ययन के लिए आदर्श',
    abhijitNote: 'नई शुरुआत के लिए सर्वोत्तम',
    chogadhiya: 'चौघड़िया',
    dayChog: 'दिन का चौघड़िया',
    nightChog: 'रात का चौघड़िया',
    good: '✓ शुभ',
    bad: '✗ अशुभ',
    neutral: 'सामान्य',
    ends: 'समाप्ति',
  },
}

function SectionHead({ title, lang }: { title: string; lang: 'en' | 'hi' }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-amber-700/50" />
      <h3 className="text-amber-400 text-xs uppercase tracking-[0.2em] font-semibold">
        {title}
      </h3>
    </div>
  )
}

function Row({
  icon, label, val, time, lang,
}: {
  icon: string; label: string; val: string; time?: string; lang: 'en' | 'hi'
}) {
  const tx = t[lang]
  return (
    <div className="flex items-start justify-between py-3 border-b border-amber-900/20 last:border-0 hover:bg-amber-900/5 -mx-2 px-2 rounded-lg transition-colors">
      <div className="flex items-center gap-3">
        <span className="text-xl shrink-0">{icon}</span>
        <div className="text-amber-600/70 text-[10px] uppercase tracking-widest font-semibold">{label}</div>
      </div>
      <div className="text-right">
        <div className="text-amber-100 text-sm font-semibold">{val}</div>
        {time && time !== 'N/A' && (
          <div className="text-amber-700/50 text-[10px] mt-0.5">{tx.ends} {time}</div>
        )}
      </div>
    </div>
  )
}

export default function PanchangSection() {
  const { lang } = useLanguage()
  const tx = t[lang]
  const [city, setCity] = useState('Indore')
  const [cityInput, setCityInput] = useState('')
  const [citySearch, setCitySearch] = useState('')
  const [showCityPicker, setShowCityPicker] = useState(false)
  const [cities, setCities] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<PanchangResponse | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchCities().then(cs => setCities(cs.length ? cs : ['Indore', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune']))
  }, [])

  useEffect(() => {
    setLoading(true)
    setError(false)
    fetchPanchang(city).then(d => {
      if (d) setData(d)
      else setError(true)
      setLoading(false)
    })
  }, [city])

  const filteredCities = cities.filter(c => c.toLowerCase().includes(citySearch.toLowerCase()))

  const fmtDate = () => new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  const chogBadge = {
    good: 'bg-green-950 text-green-400 border-green-800/40',
    bad: 'bg-red-950 text-red-400 border-red-800/40',
    neutral: 'bg-amber-950 text-amber-400 border-amber-800/40',
  }

  return (
    <section className="py-8 bg-[#08060200] max-w-6xl mx-auto px-4 sm:px-6">
      {/* City bar */}
      <div className="flex items-center justify-between mb-6 px-4 py-3 rounded-xl border border-amber-900/30 bg-stone-950/60">
        <div className="flex items-center gap-2 text-sm text-amber-200/70">
          <span>📍</span>
          <span className="font-medium text-amber-200/90">{city}</span>
          <span className="text-amber-700/50 text-xs">· {fmtDate()}</span>
        </div>
        <button
          onClick={() => setShowCityPicker(true)}
          className="text-xs border border-amber-700/40 text-amber-400 px-3 py-1.5 rounded-lg hover:bg-amber-400/10 transition-all font-semibold tracking-wide"
        >
          {tx.changeCity}
        </button>
      </div>

      {/* Hero */}
      <div className="text-center mb-8">
        <div className="text-4xl mb-3">🕉️</div>
        <h2 className="text-3xl font-bold text-amber-400 mb-1">{tx.panchang}</h2>
        <p className="text-amber-600/60 text-sm">{tx.panchangSub}</p>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-amber-800/40 border-t-amber-500 rounded-full animate-spin" />
          <p className="text-amber-600/60 text-sm">{tx.loading}</p>
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-16 text-amber-600/60">
          <div className="text-4xl mb-3">⚠️</div>
          <p>{tx.error}</p>
        </div>
      )}

      {!loading && data && (() => {
        const p = data.panchang
        const sun = data.sun_timings
        const rahu = data.rahu_kaal
        const muhurta = data.muhurta
        const chog = data.chogadiya

        const n = (en: string, hi?: string) => lang === 'hi' && hi ? hi : en

        return (
          <div className="space-y-5">
            {/* Sun Timings */}
            <div className="bg-gradient-to-r from-amber-900/15 to-orange-900/10 border border-amber-800/30 rounded-2xl p-5">
              <SectionHead title={tx.sun} lang={lang} />
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: '🌅', label: tx.sunrise, val: sun.sunrise },
                  { icon: '☀️', label: tx.noon, val: sun.solar_noon || '—' },
                  { icon: '🌇', label: tx.sunset, val: sun.sunset },
                ].map(s => (
                  <div key={s.label} className="bg-stone-950/60 border border-amber-900/30 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div className="text-amber-300 text-lg font-bold">{s.val}</div>
                    <div className="text-amber-600/70 text-[10px] uppercase tracking-wider mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Five Limbs */}
            <div className="bg-stone-950/60 border border-amber-800/30 rounded-2xl p-5">
              <SectionHead title={tx.fiveLimbs} lang={lang} />
              <Row icon="🌙" label={tx.tithi} val={n(`${p.paksha} ${p.tithi.name}`, p.tithi.name_hi)} time={p.tithi.end_time} lang={lang} />
              <Row icon="⭐" label={tx.nakshatra} val={n(p.nakshatra.name, p.nakshatra.name_hi)} time={p.nakshatra.end_time} lang={lang} />
              <Row icon="🔱" label={tx.yoga} val={n(p.yoga.name, p.yoga.name_hi)} time={p.yoga.end_time} lang={lang} />
              <Row icon="🌀" label={tx.karana} val={n(p.karana.name, p.karana.name_hi)} time={p.karana.end_time} lang={lang} />
              <Row icon="📆" label={tx.vara} val={n(p.vara, p.vara_hi)} lang={lang} />
            </div>

            {/* Rashi & Paksha */}
            <div className="bg-stone-950/60 border border-amber-800/30 rounded-2xl p-5">
              <SectionHead title={tx.rashis} lang={lang} />
              <Row icon="🌓" label={tx.paksha} val={n(p.paksha, p.paksha_hi)} lang={lang} />
              <Row icon="☀️" label={tx.sunRashi} val={n(p.sun_rashi.name, p.sun_rashi.name_hi)} lang={lang} />
              <Row icon="🌕" label={tx.moonRashi} val={n(p.moon_rashi.name, p.moon_rashi.name_hi)} lang={lang} />
            </div>

            {/* Inauspicious */}
            <div className="bg-stone-950/60 border border-red-900/25 rounded-2xl p-5">
              <SectionHead title={tx.inauspicious} lang={lang} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: '🚫', label: tx.rahuKaal, timing: rahu.rahu_kaal, color: 'border-red-800/40 bg-red-900/10' },
                  { icon: '⚠️', label: tx.yamaganda, timing: rahu.yamaganda, color: 'border-orange-800/40 bg-orange-900/10' },
                  { icon: '🌑', label: tx.gulika, timing: rahu.gulika, color: 'border-amber-800/40 bg-amber-900/10' },
                ].map(r => (
                  <div key={r.label} className={`border ${r.color} rounded-xl p-4 text-center`}>
                    <div className="text-2xl mb-1">{r.icon}</div>
                    <div className="text-amber-300 font-semibold text-sm mb-2">{r.label}</div>
                    <div className="text-amber-200/90 text-sm font-medium">{r.timing.start_time}</div>
                    <div className="text-amber-600/50 text-[10px]">{tx.to}</div>
                    <div className="text-amber-200/90 text-sm font-medium">{r.timing.end_time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Auspicious Muhurta */}
            <div className="bg-stone-950/60 border border-green-900/25 rounded-2xl p-5">
              <SectionHead title={tx.auspicious} lang={lang} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: '🌄', label: tx.brahma, timing: muhurta.brahma_muhurta, note: tx.brahmNote },
                  { icon: '🏆', label: tx.abhijit, timing: muhurta.abhijit_muhurta, note: tx.abhijitNote },
                ].map(m => (
                  <div key={m.label} className="border border-green-900/30 bg-green-900/10 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{m.icon}</span>
                      <div className="text-green-300 text-sm font-semibold">{m.label}</div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-amber-200/80 font-medium">{m.timing.start_time}</span>
                      <span className="text-amber-600/50 text-xs">→</span>
                      <span className="text-amber-200/80 font-medium">{m.timing.end_time}</span>
                    </div>
                    <div className="text-green-500/50 text-[10px] mt-2 italic">{m.note}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chogadhiya */}
            <div className="bg-stone-950/60 border border-amber-800/30 rounded-2xl p-5">
              <SectionHead title={tx.chogadhiya} lang={lang} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: tx.dayChog, icon: '🌞', slots: chog.day },
                  { title: tx.nightChog, icon: '🌙', slots: chog.night },
                ].map(section => (
                  <div key={section.title}>
                    <div className="text-amber-600/70 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2 font-semibold">
                      <span className="text-sm">{section.icon}</span> {section.title}
                    </div>
                    <div className="space-y-1.5">
                      {section.slots.map((slot, i) => {
                        const cls = chogBadge[slot.type] || chogBadge.neutral
                        const dotCls = slot.type === 'good' ? 'bg-green-500' : slot.type === 'bad' ? 'bg-red-500' : 'bg-amber-500'
                        const textCls = slot.type === 'good' ? 'text-green-300' : slot.type === 'bad' ? 'text-red-300' : 'text-amber-300'
                        const bgCls = slot.type === 'good' ? 'bg-green-900/15' : slot.type === 'bad' ? 'bg-red-900/15' : 'bg-amber-900/15'
                        return (
                          <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg ${bgCls}`}>
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${dotCls}`} />
                              <span className={`text-sm font-medium ${textCls}`}>
                                {lang === 'hi' && slot.name_hi ? slot.name_hi : slot.name}
                              </span>
                            </div>
                            <div className="text-amber-600/60 text-[10px] font-mono">
                              {slot.start_time} – {slot.end_time}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      })()}

      {/* City Picker Modal */}
      {showCityPicker && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setShowCityPicker(false)}
        >
          <div
            className="bg-stone-950 border border-amber-800/40 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-amber-400 font-bold text-base">{tx.changeCity}</h4>
              <button
                onClick={() => setShowCityPicker(false)}
                className="w-7 h-7 rounded-full bg-amber-900/30 hover:bg-amber-900/60 text-amber-400 text-sm font-bold flex items-center justify-center"
              >✕</button>
            </div>
            <input
              value={citySearch}
              onChange={e => setCitySearch(e.target.value)}
              placeholder="Search city…"
              className="w-full bg-stone-900 border border-amber-900/40 rounded-xl px-4 py-2.5 text-amber-100 placeholder-amber-700/50 text-sm outline-none mb-3"
            />
            <div className="max-h-60 overflow-y-auto space-y-1">
              {filteredCities.map(c => (
                <button
                  key={c}
                  onClick={() => { setCity(c); setShowCityPicker(false); setCitySearch('') }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${c === city ? 'bg-amber-600/20 text-amber-400 font-semibold' : 'text-amber-200/80 hover:bg-amber-900/20'}`}
                >
                  {c}
                </button>
              ))}
              {filteredCities.length === 0 && (
                <p className="text-amber-700/50 text-sm text-center py-4">No cities found</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
