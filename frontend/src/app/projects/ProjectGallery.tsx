'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/projects'
import styles from './projects.module.css'

const filters = ['All work', 'SaaS', 'Mobile', 'Platforms', 'Commerce'] as const
function belongsTo(project: (typeof projects)[number], filter: (typeof filters)[number]) {
  const search = `${project.category} ${project.tech.join(' ')}`.toLowerCase()
  if (filter === 'All work') return true
  if (filter === 'SaaS') return search.includes('saas') || ['Filmik', 'UseNami'].includes(project.name)
  if (filter === 'Mobile') return search.includes('mobile') || search.includes('flutter') || search.includes('android')
  if (filter === 'Commerce') return search.includes('commerce') || search.includes('marketplace') || search.includes('shopify')
  return search.includes('platform') || search.includes('web app') || search.includes('content')
}
export default function ProjectGallery() {
  const [active, setActive] = useState<(typeof filters)[number]>('All work')
  const visible = projects.filter((project) => belongsTo(project, active))
  return <><div className={styles.filter} aria-label="Filter projects">{filters.map((filter) => <button className={active === filter ? styles.activeFilter : ''} onClick={() => setActive(filter)} aria-pressed={active === filter} key={filter}>{filter}</button>)}</div><div className={styles.resultCount} aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</div><div className={styles.grid}>{visible.map((project, index) => <Link className={styles.card} href={project.url} target="_blank" rel="noreferrer" key={project.name}><div className={styles.visual} style={{ background: project.color }}><span className={styles.index}>{String(index + 1).padStart(2, '0')}</span><Image src={project.image} alt={`${project.name} interface`} fill sizes="(max-width: 760px) 92vw, 46vw" /></div><div className={styles.copy}><div><p>{project.category}</p><h2>{project.name}</h2></div><span className={styles.arrow}>↗</span><p className={styles.description}>{project.description}</p><div className={styles.tech}>{project.tech.map((item) => <span key={item}>{item}</span>)}</div></div></Link>)}</div></>
}
