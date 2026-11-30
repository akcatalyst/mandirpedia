import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { headers } from 'next/headers'
import './globals.css'
import Header from '@/app/components/Layout/Header'
import Footer from '@/app/components/Layout/Footer'
import ScrollToTop from '@/app/components/ScrollToTop'
import Aoscompo from '@/utils/aos'
import { LanguageProvider } from '@/app/components/LanguageContext'
import { getRequestHostname, siteForHostname, MANDIRPEDIA_DOMAIN, AKCATALYST_DOMAIN } from '@/lib/site'

const font = Manrope({ subsets: ['latin'] })

const AKCATALYST_TITLE = 'AKCATALYST SOFTWARE PRIVATE LIMITED | Custom Software & Web Development'
const AKCATALYST_DESCRIPTION =
  'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, Technical SEO, WordPress & Shopify Solutions.'

const MANDIRPEDIA_TITLE = 'Mandirpedia | Hindu Panchang, Choghadiya, Rashifal & Chalisa'
const MANDIRPEDIA_DESCRIPTION =
  'Daily Hindu Panchang, Choghadiya muhurat, Rahu Kaal, Hora timings, Rashifal (horoscope) and Chalisa library — accurate Vedic calendar tools in English & Hindi.'

export async function generateMetadata(): Promise<Metadata> {
  const host = await getRequestHostname()
  const site = siteForHostname(host)
  const isMandirpedia = site.key === 'mandirpedia'

  const title = isMandirpedia ? MANDIRPEDIA_TITLE : AKCATALYST_TITLE
  const description = isMandirpedia ? MANDIRPEDIA_DESCRIPTION : AKCATALYST_DESCRIPTION
  const siteName = isMandirpedia ? 'Mandirpedia' : 'AKCATALYST SOFTWARE PRIVATE LIMITED'
  const ogImage = isMandirpedia ? '/images/projects/hanuman_chalisa.png' : '/images/hero/banner-image.png'

  return {
    metadataBase: new URL(site.baseUrl),
    title: {
      default: title,
      template: isMandirpedia ? '%s | Mandirpedia' : '%s | AKCATALYST SOFTWARE PRIVATE LIMITED',
    },
    description,
    keywords: isMandirpedia
      ? [
          'Hindu Panchang',
          'Aaj Ka Panchang',
          'Choghadiya',
          'Chogadhiya Muhurat',
          'Rahu Kaal',
          'Hora Calculator',
          'Rashifal',
          'Daily Horoscope',
          'Hanuman Chalisa',
          'Vedic Calendar',
          'Mandirpedia',
        ]
      : [
          'AKCatalyst',
          'AKCATALYST SOFTWARE PRIVATE LIMITED',
          'Custom Software Development',
          'Ruby on Rails Development',
          'Next.js Development',
          'React',
          'Mobile App Development',
          'Flutter',
          'Shopify Development',
          'WordPress Platform Engineering',
          'Technical SEO',
          'Core Web Vitals Optimization',
          'Enterprise IT Consulting',
          'SaaS Development',
        ],
    authors: [{ name: siteName, url: site.baseUrl }],
    creator: isMandirpedia ? 'Mandirpedia' : 'AKCATALYST SOFTWARE PRIVATE LIMITED',
    publisher: isMandirpedia ? 'Mandirpedia' : 'AKCATALYST SOFTWARE PRIVATE LIMITED',
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon.ico',
      apple: '/images/brand/akcatalyst-logo.jpeg',
    },
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: site.baseUrl,
      siteName,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'googled515db366a93140e',
    },
  }
}

function jsonLdFor(siteKey: 'mandirpedia' | 'akcatalyst') {
  if (siteKey === 'mandirpedia') {
    const base = `https://${MANDIRPEDIA_DOMAIN}`
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': `${base}/#webapp`,
          name: 'Mandirpedia',
          url: base,
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'Any',
          description: MANDIRPEDIA_DESCRIPTION,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        {
          '@type': 'Organization',
          '@id': `${base}/#organization`,
          name: 'Mandirpedia',
          url: base,
          logo: `${base}/icon.svg`,
          description: MANDIRPEDIA_DESCRIPTION,
        },
        {
          '@type': 'WebSite',
          '@id': `${base}/#website`,
          url: base,
          name: 'Mandirpedia',
          inLanguage: ['en', 'hi'],
          publisher: { '@id': `${base}/#organization` },
        },
      ],
    }
  }

  const base = `https://${AKCATALYST_DOMAIN}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: 'AKCATALYST SOFTWARE PRIVATE LIMITED',
        url: base,
        logo: `${base}/images/logo/logo.svg`,
        image: `${base}/images/hero/banner-image.png`,
        description: AKCATALYST_DESCRIPTION,
        sameAs: ['https://www.linkedin.com/company/akcatalyst-software-private-limited/?viewAsMember=true'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Customer Support',
          url: base,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: base,
        name: 'AKCatalyst',
        publisher: {
          '@id': `${base}/#organization`,
        },
      },
    ],
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = await headers()
  const host = headersList.get('x-forwarded-host') || headersList.get('host') || ''
  const site = siteForHostname(host)
  const isMandirpediaHost = site.key === 'mandirpedia'
  const pathname = headersList.get('x-pathname') || ''
  const isSharePage = pathname.startsWith('/p/')
  const hideChrome = isMandirpediaHost || isSharePage
  const jsonLd = jsonLdFor(site.key)
  const llmsHref = isMandirpediaHost
    ? `https://${MANDIRPEDIA_DOMAIN}/llms.txt`
    : `https://${AKCATALYST_DOMAIN}/llms.txt`

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href={llmsHref} title="LLM Context" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${font.className}`} suppressHydrationWarning>
        <LanguageProvider>
          <Aoscompo>
            {!hideChrome && <Header />}
            {children}
            {!hideChrome && <Footer />}
          </Aoscompo>
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  )
}
