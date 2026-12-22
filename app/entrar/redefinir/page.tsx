import Link from 'next/link'
import { redirect } from 'next/navigation'
import { currentAccount } from '../../../lib/auth-session'
import { PasswordForm } from '../auth-form'
import styles from '../auth.module.css'

export const metadata = { title: 'Redefinir senha', robots: { index: false } }

export default async function ResetPasswordPage() {
  if (!(await currentAccount())) redirect('/entrar?status=callback')
  return <main className={styles.authPage}><div className={styles.card}>
    <Link href="/" className={styles.brand}>Trilha da Prova</Link>
    <h1>Redefinir senha</h1>
    <PasswordForm />
  </div></main>
}
