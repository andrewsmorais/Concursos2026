'use client'

import Link from 'next/link'
import { useActionState, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { emailAccess, googleAccess, updatePassword } from './actions'
import styles from './auth.module.css'

type Mode = 'login' | 'signup' | 'recovery'
const labels = { login: 'Entrar com e-mail', signup: 'Criar conta', recovery: 'Enviar link de recuperação' }

function EmailForm({ mode, enabled, invite }: { mode: Mode; enabled: boolean; invite?: string }) {
  const [message, action, pending] = useActionState(emailAccess, '')
  const [visible, setVisible] = useState(false)
  return <form action={action} className={styles.form}>
    <input type="hidden" name="mode" value={mode} />
    {invite && <input type="hidden" name="convite" value={invite}/>}
    <label htmlFor="login-email">E-mail</label>
    <input type="email" id="login-email" name="email" autoComplete="email" placeholder="voce@exemplo.com" required maxLength={254} />
    {mode !== 'recovery' && <>
      <label htmlFor="login-password">Senha</label>
      <div className={styles.password}>
        <input type={visible ? 'text' : 'password'} id="login-password" name="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required minLength={mode === 'signup' ? 8 : undefined} maxLength={128}
          placeholder={mode === 'signup' ? 'Pelo menos 8 caracteres' : 'Sua senha'} />
        <button type="button" aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setVisible(!visible)}>
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </>}
    <button type="submit" disabled={!enabled || pending}>{pending ? 'Aguarde…' : labels[mode]}</button>
    {message && <p role="status">{message}</p>}
  </form>
}

export default function AuthForm({ enabled, googleEnabled, emailPreview, invite }: {
  enabled: boolean
  googleEnabled: boolean
  emailPreview: boolean
  invite?: string
}) {
  const [mode, setMode] = useState<Mode>('login')
  const [email, showEmail] = useState(false)
  function choose(next: Mode) {
    setMode(next)
    showEmail(false)
  }
  const [, google, pending] = useActionState(googleAccess, undefined)
  return <>
    {mode === 'recovery' ? <p>Informe seu e-mail para receber o link de recuperação de senha.</p> : <>
      <div className={styles.tabs} aria-label="Acesso" role="group">
        <button type="button" aria-pressed={mode === 'login'} onClick={() => choose('login')}>Entrar</button>
        <button type="button" aria-pressed={mode === 'signup'} onClick={() => choose('signup')}>Criar conta</button>
      </div>
      <form action={google} className={styles.google}>
        {invite && <input type="hidden" name="convite" value={invite}/>}
        <button type="submit" disabled={!enabled || !googleEnabled || pending} aria-describedby={!googleEnabled ? 'google-status' : undefined}>
          <img src="/google-g.png" width={18} height={18} alt=""/>
          {pending ? 'Redirecionando…' : mode === 'signup' ? 'Criar conta com Google' : 'Entrar com Google'}
        </button>
        {!googleEnabled && <span id="google-status">Google indisponível no momento. Use seu e-mail.</span>}
      </form>
      <div className={styles.divider}>ou</div>
    </>}
    {email || mode === 'recovery' ? <EmailForm key={mode} mode={mode} enabled={enabled} invite={invite} /> :
      emailPreview && mode === 'login' ? <>
        <Link href="/portal" className={styles.previewLink} aria-describedby="email-preview-note">Entrar com e-mail</Link>
        <p className={styles.preview} id="email-preview-note">Prévia sem conta. Seus estudos ficam neste navegador.</p>
        {enabled && <button type="button" className={styles.recovery} onClick={() => showEmail(true)}>Entrar com senha</button>}
      </> :
      <div className={styles.form}><button type="button" className={styles.email} onClick={() => showEmail(true)}>
        {mode === 'login' ? 'Entrar com e-mail' : 'Criar conta com e-mail'}
      </button></div>}
    {email && mode !== 'signup' && <button type="button" className={styles.recovery} onClick={() => setMode(mode === 'login' ? 'recovery' : 'login')}>
      {mode === 'login' ? 'Esqueci a senha' : 'Voltar para entrar'}
    </button>}
  </>
}

export function PasswordForm() {
  const [message, action, pending] = useActionState(updatePassword, '')
  return <form className={styles.form} action={action}>
    <label htmlFor="new-password">Nova senha</label>
    <input id="new-password" type="password" name="password" autoComplete="new-password" required minLength={8} maxLength={128} />
    <button type="submit" disabled={pending}>{pending ? 'Salvando…' : 'Salvar nova senha'}</button>
    {message && <p role="status">{message}</p>}
  </form>
}
