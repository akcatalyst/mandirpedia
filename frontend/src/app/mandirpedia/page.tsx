import React from 'react'
import MandirpediaHome from '@/app/components/MandirpediaHome'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mandirpedia | Digital Sanctuary & Hindu Calendar',
  description: 'Authentic Hindu Panchang, sacred Chalisas, Choghadiya timings and devotional apps.',
  alternates: { canonical: '/mandirpedia' },
  openGraph: {
    title: 'Mandirpedia | Digital Sanctuary & Hindu Calendar',
    description: 'Authentic Hindu Panchang, sacred Chalisas, Choghadiya timings and devotional apps.',
    url: '/mandirpedia',
  },
}

export default function MandirpediaPage() {
  return <MandirpediaHome />
}
