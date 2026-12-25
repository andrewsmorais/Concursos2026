import Link from 'next/link'
import { notFound } from 'next/navigation'
import { institutionalContent, institutionalLinks } from '../content'
import PublicSite from '../../public-site'
import styles from '../../public.module.css'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return institutionalLinks.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const page = institutionalLinks.find(item => item.slug === slug)
  return { title: page?.label, robots: { index: false, follow: true } }
}

export default async function InstitutionPage({ params }: Props) {
  const { slug } = await params
  const entry = institutionalLinks.find(item => item.slug === slug)
  if (!entry) notFound()
  const page = institutionalContent[entry.slug]

  return <PublicSite>
    <main className={styles.readingPage}>
      <nav aria-label="Localização"><Link href="/">Voltar à página inicial</Link></nav>
      <article className={styles.guide}>
        <h1>{entry.label}</h1>
        <p className={styles.lead}>{page.intro}</p>
        {page.topics.map(topic => <section key={topic.title}>
          <h2>{topic.title}</h2>
          {topic.content}
        </section>)}
      </article>
    </main>
  </PublicSite>
}
