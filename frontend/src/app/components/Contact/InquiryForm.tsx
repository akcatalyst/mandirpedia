'use client'

import { FormEvent, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

const inquiryTypes = [
  'Start a Project', 'Web Development', 'Mobile App Development', 'SaaS Development',
  'Software Development', 'UI/UX Design', 'AI & Automation', 'IT Consulting',
  'Partnership', 'General Inquiry', 'Other',
]
const budgets = ['Less than ₹1 Lakh', '₹1 - ₹5 Lakh', '₹5 - ₹10 Lakh', '₹10 - ₹25 Lakh', '₹25 Lakh+', 'Not Sure Yet']
const timelines = ['Immediately', 'Within 1 Month', '1 - 3 Months', '3 - 6 Months', '6+ Months', 'Just Exploring']
const sources = ['Google', 'LinkedIn', 'Facebook', 'Instagram', 'Referral', 'Existing Client', 'Advertisement', 'Other']

export default function InquiryForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const selectedType = searchParams.get('inquiry_type') || 'Start a Project'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    setError('')
    const formData = new FormData(event.currentTarget)
    for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
      const value = searchParams.get(name)
      if (value) formData.set(name, value)
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/v1/inquiries', { method: 'POST', body: formData })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) {
        const messages = result.errors ? Object.values(result.errors).flat().join(' ') : result.error
        throw new Error(messages || 'Your inquiry could not be submitted.')
      }
      sessionStorage.setItem('inquirySuccess', JSON.stringify(result.inquiry))
      formRef.current?.reset()
      router.push('/contact/success')
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Your inquiry could not be submitted.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <FormSection title="Your information">
        <Field label="Full name" name="full_name" placeholder="Enter your full name" required />
        <Field label="Email address" name="email" type="email" placeholder="Enter your business email" required />
        <Field label="Phone number" name="phone" type="tel" placeholder="Enter your phone number" />
        <Field label="Company name" name="company_name" placeholder="Company / Organization" />
        <Field label="Company website" name="company_website" type="url" placeholder="https://example.com" />
      </FormSection>

      <FormSection title="Project information">
        <Select label="Inquiry type" name="inquiry_type" options={inquiryTypes} defaultValue={selectedType} required />
        <Select label="Budget range" name="budget_range" options={budgets} placeholder="Select a range" />
        <Select label="Expected timeline" name="timeline" options={timelines} placeholder="Select a timeline" />
        <Select label="How did you hear about us?" name="source" options={sources} placeholder="Select a source" />
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-800">Project / requirement description <span className="text-red-600">*</span></span>
          <textarea name="project_description" required minLength={20} rows={6} placeholder="Tell us about your project, requirements, goals, features, and anything else that would help us understand your needs." className="w-full rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
        </label>
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-800">Project brief Google Drive link <span className="font-normal text-slate-500">(optional)</span></span>
          <input name="project_brief_url" type="url" placeholder="https://drive.google.com/..." className="h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
          <span className="mt-2 block text-xs text-slate-500">Please set sharing to “Anyone with the link can view”.</span>
        </label>
      </FormSection>

      <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
        <input type="checkbox" name="consent" value="true" required className="mt-1 size-4 accent-primary" />
        <span>I agree to allow AKCATALYST SOFTWARE PRIVATE LIMITED to contact me regarding my inquiry.</span>
      </label>
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p>}
      <button type="submit" disabled={submitting} className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 font-bold text-white hover:bg-deep-slate disabled:cursor-not-allowed disabled:opacity-60">
        {submitting ? 'Submitting inquiry...' : 'Start a conversation'}
      </button>
    </form>
  )
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <fieldset><legend className="text-xl font-bold text-slate-950">{title}</legend><div className="mt-5 grid gap-5 md:grid-cols-2">{children}</div></fieldset>
}
function Field({ label, name, type = 'text', placeholder, required = false }: { label: string; name: string; type?: string; placeholder: string; required?: boolean }) {
  return <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-800">{label} {required && <span className="text-red-600">*</span>}</span><input name={name} type={type} required={required} placeholder={placeholder} className="h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" /></label>
}
function Select({ label, name, options, placeholder, defaultValue, required = false }: { label: string; name: string; options: string[]; placeholder?: string; defaultValue?: string; required?: boolean }) {
  return <label className="block"><span className="mb-2 block text-sm font-semibold text-slate-800">{label} {required && <span className="text-red-600">*</span>}</span><select name={name} defaultValue={defaultValue || ''} required={required} className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"><option value="" disabled>{placeholder || 'Select an option'}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
}
