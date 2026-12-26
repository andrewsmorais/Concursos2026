import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { brand, plan, publicTracks, publicUrl } from '../../../lib/public-site'
import { publicPreparations } from '../../../lib/public-preparations'
import { inepArchive } from '../../../lib/exam-catalog'
import PublicSite from '../../public-site'
import StructuredData from '../../structured-data'
import styles from '../../public.module.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return publicTracks.map(({ slug }) => ({ slug }))
}

async function getTrack(params: Props['params']) {
  const { slug } = await params
  const track = publicTracks.find(entry => entry.slug === slug)
  if (!track) notFound()
  return track
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = await getTrack(params)
  const url = `/trilhas/${track.slug}`
  return {
    title: track.headline,
    description: track.description,
    alternates: { canonical: url },
    openGraph: {
      title: track.headline, description: track.description, url,
      type: 'article', locale: 'pt_BR', siteName: brand,
    },
  }
}

export default async function TrackPage({ params }: Props) {
  const track = await getTrack(params)
  const url = publicUrl(`/trilhas/${track.slug}`)
  return <PublicSite>
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article', mainEntityOfPage: url, headline: track.headline,
          description: track.description, inLanguage: 'pt-BR',
          author: { '@type': 'Organization', name: brand, url: publicUrl('/institucional/sobre-nos') },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: publicUrl('/') },
            { '@type': 'ListItem', position: 2, name: track.name, item: url },
          ],
        },
      ],
    }} />
    <main className={styles.readingPage}>
      <nav aria-label="Localização"><Link href="/">Início</Link> <span aria-hidden="true">/</span> <span aria-current="page">{track.name}</span></nav>
      <article className={styles.guide}>
        <h1>{track.headline}</h1>
        <p className={styles.lead}>{track.description}</p>
        {track.topics.map(topic => (
          <section key={topic.title}>
            <h2>{topic.title}</h2>
            <p>{topic.body}</p>
            {'steps' in topic && topic.steps.map(step => (
              <div key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </section>
        ))}
        {track.slug === 'concursos' && <section>
          <h2>Preparações disponíveis</h2>
          <ul>{publicPreparations.map(({ href, label, title }) => (
            <li key={href}><Link href={href}>{label} · {title}</Link></li>
          ))}</ul>
        </section>}
        <p><a href={track.source.url}>{track.source.label}</a></p>
        {track.slug === 'enem' && <ul>
          <li><a href={inepArchive}>Provas e gabaritos das edições anteriores no Inep</a></li>
          <li><a href="https://www.gov.br/inep/pt-br/centrais-de-conteudo/acervo-linha-editorial/publicacoes-institucionais/avaliacoes-e-exames-da-educacao-basica/matrizes-de-referencia-enem/">Matrizes de Referência do Enem</a></li>
        </ul>}
        <section className={styles.offer} aria-labelledby="continuar-estudando">
          <h2 id="continuar-estudando">Estude com a Trilha da Prova</h2>
          <p>Planos mensal e anual, com {plan.trialDays} dias de teste para contas cadastradas. A contratação está em fase de testes.</p>
          <div className={styles.actions}>
            <Link className="portal-cta" href="/assinar">Ver plano e assinatura</Link>
            <Link href={`/portal?trilha=${track.slug}`}>Explorar {track.name}</Link>
          </div>
        </section>
      </article>
    </main>
  </PublicSite>
}
