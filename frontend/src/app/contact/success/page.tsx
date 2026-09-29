'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function ContactSuccessPage() {
  const [reference, setReference] = useState<string | null>(null)
  useEffect(() => { const stored = sessionStorage.getItem('inquirySuccess'); if (stored) { setReference((JSON.parse(stored) as { reference_number: string }).reference_number); sessionStorage.removeItem('inquirySuccess') } }, [])
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-32"><section className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12"><div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-600 text-2xl font-bold text-white">✓</div><h1 className="mt-6 text-3xl font-bold text-slate-950 sm:text-4xl">Thank You!</h1><p className="mt-4 text-slate-600">Your inquiry has been submitted successfully. Our team has received your request and will get back to you soon.</p>{reference && <div className="mt-7 rounded-2xl bg-slate-50 p-5"><p className="text-sm text-slate-500">Inquiry reference</p><p className="mt-1 text-xl font-bold text-slate-950">{reference}</p></div>}<div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="rounded-full bg-primary px-6 py-3 font-bold text-white hover:bg-deep-slate">Back to home</Link><Link href="/#services-section" className="rounded-full border border-slate-300 px-6 py-3 font-bold text-slate-800 hover:border-primary hover:text-primary">Explore services</Link></div></section></main>
}
