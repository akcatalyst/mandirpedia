import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Exposes the current pathname to Server Components (e.g. the root layout)
// via a request header, since `headers()` alone doesn't carry the path.
export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', request.nextUrl.pathname)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: '/:path*',
}
