import type { Metadata } from 'next'
import Work from '@/app/components/Home/Work'
import Team from '@/app/components/Home/Team'

export const metadata: Metadata = {
  title: 'Our Team | AKCATALYST SOFTWARE PRIVATE LIMITED',
  description: 'Meet the people and teams building technology solutions at AKCATALYST SOFTWARE PRIVATE LIMITED.',
}

export default function TeamPage() {
  return (
    <main className="pt-28">
      <Work />
      <Team />
    </main>
  )
}
