import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { examFormats } from '../../../lib/exam-catalog'
import { publicPreparations } from '../../../lib/public-preparations'
import { brand, publicUrl } from '../../../lib/public-site'
import SiteFooter from '../../institucional/site-footer'
import PublicHeader from '../../public-header'
import StructuredData from '../../structured-data'
import styles from '../../public.module.css'

type Props = { params: Promise<{ slug: string }> }
const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' })

export const dynamicParams = false

export function generateStaticParams() {
  return publicPreparations.map(({ slug }) => ({ slug }))
}

async function getPreparation(params: Props['params']) {
  const { slug } = await params
  const preparation = publicPreparations.find(entry => entry.slug === slug)
  if (!preparation) notFound()
  return preparation
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary, href } = await getPreparation(params)
  return {
    title,
    description: summary,
    alternates: { canonical: href },
    openGraph: { title, description: summary, url: href, type: 'article', locale: 'pt_BR', siteName: brand },
  }
}

export default async function PreparationPage({ params }: Props) {
  const { title, summary, study, practice, contest, href } = await getPreparation(params)
  const format = examFormats[contest.id]
  return <>
    <PublicHeader />
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: publicUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Concursos públicos', item: publicUrl('/trilhas/concursos') },
        { '@type': 'ListItem', position: 3, name: title, item: publicUrl(href) },
      ],
    }} />
    <main className={styles.readingPage}>
      <nav className={styles.breadcrumbs} aria-label="Localização">
        <Link href="/">Início</Link> <span aria-hidden="true">/</span>
        <Link href="/trilhas/concursos">Concursos públicos</Link> <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <article className={styles.guide}>
        <h1>{title}</h1>
        <p className={styles.lead}>{summary}</p>
        <section>
          <h2>Dados do edital</h2>
          <dl className={styles.examFacts}>
            <dt>Edital</dt><dd>{contest.notice}</dd>
            <dt>Banca</dt><dd>{contest.board}</dd>
            <dt>Data da prova no cronograma</dt>
            <dd><time dateTime={contest.exam}>{dateFormat.format(new Date(contest.exam))}</time></dd>
            <dt>Vagas</dt><dd>{contest.positions}</dd>
            <dt>Remuneração inicial</dt><dd>{contest.pay}</dd>
          </dl>
          <p>Confira retificações na fonte oficial. <a href={contest.official}>Consultar edital e cronograma</a></p>
        </section>
        {format && <section>
          <h2>Como é a etapa escrita?</h2>
          <h3>Prova objetiva</h3><p>{format.objective}</p>
          <h3>Produção escrita</h3><p>{format.writing}</p>
        </section>}
        <section>
          <h2>O que estudar primeiro?</h2>
          <p>{study}</p>
        </section>
        <section>
          <h2>Como praticar no portal?</h2>
          <p>{practice}</p>
          <Link href="/entrar" className="portal-cta">Acessar portal</Link>
        </section>
      </article>
    </main>
    <SiteFooter />
  </>
}
