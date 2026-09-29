import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { headers } from 'next/headers'
import './globals.css'
import Header from '@/app/components/Layout/Header'
import Footer from '@/app/components/Layout/Footer'
import ScrollToTop from '@/app/components/ScrollToTop'
import Aoscompo from '@/utils/aos'
import { LanguageProvider } from '@/app/components/LanguageContext'

const font = Manrope({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://akcatalyst.com'),
  title: {
    default: 'AKCatalyst Software Private Limited | Custom Software & Web Development',
    template: '%s | AKCatalyst',
  },
  description:
    'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, Technical SEO, WordPress & Shopify Solutions.',
  keywords: [
    'AKCatalyst',
    'AKCatalyst Software Private Limited',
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
  authors: [{ name: 'AKCatalyst Software Private Limited', url: 'https://akcatalyst.com' }],
  creator: 'AKCatalyst',
  publisher: 'AKCatalyst Software Private Limited',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://akcatalyst.com',
    siteName: 'AKCatalyst Software Private Limited',
    title: 'AKCatalyst Software Private Limited | Custom Software & Web Development',
    description:
      'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, Technical SEO, WordPress & Shopify Solutions.',
    images: [
      {
        url: '/images/hero/banner-image.png',
        width: 1200,
        height: 630,
        alt: 'AKCatalyst Software Private Limited',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AKCatalyst Software Private Limited | Custom Software & Web Development',
    description:
      'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, Technical SEO, WordPress & Shopify Solutions.',
    images: ['/images/hero/banner-image.png'],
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://akcatalyst.com/#organization',
      name: 'AKCatalyst Software Private Limited',
      url: 'https://akcatalyst.com',
      logo: 'https://akcatalyst.com/images/logo/logo.svg',
      image: 'https://akcatalyst.com/images/hero/banner-image.png',
      description:
        'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, Technical SEO, WordPress & Shopify Solutions.',
      sameAs: ['https://www.linkedin.com/company/akcatalyst-software-private-limited'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Support',
        url: 'https://akcatalyst.com',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://akcatalyst.com/#website',
      url: 'https://akcatalyst.com',
      name: 'AKCatalyst',
      publisher: {
        '@id': 'https://akcatalyst.com/#organization',
      },
    },
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = await headers()
  const host = headersList.get('x-forwarded-host') || headersList.get('host') || ''
  const isMandirpediaHost = host.includes('mandirpedia') || host.includes('localhost:3002') || host.includes('127.0.0.1:3002')
  const pathname = headersList.get('x-pathname') || ''
  const isSharePage = pathname.startsWith('/p/')
  const hideChrome = isMandirpediaHost || isSharePage

  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="https://akcatalyst.com/llms.txt" title="LLM Context" />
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
