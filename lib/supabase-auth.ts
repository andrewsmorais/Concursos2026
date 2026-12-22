import { createServerClient } from '@supabase/ssr'
import type { CookieOptions, CookieMethodsServer } from '@supabase/ssr'

const cookieName = 'trilha-session'

export function authConfigured() {
  const url = URL.parse(process.env.NEXT_PUBLIC_SUPABASE_URL ?? '')
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? ''
  return Boolean(url?.protocol === 'https:' && key.startsWith('sb_publishable_'))
}

export function hasAuthCookie(cookies: { name: string }[]) {
  return cookies.some(({ name }) => name === cookieName || name.startsWith(`${cookieName}.`))
}

export async function googleProviderEnabled() {
  if (!authConfigured()) return false
  try {
    const response = await fetch(new URL('/auth/v1/settings', process.env.NEXT_PUBLIC_SUPABASE_URL), {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! },
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    })
    return response.ok && (await response.json())?.external?.google === true
  } catch {
    return false
  }
}

export function authClient(cookies: CookieMethodsServer, secure: boolean) {
  if (!authConfigured()) return undefined
  const cookieOptions: CookieOptions & { name: string } = {
    name: cookieName, secure, httpOnly: true, sameSite: 'lax', path: '/',
  }
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, { cookies, cookieOptions })
}
