'use client'

import { useState } from 'react'
import { catalogChecked, contests, enemCalendar, enemEditions, enemParticipant, enemPdf, essayGuide, inepArchive } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import type { Track } from '../../lib/study'
import { studyDate } from '../../lib/study-plan'
import CatalogCard from './catalog-card'
import catalog from './catalog.module.css'
import styles from './portal.module.css'

const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'UTC' })
const formatDate = (iso: string) => date.format(new Date(iso))
const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const contestYears = [...new Set(contests.map(contest => Number(contest.exam.slice(0, 4))))].sort((a, b) => b - a)
export const contestViews = {
  listar: 'Listar concursos',
  pesquisar: 'Pesquisar concursos',
  cidade: 'Buscar por cidade',
  provas: 'Pesquisar provas',
} as const
export type ContestView = keyof typeof contestViews

function ContestDetails({ contest, selected, onSelect }: { contest: Contest; selected: boolean; onSelect: () => void }) {
  const today = studyDate()
  const [registrationStart, registrationEnd] = contest.registration
  const status = today < registrationStart ? 'Inscrições previstas'
    : today <= registrationEnd ? 'Inscrições abertas no cronograma'
    : today <= contest.exam ? 'Inscrições encerradas' : 'Data da prova já passou'

  return <CatalogCard title={contest.organization} subtitle={`${contest.title} · ${contest.state}`}
    status={selected ? 'Seu concurso' : status}
    facts={[
      { label: 'Prova prevista no edital', value: formatDate(contest.exam) },
      { label: 'Vagas', value: contest.vacancySummary },
      { label: 'Remuneração inicial', value: contest.paySummary },
    ]}>
    <dl className={styles.dates}>
      <div><dt>Situação no cronograma</dt><dd>{status}</dd></div>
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
    <button type="button" className="study-secondary" onClick={onSelect}>{selected ? 'Ver meu plano neste concurso' : 'Focar neste concurso'}</button>
    <div className={styles.links}>
      <a href={contest.official} target="_blank" rel="noreferrer">Edital e retificações</a>
      {contest.archive && <a href={contest.archive} target="_blank" rel="noreferrer">Provas e gabaritos na banca</a>}
    </div>
    {contest.apply && <details className={styles.exitNotice}>
      <summary>Consultar inscrição</summary>
      <p>Você vai sair da Trilha da Prova e abrir o site da banca {contest.board} em outra aba. Confira o cargo, o prazo e qualquer retificação antes de se inscrever.</p>
      <a href={contest.apply} target="_blank" rel="noreferrer">Continuar para {new URL(contest.apply).hostname}</a>
    </details>}
  </CatalogCard>
}

export default function Agenda({ track, view, selectedContestId, onSelectContest, onTrainEssay, onSeeCourses }: {
  track: Track
  view?: ContestView
  selectedContestId?: string
  onSelectContest: (contest: Contest) => void
  onTrainEssay: (theme: string) => void
  onSeeCourses: () => void
}) {
  const [year, setYear] = useState(view ? 0 : 2027)
  const [state, setState] = useState('')
  const [query, setQuery] = useState('')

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
          <a href={`${inepArchive}/2026`} target="_blank" rel="noreferrer">Provas e gabaritos de 2026</a>
        </div>
      </CatalogCard>
      <CatalogCard title="Enem 2027" subtitle="Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira" status="Aguardando cronograma"
        facts={[{ label: 'Inscrições e provas', value: 'Datas a confirmar pelo Inep' }]}>
        <p>O portal exibirá as datas da edição de 2027 assim que o cronograma oficial for publicado e conferido.</p>
        <div className={styles.links}>
          <a href={enemCalendar} target="_blank" rel="noreferrer">Acompanhar o cronograma no Inep</a>
          <a href={inepArchive} target="_blank" rel="noreferrer">Estudar com provas anteriores</a>
        </div>
      </CatalogCard>
    </ul>
    <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={onSeeCourses}>Ver cursos e notas de corte no Sisu</button>
    </div>
    <h3>Provas e redações anteriores</h3>
    <p><a href={essayGuide}>Cartilha do Inep com critérios e redações comentadas</a></p>
    <div className={styles.review}>
      {enemEditions.map(edition => <details key={edition.year} open={edition.year === enemEditions[0].year ? true : undefined}>
        <summary>Enem {edition.year} · Aplicação regular</summary>
        <p><strong>Tema da redação</strong><br />{edition.theme}</p>
        <ul className={styles.list}>
          {([1, 2] as const).map(day => <li key={day}>
            <span>{day}º dia · Caderno azul</span>
            <div className={styles.links}>
              <a href={enemPdf(edition.year, day, 'PV')} target="_blank" rel="noreferrer">Prova em PDF</a>
              <a href={enemPdf(edition.year, day, 'GB')} target="_blank" rel="noreferrer">Gabarito em PDF</a>
            </div>
          </li>)}
        </ul>
        <div className={styles.actions}>
          <button className="study-secondary" onClick={() => onTrainEssay(edition.theme)}>Treinar este tema</button>
          <a href={`${inepArchive}/${edition.year}`}>Todas as versões desta edição</a>
        </div>
      </details>)}
    </div>
    <a href={inepArchive}>Ver o acervo completo do Inep</a>
  </>

  const byYear = contests.filter(contest => (!year || Number(contest.exam.slice(0, 4)) === year)
    && (view !== 'provas' || contest.archive)
    && (view !== 'cidade' || contest.city))
  const states = [...new Set(byYear.map(contest => contest.state))].sort()
  const tokens = normalize(query.trim()).split(/\s+/).filter(Boolean)
  const matches = byYear.filter(contest => {
    if (state && contest.state !== state) return false
    const roles = contest.roles?.join(' ') ?? contest.title
    const searchable = view === 'cidade' ? contest.city ?? ''
      : `${contest.organization} ${contest.title} ${contest.positions} ${contest.board} ${contest.notice} ${roles} ${contest.city ?? ''} ${contest.state} ${contest.exam.slice(0, 4)}`
    return tokens.every(token => normalize(searchable).includes(token))
  }).sort((a, b) => a.exam.localeCompare(b.exam))
  const editions = view === 'provas' && !state
    ? enemEditions.filter(item => (!year || item.year === year) && tokens.every(token => normalize(`enem inep ${item.year} ${item.theme}`).includes(token)))
    : []
  const total = matches.length + editions.length
  const searchLabel = view === 'cidade' ? 'Nome da cidade'
    : view === 'provas' ? 'Prova, órgão, banca ou ano' : 'Pesquisar órgão, cargo ou banca'

  return <>
    <h2 id="study-heading">{view ? contestViews[view] : 'Agenda de concursos'}</h2>
    <p className="study-note">Seleção de editais oficiais conferida em {catalogChecked}. As datas seguem os cronogramas publicados e podem mudar por retificação.</p>
    {view === 'cidade' && <p>Este filtro considera o município cadastrado no concurso. Consulte o edital para confirmar onde será a prova.</p>}
    <div className={styles.fields}>
      <div>
        <label htmlFor="contest-search">{searchLabel}</label>
        <input id="contest-search" type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      <div>
        <label htmlFor="contest-year">Ano da prova</label>
        <select id="contest-year" value={year} onChange={event => { setYear(Number(event.target.value)); setState('') }}>
          <option value={0}>Todos</option>
          {(view === 'provas' ? [...new Set([...contestYears, ...enemEditions.map(item => item.year)])].sort((a, b) => b - a) : contestYears).map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="contest-state">UF</label>
        <select id="contest-state" value={state} onChange={event => setState(event.target.value)}>
          <option value="">Todas</option>
          {states.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
    </div>
    <p role="status">{total === 1 ? '1 resultado encontrado' : `${total} resultados encontrados`}</p>
    {view === 'provas' && total > 0 && <ul className={styles.list}>
      {editions.map(item => <li key={item.year}><strong>Enem {item.year}</strong> · <a href={`${inepArchive}/${item.year}`}>Provas e gabaritos no Inep</a></li>)}
      {matches.map(item => <li key={item.id}><strong>{item.organization} · {item.exam.slice(0, 4)}</strong><p>{item.title}</p><a href={item.archive}>Provas e gabaritos na banca {item.board}</a></li>)}
    </ul>}
    {view !== 'provas' && matches.length > 0 && <ul className={catalog.cards}>{matches.map(contest => <ContestDetails key={contest.id}
      contest={contest} selected={contest.id === selectedContestId} onSelect={() => onSelectContest(contest)} />)}</ul>}
    {total === 0 && <p>Nenhum registro do catálogo corresponde aos filtros. Tente outro termo, ano ou UF.</p>}
    {view === 'provas' && <p><a href={inepArchive}>Consultar todas as edições do Enem no Inep</a></p>}
    <a href="https://www.in.gov.br/consulta">Pesquisar mais editais no Diário Oficial da União</a>
  </>
}
