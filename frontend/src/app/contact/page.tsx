import type { Metadata } from 'next'
import Link from 'next/link'
import InquiryForm from '@/app/components/Contact/InquiryForm'

export const metadata: Metadata = {
  title: 'Contact AK Catalyst | Start a Project',
  description: 'Tell AK Catalyst about your web, mobile, software, or AI project.',
}

const categories = [
  'Start a Project',
  'Web Development',
  'Mobile App Development',
  'SaaS Development',
  'Software Development',
  'UI/UX Design',
  'AI & Automation',
  'IT Consulting',
  'Partnership',
  'General Inquiry',
  'Other',
]

export default function ContactPage() {
  return (
    <main className="bg-slate-50 pt-32 pb-20">
      <div className="container mx-auto max-w-7xl px-4">
        <section className="rounded-3xl bg-slate-950 px-6 py-14 text-white sm:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Contact AK Catalyst</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Let&apos;s Build Something Great Together
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Have a project in mind, need a technology partner, or want to discuss an idea? Tell us about your requirements and our team will get back to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#inquiry-form" className="rounded-full bg-primary px-6 py-3 font-bold text-white hover:bg-white hover:text-slate-950">
              Start a Conversation
            </a>
            <Link href="/#services-section" className="rounded-full border border-white/30 px-6 py-3 font-bold hover:bg-white/10">
              Explore Our Services
            </Link>
          </div>
        </section>

        <section className="grid gap-10 py-16 lg:grid-cols-[0.75fr_1.25fr]">
          <aside>
            <h2 className="text-3xl font-bold text-slate-950">How can we help?</h2>
            <p className="mt-3 leading-7 text-slate-600">Choose a service to prefill your inquiry, or tell us exactly what you need.</p>
            
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/contact?inquiry_type=${encodeURIComponent(category)}#inquiry-form`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary"
                >
                  {category}
                </Link>
              ))}
            </div>

            <div className="mt-10 space-y-6 rounded-3xl border border-slate-200 bg-white p-6">
              <div>
                <h3 className="text-lg font-bold text-slate-950">AK Catalyst Software Pvt. Ltd.</h3>
              </div>
              
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <a className="text-primary hover:underline" href="mailto:officialcatalyst@gmail.com">
                  officialcatalyst@gmail.com
                </a>
              </div>
              
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <a className="text-primary hover:underline" href="tel:+919781862139">
                  +91 97818 62139
                </a>
              </div>
              
              <div>
                <p className="font-semibold text-slate-900">Business hours</p>
                <p className="text-slate-600">
                  Monday – Friday<br />10:00 AM – 7:00 PM IST
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="font-semibold text-slate-900">Delhi</p>
                <p className="text-slate-600 text-sm mt-1">
                  K-19/217, First Floor, Sangam Vihar<br />
                  South Delhi, Delhi, India, 110080
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="font-semibold text-slate-900">Bengaluru</p>
                <p className="text-slate-600 text-sm mt-1">
                  NO.147, HSR LAYOUT SECTOR 5<br />
                  Bengaluru Urban, Karnataka, 560102
                </p>
              </div>
            </div>
          </aside>
          
          <div id="inquiry-form">
            <InquiryForm />
          </div>
        </section>
      </div>
    </main>
  )
}
