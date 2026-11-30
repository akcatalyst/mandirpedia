'use client'

import Link from 'next/link'
import { FormEvent, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { careersApiPath } from '@/lib/careers'

export default function ApplicationForm({
  jobSlug,
  position,
}: {
  jobSlug?: string
  position: string
}) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const tokenRef = useRef('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setError('')

    const form = event.currentTarget
    const data = new FormData(form)
    tokenRef.current ||= crypto.randomUUID()
    data.set('submission_token', tokenRef.current)
    if (jobSlug) data.set('career_job_slug', jobSlug)

    setSubmitting(true)
    try {
      const response = await fetch(`${careersApiPath}/applications`, {
        method: 'POST',
        body: data,
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) {
        const validationErrors = result.errors
          ? Object.values(result.errors).flat().join(' ')
          : result.error
        throw new Error(validationErrors || 'Application could not be submitted.')
      }
      sessionStorage.setItem(
        'careerApplicationSuccess',
        JSON.stringify(result.application)
      )
      formRef.current?.reset()
      router.push('/careers/application-success')
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Application could not be submitted.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <FormSection title="Personal information">
        <Field label="Full name" name="full_name" required />
        <Field label="Email address" name="email" type="email" required />
        <Field label="Mobile number" name="phone" type="tel" required />
        <Field label="Current location" name="current_location" required />
        <Field label="LinkedIn profile URL" name="linkedin_url" type="url" />
        <Field label="GitHub URL" name="github_url" type="url" />
        <Field label="Portfolio URL" name="portfolio_url" type="url" />
      </FormSection>

      <FormSection title="Professional information">
        <Field label="Total experience (years)" name="total_experience" type="number" min="0" step="0.5" required />
        <Field label="Relevant experience (years)" name="relevant_experience" type="number" min="0" step="0.5" required />
        <Field label="Current company" name="current_company" />
        <Field label="Current CTC" name="current_ctc" />
        <Field label="Expected CTC" name="expected_ctc" />
        <Field label="Notice period" name="notice_period" />
        <Field label="Highest qualification" name="qualification" required />
        <TextArea label="Primary technical skills" name="skills" required />
      </FormSection>

      <FormSection title="Additional information">
        <TextArea label="Cover letter" name="cover_letter" />
        <TextArea label="Why do you want to join AKCATALYST SOFTWARE PRIVATE LIMITED?" name="motivation" />
        <Field label="Available joining date" name="available_from" type="date" />
      </FormSection>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-xl font-bold text-slate-950">Resume link</h2>
        <label className="mt-5 block">
          <span className="mb-2 block text-sm font-semibold text-slate-800">
            Google Drive resume link <span className="text-red-600">*</span>
          </span>
          <input
            type="url"
            name="resume_url"
            required
            placeholder="https://drive.google.com/..."
            className="h-11 w-full border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
          <span className="mt-2 block text-xs text-slate-500">Set Google Drive sharing to “Anyone with the link can view”.</span>
        </label>
      </section>

      <label className="flex items-start gap-3 border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
        <input type="checkbox" name="consent" value="true" required className="mt-1 size-4 accent-primary" />
        <span>
          I agree to the processing of my application information for recruitment
          purposes. See the <Link href="/privacy" className="font-semibold text-primary underline">privacy policy</Link>.
        </span>
      </label>

      {error && (
        <div role="alert" className="border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center bg-primary px-6 font-bold text-white hover:bg-deep-slate disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? 'Submitting application...' : `Submit application for ${position}`}
      </button>
    </form>
  )
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-slate-200 pt-8">
      <legend className="text-xl font-bold text-slate-950">{title}</legend>
      <div className="mt-5 grid gap-5 md:grid-cols-2">{children}</div>
    </fieldset>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
  min,
  step,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  min?: string
  step?: string
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        step={step}
        className="h-11 w-full border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
    </label>
  )
}

function TextArea({ label, name, required = false }: { label: string; name: string; required?: boolean }) {
  return (
    <label className="block md:col-span-2">
      <span className="mb-2 block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        className="w-full resize-y border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
    </label>
  )
}
