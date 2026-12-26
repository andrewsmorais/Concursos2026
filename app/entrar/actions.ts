'use server'

import { redirect } from 'next/navigation'
import { authOrigin, clearAccountCookies, currentAccount, serverAuth } from '../../lib/auth-session'
import { googleProviderEnabled } from '../../lib/supabase-auth'
import { noteInvite, noteInviteDestination } from '../../lib/note-invite'

const value = (data: FormData, field: string) => {
  const entry = data.get(field)
  return typeof entry === 'string' ? entry : ''
}

export async function emailAccess(_message: string, data: FormData) {
  const supabase = await serverAuth()
  if (!supabase) return 'O acesso por conta ainda não está disponível neste ambiente.'
  const email = value(data, 'email').trim()
  const password = value(data, 'password')
  const mode = value(data, 'mode')
  const invite = noteInvite(data.get('convite'))
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Informe um e-mail válido.'
  if (mode !== 'login' && mode !== 'signup' && mode !== 'recovery') return 'Escolha como deseja acessar sua conta.'
  if (mode !== 'recovery' && (password.length < 1 || password.length > 128)) return 'Confira sua senha.'

  if (mode === 'recovery') {
    const redirectTo = `${await authOrigin()}/auth/callback?mode=recovery`
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
    return error ? 'Não foi possível solicitar a recuperação. Tente novamente em instantes.'
      : 'Se houver uma conta com este e-mail, você receberá um link para redefinir a senha.'
  }
  if (mode === 'signup') {
    if (password.length < 8) return 'Use uma senha com pelo menos 8 caracteres.'
    const emailRedirectTo = `${await authOrigin()}/auth/callback${invite ? '?convite=' + invite : ''}`
    const { data: account, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo } })
    if (error) return 'Não foi possível criar a conta. Confira os dados e tente novamente.'
    if (account.session) redirect(noteInviteDestination(invite))
    return 'Confira seu e-mail para confirmar o cadastro e acessar o portal.'
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return error.code === 'email_not_confirmed' ? 'Confirme seu e-mail antes de entrar.'
    : 'Não foi possível entrar. Confira seu e-mail e senha ou solicite a recuperação.'
  redirect(noteInviteDestination(invite))
}

export async function googleAccess(_previous: undefined, form: FormData) {
  const supabase = await serverAuth()
  if (!supabase) redirect('/entrar?status=unavailable')
  if (!(await googleProviderEnabled())) redirect('/entrar?status=google')
  const invite = noteInvite(form.get('convite'))
  const redirectTo = `${await authOrigin()}/auth/callback${invite ? '?convite=' + invite : ''}`
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })
  if (error || !data.url) redirect('/entrar?status=google')
  redirect(data.url)
}

export async function updatePassword(_message: string, data: FormData) {
  if (!(await currentAccount())) return 'Sua sessão expirou. Solicite um novo link de recuperação.'
  const password = value(data, 'password')
  if (password.length < 8 || password.length > 128) return 'Use uma senha de 8 a 128 caracteres.'
  const supabase = await serverAuth()
  const result = await supabase?.auth.updateUser({ password })
  if (!result || result.error) return 'Não foi possível salvar a senha. Tente outro link de recuperação.'
  redirect('/portal')
}

export async function signOut() {
  const supabase = await serverAuth()
  await supabase?.auth.signOut({ scope: 'local' })
  await clearAccountCookies()
  redirect('/entrar')
}
