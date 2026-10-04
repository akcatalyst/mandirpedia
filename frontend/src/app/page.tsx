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
      title: 'Mandirpedia: Hindu Panchang, Festivals, Vrat, Chalisa & Bhajan',
      description:
        'Explore today\'s Hindu Panchang, festivals, vrat, Choghadiya, Rahukaal, Shubh Muhurat, Chalisa, Aarti and Bhajans on Mandirpedia.',
      alternates: {
        canonical: 'https://mandirpedia.com',
      },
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
