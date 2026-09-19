'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'

export default function MandirpediaHome() {
  const chalisaList = [
    { title: 'Shri Hanuman Chalisa', subtitle: 'With Audio & Multi-language Translation', icon: 'mdi:om', color: 'from-amber-500 to-orange-600', link: 'https://play.google.com/store/apps/details?id=com.kapildevpal.hanuman_chalisa' },
    { title: 'Shri Shiv Chalisa', subtitle: 'Maha Mrityunjaya & Aarti Recitation', icon: 'mdi:om', color: 'from-blue-600 to-indigo-700', link: '#' },
    { title: 'Shri Durga Chalisa', subtitle: 'Navratri Special & Stotram', icon: 'mdi:om', color: 'from-rose-500 to-red-700', link: '#' },
    { title: 'Shri Ganesh Chalisa', subtitle: 'Vighnaharta Stuti & Vandana', icon: 'mdi:om', color: 'from-amber-600 to-yellow-500', link: '#' }
  ]

  const panchangCards = [
    { title: 'Aaj Ka Panchang', desc: 'Tithi, Nakshatra, Yoga & Karana timings', icon: 'ph:sun-fill' },
    { title: 'Choghadiya', desc: 'Day & Night auspicious muhurat intervals', icon: 'ph:clock-bold' },
    { title: 'Rahukaal Timings', desc: 'Inauspicious time windows for today', icon: 'ph:warning-circle-fill' },
    { title: 'Daily Horoscope', desc: 'Rashifal insights & planetary positions', icon: 'ph:sparkle-fill' },
  ]

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Devotional Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden bg-gradient-to-b from-amber-950/40 via-slate-950 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-70 blur-3xl pointer-events-none" />
        
        <div className="container mx-auto max-w-7xl px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Mandirpedia — Digital Sanctuary & Cosmic Calendar
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Connecting Devotion with <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-500 bg-clip-text text-transparent">Digital Wisdom</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Explore authentic Hindu Panchang, sacred Chalisas, auspicious Choghadiya timings, and spiritual resources anytime, anywhere.
          </p>

          <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="https://play.google.com/store/apps/details?id=com.kapildevpal.hanuman_chalisa"
              target="_blank"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-4 rounded-full text-base font-bold shadow-lg shadow-orange-950/50 hover:scale-105 transition-all duration-300"
            >
              <Icon icon="bi:google-play" className="text-xl" />
              <span>Download Hanuman Chalisa App</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Panchang & Muhurat Grid */}
      <section className="py-16 bg-slate-900/60 border-y border-amber-500/10">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-amber-400 tracking-tight">Cosmic Timings & Daily Panchang</h2>
            <p className="mt-2 text-slate-400">Accurate Vedic astronomical calculations for daily rituals</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {panchangCards.map((card, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/80 border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 shadow-md group">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                  <Icon icon={card.icon} className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-slate-400">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Sacred Chalisas */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-14">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Sacred Stotram & Path</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Devotional Chalisas & Recitations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chalisaList.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : '_self'}
                className="group relative p-8 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex items-center justify-between overflow-hidden shadow-xl"
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl font-bold shadow-md`}>
                    <Icon icon={item.icon} />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white group-hover:text-amber-400 transition-colors">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{item.subtitle}</p>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-800 group-hover:bg-amber-500 group-hover:text-black flex items-center justify-center text-white transition-all duration-300">
                  <Icon icon="ph:arrow-right-bold" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
