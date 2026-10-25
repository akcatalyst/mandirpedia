'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const links = [['Work', '/#selected-work'], ['Services', '/#services'], ['Process', '/#process'], ['Careers', '/careers']]

export default function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll(); window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const dark = path === '/' && !scrolled
  return <header className={`ak-header ${dark ? 'ak-header--dark' : 'ak-header--light'}`}><div className="ak-header__inner">
    <Link href="/" className="ak-brand" aria-label="AKCatalyst home"><Image src="/images/brand/akcatalyst-logo.jpeg" alt="AKCatalyst" width={54} height={54} priority /></Link>
    <nav className={`ak-nav ${open ? 'ak-nav--open' : ''}`} aria-label="Primary navigation">{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/contact" className="ak-nav__cta" onClick={() => setOpen(false)}>Start a project <span>↗</span></Link></nav>
    <button className="ak-menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span /><span /></button>
  </div></header>
}
