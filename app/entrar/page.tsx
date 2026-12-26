import Link from 'next/link'
import { redirect } from 'next/navigation'
import { currentAccount } from '../../lib/auth-session'
import { authConfigured, googleProviderEnabled } from '../../lib/supabase-auth'
import AuthForm from './auth-form'
import { noteInvite, noteInviteDestination } from '../../lib/note-invite'
import styles from './auth.module.css'

export const metadata = { title: 'Entrar no portal', robots: { index: false } }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ status?: string; convite?: string }> }) {
  const { status, convite } = await searchParams
  const invite = noteInvite(convite)
  if (await currentAccount()) redirect(noteInviteDestination(invite))
  const enabled = authConfigured()
  const emailPreview = !invite && process.env.PORTAL_EMAIL_PREVIEW !== 'false'
  const message = !enabled ? 'O acesso por conta está indisponível neste ambiente. Você ainda pode explorar a prévia.'
    : status === 'callback' ? 'O acesso não pôde ser concluído. Volte ao mesmo navegador e solicite um novo link ou tente entrar novamente.'
      : status === 'google' ? 'O Google está indisponível para entrar agora. Você pode usar o acesso por e-mail.' : undefined
  return <main className={styles.authPage}>
    <div className={styles.card}>
      <Link href="/" className={styles.brand}><img src="/marca-coruja.svg" alt="" width={34} height={34}/>Trilha da Prova</Link>
      <h1>Entre no portal</h1>
      {message && <p role="status">{message}</p>}
      {process.env.NODE_ENV === 'development' ? <>
        <p className={styles.preview} id="preview-note">Prévia local sem conta. Seus estudos ficam neste navegador.</p>
        <Link href="/portal?secao=apostila" className={styles.previewLink} aria-describedby="preview-note">Entrar com e-mail</Link>
    </> : <AuthForm enabled={enabled} googleEnabled={await googleProviderEnabled()} emailPreview={emailPreview} invite={invite} />}
      <p className={styles.authLinks}>
        {process.env.NODE_ENV !== 'development' && !emailPreview && <><Link href="/portal">Explorar prévia sem conta</Link> · </>}
        <Link href="/institucional/privacidade">Privacidade</Link>
      </p>
    </div>
  </main>
}
