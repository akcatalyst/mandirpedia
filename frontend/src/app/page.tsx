import React from 'react'
import MandirpediaHome from '@/app/components/MandirpediaHome'
import AKCatalystHome from '@/app/components/AKCatalystHome'
import { Metadata } from 'next'
import { headers } from 'next/headers'

async function isMandirpediaRequest() {
  const headersList = await headers()
  const host = headersList.get('x-forwarded-host') || headersList.get('host') || ''

  return host.includes('mandirpedia') || host.includes('localhost:3000') || host.includes('127.0.0.1:3000') || host.includes('localhost:3002') || host.includes('127.0.0.1:3002')
}

export async function generateMetadata(): Promise<Metadata> {
  if (await isMandirpediaRequest()) {
    return {
      title: 'Mandirpedia | Digital Sanctuary & Hindu Calendar',
      description: 'Authentic Hindu Panchang, sacred Chalisas, Choghadiya timings and devotional apps.',
    }
  }

  return {
    title: 'AKCatalyst Software Private Limited | Custom Software & Web Development',
    description: 'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, SEO, WordPress & Shopify Solutions.',
  }
}

export default async function Home() {
  return (await isMandirpediaRequest()) ? <MandirpediaHome /> : <AKCatalystHome />
}
