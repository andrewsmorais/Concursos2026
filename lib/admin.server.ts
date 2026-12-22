import 'server-only'
import { cookies } from 'next/headers'
import { authClient, hasAuthCookie } from './supabase-auth'

// Authorization is rechecked server-side on every request, including direct links.
export async function isOwner() {
  const id = process.env.SUPER_ADMIN_USER_ID?.trim()
  if (!id || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) return false
  try {
    const store = await cookies()
    if (!hasAuthCookie(store.getAll())) return false
    const auth = authClient({ getAll: () => store.getAll() }, true)
    const result = await auth?.auth.getUser()
    const user = result?.data.user
    return Boolean(!result?.error && user?.email_confirmed_at && !user.is_anonymous && user.id === id.toLowerCase())
  } catch { return false }
}
