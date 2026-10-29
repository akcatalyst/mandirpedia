import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './privacy-policy.module.css'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How AKCatalyst Software Private Limited collects, uses, and protects personal information.',
  alternates: { canonical: 'https://akcatalyst.com/privacy-policy' },
}

const sections = [
  {
    title: 'Information we collect',
    content: (
      <>
        <p>We may collect information that you choose to share with us, including your name, email address, phone number, company details, project requirements, job application information, and the contents of messages or files you submit.</p>
        <p>When you use our website, we may also receive limited technical information such as your IP address, browser and device type, referring pages, and general usage data. We use this information to operate, secure, and improve the website.</p>
      </>
    ),
  },
  {
    title: 'How we use information',
    content: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>respond to inquiries and discuss potential projects;</li>
          <li>provide and improve our services and website;</li>
          <li>process job applications and communicate with candidates;</li>
          <li>maintain security, prevent misuse, and meet legal obligations; and</li>
          <li>send updates or marketing communications when you have asked to receive them.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Cookies and analytics',
    content: (
      <p>Our website may use cookies or similar technologies that are necessary for site functionality, security, preferences, and measurement. You can control cookies through your browser settings, although disabling some cookies may affect how the website works.</p>
    ),
  },
  {
    title: 'How we share information',
    content: (
      <p>We do not sell your personal information. We may share information with service providers that help us host, maintain, analyze, or communicate through the website; when required by law; or when necessary to protect the rights, safety, and security of AKCatalyst, our users, or others. Service providers may use the information only to perform services for us.</p>
    ),
  },
  {
    title: 'Data retention and security',
    content: (
      <p>We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including legal, accounting, and security requirements. We use reasonable administrative and technical safeguards, but no method of transmission or storage can be guaranteed to be completely secure.</p>
    ),
  },
  {
    title: 'Your choices and rights',
    content: (
      <p>Depending on where you live, you may have rights to request access to, correction of, or deletion of your personal information, or to object to or restrict certain processing. You may also withdraw consent where processing is based on consent. To make a request, contact us using the details below. We may need to verify your identity before completing it.</p>
    ),
  },
  {
    title: 'Third-party links',
    content: (
      <p>Our website may link to third-party websites or services. Their privacy practices are governed by their own policies, and we are not responsible for their content or practices.</p>
    ),
  },
  {
    title: "Children's privacy",
    content: (
      <p>Our website and services are not directed to children, and we do not knowingly collect personal information from children. If you believe a child has provided personal information to us, please contact us so we can take appropriate action.</p>
    ),
  },
  {
    title: 'Changes to this policy',
    content: (
      <p>We may update this policy as our practices or legal requirements change. We will post the revised policy on this page and update the date shown above.</p>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Legal</p>
          <h1>Privacy Policy</h1>
          <p className={styles.intro}>We believe privacy information should be clear. This policy explains what information AKCatalyst collects, why we use it, and the choices available to you.</p>
          <p className={styles.updated}>Last updated: 29 October 2026</p>
        </div>
      </header>

      <div className={`${styles.wrap} ${styles.content}`}>
        <aside className={styles.summary}>
          <p>AKCatalyst Software Private Limited</p>
          <a href="mailto:officialcatalyst@gmail.com">officialcatalyst@gmail.com</a>
          <Link href="/contact">Contact us ↗</Link>
        </aside>

        <article className={styles.policy}>
          <section>
            <h2>Who we are</h2>
            <p>AKCatalyst Software Private Limited (&ldquo;AKCatalyst&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) provides software design, development, and consulting services. This policy applies to personal information collected through akcatalyst.com and through direct communications related to our services.</p>
          </section>
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}
          <section>
            <h2>Contact us</h2>
            <p>If you have a privacy question or request, email us at <a href="mailto:officialcatalyst@gmail.com">officialcatalyst@gmail.com</a> or use our <Link href="/contact">contact form</Link>.</p>
          </section>
        </article>
      </div>
    </main>
  )
}
