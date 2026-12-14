import Link from 'next/link'
import { notFound } from 'next/navigation'
import { institutionalContent, institutionalLinks } from '../content'
import SiteFooter from '../site-footer'
import styles from '../site.module.css'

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

  return <>
    <header className={styles.header}>
      <Link href="/">Trilha da Prova</Link>
      <Link href="/portal" className="portal-cta">Acessar portal</Link>
    </header>
    <main className={styles.document}>
      <Link href="/">Voltar à página inicial</Link>
      <h1>{entry.label}</h1>
      <p className={styles.intro}>{page.intro}</p>
      {page.topics.map(topic => <section key={topic.title}>
        <h2>{topic.title}</h2>
        {topic.content}
      </section>)}
    </main>
    <SiteFooter />
  </>
}
