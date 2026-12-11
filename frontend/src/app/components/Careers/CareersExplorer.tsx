'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  CareerJob,
  experienceLabel,
  humanize,
  salaryLabel,
} from '@/lib/careers'

type Filters = {
  query: string
  department: string
  location: string
  employmentType: string
  workMode: string
  experience: string
}

function readFilters(params: URLSearchParams): Filters {
  return {
    query: params.get('query') || '',
    department: params.get('department') || '',
    location: params.get('location') || '',
    employmentType: params.get('employment_type') || '',
    workMode: params.get('work_mode') || '',
    experience: params.get('experience') || '',
  }
}

export default function CareersExplorer({ jobs }: { jobs: CareerJob[] }) {
  const searchParams = useSearchParams()
  const filters = readFilters(new URLSearchParams(searchParams.toString()))
  const departments = [...new Set(jobs.map((job) => job.department))].sort()
  const locations = [...new Set(jobs.map((job) => job.location))].sort()

  const visibleJobs = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    return jobs.filter((job) => {
      const searchable = [
        job.title,
        job.short_description,
        job.required_skills.join(' '),
      ]
        .join(' ')
        .toLowerCase()
      const minimumExperience = Number(job.experience_min)
      return (
        (!query || searchable.includes(query)) &&
        (!filters.department || job.department === filters.department) &&
        (!filters.location || job.location === filters.location) &&
        (!filters.employmentType ||
          job.employment_type === filters.employmentType) &&
        (!filters.workMode || job.work_mode === filters.workMode) &&
        (!filters.experience ||
          (filters.experience === 'entry' && minimumExperience <= 1) ||
          (filters.experience === 'mid' &&
            minimumExperience > 1 &&
            minimumExperience <= 5) ||
          (filters.experience === 'senior' && minimumExperience > 5))
      )
    })
  }, [filters, jobs])

  function updateFilter(name: keyof Filters, value: string) {
    const next = { ...filters, [name]: value }
    const params = new URLSearchParams()
    if (next.query) params.set('query', next.query)
    if (next.department) params.set('department', next.department)
    if (next.location) params.set('location', next.location)
    if (next.employmentType)
      params.set('employment_type', next.employmentType)
    if (next.workMode) params.set('work_mode', next.workMode)
    if (next.experience) params.set('experience', next.experience)
    const query = params.toString()
    window.history.replaceState(null, '', query ? `/careers?${query}` : '/careers')
  }

  function clearFilters() {
    window.history.replaceState(null, '', '/careers')
  }

  return (
    <div>
      <div className="mb-8 grid gap-3 border-y border-slate-200 bg-slate-50 px-4 py-5 md:grid-cols-2 lg:grid-cols-6">
        <label className="lg:col-span-2">
          <span className="sr-only">Search jobs</span>
          <input
            type="search"
            value={filters.query}
            onChange={(event) => updateFilter('query', event.target.value)}
            placeholder="Search title, keyword or skill"
            className="h-11 w-full border border-slate-300 bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>
        <FilterSelect
          label="Department"
          value={filters.department}
          options={departments.map((value) => [value, value])}
          onChange={(value) => updateFilter('department', value)}
        />
        <FilterSelect
          label="Location"
          value={filters.location}
          options={locations.map((value) => [value, value])}
          onChange={(value) => updateFilter('location', value)}
        />
        <FilterSelect
          label="Employment type"
          value={filters.employmentType}
          options={['full_time', 'part_time', 'internship', 'contract', 'freelance'].map(
            (value) => [humanize(value), value]
          )}
          onChange={(value) => updateFilter('employmentType', value)}
        />
        <FilterSelect
          label="Work mode"
          value={filters.workMode}
          options={['on_site', 'remote', 'hybrid'].map((value) => [
            humanize(value),
            value,
          ])}
          onChange={(value) => updateFilter('workMode', value)}
        />
        <FilterSelect
          label="Experience"
          value={filters.experience}
          options={[
            ['Entry level (0-1 years)', 'entry'],
            ['Mid level (2-5 years)', 'mid'],
            ['Senior (5+ years)', 'senior'],
          ]}
          onChange={(value) => updateFilter('experience', value)}
        />
        <div className="flex items-center text-sm text-slate-600 lg:col-span-5">
          {visibleJobs.length} {visibleJobs.length === 1 ? 'position' : 'positions'} found
        </div>
        <button
          type="button"
          onClick={clearFilters}
          className="h-10 border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary"
        >
          Clear filters
        </button>
      </div>

      {visibleJobs.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleJobs.map((job) => (
            <article
              key={job.slug}
              className="flex min-h-72 flex-col border border-slate-200 bg-white p-6 shadow-sm transition hover:border-primary/40 hover:shadow-md"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="bg-primary/10 px-2.5 py-1 text-primary">
                  {job.department}
                </span>
                <span className="bg-slate-100 px-2.5 py-1 text-slate-700">
                  {humanize(job.employment_type)}
                </span>
                <span className="bg-emerald-50 px-2.5 py-1 text-emerald-700">
                  {humanize(job.work_mode)}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-slate-950">{job.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                {job.short_description}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <JobFact label="Location" value={job.location} />
                <JobFact label="Experience" value={experienceLabel(job)} />
                {salaryLabel(job) && (
                  <JobFact label="Salary" value={salaryLabel(job) as string} />
                )}
                <JobFact
                  label="Posted"
                  value={new Date(job.published_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}
                />
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.required_skills.slice(0, 5).map((skill) => (
                  <span
                    key={skill}
                    className="border border-slate-200 px-2 py-1 text-xs text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-3 border-t border-slate-100 pt-5">
                <Link
                  href={`/careers/${job.slug}`}
                  className="inline-flex h-10 items-center justify-center border border-slate-300 px-4 text-sm font-bold text-slate-800 hover:border-primary hover:text-primary"
                >
                  View details
                </Link>
                <Link
                  href={`/careers/${job.slug}/apply`}
                  className="inline-flex h-10 items-center justify-center bg-primary px-4 text-sm font-bold text-white hover:bg-deep-slate"
                >
                  Apply now
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-slate-200 bg-slate-50 px-6 py-14 text-center">
          <h3 className="text-xl font-bold text-slate-900">
            No open positions right now
          </h3>
          <p className="mt-2 text-slate-600">
            Please check back later for future opportunities.
          </p>
        </div>
      )}
    </div>
  )
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[][]
  onChange: (value: string) => void
}) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
      >
        <option value="">{label}</option>
        {options.map(([display, optionValue]) => (
          <option key={optionValue} value={optionValue}>
            {display}
          </option>
        ))}
      </select>
    </label>
  )
}

function JobFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase text-slate-400">{label}</dt>
      <dd className="mt-1 font-medium text-slate-800">{value}</dd>
    </div>
  )
}
