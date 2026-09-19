import React from 'react'
import { headers } from 'next/headers'
import AKCatalystHome from '@/app/components/AKCatalystHome'
import MandirpediaHome from '@/app/components/MandirpediaHome'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AKCatalyst | Mandirpedia Digital Platform',
  description: 'AKCatalyst Software & Mandirpedia Devotional Platform',
}

export default async function Home() {
  const headersList = await headers()
  const host = headersList.get('host') || ''

  if (host.includes('mandirpedia') || host.includes('3001')) {
    return <MandirpediaHome />
  }

  return <AKCatalystHome />
}
