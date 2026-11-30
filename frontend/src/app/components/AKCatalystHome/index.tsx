import Image from 'next/image'
import Link from 'next/link'
import styles from './AKCatalystHome.module.css'
import { projects } from '@/lib/projects'

const services = [
  { number: '01', title: 'Product engineering', copy: 'From a focused MVP to a mature SaaS platform, we design and build web products that are easy to operate and ready to evolve.', tags: ['Ruby on Rails', 'Next.js', 'React', 'APIs'] },
  { number: '02', title: 'Mobile applications', copy: 'Practical, cross-platform mobile experiences with thoughtful user flows, reliable integrations and maintainable code.', tags: ['Flutter', 'Android', 'Cloud APIs'] },
  { number: '03', title: 'Commerce & content', copy: 'Fast storefronts and publishing systems shaped around the way your team actually sells, edits and measures content.', tags: ['Shopify', 'WordPress', 'Technical SEO'] },
  { number: '04', title: 'Systems & automation', copy: 'We connect the tools your business already uses, reduce repetitive work and make complex operational flows easier to trust.', tags: ['Integrations', 'Background jobs', 'Cloud'] },
]

const techStack = [
  ['rails.svg', 'Ruby on Rails'], ['nextjs.svg', 'Next.js'], ['react.svg', 'React'], ['flutter.svg', 'Flutter'],
  ['typescript.svg', 'TypeScript'], ['postgresql.svg', 'PostgreSQL'], ['aws.svg', 'AWS'], ['shopify.svg', 'Shopify'],
  ['wordpress.svg', 'WordPress'], ['docker.svg', 'Docker'], ['nodejs.svg', 'Node.js'], ['googlecloud.svg', 'Google Cloud'],
]

const process = [
  ['01', 'Understand', 'We start with the business problem, the people using the product and the constraints already in the room.'],
  ['02', 'Shape', 'We turn that context into a clear scope, technical direction and sequence of releases.'],
  ['03', 'Build', 'Design and engineering move together in short, visible cycles with regular decision points.'],
  ['04', 'Improve', 'After launch, we watch how the product behaves and keep refining performance, usability and operations.'],
]

const Arrow = () => <span aria-hidden="true">↗</span>

export default function AKCatalystHome() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.wrap}>
          <div className={styles.eyebrow}><span /> Software studio · India</div>
          <h1>Software that moves<br />business <em>forward.</em></h1>
          <div className={styles.heroBottom}>
            <p>AKCATALYST SOFTWARE PRIVATE LIMITED designs and builds web platforms, mobile apps and connected systems for teams with real work to get done.</p>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.primaryCta}>Discuss your project <Arrow /></Link>
              <Link href="#selected-work" className={styles.textCta}>See selected work <span>↓</span></Link>
            </div>
          </div>
          <div className={styles.signalRow}><span>Strategy</span><i /><span>Design</span><i /><span>Engineering</span><i /><span>Growth</span></div>
        </div>
      </section>

      <section className={styles.intro} id="about">
        <div className={styles.wrap}>
          <p className={styles.kicker}>What we do</p>
          <div className={styles.introGrid}>
            <h2>Small enough to care.<br />Experienced enough to deliver.</h2>
            <div><p className={styles.lead}>We work with founders and growing teams to turn complicated ideas into useful, dependable software.</p><p className={styles.muted}>That means asking good questions early, choosing technology for the problem—not the trend—and staying close from first sketch to production.</p></div>
          </div>
        </div>
      </section>

      <section className={styles.services} id="services">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}><p className={styles.kicker}>Capabilities</p><p className={styles.sideNote}>Built around outcomes,<br />not deliverable lists.</p></div>
          <div className={styles.serviceList}>{services.map((service) => <article className={styles.service} key={service.number}><span className={styles.serviceNumber}>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><div className={styles.tags}>{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section className={styles.stack} id="technologies">
        <div className={styles.wrap}>
          <div className={styles.stackIntro}><p className={styles.kicker}>Technology stack</p><h2>Proven tools.<br /><em>Chosen with intent.</em></h2><p>We use widely adopted technologies with strong ecosystems, dependable performance and long-term support.</p><Link href="/projects" className={styles.stackLink}>View all projects <Arrow /></Link></div>
          <div className={styles.marquee} aria-label="Technologies we work with"><div className={styles.marqueeTrack}>{[...techStack, ...techStack].map(([logo, name], index) => <div className={styles.techCard} aria-hidden={index >= techStack.length} key={`${name}-${index}`}><Image src={`/images/tech/${logo}`} alt="" width={48} height={48} /><strong>{name}</strong></div>)}</div><div className={`${styles.marqueeTrack} ${styles.reverse}`}>{[...techStack.slice().reverse(), ...techStack.slice().reverse()].map(([logo, name], index) => <div className={styles.techCard} aria-hidden={index >= techStack.length} key={`${name}-reverse-${index}`}><Image src={`/images/tech/${logo}`} alt="" width={48} height={48} /><strong>{name}</strong></div>)}</div></div>
        </div>
      </section>

      <section className={styles.work} id="selected-work">
        <div className={styles.wrap}>
          <div className={styles.workHead}><div><p className={styles.kicker}>Selected work</p><h2>Ideas made tangible.</h2></div><p>Products we can speak about publicly. No invented case studies, inflated metrics or borrowed logos.</p></div>
          <div className={styles.workGrid}>{projects.slice(0, 4).map((project) => <Link href={project.url} target="_blank" rel="noreferrer" className={styles.project} style={{ background: project.color }} key={project.name}><div className={styles.projectCopy}><p>{project.category}</p><h3>{project.name}</h3><span>{project.description}</span></div><div className={styles.projectImage}><Image src={project.image} alt={`${project.name} product interface`} fill sizes="(max-width: 800px) 90vw, 45vw" /></div><span className={styles.projectArrow}><Arrow /></span></Link>)}</div>
          <div className={styles.allWork}><Link href="/projects">View all projects <Arrow /></Link></div>
        </div>
      </section>

      <section className={styles.process} id="process">
        <div className={styles.wrap}>
          <div className={styles.processTitle}><p className={styles.kicker}>How we work</p><h2>Clear thinking.<br /><em>Steady progress.</em></h2></div>
          <div className={styles.processList}>{process.map(([number, title, copy]) => <div className={styles.processRow} key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></div>)}</div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>Have something in mind?</p>
          <h2>Let’s make the next<br />move <em>count.</em></h2>
          <div className={styles.ctaBottom}><p>Tell us what you are building, fixing or rethinking. We’ll start with an honest conversation about the best way forward.</p><Link href="/contact" className={styles.lightCta}>Start a conversation <Arrow /></Link></div>
        </div>
      </section>
    </main>
  )
}
