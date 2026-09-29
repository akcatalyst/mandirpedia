import type { Metadata } from 'next'
import AboutUs from '@/app/components/Home/AboutUs'
import Dedicated from '@/app/components/Home/Dedicated'
import Digital from '@/app/components/Home/Digital'
import Beliefs from '@/app/components/Home/Beliefs'

export const metadata: Metadata = {
  title: 'About Us | AK Catalyst',
  description: 'Learn about AK Catalyst, our services and the technology teams behind our work.',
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
