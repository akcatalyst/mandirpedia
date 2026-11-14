import { MetadataRoute } from 'next'
import { getCareerJobs } from '@/lib/careers'
import { getCurrentSite } from '@/lib/site'

// Response depends on the request Host header (akcatalyst.com vs mandirpedia.com),
// so this must never be served from a build-time static cache.
export const dynamic = 'force-dynamic'

function mandirpediaSitemap(baseUrl: string, now: Date): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/mandirpedia`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/panchang`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/chogadhiya`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/hora`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/rahukaal`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/rashifal`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/chalisa`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ]
}

async function akcatalystSitemap(baseUrl: string, now: Date): Promise<MetadataRoute.Sitemap> {
  let jobUrls: MetadataRoute.Sitemap = []
  try {
    const jobs = await getCareerJobs()
    jobUrls = jobs.map((job) => ({
      url: `${baseUrl}/careers/${job.slug}`,
      lastModified: job.published_at ? new Date(job.published_at) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  } catch {
    jobUrls = []
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/careers`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/about-us`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/team`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/documentation`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ]

  return [...staticRoutes, ...jobUrls]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getCurrentSite()
  const now = new Date()

  return site.key === 'mandirpedia'
    ? mandirpediaSitemap(site.baseUrl, now)
    : akcatalystSitemap(site.baseUrl, now)
}
