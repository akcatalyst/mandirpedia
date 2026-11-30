import type { Metadata } from 'next'
import Articles from '@/app/components/Home/Articles'

export const metadata: Metadata = {
  title: 'Blog | AKCATALYST SOFTWARE PRIVATE LIMITED',
  description: 'Read technology, software development and product insights from AKCATALYST SOFTWARE PRIVATE LIMITED.',
}

export default function BlogPage() {
  return (
    <main className="pt-28">
      <Articles />
    </main>
  )
}
