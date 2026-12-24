import '@fontsource-variable/inter'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, BookOpen, CalendarDays, Check, ClipboardList, GraduationCap, Layers3, Minus, PencilLine, Plus } from 'lucide-react'
import { brand, plan, publicUrl } from '../lib/public-site'
import { publicPreparations } from '../lib/public-preparations'
import SiteFooter from './institucional/site-footer'
import PublicHeader from './public-header'
import StructuredData from './structured-data'
import styles from './landing.module.css'

const title = 'Enem e concursos públicos | Trilha da Prova'
const description = 'Estude para o Enem, PM-SP, TJSP, SEAP-PE, São José dos Pinhais e Seduc-SP com apostilas, simulados, redação e plano de estudo.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website', locale: 'pt_BR', siteName: brand },
  twitter: { card: 'summary_large_image', title, description },
}

const faqs = [
  ['O que é a Trilha da Prova?', 'É um portal independente de preparação para o Enem e para a etapa escrita de concursos públicos selecionados. Reúne apostilas, simulados, treino de redação, anotações e organização da rotina.'],
  ['Quais concursos têm preparação disponível?', 'PM-SP Aluno-Soldado, TJSP Escrevente do Interior, SEAP-PE Policial Penal, São José dos Pinhais Agente Administrativo (cargo 201) e Seduc-SP Professor de Língua Portuguesa.'],
  ['Como funciona a correção dos simulados?', 'Nas questões objetivas, você marca as alternativas e recebe o resultado e as respostas de referência ao entregar. Nos treinos dissertativos, escreva e compare seu raciocínio com a resolução comentada.'],
  ['Consigo baixar a apostila e estudar pelo celular?', 'Sim. Você pode ler a apostila no celular ou tablet e exportar materiais em PDF A4 para estudar offline. No portal, alterne entre leitura e mapa visual e ajuste o tema da folha.'],
  ['Como posso conhecer o portal antes de assinar?', `A prévia do portal pode ser explorada sem conta. O plano mensal previsto é de ${plan.price} com ${plan.trialDays} dias de teste para contas cadastradas. A contratação está em fase de testes.`],
] as const

const tools = [
  { icon: BookOpen, title: 'Apostilas digitais', body: 'Alterne entre modo leitura e mapa visual. Grife trechos, salve páginas e baixe o material em PDF A4.' },
  { icon: ClipboardList, title: 'Simulados por disciplina', body: 'Escolha a prova, o tema e a quantidade de questões. Confira o gabarito da objetiva e a resolução de referência na dissertativa.' },
  { icon: PencilLine, title: 'Redação e notas', body: 'Pratique com propostas do Enem ou da banca. Use marca-texto, desenhos e modelos de folha para organizar suas notas.' },
  { icon: CalendarDays, title: 'Rotina e progresso', body: 'Defina os dias de estudo e acompanhe suas atividades, as matérias que precisam de revisão e a data da prova.' },
]

export default function Home() {
  const tracks = [{ title: 'Enem', href: '/trilhas/enem' }, ...publicPreparations]
  return <div className={styles.site}>
    <div className={styles.top}>
      <div className={styles.container}><PublicHeader landing /></div>
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="inicio">
        <div className={styles.heroCopy}>
          <h1 id="inicio">Seu próximo passo no <em>Enem e nos concursos.</em></h1>
          <p>Estude o que cai na prova com apostilas digitais, simulados por disciplina e treino de redação. Organize tudo na sua rotina e acompanhe sua evolução.</p>
          <div className={styles.heroActions}>
            <Link href="/portal" className={styles.primary}>Experimentar o portal <ArrowRight size={18} aria-hidden="true"/></Link>
            <a href="#trilhas" className={styles.secondary}>Ver preparações <ArrowDown size={17} aria-hidden="true"/></a>
          </div>
        </div>
        <div className={styles.heroArt}>
          <Image src="/estudo-corujinha.webp" width={1024} height={1024} alt="" preload
            sizes="(max-width: 760px) 75vw, (max-width: 1200px) 42vw, 520px"/>
        </div>
      </section>
    </div>
    <StructuredData data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': publicUrl('/#organizacao'), name: brand, url: publicUrl('/'), logo: publicUrl('/corujinha-perfil.png') },
      { '@type': 'WebSite', '@id': publicUrl('/#site'), name: brand, url: publicUrl('/'), inLanguage: 'pt-BR', publisher: { '@id': publicUrl('/#organizacao') } },
      { '@type': 'WebPage', '@id': publicUrl('/#pagina'), name: title, description, url: publicUrl('/'), inLanguage: 'pt-BR', isPartOf: { '@id': publicUrl('/#site') } },
      { '@type': 'ItemList', name: 'Preparações disponíveis', itemListElement: tracks.map((track, index) => ({
        '@type': 'ListItem', position: index + 1, name: track.title, url: publicUrl(track.href),
      })) },
    ] }} />
    <main className={styles.main}>
      <section className={styles.container} aria-labelledby="recursos">
        <div className={styles.intro}>
          <h2 id="recursos">Veja como você estuda no portal</h2>
          <p>Leia um capítulo, resolva questões sobre o assunto e marque o que precisa revisar.</p>
        </div>
        <div className={styles.showcase}>
          <figure className={styles.demo}>
            <div className={styles.demoBar}><Image src="/marca-coruja.svg" width={28} height={28} alt=""/> Trilha da Prova <span>Enem</span></div>
            <div className={styles.demoBody}>
              <div className={styles.demoTabs} aria-hidden="true"><BookOpen size={18}/> <span>Apostila</span> <Layers3 size={18}/> <span>Mapa visual</span></div>
              <div className={styles.demoPaper}>
                <div>Biologia</div>
                <h3>Fotossíntese</h3>
                <p>Na fase luminosa, a quebra da água repõe os elétrons perdidos pelo fotossistema II e libera oxigênio.</p>
                <div className={styles.demoNote}><Check size={17} aria-hidden="true"/> Reveja a origem do oxigênio liberado na fotossíntese.</div>
              </div>
            </div>
            <figcaption>Exemplo de leitura na apostila do Enem</figcaption>
          </figure>
          <dl className={styles.tools}>
            {tools.map(({ icon: Icon, title: name, body }) => <div key={name}>
              <dt><Icon size={22} aria-hidden="true"/>{name}</dt><dd>{body}</dd>
            </div>)}
          </dl>
        </div>
      </section>
      <section className={styles.catalogBand} aria-labelledby="trilhas">
        <div className={styles.container}>
          <div className={styles.intro}>
            <h2 id="trilhas">Qual prova você vai fazer?</h2>
            <p>Escolha o Enem ou confira os concursos com materiais para a etapa escrita.</p>
          </div>
          <ul className={styles.tracks}>
            <li className={styles.enemTrack}>
              <GraduationCap size={31} aria-hidden="true"/>
              <h3>Enem</h3>
              <p>Apostilas das quatro áreas, cadernos do Inep e temas anteriores de redação.</p>
              <Link href="/trilhas/enem">Conhecer a trilha do Enem <ArrowRight size={17} aria-hidden="true"/></Link>
            </li>
            {publicPreparations.map(({ label, title: name, summary, href, contest }) => <li key={href}>
              <Image src={contest.logo ?? '/instituicoes/' + contest.id + '.png'} alt="" width={65} height={48}/>
              <span>{label} · {contest.board}</span>
              <h3>{name}</h3><p>{summary}</p>
              <Link href={href} aria-label={`Ver preparação para ${name}`}>Ver preparação <ArrowRight size={17} aria-hidden="true"/></Link>
            </li>)}
          </ul>
        </div>
      </section>
      <section className={`${styles.container} ${styles.plan}`} aria-labelledby="plano">
        <div>
          <h2 id="plano">Comece pela prévia do portal</h2>
          <p>Explore as preparações e experimente a apostila e o simulado antes de escolher seu plano.</p>
          <Link href="/portal" className={styles.primary}>Acessar a prévia <ArrowRight size={18} aria-hidden="true"/></Link>
        </div>
        <div className={styles.planDetail}>
          <h3>Plano mensal previsto</h3>
          <p className={styles.price}><strong>{plan.price}</strong> <span>por mês</span></p>
          <p>{plan.trialDays} dias de teste para contas cadastradas. A contratação está em fase de testes.</p>
          <Link href="/assinar">Ver condições da assinatura <ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
      </section>
      <section className={styles.faqBand} aria-labelledby="perguntas">
        <div className={`${styles.container} ${styles.faq}`}>
          <h2 id="perguntas">Perguntas frequentes</h2>
          <div>{faqs.map(([question, answer]) => <details key={question}>
            <summary>{question}<Plus size={17} aria-hidden="true"/><Minus size={17} aria-hidden="true"/></summary>
            <p>{answer}</p>
          </details>)}</div>
        </div>
      </section>
      <section className={styles.end} aria-labelledby="experimentar">
        <div className={styles.container}>
          <h2 id="experimentar">Escolha a prova. Comece pelo primeiro capítulo.</h2>
          <Link href="/portal" className={styles.primary}>Abrir o portal <ArrowRight size={18} aria-hidden="true"/></Link>
        </div>
      </section>
    </main>
    <div className={`${styles.container} ${styles.footer}`}><SiteFooter /></div>
  </div>
}
