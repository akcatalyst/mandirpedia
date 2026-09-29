import { MetadataRoute } from 'next'
import { getCurrentSite } from '@/lib/site'

// Response depends on the request Host header (akcatalyst.com vs mandirpedia.com),
// so this must never be served from a build-time static cache.
export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getCurrentSite()

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'ClaudeBot',
          'Claude-Web',
          'anthropic-ai',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'GoogleOther',
          'Applebot-Extended',
          'Bytespider',
          'cohere-ai',
          'Meta-ExternalAgent',
        ],
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${site.baseUrl}/sitemap.xml`,
  }
}
