import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { authClient, hasAuthCookie } from './lib/supabase-auth'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })
  if (!hasAuthCookie(request.cookies.getAll())) return response
  const auth = authClient({
    getAll: () => request.cookies.getAll(),
    setAll: (cookies, headers) => {
      cookies.forEach(({ name, value }) => request.cookies.set(name, value))
      response = NextResponse.next({ request })
      cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value))
    },
  }, request.nextUrl.protocol === 'https:')
  await auth?.auth.getClaims()
  return response
}

export const config = { matcher: ['/portal', '/super-admin/:path*', '/entrar/:path*', '/assinar', '/api/study/:path*'] }
