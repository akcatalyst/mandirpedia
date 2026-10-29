import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return <footer className="ak-footer"><div className="ak-footer__inner">
    <div className="ak-footer__top"><Link href="/" className="ak-brand"><Image src="/images/brand/akcatalyst-logo.jpeg" alt="AKCatalyst" width={78} height={78} /></Link><p>Independent software studio building useful digital products from India.</p></div>
    <div className="ak-footer__grid">
      <div><span>Explore</span><Link href="/#services">Services</Link><Link href="/#selected-work">Selected work</Link><Link href="/#process">How we work</Link><Link href="/careers">Careers</Link></div>
      <div><span>Company</span><Link href="/about-us">About</Link><Link href="/projects">Projects</Link><Link href="/blog">Journal</Link><Link href="/contact">Contact</Link></div>
      <div><span>Say hello</span><a href="mailto:officialcatalyst@gmail.com">officialcatalyst@gmail.com</a><a href="tel:+919781862139">+91 97818 62139</a><a href="https://www.linkedin.com/company/akcatalyst-software-private-limited/?viewAsMember=true" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </div>
    <div className="ak-footer__bottom"><span>© {new Date().getFullYear()} AKCatalyst Software Private Limited</span><span className="ak-footer__legal"><Link href="/privacy-policy">Privacy Policy</Link><span>Built with care, not filler.</span></span></div>
  </div></footer>
}
