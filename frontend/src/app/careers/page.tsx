import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import CareersExplorer from '@/app/components/Careers/CareersExplorer'
import { getCareersData } from '@/lib/careers'

export const metadata: Metadata = {
  title: 'Careers at AKCATALYST SOFTWARE PRIVATE LIMITED | Open Technology Positions',
  description:
    'Explore software development, design and technology careers at AKCATALYST SOFTWARE PRIVATE LIMITED. Find open positions and submit your application.',
  alternates: { canonical: 'https://akcatalyst.com/careers' },
}

const benefits = [
  ['Career Growth', 'Learn new technologies and develop your professional skills.'],
  ['Collaborative Culture', 'Work with experienced developers, designers and technology professionals.'],
  ['Meaningful Projects', 'Build real-world web, mobile and software products.'],
  ['Continuous Learning', 'Develop technical skills while working on different projects.'],
  ['Innovation', 'Explore modern technologies and new approaches to software development.'],
  ['Professional Development', 'Build experience through practical project ownership.'],
]

const hiringSteps = [
  'Explore Opportunities',
  'Submit Your Application',
  'Application Review',
  'Technical / HR Interview',
  'Final Selection',
  'Join AKCATALYST SOFTWARE PRIVATE LIMITED',
]

export default async function CareersPage() {
  const { jobs, settings } = await getCareersData()

  return (
    <main className="min-h-screen bg-white pt-24 text-slate-900">
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 py-0">
        <Image
          src="/images/team/team.webp"
          alt="AK Catalyst technology team collaborating"
          fill
          priority
          className="object-cover object-center opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-4 py-16">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-bold uppercase text-sky-300">
              Careers at AKCATALYST SOFTWARE PRIVATE LIMITED
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
              Build Your Future With AKCATALYST SOFTWARE PRIVATE LIMITED
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              Join our team of talented developers, designers and technology
              professionals. Work on meaningful projects, develop your skills
              and grow your career with us.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#open-positions"
                className="inline-flex h-12 items-center justify-center bg-primary px-6 font-bold text-white hover:bg-blue-700"
              >
                Explore open positions
              </a>
              <a
                href="#life-at-ak-catalyst"
                className="inline-flex h-12 items-center justify-center border border-white/70 bg-white/10 px-6 font-bold text-white hover:bg-white hover:text-slate-950"
              >
                Life at AKCATALYST SOFTWARE PRIVATE LIMITED
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="life-at-ak-catalyst" className="border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase text-primary">Why work with us</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
              Do work that moves you forward
            </h2>
          </div>
          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([title, description], index) => (
              <article key={title} className="min-h-48 bg-white p-6">
                <span className="text-sm font-bold text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="open-positions" className="scroll-mt-28 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-primary">Open positions</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
                Find your next opportunity
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-600">
              Search roles by team, location, working style and experience.
            </p>
          </div>
          <Suspense fallback={<p>Loading positions...</p>}>
            <CareersExplorer jobs={jobs} />
          </Suspense>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold uppercase text-primary">Hiring process</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
            What to expect
          </h2>
          <ol className="mt-10 grid gap-0 border border-slate-200 bg-white md:grid-cols-3 lg:grid-cols-6">
            {hiringSteps.map((step, index) => (
              <li
                key={step}
                className="relative min-h-40 border-b border-slate-200 p-5 last:border-b-0 md:border-b md:border-r lg:border-b-0"
              >
                <span className="flex size-9 items-center justify-center bg-primary text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="mt-5 text-sm font-bold leading-5 text-slate-900">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {settings.general_applications_enabled && (
        <section className="bg-darkmode text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-bold uppercase text-sky-300">Future opportunities</p>
              <h2 className="mt-3 text-3xl font-bold text-white">
                {settings.future_opportunities_heading}
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-200">
                {settings.future_opportunities_message}
              </p>
            </div>
            <Link
              href="/careers/general-application"
              className="inline-flex h-12 shrink-0 items-center justify-center bg-white px-6 font-bold text-darkmode hover:bg-sky-100"
            >
              Submit general application
            </Link>
          </div>
        </section>
      )}
    </main>
  )
}
