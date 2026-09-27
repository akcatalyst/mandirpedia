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
  title: 'AKCatalyst Software Private Limited | Custom Software & Web Development',
  description: 'Enterprise Software Development, Next.js, Ruby on Rails, Mobile Apps, SEO, WordPress & Shopify Solutions.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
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
