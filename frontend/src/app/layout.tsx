import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${font.className}`}>
        <LanguageProvider>
          <Aoscompo>
            <Header />
            {children}
            <Footer />
          </Aoscompo>
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  )
}

