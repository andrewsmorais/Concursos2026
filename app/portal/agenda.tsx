'use client'

import { programs } from '../../lib/study-library'

import { useState } from 'react'
import { catalogChecked, publishedContests as contests, enemCalendar, enemEditions, enemParticipant, essayGuide, inepArchive } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import type { Track } from '../../lib/study'
import { objectiveExams } from '../../lib/study'
import { studyDate } from '../../lib/study-plan'
import { internalContestNotice } from '../../lib/contest-documents'
import CatalogCard from './catalog-card'
import PaperLibrary, { EnemFiles } from './paper-library'
import { StudyPdf } from './study-pdf'
import catalog from './catalog.module.css'
import styles from './portal.module.css'

const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'UTC' })
const formatDate = (iso: string) => date.format(new Date(iso))
const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const contestYears = [...new Set(contests.map(contest => Number(contest.exam.slice(0, 4))))].sort((a, b) => b - a)
export const contestViews = {
  pesquisar: 'Pesquisar concursos',
  provas: 'Pesquisar provas',
} as const
export type ContestView = keyof typeof contestViews

const registrationLabels = {
  upcoming: 'Inscrições previstas',
  open: 'Inscrições abertas',
  closed: 'Inscrições encerradas',
  past: 'Data da prova já passou',
} as const
type RegistrationStatus = keyof typeof registrationLabels

function registrationStatus(contest: Contest, today: string): RegistrationStatus {
  const [registrationStart, registrationEnd] = contest.registration
  return today < registrationStart ? 'upcoming'
    : today <= registrationEnd ? 'open'
    : today <= contest.exam ? 'closed' : 'past'
}

function ContestDetails({ contest, status, selected, onSelect, onAgenda, onBook, onSimulation }: {
  contest: Contest
  status: string
  selected: boolean
  onSelect: () => void
  onAgenda: () => void
  onBook: () => void
  onSimulation: () => void
}) {

  const book = programs[contest.id]
  const exams = objectiveExams(contest.id)
  const notice = internalContestNotice(contest.id)
  return <CatalogCard expandDetails logo={contest.logo ?? '/instituicoes/'+contest.id+'.png'} title={contest.organization} subtitle={`${contest.title} · ${contest.state}`}
    status={selected ? 'Seu concurso' : status}
    facts={[
      { label: 'Prova prevista no edital', value: formatDate(contest.exam) },
      { label: 'Vagas', value: contest.vacancySummary },
      { label: 'Remuneração inicial', value: contest.paySummary },
    ]}>
    <dl className={styles.dates}>
      <div><dt>Situação no cronograma</dt><dd>{status}</dd></div>
      <div><dt>Apostila digital</dt><dd>{book
        ? book.subtitle + ' · ' + book.preset.length + ' capítulos de revisão. ' + (book.programRows ? 'Mapa com ' + book.programRows.length + ' tópicos e fontes para leitura integral.' : 'Cobertura parcial do edital.')
        : 'Acervo histórico, sem edição própria.'}</dd></div>
      {exams && <div><dt>Simulados</dt><dd>{exams.length === 1 ? '1 caderno' : `${exams.length} cadernos`} de {exams[0].questions.length} questões. Treino por disciplina, tema e quantidade.</dd></div>}
      <div><dt>Edital</dt><dd>{contest.notice}</dd></div>
      <div><dt>Inscrições publicadas</dt><dd>{contest.registration.map(formatDate).join(' a ')}</dd></div>
      <div><dt>Data da prova no cronograma</dt><dd>{formatDate(contest.exam)}</dd></div>
      <div><dt>Vagas e escolaridade</dt><dd>{contest.positions}</dd></div>
      <div><dt>Vencimento ou remuneração inicial</dt><dd>{contest.pay}</dd></div>
      <div><dt>Taxa</dt><dd>{contest.fee}</dd></div>
      <div><dt>Banca</dt><dd>{contest.board}</dd></div>
      {contest.city && <div><dt>Município</dt><dd>{contest.city}</dd></div>}
    </dl>
    {contest.details && <p>{contest.details}</p>}
    <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={onSelect}>{selected ? 'Ver meu plano neste concurso' : 'Focar neste concurso'}</button>
      <button type="button" className="study-secondary" onClick={onAgenda}>{selected ? 'Ver minha agenda' : 'Acompanhar na minha agenda'}</button>
      <button type="button" className="study-secondary" onClick={onBook}>Abrir apostila</button>
      <button type="button" className="study-secondary" onClick={onSimulation}>Montar simulado</button>
    </div>
    <div className={styles.links}>
      {notice ? <StudyPdf title={contest.notice} source={notice}>Ler edital</StudyPdf> :
        <a href={contest.official} target="_blank" rel="noreferrer">Edital e retificações</a>}
      {!notice && contest.archive && <a href={contest.archive} target="_blank" rel="noreferrer">Provas e gabaritos na banca</a>}
    </div>
    {notice && contest.apply && <p>Inscrições oficiais administradas por {contest.board}. As regras e o prazo estão no edital acima.</p>}
    {!notice && contest.apply && <details className={styles.exitNotice}>
      <summary>Consultar inscrição</summary>
      <p>Você vai sair da Trilha da Prova e abrir o site da banca {contest.board} em outra aba. Confira o cargo, o prazo e qualquer retificação antes de se inscrever.</p>
      <a href={contest.apply} target="_blank" rel="noreferrer">Continuar para {new URL(contest.apply).hostname}</a>
    </details>}
  </CatalogCard>
}

export default function Agenda({ track, view, selectedContestId, onSelectContest, onContestAgenda, onContestBook, onContestSimulation, onTrainEssay, onSeeCourses }: {
  track: Track
  view?: ContestView
  selectedContestId?: string
  onSelectContest: (contest: Contest) => void
  onContestAgenda: (contest: Contest) => void
  onContestBook: (contest: Contest) => void
  onContestSimulation: (contest: Contest) => void
  onTrainEssay: (theme: string) => void
  onSeeCourses: () => void
}) {
  const [year, setYear] = useState(view ? 0 : 2027)
  const [state, setState] = useState('')
  const [query, setQuery] = useState('')
  const [allPapers, setAllPapers] = useState(false)
  const [city, setCity] = useState('')
  const [statusFilter, setStatusFilter] = useState<RegistrationStatus | ''>('')

  if (track === 'enem' && !view) return <>
    <h2 id="study-heading">Agenda do Enem</h2>
    <ul className={catalog.cards}>
      <CatalogCard title="Enem 2026" subtitle="Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira" status="Calendário publicado"
        facts={[
          { label: 'Aplicação regular', value: '8 e 15/11/2026' },
          { label: 'Reaplicação', value: '15 e 16/12/2026' },
          { label: 'Divulgação das notas', value: '18/01/2027' },
        ]}>
        <dl className={styles.dates}>
          <div><dt>Aplicação regular</dt><dd>8 e 15 de novembro de 2026</dd></div>
          <div><dt>Reaplicação</dt><dd>15 e 16 de dezembro de 2026</dd></div>
          <div><dt>Divulgação das notas</dt><dd>18 de janeiro de 2027</dd></div>
        </dl>
        <p>Consulte a Página do Participante para acessar sua nota individual e os dados da prova.</p>
        <div className={styles.links}>
          <a href={enemParticipant} target="_blank" rel="noreferrer">Página do Participante no Inep</a>
          <a href={enemCalendar} target="_blank" rel="noreferrer">Cronograma oficial</a>
          <a href="#provas-enem">Provas e gabaritos de 2026</a>
        </div>
      </CatalogCard>
      <CatalogCard title="Enem 2027" subtitle="Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira" status="Aguardando cronograma"
        facts={[{ label: 'Inscrições e provas', value: 'Datas a confirmar pelo Inep' }]}>
        <p>O portal exibirá as datas da edição de 2027 assim que o cronograma oficial for publicado e conferido.</p>
        <div className={styles.links}>
          <a href={enemCalendar} target="_blank" rel="noreferrer">Acompanhar o cronograma no Inep</a>
          <a href="#provas-enem">Estudar com provas anteriores</a>
        </div>
      </CatalogCard>
    </ul>
    <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={onSeeCourses}>Ver cursos e notas de corte no Sisu</button>
    </div>
    <h3 id="provas-enem">Provas e redações anteriores</h3>
    <p><a href={essayGuide}>Cartilha do Inep com critérios e redações comentadas</a></p>
    <div className={styles.review}>
      {enemEditions.map(edition => <details key={edition.year} open={edition.year === enemEditions[0].year ? true : undefined}>
        <summary>Enem {edition.year} · Aplicação regular</summary>
        <p><strong>Tema da redação</strong><br />{edition.theme}</p>
        <EnemFiles year={edition.year} />
        <div className={styles.actions}>
          <button className="study-secondary" onClick={() => onTrainEssay(edition.theme)}>Treinar este tema</button>
          <a href={`${inepArchive}/${edition.year}`}>Todas as versões desta edição</a>
        </div>
      </details>)}
    </div>
    <a href={inepArchive}>Ver o acervo completo do Inep</a>
  </>

  if (view === 'provas') return <>
    <h2 id="study-heading">{contestViews.provas}</h2>
    <button type="button" className="study-secondary" aria-pressed={allPapers} onClick={() => setAllPapers(!allPapers)}>
      {allPapers ? 'Voltar à minha trilha' : 'Pesquisar em todas as trilhas'}
    </button>
    <PaperLibrary key={String(allPapers)} track={allPapers ? undefined : track} contestId={selectedContestId}/>
  </>

  const isContestSearch = view === 'pesquisar'
  const today = studyDate()
  const byYear = contests.filter(contest => (!year || Number(contest.exam.slice(0, 4)) === year))
  const states = [...new Set((isContestSearch ? contests : byYear).map(contest => contest.state))].sort()
  const tokens = normalize(query).split(/\s+/).filter(Boolean)
  const cityTokens = normalize(city).split(/\s+/).filter(Boolean)
  const cityOptions = [...new Set(byYear.flatMap(contest =>
    contest.city && (!state || contest.state === state) ? [contest.city] : []
  ))].sort()
  const matches = byYear.filter(contest => {
    if (state && contest.state !== state) return false
    if (statusFilter && registrationStatus(contest, today) !== statusFilter) return false
    if (!cityTokens.every(token => normalize(contest.city ?? '').includes(token))) return false
    const roles = contest.roles?.join(' ') ?? contest.title
    const searchable = normalize(`${contest.organization} ${contest.title} ${contest.positions} ${contest.board} ${contest.notice} ${roles} ${contest.city ?? ''} ${contest.state} ${contest.exam.slice(0, 4)}`)
    return tokens.every(token => searchable.includes(token))
  }).sort((a,b)=>{
    const rank=(c:Contest)=>c.exam<today?3:c.registration[1]<today?2:c.registration[0]>today?1:0
    return rank(a)-rank(b) || (rank(a)===0?a.registration[1].localeCompare(b.registration[1]):
      rank(a)===3?b.exam.localeCompare(a.exam):a.exam.localeCompare(b.exam))
  })
  const total = matches.length
  const searchLabel = 'Nome, órgão, cargo ou banca'
  const hasFilters = Boolean(query || city || year || state || statusFilter)

  function clearFilters() {
    setQuery('')
    setCity('')
    setYear(0)
    setState('')
    setStatusFilter('')
  }

  return <>
    <h2 id="study-heading">{view ? contestViews[view] : 'Agenda de concursos'}</h2>
    <p className="study-note">Seleção de editais oficiais conferida em {catalogChecked}. As datas seguem os cronogramas publicados e podem mudar por retificação.</p>
    <div className={isContestSearch ? styles.contestFilters : styles.fields} role={isContestSearch ? 'search' : undefined}
      aria-label={isContestSearch ? 'Filtros de concursos' : undefined}>
      <div className={isContestSearch ? styles.contestQuery : undefined}>
        <label htmlFor="contest-search">{searchLabel}</label>
        <input id="contest-search" type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      {isContestSearch && <div>
        <label htmlFor="contest-city">Cidade</label>
        <input id="contest-city" type="text" list="contest-city-options" value={city}
          aria-describedby={cityTokens.length ? 'contest-city-help' : undefined}
          onChange={event => setCity(event.target.value)} />
        <datalist id="contest-city-options">{cityOptions.map(item => <option key={item} value={item} />)}</datalist>
      </div>}
      <div>
        <label htmlFor="contest-year">Ano da prova</label>
        <select id="contest-year" value={year} onChange={event => {
          setYear(Number(event.target.value))
          if (!isContestSearch) setState('')
        }}>
          <option value={0}>Todos</option>
          {contestYears.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="contest-state">UF</label>
        <select id="contest-state" value={state} onChange={event => setState(event.target.value)}>
          <option value="">Todas</option>
          {states.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
      {isContestSearch && <div>
        <label htmlFor="contest-registration">Situação no cronograma</label>
        <select id="contest-registration" value={statusFilter} onChange={event => setStatusFilter(event.target.value as RegistrationStatus | '')}>
          <option value="">Todas</option>
          {Object.entries(registrationLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>}
    </div>
    {cityTokens.length > 0 && <p id="contest-city-help" className="study-note">O filtro usa o município cadastrado. Consulte o edital para confirmar onde será a prova.</p>}
    <div className={isContestSearch ? styles.contestResults : undefined}>
      <p role="status">{total === 1 ? '1 resultado encontrado' : `${total} resultados encontrados`}</p>
      {isContestSearch && <button type="button" className="study-secondary" onClick={clearFilters} disabled={!hasFilters}>Limpar filtros</button>}
    </div>
    {matches.length > 0 && <ul className={catalog.cards}>{matches.map(contest => <ContestDetails key={contest.id}
      contest={contest} status={registrationLabels[registrationStatus(contest, today)]}
      selected={contest.id === selectedContestId} onSelect={() => onSelectContest(contest)}
      onAgenda={() => onContestAgenda(contest)} onBook={() => onContestBook(contest)}
      onSimulation={() => onContestSimulation(contest)} />)}</ul>}
    {total === 0 && <p>Nenhum registro do catálogo corresponde à busca. Ajuste os filtros ou consulte o Diário Oficial.</p>}
    <a href="https://www.in.gov.br/consulta">Pesquisar mais editais no Diário Oficial da União</a>
  </>
}
