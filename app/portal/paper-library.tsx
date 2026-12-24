import { useState } from 'react'
import { ExternalLink, LibraryBig } from 'lucide-react'
import { publishedContests as contests, enemEditions, inepArchive } from '../../lib/exam-catalog'
import { enemArchive, manual, matrix, publishedPapers as papers, type Reference } from '../../lib/study-library'
import { internalContestNotice } from '../../lib/contest-documents'
import { StudyPdf } from './study-pdf'
import styles from './portal.module.css'
import shelf from './book.module.css'

const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export function DocumentLink({ file, title }: { file: Reference; title: string }) {
  if (file.external) return <a href={file.url} target="_blank" rel="noreferrer">{file.label} <ExternalLink size={14} aria-label="Abre em outra aba" /></a>
  return <StudyPdf title={title + ' · ' + file.label} source={file.url}>{file.label}</StudyPdf>
}

export function EnemFiles({ year }: { year: number }) {
  const edition = enemArchive.find(item => item.year === year)
  if (!edition) return null
  return <>
    <ul className={styles.list}>
      {edition.days.map(({day, paper, key}) => <li key={day}>
        <span>{day}º dia · Caderno azul</span>
        <div className={styles.actions}>
          <StudyPdf title={`Enem ${year} · Prova do ${day}º dia`} source={paper}>Ver prova</StudyPdf>
          <StudyPdf title={`Enem ${year} · Gabarito do ${day}º dia`} source={key}>Ver gabarito</StudyPdf>
        </div>
      </li>)}
    </ul>
    <DocumentLink title="Inep" file={edition.guide}/>
  </>
}

export default function PaperLibrary({ track, contestId }: { track?: 'enem' | 'concursos'; contestId?: string }) {
  const [year, setYear] = useState('')
  const [state, setState] = useState('')
  const [query, setQuery] = useState('')
  const forEnem = track === 'enem'
  if (contestId === 'tjsp2607') contestId = 'tjsp2503'
  const forContest = track === 'concursos'
  const focusedNotice = forContest ? internalContestNotice(contestId) : undefined
  const tokens = normalize(query).split(/\s+/).filter(Boolean)
  const match = (y: number, text: string) => (!year || String(y) === year)
    && tokens.every(t => normalize(text + ' ' + y).includes(t))
  const editions = forContest || state && state !== 'Nacional' ? [] :
    enemEditions.filter(e => match(e.year, 'Enem Inep redação cartilha ' + e.theme))
  const results = forEnem ? [] : papers.filter(p => {
    const org = p.contest && contests.find(c => c.id === p.contest)
    return (!focusedNotice || contestId === p.contest) && (!state || state === p.state) &&
      match(p.year, [p.title,p.state,p.board,org && org.organization,org && org.title].join(' '))
  }).sort((a,b) => Number(!!contestId && b.contest === contestId) - Number(!!contestId && a.contest === contestId))
  const years = [...new Set([...(forContest ? [] : enemEditions), ...(forEnem ? [] : papers)].map(p => p.year))].sort((a,b) => b-a)
  const total = results.length + editions.length
  return <div className={shelf.library}>
    <h3><LibraryBig size={22}/> Provas, gabaritos e guias</h3>
    <p>Seleção de arquivos oficiais. Confira o ano, a versão da prova e o cargo antes de corrigir.</p>
    <div className={styles.actions}>
      {!forContest && <DocumentLink title="Enem" file={matrix}/>}
      {!forEnem && !focusedNotice && <DocumentLink title="Presidência da República" file={manual}/>}
      {focusedNotice && <StudyPdf title="Edital do concurso" source={focusedNotice}>Ler edital do concurso</StudyPdf>}
    </div>
    <div className={styles.fields} role="search" aria-label="Filtros do acervo">
      <label>Prova, órgão, banca ou ano
        <input type="search" placeholder={forEnem ? 'Tema ou ano' : 'Ex. Assistente, FGV'} value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <label>Ano da prova
        <select value={year} onChange={e => setYear(e.target.value)}>
          <option value="">Todos</option>
          {years.map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      {!forEnem && <label>UF
        <select value={state} onChange={e => setState(e.target.value)}>
          <option value="">Todas</option>
          {[...new Set(papers.map(p => p.state))].sort().map(item => <option key={item}>{item}</option>)}
        </select>
      </label>}
    </div>
    <div className={styles.contestResults}>
      <span role="status">{total ? total + (total === 1 ? ' resultado' : ' resultados') : 'Nenhum arquivo com esses filtros.'}</span>
      {(year || state || query) && <button className="study-secondary" onClick={() => {setQuery('');setState('');setYear('')}}>Limpar filtros</button>}
    </div>
    {editions.map(e => <details key={e.year} className={shelf.edition}>
      <summary>Enem {e.year} · Provas e gabaritos</summary>
      <p>Redação · {e.theme}</p>
      <EnemFiles year={e.year}/>
      <p><a href={inepArchive + '/' + e.year} target="_blank" rel="noreferrer">Todas as versões desta edição no Inep</a></p>
    </details>)}
    {results.map(p => <div key={p.title + p.year} className={shelf.edition}>
      <small>{p.year} · {p.state} · {p.board}{contestId && (p.contest === contestId ? ' · Mesmo órgão' : ' · Outro órgão, para treino')}</small>
      <strong>{p.title}</strong>
      <div className={styles.actions}>
        {p.files.map(file => <DocumentLink key={file.url} title={p.title} file={file}/>)}
        {!internalContestNotice(p.contest) && <a href={p.archive} target="_blank" rel="noreferrer">{p.files.length ? 'Acervo da banca' : 'Provas e gabaritos na Vunesp'}</a>}
      </div>
    </div>)}
    {!forContest && <p><a href={inepArchive} target="_blank" rel="noreferrer">Consultar todas as edições do Enem no Inep</a></p>}
  </div>
}
