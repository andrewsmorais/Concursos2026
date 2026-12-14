import type { Metadata } from 'next'
import Link from 'next/link'
import { brand, publicTracks, publicUrl } from '../lib/public-site'
import SiteFooter from './institucional/site-footer'
import PublicHeader from './public-header'
import StructuredData from './structured-data'
import styles from './public.module.css'

const title = 'Estude para o Enem e concursos públicos'
const description = 'Acesse provas anteriores, consulte a agenda de editais, pratique com simulados e revise suas redações na Trilha da Prova.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website', locale: 'pt_BR', siteName: brand },
}

export default function Home() {
  return <>
    <PublicHeader />
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: brand,
      url: publicUrl('/'),
      description,
      inLanguage: 'pt-BR',
    }} />
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="inicio">
        <h1 id="inicio">Prepare-se para o Enem e concursos</h1>
        <p>Consulte a agenda de provas, pratique com simulados por tema e acompanhe o que você precisa melhorar nos seus estudos.</p>
        <a className="portal-cta" href="#trilhas">Explorar trilhas <span aria-hidden="true">↓</span></a>
      </section>
      <section id="trilhas" className={styles.catalog} aria-labelledby="escolher-trilha">
        <h2 id="escolher-trilha">Escolha sua trilha de estudo</h2>
        <div className={styles.cards}>
          {publicTracks.map(track => (
            <article className={styles.card} key={track.slug}>
              <h3><Link className={styles.cardLink} href={`/trilhas/${track.slug}`}>{track.name}</Link></h3>
              <p>{track.description}</p>
              <ul>{track.items.map(item => <li key={item}>{item}</li>)}</ul>
              <span className={styles.cardAction} aria-hidden="true">Conhecer a trilha <span>↗</span></span>
            </article>
          ))}
        </div>
      </section>
    </main>
    <SiteFooter />
  </>
}
