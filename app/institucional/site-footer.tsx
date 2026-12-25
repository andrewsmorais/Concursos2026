import Link from 'next/link'
import { institutionalLinks, supportEmail } from './content'
import styles from '../public.module.css'

export default function SiteFooter() {
  return <footer className={styles.footer}>
    <div>
      <strong>Trilha da Prova</strong>
      <p>Portal independente de apoio ao estudo para Enem e concursos.</p>
      <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
    </div>
    <nav aria-label="Informações institucionais">
      {institutionalLinks.map(({ slug, label }) => (
        <Link key={slug} href={`/institucional/${slug}`}>{label}</Link>
      ))}
    </nav>
  </footer>
}
