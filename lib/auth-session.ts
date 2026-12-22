import { cookies, headers } from 'next/headers'
import { authClient, hasAuthCookie } from './supabase-auth'
import { siteOrigin } from './public-site'

export async function authOrigin() {
  const host = (await headers()).get('host')?.toLowerCase() ?? ''
  if (process.env.NODE_ENV === 'development' && /^(localhost|127\.0\.0\.1)(?::\d+)?$/.test(host)) return `http://${host}`
  if (process.env.VERCEL_ENV === 'preview' && host === process.env.VERCEL_URL) return `https://${host}`
  return siteOrigin
}

export async function serverAuth() {
  const store = await cookies()
  const secure = (await authOrigin()).startsWith('https:')
  return authClient({
    getAll: () => store.getAll(),
    setAll: values => { values.forEach(({ name, value, options }) => store.set(name, value, options)) },
  }, secure)
}

export async function currentAccount() {
  const store = await cookies()
  if (!hasAuthCookie(store.getAll())) return undefined
  const client = authClient({ getAll: () => store.getAll() }, true)
  const { data } = await client?.auth.getClaims() ?? {}
  return data?.claims?.sub
}

export async function clearAccountCookies() {
  const store = await cookies()
  for (const { name } of store.getAll()) {
    if (hasAuthCookie([{ name }])) store.delete(name)
  }
}
