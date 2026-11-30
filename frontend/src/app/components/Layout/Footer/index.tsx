import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return <footer className="ak-footer"><div className="ak-footer__inner">
    <div className="ak-footer__top"><Link href="/" className="ak-brand"><Image src="/images/brand/akcatalyst-logo.jpeg" alt="AKCATALYST SOFTWARE PRIVATE LIMITED" width={78} height={78} /></Link><p>Independent software studio building useful digital products from India.</p></div>
    <div className="ak-footer__grid">
      <div><span>Explore</span><Link href="/#services">Services</Link><Link href="/#selected-work">Selected work</Link><Link href="/#process">How we work</Link><Link href="/careers">Careers</Link></div>
      <div><span>Company</span><Link href="/about-us">About</Link><Link href="/projects">Projects</Link><Link href="/blog">Journal</Link><Link href="/contact">Contact</Link></div>
      <div><span>Say hello</span><p style={{ fontSize: '14px', fontWeight: 600, color: '#f2f0e9', margin: 0 }}>AKCATALYST SOFTWARE PRIVATE LIMITED</p><a href="mailto:founders@akcatalyst.com">founders@akcatalyst.com</a><div className="flex flex-wrap items-center gap-1.5"><a href="tel:+919781863239">+91 97818 63239</a><span style={{ color: '#777a73', margin: 0, fontSize: '14px' }}>/</span><a href="tel:+918264216929">8264216929</a></div><p style={{ fontSize: '14px', color: '#d2d3ce', lineHeight: 1.6, margin: 0 }}>NO.147, HSR LAYOUT SECTOR 5<br />Bengaluru, Karnataka 560102<br />India</p><a href="https://www.linkedin.com/company/akcatalyst-software-private-limited/?viewAsMember=true" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </div>
    <div className="ak-footer__bottom"><span>© {new Date().getFullYear()} AKCATALYST SOFTWARE PRIVATE LIMITED</span><span>Built with care, not filler.</span></div>
  </div></footer>
}
