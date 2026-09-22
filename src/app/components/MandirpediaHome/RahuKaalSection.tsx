'use client'
import React, { useState, useEffect } from 'react'
import { fetchPanchang, PanchangResponse } from '@/utils/panchangApi'
import { useLanguage } from '@/app/components/LanguageContext'

const t = {
  en: {
    title: 'Today\'s Rahu Kaal',
    sub: 'Inauspicious time windows to avoid',
    loading: 'Loading Rahu Kaal…',
    error: 'Could not load Rahu Kaal. Please try again.',
    changeCity: 'Change City',
    rahuKaal: 'Rahu Kaal',
    yamaganda: 'Yamaganda',
    gulika: 'Gulika Kaal',
    rahuDesc: 'Most inauspicious period — avoid new ventures, travel, and important decisions.',
    yamDesc: 'Second inauspicious period — governed by Yama, avoid starting new work.',
    gulikaDesc: 'Third inauspicious period — governed by Saturn\'s son Gulika.',
    active: 'ACTIVE NOW',
    upcoming: 'Upcoming',
    passed: 'Passed',
    to: 'to',
    whatToAvoid: 'What to Avoid During Rahu Kaal',
    avoidItems: ['Starting new business', 'Important travel', 'Financial decisions', 'Medical procedures', 'Marriage / Engagement', 'Purchasing property'],
    aboutTitle: 'About Today\'s Rahu Kaal',
    aboutText: 'Rahu Kaal is approximately 90 minutes every day, considered highly inauspicious in Hindu astrology. It is believed that activities initiated during this period do not yield desired results.',
  },
  hi: {
    title: 'आज का राहुकाल',
    sub: 'अशुभ समय — इन घड़ियों में नए काम न करें',
    loading: 'राहुकाल लोड हो रहा है…',
    error: 'राहुकाल लोड नहीं हो सका।',
    changeCity: 'शहर बदलें',
    rahuKaal: 'राहुकाल',
    yamaganda: 'यमगण्ड',
    gulika: 'गुलिक काल',
    rahuDesc: 'सबसे अशुभ समय — नया काम, यात्रा और महत्वपूर्ण निर्णय टालें।',
    yamDesc: 'दूसरा अशुभ काल — यम द्वारा शासित, नया काम शुरू करने से बचें।',
    gulikaDesc: 'तीसरा अशुभ काल — शनि के पुत्र गुलिक द्वारा शासित।',
    active: 'अभी सक्रिय',
    upcoming: 'आगामी',
    passed: 'बीत चुका',
    to: 'से',
    whatToAvoid: 'राहुकाल में क्या न करें',
    avoidItems: ['नया व्यवसाय शुरू करना', 'महत्वपूर्ण यात्रा', 'वित्तीय निर्णय', 'चिकित्सा प्रक्रिया', 'विवाह / सगाई', 'संपत्ति खरीदना'],
    aboutTitle: 'आज के राहुकाल के बारे में',
    aboutText: 'राहुकाल प्रतिदिन लगभग 90 मिनट का होता है और हिंदू ज्योतिष में इसे अत्यंत अशुभ माना जाता है। इस अवधि में शुरू किए गए कार्य सफल नहीं होते।',
  },
}

function getStatus(startTime: string, endTime: string): 'active' | 'upcoming' | 'passed' {
  const now = new Date()
  const toDate = (s: string) => {
    const [time, meridiem] = s.split(' ')
    const [h, m] = time.split(':').map(Number)
    const d = new Date()
    let hours = h
    if (meridiem?.toLowerCase() === 'pm' && h !== 12) hours += 12
    if (meridiem?.toLowerCase() === 'am' && h === 12) hours = 0
    d.setHours(hours, m, 0, 0)
    return d
  }
  const start = toDate(startTime)
  const end = toDate(endTime)
  if (now >= start && now <= end) return 'active'
  if (now < start) return 'upcoming'
  return 'passed'
}

export default function RahuKaalSection() {
  const { lang } = useLanguage()
  const tx = t[lang]
  const [city, setCity] = useState('Indore')
  const [showCityPicker, setShowCityPicker] = useState(false)
  const [citySearch, setCitySearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<PanchangResponse | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    fetchPanchang(city).then(d => {
      if (d) setData(d)
      else setError(true)
      setLoading(false)
    })
  }, [city])

  const fmtDate = () => new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <section className="py-8 max-w-6xl mx-auto px-4 sm:px-6">
      {/* City bar */}
      <div className="flex items-center justify-between mb-6 px-4 py-3 rounded-xl border border-amber-900/30 bg-stone-950/60">
        <div className="flex items-center gap-2 text-sm text-amber-200/70">
          <span>📍</span>
          <span className="font-medium text-amber-200/90">{city}</span>
          <span className="text-amber-700/50 text-xs">· {fmtDate()}</span>
        </div>
        <button
          onClick={() => setShowCityPicker(true)}
          className="text-xs border border-amber-700/40 text-amber-400 px-3 py-1.5 rounded-lg hover:bg-amber-400/10 transition-all font-semibold"
        >
          {tx.changeCity}
        </button>
      </div>

      {/* Hero */}
      <div className="text-center mb-8">
        <div className="text-4xl mb-3">🚫</div>
        <h2 className="text-3xl font-bold text-amber-400 mb-1">{tx.title}</h2>
        <p className="text-amber-600/60 text-sm">{tx.sub}</p>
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
        const rahu = data.rahu_kaal
        const timings = [
          {
            icon: '🚫',
            label: tx.rahuKaal,
            timing: rahu.rahu_kaal,
            desc: tx.rahuDesc,
            color: 'border-red-800/40 bg-red-900/10',
            badgeColor: 'bg-red-900/60 text-red-300',
            glow: 'shadow-red-900/30',
          },
          {
            icon: '⚠️',
            label: tx.yamaganda,
            timing: rahu.yamaganda,
            desc: tx.yamDesc,
            color: 'border-orange-800/40 bg-orange-900/10',
            badgeColor: 'bg-orange-900/60 text-orange-300',
            glow: 'shadow-orange-900/30',
          },
          {
            icon: '🌑',
            label: tx.gulika,
            timing: rahu.gulika,
            desc: tx.gulikaDesc,
            color: 'border-amber-800/40 bg-amber-900/10',
            badgeColor: 'bg-amber-900/60 text-amber-300',
            glow: 'shadow-amber-900/30',
          },
        ]

        return (
          <div className="space-y-6">
            {/* 3 Timing Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {timings.map(item => {
                const status = getStatus(item.timing.start_time, item.timing.end_time)
                const statusLabel = status === 'active' ? tx.active : status === 'upcoming' ? tx.upcoming : tx.passed
                const statusCls = status === 'active'
                  ? 'bg-red-500/20 text-red-400 animate-pulse'
                  : status === 'upcoming' ? 'bg-amber-900/30 text-amber-400' : 'bg-stone-900 text-stone-500'
                return (
                  <div key={item.label} className={`border ${item.color} rounded-2xl p-5 shadow-lg ${item.glow}`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-3xl">{item.icon}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${statusCls}`}>
                        {statusLabel}
                      </span>
                    </div>
                    <div className="text-amber-300 font-bold text-base mb-1">{item.label}</div>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="bg-stone-950/60 rounded-lg px-3 py-2 text-center flex-1">
                        <div className="text-[9px] text-amber-700/60 uppercase mb-0.5">Start</div>
                        <div className="text-amber-200 font-bold text-sm">{item.timing.start_time}</div>
                      </div>
                      <span className="text-amber-700/50 text-xs">{tx.to}</span>
                      <div className="bg-stone-950/60 rounded-lg px-3 py-2 text-center flex-1">
                        <div className="text-[9px] text-amber-700/60 uppercase mb-0.5">End</div>
                        <div className="text-amber-200 font-bold text-sm">{item.timing.end_time}</div>
                      </div>
                    </div>
                    <p className="text-amber-700/60 text-[10px] mt-3 leading-relaxed">{item.desc}</p>
                  </div>
                )
              })}
            </div>

            {/* What to avoid */}
            <div className="bg-stone-950/60 border border-red-900/25 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-red-700/50" />
                <h3 className="text-red-400 text-xs uppercase tracking-[0.2em] font-semibold">{tx.whatToAvoid}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {tx.avoidItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 bg-red-900/10 border border-red-900/20 rounded-lg px-3 py-2">
                    <span className="text-red-500 text-xs">✗</span>
                    <span className="text-amber-200/70 text-xs">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* About Rahukaal */}
            <div className="bg-stone-950/60 border border-amber-800/30 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-px bg-amber-700/50" />
                <h3 className="text-amber-400 text-xs uppercase tracking-[0.2em] font-semibold">{tx.aboutTitle}</h3>
              </div>
              <p className="text-amber-100/60 text-sm leading-relaxed">{tx.aboutText}</p>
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
            {/* Common cities fallback */}
            {(['Indore', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Jaipur', 'Ahmedabad', 'Surat', 'Lucknow', 'Bhopal', 'Nagpur', 'Varanasi'])
              .filter(c => c.toLowerCase().includes(citySearch.toLowerCase()))
              .map(c => (
                <button
                  key={c}
                  onClick={() => { setCity(c); setShowCityPicker(false); setCitySearch('') }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors mb-1 ${c === city ? 'bg-amber-600/20 text-amber-400 font-semibold' : 'text-amber-200/80 hover:bg-amber-900/20'}`}
                >
                  {c}
                </button>
              ))}
          </div>
        </div>
      )}
    </section>
  )
}
