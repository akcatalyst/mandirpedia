import type { Metadata } from 'next'
import FAQ from '@/app/components/Home/FAQ'

export const metadata: Metadata = {
  title: 'FAQ | AK Catalyst',
  description: 'Answers to common questions about AK Catalyst and our services.',
}

export default function FaqPage() {
  return (
    <main className="pt-28">
      <FAQ />
    </main>
  )
}
