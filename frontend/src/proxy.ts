import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Kept local (not imported from '@/lib/site') so this edge-runtime file never
// pulls in 'next/headers', which is only valid in Server Components/Route Handlers.
function isMandirpediaHostname(host: string): boolean {
  return host.includes('mandirpedia') || host.includes('localhost:3002') || host.includes('127.0.0.1:3002')
}

// Routes that only make sense on one property. Serving them on the other
// domain too would create cross-domain duplicate content for search engines.
const MANDIRPEDIA_ONLY_PATHS = ['/mandirpedia', '/panchang', '/rashifal', '/hora', '/rahukaal', '/chogadhiya', '/chalisa']
const AKCATALYST_ONLY_PATHS = ['/projects', '/careers', '/about-us', '/team', '/blog', '/faq', '/documentation']

function matchesPrefix(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const host = request.headers.get('host') || ''
  const isMandirpedia = isMandirpediaHostname(host)

  if (!isMandirpedia && matchesPrefix(pathname, MANDIRPEDIA_ONLY_PATHS)) {
    return NextResponse.redirect(new URL(`https://mandirpedia.com${pathname}${search}`), 308)
  }
  if (isMandirpedia && matchesPrefix(pathname, AKCATALYST_ONLY_PATHS)) {
    return NextResponse.redirect(new URL(`https://akcatalyst.com${pathname}${search}`), 308)
  }

  // Serve Mandirpedia-specific LLM context files (AEO) on that domain instead
  // of the AKCatalyst agency ones.
  if (isMandirpedia && (pathname === '/llms.txt' || pathname === '/llms-full.txt')) {
    const target = pathname === '/llms.txt' ? '/llms-mandirpedia.txt' : '/llms-mandirpedia-full.txt'
    return NextResponse.rewrite(new URL(target, request.url))
  }

  // Exposes the current pathname to Server Components (e.g. the root layout)
  // via a request header, since `headers()` alone doesn't carry the path.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', pathname)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: '/:path*',
}
