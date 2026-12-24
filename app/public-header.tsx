import Link from 'next/link'
import styles from './public.module.css'

export default function PublicHeader({ landing = false }: { landing?: boolean }) {
  return <header className={styles.header} data-landing={landing || undefined}>
    <Link className={styles.brand} href="/"><img src="/marca-coruja.svg" alt="" width={38} height={38}/>Trilha da Prova</Link>
    <nav aria-label="Menu principal">
      <Link href="/#trilhas">Trilhas</Link>
      {landing ? <>
        <Link href="/#recursos">Recursos</Link>
        <Link href="/#plano">Plano</Link>
      </> : <Link href="/institucional/sobre-nos">Sobre nós</Link>}
      <Link className="portal-cta" href="/entrar">Acessar portal</Link>
    </nav>
  </header>
}
