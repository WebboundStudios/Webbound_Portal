import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { PUBLIC_PATHS } from '@/constants/routes'

/**
 * Route protection proxy (Next.js 16 — renamed from middleware).
 *
 * Strategy:
 * - Public paths (/login, /forgot-password) are always accessible.
 * - All other paths require an authenticated session.
 * - Auth is detected via the Firebase session cookie.
 * - Note: Full server-side session validation happens in server components/actions.
 *   This proxy handles redirects only — Firestore Security Rules enforce actual data access.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public paths
  const isPublicPath = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )
  if (isPublicPath) {
    return NextResponse.next()
  }

  // Allow Next.js internals and static files with extensions
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next()
  }

  // Check for a session cookie (Firebase auth persistence)
  // The actual token verification is handled by server components.
  // This is a lightweight check to avoid unnecessary page loads for unauthenticated users.
  const sessionCookie =
    request.cookies.get('__session') ?? request.cookies.get('firebase-auth-token')

  if (!sessionCookie) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, sitemap.xml, robots.txt, site.webmanifest, and public media files
     */
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|site.webmanifest|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|webmanifest)$).*)',
  ],
}
