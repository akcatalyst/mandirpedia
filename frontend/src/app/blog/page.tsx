import type { Metadata } from 'next'
import Articles from '@/app/components/Home/Articles'

export const metadata: Metadata = {
  title: 'Blog | AK Catalyst',
  description: 'Read technology, software development and product insights from AK Catalyst.',
}

export default function BlogPage() {
  return (
    <main className="pt-28">
      <Articles />
    </main>
  )
}
