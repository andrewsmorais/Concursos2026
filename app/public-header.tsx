import Link from 'next/link'
import styles from './public.module.css'

export default function PublicHeader() {
  return <header className={styles.header}>
    <Link className={styles.brand} href="/">Trilha da Prova</Link>
    <nav aria-label="Menu principal">
      <Link href="/#trilhas">Trilhas</Link>
      <Link href="/institucional/sobre-nos">Sobre nós</Link>
      <Link className="portal-cta" href="/portal">Acessar portal</Link>
    </nav>
  </header>
}
