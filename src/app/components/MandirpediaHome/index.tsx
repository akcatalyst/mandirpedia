'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { useLanguage } from '@/app/components/LanguageContext'
import PanchangSection from './PanchangSection'
import RahuKaalSection from './RahuKaalSection'

type Tab = 'home' | 'panchang' | 'rahukaal'

const tabs: { id: Tab; labelEn: string; labelHi: string; icon: string }[] = [
  { id: 'home', labelEn: 'Home', labelHi: 'होम', icon: 'ph:house-bold' },
  { id: 'panchang', labelEn: 'Panchang', labelHi: 'पंचांग', icon: 'ph:sun-fill' },
  { id: 'rahukaal', labelEn: 'Rahu Kaal', labelHi: 'राहुकाल', icon: 'ph:warning-circle-fill' },
]

const chalisaList = [
  { title: 'Shri Hanuman Chalisa', titleHi: 'श्री हनुमान चालीसा', subtitle: 'With Audio & Multi-language Translation', icon: 'mdi:om', color: 'from-amber-500 to-orange-600', link: 'https://play.google.com/store/apps/details?id=com.kapildevpal.hanuman_chalisa' },
  { title: 'Shri Shiv Chalisa', titleHi: 'श्री शिव चालीसा', subtitle: 'Maha Mrityunjaya & Aarti Recitation', icon: 'mdi:om', color: 'from-blue-600 to-indigo-700', link: '#' },
  { title: 'Shri Durga Chalisa', titleHi: 'श्री दुर्गा चालीसा', subtitle: 'Navratri Special & Stotram', icon: 'mdi:om', color: 'from-rose-500 to-red-700', link: '#' },
  { title: 'Shri Ganesh Chalisa', titleHi: 'श्री गणेश चालीसा', subtitle: 'Vighnaharta Stuti & Vandana', icon: 'mdi:om', color: 'from-amber-600 to-yellow-500', link: '#' },
]

export default function MandirpediaHome() {
  const { lang, setLang } = useLanguage()
  const [activeTab, setActiveTab] = useState<Tab>('home')

  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* ── Top Nav / Tab Bar ── */}
      <div className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-amber-900/20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-14">
            {/* Tabs */}
            <div className="flex gap-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      : 'text-slate-400 hover:text-amber-300 hover:bg-amber-900/10'
                  }`}
                >
                  <Icon icon={tab.icon} className="text-base" />
                  {lang === 'hi' ? tab.labelHi : tab.labelEn}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-700/40 text-amber-400 hover:bg-amber-400/10 transition-all text-xs font-bold"
            >
              <span>{lang === 'en' ? '🇮🇳 हिन्दी' : '🇬🇧 English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Panchang Tab ── */}
      {activeTab === 'panchang' && (
        <div className="py-6">
          <PanchangSection />
        </div>
      )}

      {/* ── Rahukaal Tab ── */}
      {activeTab === 'rahukaal' && (
        <div className="py-6">
          <RahuKaalSection />
        </div>
      )}

      {/* ── Home Tab ── */}
      {activeTab === 'home' && (
        <>
          {/* Devotional Hero Section */}
          <section className="relative pt-24 pb-20 overflow-hidden bg-gradient-to-b from-amber-950/40 via-slate-950 to-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-70 blur-3xl pointer-events-none" />

            <div className="container mx-auto max-w-7xl px-4 relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Mandirpedia — Digital Sanctuary & Cosmic Calendar
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
                {lang === 'hi'
                  ? <>भक्ति को जोड़ें <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-500 bg-clip-text text-transparent">डिजिटल ज्ञान</span> से</>
                  : <>Connecting Devotion with <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-500 bg-clip-text text-transparent">Digital Wisdom</span></>
                }
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
                {lang === 'hi'
                  ? 'प्रामाणिक हिंदू पंचांग, पवित्र चालीसा, शुभ चौघड़िया समय और आध्यात्मिक संसाधन कभी भी, कहीं भी खोजें।'
                  : 'Explore authentic Hindu Panchang, sacred Chalisas, auspicious Choghadiya timings, and spiritual resources anytime, anywhere.'}
              </p>

              <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.kapildevpal.hanuman_chalisa"
                  target="_blank"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-4 rounded-full text-base font-bold shadow-lg shadow-orange-950/50 hover:scale-105 transition-all duration-300"
                >
                  <Icon icon="bi:google-play" className="text-xl" />
                  <span>{lang === 'hi' ? 'हनुमान चालीसा ऐप डाउनलोड करें' : 'Download Hanuman Chalisa App'}</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Quick Access Cards */}
          <section className="py-10 bg-slate-900/60 border-y border-amber-500/10">
            <div className="container mx-auto max-w-7xl px-4">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-amber-400 tracking-tight">
                  {lang === 'hi' ? 'ब्रह्मांडीय समय एवं दैनिक पंचांग' : 'Cosmic Timings & Daily Panchang'}
                </h2>
                <p className="mt-2 text-slate-400 text-sm">
                  {lang === 'hi' ? 'दैनिक अनुष्ठानों के लिए सटीक वैदिक गणना' : 'Accurate Vedic astronomical calculations for daily rituals'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { id: 'panchang' as Tab, labelEn: 'Aaj Ka Panchang', labelHi: 'आज का पंचांग', descEn: 'Tithi, Nakshatra, Yoga & Karana', descHi: 'तिथि, नक्षत्र, योग और करण', icon: 'ph:sun-fill', color: 'text-amber-400' },
                  { id: 'panchang' as Tab, labelEn: 'Choghadiya', labelHi: 'चौघड़िया', descEn: 'Day & Night auspicious muhurat', descHi: 'दिन और रात के शुभ मुहूर्त', icon: 'ph:clock-bold', color: 'text-green-400' },
                  { id: 'rahukaal' as Tab, labelEn: 'Rahukaal', labelHi: 'राहुकाल', descEn: 'Inauspicious time windows', descHi: 'अशुभ समय', icon: 'ph:warning-circle-fill', color: 'text-red-400' },
                  { id: 'home' as Tab, labelEn: 'Daily Rashifal', labelHi: 'दैनिक राशिफल', descEn: 'Horoscope & planetary positions', descHi: 'राशिफल और ग्रह स्थिति', icon: 'ph:sparkle-fill', color: 'text-purple-400' },
                ].map((card, idx) => (
                  <button
                    key={idx}
                    onClick={() => card.id !== 'home' && setActiveTab(card.id)}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 shadow-md group text-left"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center ${card.color} mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon icon={card.icon} className="text-xl" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">
                      {lang === 'hi' ? card.labelHi : card.labelEn}
                    </h3>
                    <p className="text-xs text-slate-400">{lang === 'hi' ? card.descHi : card.descEn}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Chalisa Section */}
          <section className="py-16">
            <div className="container mx-auto max-w-7xl px-4">
              <div className="text-center mb-12">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
                  {lang === 'hi' ? 'पवित्र स्तोत्र एवं पाठ' : 'Sacred Stotram & Path'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                  {lang === 'hi' ? 'भक्ति चालीसा और पाठ' : 'Devotional Chalisas & Recitations'}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {chalisaList.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    className="group relative p-7 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex items-center justify-between overflow-hidden shadow-xl"
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl font-bold shadow-md`}>
                        <Icon icon={item.icon} />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-white group-hover:text-amber-400 transition-colors">
                          {lang === 'hi' ? item.titleHi : item.title}
                        </h3>
                        <p className="text-sm text-slate-400 mt-1">{item.subtitle}</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-800 group-hover:bg-amber-500 group-hover:text-black flex items-center justify-center text-white transition-all duration-300 shrink-0">
                      <Icon icon="ph:arrow-right-bold" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
