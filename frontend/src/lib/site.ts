import { headers } from 'next/headers'

export const AKCATALYST_DOMAIN = 'akcatalyst.com'
export const MANDIRPEDIA_DOMAIN = 'mandirpedia.com'

export type SiteKey = 'mandirpedia' | 'akcatalyst'

export function isMandirpediaHostname(host: string): boolean {
  return host.includes('mandirpedia') || host.includes('localhost:3002') || host.includes('127.0.0.1:3002')
}

export function siteForHostname(host: string): { key: SiteKey; baseUrl: string } {
  return isMandirpediaHostname(host)
    ? { key: 'mandirpedia', baseUrl: `https://${MANDIRPEDIA_DOMAIN}` }
    : { key: 'akcatalyst', baseUrl: `https://${AKCATALYST_DOMAIN}` }
}

/** Reads the incoming request's Host header (server components / metadata routes only). */
export async function getRequestHostname(): Promise<string> {
  const headersList = await headers()
  return headersList.get('x-forwarded-host') || headersList.get('host') || ''
}

export async function getCurrentSite() {
  const host = await getRequestHostname()
  return siteForHostname(host)
}
