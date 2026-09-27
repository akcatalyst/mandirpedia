import type { Metadata } from 'next'
import Work from '@/app/components/Home/Work'
import Team from '@/app/components/Home/Team'

export const metadata: Metadata = {
  title: 'Our Team | AK Catalyst',
  description: 'Meet the people and teams building technology solutions at AK Catalyst.',
}

export default function TeamPage() {
  return (
    <main className="pt-28">
      <Work />
      <Team />
    </main>
  )
}
