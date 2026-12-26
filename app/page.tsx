import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, BookOpen, CalendarDays, Check, ClipboardList, GraduationCap, Minus, PencilLine, Plus } from 'lucide-react'
import { brand, plan, publicUrl } from '../lib/public-site'
import { annualDiscount, annualReference, annualSavings, subscriptionPlans } from '../lib/subscription-plans'
import { publicPreparations } from '../lib/public-preparations'
import PublicSite from './public-site'
import StructuredData from './structured-data'
import publicStyles from './public.module.css'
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
  ['Como posso conhecer o portal antes de assinar?', `A prévia pode ser explorada sem conta. Há ${plan.trialDays} dias gratuitos para contas cadastradas. A contratação está em fase de testes.`],
] as const

const benefits = [
  'Apostilas digitais com modo leitura e mapas visuais',
  'Simulados por disciplina, com gabaritos comentados',
  'Treino de redação para o Enem e concursos',
  'Plano de estudo, agenda e acompanhamento do progresso',
  'Caderno de notas e acesso pelo celular ou computador',
]

const tools = [
  { icon: BookOpen, title: 'Apostilas digitais', body: 'Alterne entre modo leitura e mapa visual. Grife trechos, salve páginas e baixe o material em PDF A4.' },
  { icon: ClipboardList, title: 'Simulados por disciplina', body: 'Escolha a prova, o tema e a quantidade de questões. Confira o gabarito da objetiva e a resolução de referência na dissertativa.' },
  { icon: PencilLine, title: 'Redação e notas', body: 'Pratique com propostas do Enem ou da banca. Use marca-texto, desenhos e modelos de folha para organizar suas notas.' },
  { icon: CalendarDays, title: 'Rotina e progresso', body: 'Defina os dias de estudo e acompanhe suas atividades, as matérias que precisam de revisão e a data da prova.' },
]

export default function Home() {
  const tracks = [{ title: 'Enem', href: '/trilhas/enem' }, ...publicPreparations]
  return <PublicSite hero={
      <section className={`${publicStyles.container} ${styles.hero}`} aria-labelledby="inicio">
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
    }>
    <StructuredData data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Organization', '@id': publicUrl('/#organizacao'), name: brand, url: publicUrl('/'), logo: publicUrl('/corujinha-perfil.png') },
      { '@type': 'WebSite', '@id': publicUrl('/#site'), name: brand, url: publicUrl('/'), inLanguage: 'pt-BR', publisher: { '@id': publicUrl('/#organizacao') } },
      { '@type': 'WebPage', '@id': publicUrl('/#pagina'), name: title, description, url: publicUrl('/'), inLanguage: 'pt-BR', isPartOf: { '@id': publicUrl('/#site') } },
      { '@type': 'ItemList', name: 'Preparações disponíveis', itemListElement: tracks.map((track, index) => ({
        '@type': 'ListItem', position: index + 1, name: track.title, url: publicUrl(track.href),
      })) },
    ] }} />
    <main className={styles.main}>
      <section className={`${publicStyles.container} ${styles.section}`} aria-labelledby="recursos">
        <div className={styles.intro}>
          <h2 id="recursos">Veja como você estuda no portal</h2>
          <p>Leia um capítulo, resolva questões sobre o assunto e marque o que precisa revisar.</p>
        </div>
        <div className={styles.showcase}>
          <figure className={styles.demo}>
            <video controls playsInline preload="none" poster="/portal-tour.webp" aria-label="Demonstração do portal de estudos">
              <source src="/portal-tour.webm" type="video/webm"/>
              Seu navegador pode abrir a <a href="/portal-tour.webm">demonstração do portal</a> diretamente.
            </video>
            <figcaption>Percorra o Plano de estudo, a Apostila, o Simulado e Notas no portal real.</figcaption>
          </figure>
          <dl className={styles.tools}>
            {tools.map(({ icon: Icon, title: name, body }) => <div key={name}>
              <dt><Icon size={22} aria-hidden="true"/>{name}</dt><dd>{body}</dd>
            </div>)}
          </dl>
        </div>
      </section>
      <section className={styles.catalogBand} aria-labelledby="trilhas">
        <div className={publicStyles.container}>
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
      <section className={`${publicStyles.container} ${styles.section}`} aria-labelledby="plano">
        <div className={styles.intro}>
          <h2 id="plano">Escolha seu plano</h2>
          <p>{plan.trialDays} dias grátis para contas cadastradas. A contratação está em fase de testes.</p>
        </div>
        <div className={styles.plan}>
          {Object.entries(subscriptionPlans).map(([code, offer]) => <div key={code}
            className={styles.planDetail} data-featured={code === 'anual' || undefined}>
            <div className={styles.planTitle}>
              <h3>{offer.name}</h3>
              {code === 'anual' && <span>{annualDiscount}% de desconto</span>}
            </div>
            <p className={styles.price}><strong>{offer.price}</strong> <span>por {offer.period}</span></p>
            {code === 'anual' && <p className={styles.savings}>Economize <strong>{annualSavings}</strong> frente a 12 mensalidades ({annualReference}).</p>}
            <ul>{benefits.map(benefit => <li key={benefit}><Check size={16} aria-hidden="true"/>{benefit}</li>)}</ul>
            <Link href={`/assinar?plano=${code}`} className={styles.primary}>Ver {offer.name.toLowerCase()} <ArrowRight size={17} aria-hidden="true"/></Link>
          </div>)}
        </div>
        <p className={styles.planPreview}><Link href="/portal">Experimentar a prévia do portal</Link></p>
      </section>
      <section className={styles.faqBand} aria-labelledby="perguntas">
        <div className={`${publicStyles.container} ${styles.faq}`}>
          <h2 id="perguntas">Perguntas frequentes</h2>
          <div>{faqs.map(([question, answer]) => <details key={question}>
            <summary>{question}<Plus size={17} aria-hidden="true"/><Minus size={17} aria-hidden="true"/></summary>
            <p>{answer}</p>
          </details>)}</div>
        </div>
      </section>
      <section className={styles.end} aria-labelledby="experimentar">
        <div className={publicStyles.container}>
          <h2 id="experimentar">Escolha a prova. Comece pelo primeiro capítulo.</h2>
          <Link href="/portal" className={styles.primary}>Abrir o portal <ArrowRight size={18} aria-hidden="true"/></Link>
          <p className={styles.installLink}><Link href="/portal?secao=instalar">Como instalar no celular</Link></p>
        </div>
      </section>
    </main>
  </PublicSite>
}
