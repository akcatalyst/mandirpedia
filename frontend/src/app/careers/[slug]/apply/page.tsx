import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ApplicationForm from '@/app/components/Careers/ApplicationForm'
import { getCareerJob } from '@/lib/careers'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const job = await getCareerJob(slug)
  return {
    title: job ? `Apply for ${job.title} | AKCATALYST SOFTWARE PRIVATE LIMITED` : 'Apply | AKCATALYST SOFTWARE PRIVATE LIMITED Careers',
    robots: { index: false, follow: false },
  }
}

export default async function ApplyPage({ params }: PageProps) {
  const { slug } = await params
  const job = await getCareerJob(slug)
  if (!job) notFound()

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-32">
      <div className="mx-auto max-w-4xl px-4">
        <Link href={`/careers/${job.slug}`} className="text-sm font-semibold text-primary hover:underline">
          Back to job details
        </Link>
        <div className="mt-6 border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase text-primary">{job.department}</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
            Apply for {job.title}
          </h1>
          <p className="mt-3 text-slate-600">
            Complete the form below. Fields marked with an asterisk are required.
          </p>
          {job.accepting_applications ? (
            <div className="mt-10">
              <ApplicationForm jobSlug={job.slug} position={job.title} />
            </div>
          ) : (
            <div className="mt-8 border border-amber-200 bg-amber-50 p-5 text-amber-900">
              This position is no longer accepting applications.
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
