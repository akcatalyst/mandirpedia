import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ApplicationForm from '@/app/components/Careers/ApplicationForm'
import { getCareersData } from '@/lib/careers'

export const metadata: Metadata = {
  title: 'General Application | AKCATALYST SOFTWARE PRIVATE LIMITED Careers',
  description: 'Submit your profile for future opportunities at AKCATALYST SOFTWARE PRIVATE LIMITED.',
  robots: { index: false, follow: true },
}

export default async function GeneralApplicationPage() {
  const { settings } = await getCareersData()
  if (!settings.general_applications_enabled) notFound()

  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-32">
      <div className="mx-auto max-w-4xl px-4">
        <Link href="/careers" className="text-sm font-semibold text-primary hover:underline">
          Back to careers
        </Link>
        <div className="mt-6 border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase text-primary">Future opportunities</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
            Submit a general application
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Tell us about your experience and the work you would like to do.
            We will keep this application separate from applications for current roles.
          </p>
          <div className="mt-10">
            <ApplicationForm position="future opportunities" />
          </div>
        </div>
      </div>
    </main>
  )
}
