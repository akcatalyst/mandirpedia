export interface CareerJob {
  id: number
  title: string
  slug: string
  department: string
  location: string
  employment_type: 'full_time' | 'part_time' | 'internship' | 'contract' | 'freelance'
  work_mode: 'on_site' | 'remote' | 'hybrid'
  experience_min: string | number
  experience_max: string | number | null
  salary_min: string | number | null
  salary_max: string | number | null
  salary_currency: string | null
  show_salary: boolean
  vacancies: number
  short_description: string
  required_skills: string[]
  application_deadline: string | null
  published_at: string
  accepting_applications: boolean
  description?: string
  responsibilities?: string | null
  required_qualifications?: string | null
  preferred_qualifications?: string | null
  benefits?: string | null
}

export interface CareerSettings {
  general_applications_enabled: boolean
  future_opportunities_heading: string
  future_opportunities_message: string
}

const defaultCareerSettings: CareerSettings = {
  general_applications_enabled: true,
  future_opportunities_heading: "Don't see the right opportunity?",
  future_opportunities_message:
    'Send us a general application and tell us where your experience could make an impact.',
}

const serverApiBase =
  process.env.CAREERS_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://127.0.0.1:3001'

export const careersApiPath = '/api/v1/careers'

export async function getCareersData(): Promise<{
  jobs: CareerJob[]
  settings: CareerSettings
}> {
  try {
    const response = await fetch(`${serverApiBase}${careersApiPath}/jobs`, {
      cache: 'no-store',
    })
    if (!response.ok) return { jobs: [], settings: defaultCareerSettings }
    const data = (await response.json()) as {
      jobs?: CareerJob[]
      settings?: CareerSettings
    }
    return {
      jobs: data.jobs ?? [],
      settings: data.settings ?? defaultCareerSettings,
    }
  } catch {
    return { jobs: [], settings: defaultCareerSettings }
  }
}

export async function getCareerJobs(): Promise<CareerJob[]> {
  return (await getCareersData()).jobs
}

export async function getCareerJob(slug: string): Promise<CareerJob | null> {
  try {
    const response = await fetch(
      `${serverApiBase}${careersApiPath}/jobs/${encodeURIComponent(slug)}`,
      { cache: 'no-store' }
    )
    if (!response.ok) return null
    const data = (await response.json()) as { job?: CareerJob }
    return data.job ?? null
  } catch {
    return null
  }
}

export function humanize(value: string) {
  return value
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function experienceLabel(job: CareerJob) {
  const min = Number(job.experience_min)
  const max = job.experience_max === null ? null : Number(job.experience_max)
  if (min === 0 && (max === null || max === 0)) return 'Fresher'
  if (max === null || min === max) return `${min}+ years`
  return `${min}-${max} years`
}

export function salaryLabel(job: CareerJob) {
  if (!job.show_salary || job.salary_min === null) return null
  const currency = job.salary_currency || 'INR'
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  })
  const minimum = formatter.format(Number(job.salary_min))
  if (job.salary_max === null) return `From ${minimum}`
  return `${minimum} - ${formatter.format(Number(job.salary_max))}`
}
