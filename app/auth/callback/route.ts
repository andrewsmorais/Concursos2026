import { NextResponse } from 'next/server'
import { authOrigin } from '../../../lib/auth-session'
import { authClient } from '../../../lib/supabase-auth'
import type { NextRequest } from 'next/server'
import { noteInvite, noteInviteDestination } from '../../../lib/note-invite'

export async function GET(request: NextRequest) {
  const origin = await authOrigin()
  const code = request.nextUrl.searchParams.get('code')
  const invite = noteInvite(request.nextUrl.searchParams.get('convite'))
  const target = request.nextUrl.searchParams.get('mode') === 'recovery' ? '/entrar/redefinir' : noteInviteDestination(invite)
  const response = NextResponse.redirect(new URL(target, origin))
  response.headers.set('Cache-Control', 'private, no-store')
  const supabase = authClient({
    getAll: () => request.cookies.getAll(),
    setAll: (cookies, headers) => {
      cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value))
    },
  }, origin.startsWith('https:'))

  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return response
  }
  response.headers.set('Location', new URL('/entrar?status=callback' + (invite ? '&convite=' + invite : ''), origin).toString())
  return response
}
