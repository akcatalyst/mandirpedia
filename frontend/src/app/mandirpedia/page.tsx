import React from 'react'
import MandirpediaHome from '@/app/components/MandirpediaHome'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mandirpedia | Digital Sanctuary & Hindu Calendar',
  description: 'Authentic Hindu Panchang, sacred Chalisas, Choghadiya timings and devotional apps.',
}

export default function MandirpediaPage() {
  return <MandirpediaHome />
}
