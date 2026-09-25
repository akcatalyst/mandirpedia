'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'

type Lang = 'en' | 'hi'

interface LanguageContextType {
  lang: Lang
  toggleLang: () => void
  setLang: (l: Lang) => void
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggleLang: () => {},
  setLang: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const stored = localStorage.getItem('mp_lang') as Lang | null
    if (stored === 'hi' || stored === 'en') setLangState(stored)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('mp_lang', l)
  }

  const toggleLang = () => setLang(lang === 'en' ? 'hi' : 'en')

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
