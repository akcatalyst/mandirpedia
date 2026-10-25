import type { Metadata } from 'next'
import Link from 'next/link'
import ProjectGallery from './ProjectGallery'
import styles from './projects.module.css'

export const metadata: Metadata = { title: 'Selected Projects', description: 'Explore digital products, web platforms and mobile experiences engineered by AKCatalyst.', alternates: { canonical: 'https://akcatalyst.com/projects' } }

export default function ProjectsPage() {
  return <main className={styles.page}>
    <section className={styles.hero}><div className={styles.wrap}><p>Selected projects · 2019—Today</p><h1>Work built for the<br /><em>real world.</em></h1><div className={styles.heroFoot}><span>From early product thinking through production engineering.</span><span>Scroll to explore ↓</span></div></div></section>
    <section className={styles.projects}><div className={styles.wrap}>
      <ProjectGallery />
    </div></section>
    <section className={styles.contact}><div className={styles.wrap}><p>Have a product in mind?</p><h2>Let’s build something<br />worth <em>using.</em></h2><Link href="/contact">Start a project <span>↗</span></Link></div></section>
  </main>
}
