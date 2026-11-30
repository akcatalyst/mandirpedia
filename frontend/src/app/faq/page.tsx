import type { Metadata } from 'next'
import FAQ from '@/app/components/Home/FAQ'

export const metadata: Metadata = {
  title: 'FAQ | AKCATALYST SOFTWARE PRIVATE LIMITED',
  description: 'Answers to common questions about AKCATALYST SOFTWARE PRIVATE LIMITED and our services.',
}

export default function FaqPage() {
  return (
    <main className="pt-28">
      <FAQ />
    </main>
  )
}
