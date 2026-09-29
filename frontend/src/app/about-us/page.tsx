import type { Metadata } from 'next'
import AboutUs from '@/app/components/Home/AboutUs'
import Dedicated from '@/app/components/Home/Dedicated'
import Digital from '@/app/components/Home/Digital'
import Beliefs from '@/app/components/Home/Beliefs'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about AKCatalyst Software Private Limited, our engineering philosophy, enterprise IT services, and the team driving digital innovation.',
  alternates: { canonical: 'https://akcatalyst.com/about-us' },
  openGraph: {
    title: 'About Us | AKCatalyst Software Private Limited',
    description:
      'Learn about AKCatalyst Software Private Limited, our engineering philosophy, enterprise IT services, and the team driving digital innovation.',
    url: 'https://akcatalyst.com/about-us',
  },
}

export default function AboutUsPage() {
  return (
    <main className="pt-28">
      <AboutUs />
      <Dedicated />
      <Digital />
      <Beliefs />
    </main>
  )
}
