'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

type SuccessDetails = {
  full_name: string
  position: string
  reference: string
}

export default function ApplicationSuccessPage() {
  const [details, setDetails] = useState<SuccessDetails | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem('careerApplicationSuccess')
    if (stored) {
      setDetails(JSON.parse(stored) as SuccessDetails)
      sessionStorage.removeItem('careerApplicationSuccess')
    }
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-32">
      <div className="w-full max-w-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex size-14 items-center justify-center bg-emerald-600 text-2xl font-bold text-white" aria-hidden="true">
          &#10003;
        </div>
        <h1 className="mt-6 text-3xl font-bold text-slate-950 sm:text-4xl">
          Application Submitted Successfully!
        </h1>
        {details ? (
          <dl className="mx-auto mt-8 max-w-lg divide-y divide-slate-200 border-y border-slate-200 text-left">
            <SuccessRow label="Candidate" value={details.full_name} />
            <SuccessRow label="Position" value={details.position} />
            <SuccessRow label="Reference number" value={details.reference} />
          </dl>
        ) : (
          <p className="mt-5 text-slate-600">
            Your application has been received.
          </p>
        )}
        <Link
          href="/careers"
          className="mt-8 inline-flex h-12 items-center justify-center bg-primary px-6 font-bold text-white hover:bg-deep-slate"
        >
          Back to careers
        </Link>
      </div>
    </main>
  )
}

function SuccessRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4 py-4 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-semibold text-slate-900">{value}</dd>
    </div>
  )
}
