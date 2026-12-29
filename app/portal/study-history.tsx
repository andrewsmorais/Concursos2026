import { useState } from 'react'
import { contests } from '../../lib/exam-catalog'
import { attemptItems, formatNumber, attemptLabel, hasAutomaticScore } from '../../lib/study'
import { formatPlanDate, studyDate, studyDuration } from '../../lib/study-plan'
import { lessons } from '../../lib/visual-lessons'
import type { Study } from './portal'
import { NotebookText } from './notebook'
import styles from './portal.module.css'

export default function StudyHistory({ study }: { study: Study }) {
  const [type, setType] = useState('')
  const [date, setDate] = useState('')
  const [scope, setScope] = useState('')
  const rows: { date: string; scope: string; type: string; title: string; detail: React.ReactNode }[] = []
  const name = (key: string) => key === 'enem' ? 'Enem' : key === 'concurso:tjsp2503' ? 'TJSP · Escrevente' : key === 'pessoal' ? 'Pessoal' : contests.find(item => 'concurso:' + item.id === key)?.organization ?? 'Concursos'
  for (const exam of study.history) {
    const scored = hasAutomaticScore(exam)
    rows.push({ date: studyDate(exam.finished), scope: exam.contestId ? 'concurso:' + exam.contestId : exam.track,
      type: 'Simulado', title: attemptLabel(exam) + ' · ' + (scored ? exam.correct + ' de ' + exam.count + ' acertos' : 'Revisão guiada'),
      detail: <ol>{attemptItems(exam).map(q => <li key={q.id}>{q.prompt}
        <p>Sua resposta · {exam.answers[q.id]?.result || exam.answers[q.id]?.reasoning || '—'} {exam.answers[q.id]?.result && exam.answers[q.id]?.reasoning}</p>
        <p>{scored ? 'Gabarito' : 'Resposta de referência'} · {formatNumber(q.result)}. {q.explanation}</p></li>)}</ol> })
  }
  for (const essay of study.essays) {
    const key = essay.key.split(':')
    rows.push({ date: studyDate(essay.id), scope: key.slice(0,key[0] === 'concurso' ? 2 : 1).join(':'),
      type: 'Redação', title: essay.theme, detail: <>
        <p className="feedback-text">{essay.text}</p>
        {Object.entries(essay.feedback ?? {}).map(([provider, text]) => <p className="feedback-text" key={provider}><strong>{provider}</strong> {text}</p>)}
      </> })
  }
  for (const [key, entries] of Object.entries(study.studyLog)) {
    for (const entry of entries.filter(e => !/^(simulado|redacao):/.test(e.id))) {
      if (entry.id.startsWith('apostila:')) {
        const chapter = entry.id.slice('apostila:'.length)
        if (lessons[chapter] && study.reads?.[key]?.[chapter] !== undefined) continue
      }
      rows.push({ date: entry.date, scope: key, type: 'Agenda', title: entry.subject || entry.kind,
        detail: entry.count + ' × ' + entry.kind + ' · ' + studyDuration(entry.minutes) })
    }
  }
  for (const [key, plan] of Object.entries(study.plans)) {
    for (const day of new Set([...Object.keys(plan.completed), ...Object.keys(plan.blocks ?? {})])) {
      const done = plan.blocks?.[day]?.filter(b => b.done) ?? []
      const minutes = plan.completed[day] ?? done.reduce((sum,b) => sum + b.minutes, 0)
      if (minutes) rows.push({ date: day, scope: key, type: 'Plano', title: studyDuration(minutes),
        detail: done.map(b => b.title + ' · ' + studyDuration(b.minutes)).join(' / ') || 'Sessão concluída' })
    }
  }
  for (const [key, reads] of Object.entries(study.reads ?? {})) {
    for (const [id, time] of Object.entries(reads)) if (lessons[id]) rows.push({
      date: studyDate(time), scope: key, type: 'Apostila', title: lessons[id].title, detail: lessons[id].tip,
    })
  }
  for (const note of study.notes ?? []) rows.push({
    date: studyDate(note.updated), scope: note.anchor?.scope ?? note.scope ?? 'pessoal', type: 'Notas', title: note.title || 'Sem título',
    detail: <>{note.anchor && <blockquote>{note.anchor.quote}</blockquote>}<NotebookText blocks={note.blocks}/></>,
  })
  const visible = rows.filter(r => (!type || type === r.type) && (!date || date === r.date) && (!scope || scope === r.scope))
    .sort((a,b) => b.date.localeCompare(a.date))
  return <>
    <h3>Consultar histórico</h3>
    <div className={styles.fields}>
      <div><label htmlFor="log-kind">Atividade</label><select id="log-kind" value={type} onChange={e => setType(e.target.value)}>
        <option value="">Todas</option>{['Simulado','Redação','Apostila','Notas','Agenda','Plano'].map(item => <option key={item}>{item}</option>)}</select></div>
      <div><label htmlFor="log-scope">Preparação</label><select id="log-scope" value={scope} onChange={e => setScope(e.target.value)}>
        <option value="">Todas</option>{[...new Set(rows.map(r => r.scope))].map(item => <option key={item} value={item}>{name(item)}</option>)}</select></div>
      <div><label htmlFor="log-day">Data</label><input type="date" id="log-day" value={date} onChange={e => setDate(e.target.value)}/></div>
    </div>
    <p role="status">{visible.length ? visible.length + ' atividade(s)' : 'Nenhuma atividade encontrada.'}</p>
    <div className={styles.review}>{visible.map((row,i) => <details key={[row.scope,row.type,row.date,i].join('-')}>
      <summary>{formatPlanDate(row.date)} · {name(row.scope)} · {row.type} · {row.title}</summary>
      {row.detail}
    </details>)}</div>
  </>
}
