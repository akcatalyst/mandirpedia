import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCareerJob, humanize, experienceLabel, salaryLabel } from '@/lib/careers'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const job = await getCareerJob(slug)
  return job
    ? {
        title: `${job.title} | Careers at AKCATALYST SOFTWARE PRIVATE LIMITED`,
        description: job.short_description,
        alternates: { canonical: `https://akcatalyst.com/careers/${job.slug}` },
      }
    : { title: 'Position Not Found | AKCATALYST SOFTWARE PRIVATE LIMITED Careers' }
}

export default async function JobDetailPage({ params }: PageProps) {
  const { slug } = await params
  const job = await getCareerJob(slug)
  if (!job) notFound()

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.published_at,
    validThrough: job.application_deadline || undefined,
    employmentType: job.employment_type.toUpperCase(),
    hiringOrganization: {
      '@type': 'Organization',
      name: 'AKCATALYST SOFTWARE PRIVATE LIMITED',
      sameAs: 'https://akcatalyst.com',
    },
    jobLocationType: job.work_mode === 'remote' ? 'TELECOMMUTE' : undefined,
    jobLocation:
      job.work_mode === 'remote'
        ? undefined
        : { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'IN' } },
    applicantLocationRequirements:
      job.work_mode === 'remote' ? { '@type': 'Country', name: 'India' } : undefined,
    experienceRequirements: experienceLabel(job),
    baseSalary:
      job.show_salary && job.salary_min !== null
        ? {
            '@type': 'MonetaryAmount',
            currency: job.salary_currency || 'INR',
            value: {
              '@type': 'QuantitativeValue',
              minValue: Number(job.salary_min),
              maxValue: job.salary_max === null ? undefined : Number(job.salary_max),
              unitText: 'YEAR',
            },
          }
        : undefined,
  }

  return (
    <main className="min-h-screen bg-white pb-20 pt-32 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-7xl px-4">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/careers" className="hover:text-primary">Careers</Link>
          <span className="mx-2">/</span>
          <span aria-current="page" className="text-slate-800">{job.title}</span>
        </nav>

        <header className="mt-8 border-b border-slate-200 pb-10">
          <div className="flex flex-wrap gap-2 text-sm font-semibold">
            <span className="bg-primary/10 px-3 py-1 text-primary">{job.department}</span>
            <span className="bg-slate-100 px-3 py-1 text-slate-700">{humanize(job.employment_type)}</span>
            <span className="bg-emerald-50 px-3 py-1 text-emerald-700">{humanize(job.work_mode)}</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight text-slate-950 sm:text-5xl">
            {job.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{job.short_description}</p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <article className="min-w-0 space-y-10">
            <ContentSection title="About the role" content={job.description} />
            <ContentSection title="Roles and responsibilities" content={job.responsibilities} list />
            <section>
              <h2 className="text-2xl font-bold text-slate-950">Required skills</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.required_skills.map((skill) => (
                  <span key={skill} className="border border-primary/20 bg-primary/5 px-3 py-2 text-sm font-semibold text-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
            <ContentSection title="Required qualifications" content={job.required_qualifications} list />
            <ContentSection title="Preferred qualifications" content={job.preferred_qualifications} list />
            <ContentSection title="Benefits" content={job.benefits} list />
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">Position summary</h2>
              <dl className="mt-6 divide-y divide-slate-200 text-sm">
                <SummaryRow label="Location" value={job.location} />
                <SummaryRow label="Job type" value={humanize(job.employment_type)} />
                <SummaryRow label="Work mode" value={humanize(job.work_mode)} />
                <SummaryRow label="Experience" value={experienceLabel(job)} />
                {salaryLabel(job) && <SummaryRow label="Salary" value={salaryLabel(job)!} />}
                <SummaryRow label="Vacancies" value={String(job.vacancies)} />
                {job.application_deadline && (
                  <SummaryRow
                    label="Apply by"
                    value={new Date(`${job.application_deadline}T00:00:00`).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  />
                )}
              </dl>
              {job.accepting_applications ? (
                <Link
                  href={`/careers/${job.slug}/apply`}
                  className="mt-6 flex h-12 w-full items-center justify-center bg-primary px-5 font-bold text-white hover:bg-deep-slate"
                >
                  Apply now
                </Link>
              ) : (
                <p className="mt-6 border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
                  This position is no longer accepting applications.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

function ContentSection({ title, content, list = false }: { title: string; content?: string | null; list?: boolean }) {
  if (!content) return null
  const lines = content.split('\n').map((l) => l.trim()).filter(Boolean)
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-950">{title}</h2>
      {list ? (
        <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
          {lines.map((line, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-primary" />
              <span>{line.replace(/^[-*]\s*/, '')}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 space-y-4 text-base leading-8 text-slate-600">
          {lines.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      )}
    </section>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-right font-semibold text-slate-900">{value}</dd>
    </div>
  )
}
