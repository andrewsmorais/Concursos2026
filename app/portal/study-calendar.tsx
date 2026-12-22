import { useState } from 'react'
import type { Contest } from '../../lib/exam-catalog'
import { dayBlocks, updateDay, cycleSubjects, goalMet, recordedMinutes, calendarWeek, daysBetween, formatPlanDate, studyDate, studyDuration, studyWeek } from '../../lib/study-plan'
import type { StudyLogEntry, StudyPlan } from '../../lib/study-plan'
import styles from './portal.module.css'

const kinds = { estudo: 'Estudo', simulado: 'Simulado', redacao: 'Redação' }
const studyDays = Object.keys(kinds) as StudyLogEntry['kind'][]

export default function StudyCalendar({ plan, groups, onSave, contest, entries, onAdd, onRemove, onPlan, onOfficial, onMaterials, onPractice, onWriting }: {
  groups: ReturnType<typeof cycleSubjects>
  onSave: (plan:StudyPlan)=>void
  plan?: StudyPlan
  contest?: Contest
  entries: StudyLogEntry[]
  onAdd: (entry: StudyLogEntry) => void
  onRemove: (id: string) => void
  onPlan: () => void
  onOfficial: () => void
  onMaterials: () => void
  onPractice: () => void
  onWriting: () => void
}) {
  const today = studyDate()
  const [date, setDate] = useState(today)
  const [weekOf, setWeekOf] = useState(today)
  const [kind, setKind] = useState<StudyLogEntry['kind']>('estudo')
  const [message, setMessage] = useState('')
  const week = calendarWeek(weekOf)
  const scheduled = plan ? studyWeek(plan, weekOf, contest?.exam) : []
  const visible = entries.filter(entry => entry.date >= week[0].date && entry.date <= week[6].date)
  const daily = week.map(day => {
    const logs = visible.filter(item => item.date === day.date)
    const blocks = plan && scheduled.some(item=>item.date===day.date) ? dayBlocks(plan,day.date,groups) : []
    const minutes = recordedMinutes(day.date, plan, logs)
    return { ...day, logs, blocks, minutes, scheduled: scheduled.some(item => item.date === day.date),
      complete: goalMet(day.date,plan,logs) }
  })
  const sessions = daily.filter(item => item.scheduled && item.complete).length
  const minutes = daily.reduce((total, item) => total + item.minutes, 0)
  const total = (activity: StudyLogEntry['kind']) => visible.reduce((sum, entry) => sum + (entry.kind === activity ? entry.count : 0), 0)
  const countdown = contest ? daysBetween(today, contest.exam) : undefined
  const shiftWeek = (days: number) => {
    const firstDay = new Date(week[0].date)
    firstDay.setUTCDate(firstDay.getUTCDate() + days)
    setWeekOf(firstDay.toISOString().slice(0, 10))
  }

  return <>
    <h2 id="study-heading" tabIndex={-1}>Agenda da semana</h2>
    <div className={styles.actions}>
      {plan ? <p>Plano iniciado em <time dateTime={plan.startsOn}>{formatPlanDate(plan.startsOn)}</time></p>
        : <button type="button" className="study-secondary" onClick={onPlan}>Montar meu plano</button>}
      <button type="button" className="study-secondary" onClick={onOfficial}>{contest ? 'Ver concurso e edital' : 'Ver calendário de provas'}</button>
    </div>
    {contest && <p><strong>{contest.organization}</strong> · Edital {contest.notice} · Prova em <time dateTime={contest.exam}>{formatPlanDate(contest.exam)}</time>
      {countdown !== undefined && countdown >= 0 && (countdown === 0 ? ' · Hoje' : ` · Faltam ${countdown} ${countdown === 1 ? 'dia' : 'dias'}`)}</p>}
    {contest && <p className="study-note">Inscrições de {formatPlanDate(contest.registration[0])} a {formatPlanDate(contest.registration[1])}.</p>}
    <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={() => shiftWeek(-7)}>Semana anterior</button>
      <button type="button" className="study-secondary" onClick={() => setWeekOf(today)}>Esta semana</button>
      <button type="button" className="study-secondary" onClick={() => shiftWeek(7)}>Próxima semana</button>
    </div>
    <p className="study-note">{formatPlanDate(week[0].date)} a {formatPlanDate(week[6].date)}</p>
    <dl className={styles.agendaTotals}>
      <div><dt>Sessões do plano</dt><dd>{scheduled.length ? `${sessions} de ${scheduled.length}` : '—'}</dd></div>
      <div><dt>Tempo estudado</dt><dd>{studyDuration(minutes)}</dd></div>
      <div><dt>Simulados</dt><dd>{total('simulado')}</dd></div>
      <div><dt>Redações</dt><dd>{total('redacao')}</dd></div>
    </dl>
    <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={onMaterials}>Abrir apostila</button>
      <button type="button" className="study-secondary" onClick={onPractice}>Abrir simulados</button>
      <button type="button" className="study-secondary" onClick={onWriting}>Abrir redação</button>
    </div>
    <p className="study-note">A agenda registra automaticamente simulados e redações finalizados e capítulos marcados como estudados. Use o cronômetro do simulado ou registre o tempo de estudo abaixo.</p>
    <details><summary>Registrar outro estudo</summary>
    <p className="study-note">Se você marcar os blocos do plano e também registrar atividades, contamos o maior dos dois totais do dia para evitar duplicação.</p>
    <form className={styles.plannerForm} onSubmit={event => {
      event.preventDefault()
      const form = event.currentTarget
      const data = new FormData(form)
      const duration = Number(data.get('minutes'))
      const count = kind === 'estudo' ? 1 : Number(data.get('count'))
      if (!date || date > today || (kind === 'estudo' && duration <= 0) || !Number.isInteger(count) || count < 1) return
      onAdd({ id: `manual:${crypto.randomUUID()}`, date, kind, count, minutes: duration, subject: String(data.get('subject') ?? '').trim() })
      setWeekOf(date)
      form.reset()
      setMessage('Atividade registrada na agenda.')
    }}>
      <div className={styles.fields}>
        <div><label htmlFor="entry-date">Dia do estudo</label><input required id="entry-date" type="date" value={date} max={today}
          onChange={event => setDate(event.target.value)} /></div>
        <div><label htmlFor="entry-kind">Atividade</label><select id="entry-kind" value={kind}
          onChange={event => { setKind(event.target.value as StudyLogEntry['kind']); setMessage('') }}>
          {studyDays.map(value => <option key={value} value={value}>{kinds[value]}</option>)}
        </select></div>
        {kind !== 'estudo' && <div><label htmlFor="entry-count">Quantidade</label>
          <input type="number" id="entry-count" name="count" required min={1} max={100} defaultValue={1} /></div>}
        <div><label htmlFor="entry-duration">Tempo em minutos</label>
          <input type="number" id="entry-duration" name="minutes" min={kind === 'estudo' ? 1 : 0} max={1440} required={kind === 'estudo'} /></div>
      </div>
      <label htmlFor="entry-subject">O que você estudou?</label>
      <input id="entry-subject" name="subject" maxLength={160} placeholder="Ex.: Interpretação de gráficos" />
      <button type="submit">Registrar na agenda</button>
      {message && <p role="status">{message}</p>}
    </form></details>
    <h3>Atividades da semana</h3>
    <ul className={styles.list}>{daily.map(day => <li key={day.date}>
      <div className={styles.agendaDay}>
        <strong>{day.label}, <time dateTime={day.date}>{formatPlanDate(day.date)}</time></strong>
        {day.scheduled && <span className={day.complete ? styles.correctMark : 'study-note'}>
          {day.complete ? 'Sessão cumprida' : `Meta de ${studyDuration(plan?.minutes ?? 0)}`}
        </span>}
        <span>{studyDuration(day.minutes)}</span>
          {plan && day.blocks.map((block,i)=><label key={i} className={styles.dayBlock}>
            <input type="checkbox" checked={block.done} disabled={day.date>today}
              onChange={()=>onSave(updateDay(plan,day.date,day.blocks.map((b,j)=>j===i?{...b,done:!b.done}:b)))}/>
            {block.title} · {studyDuration(block.minutes)}
          </label>)}
      </div>
      <ul className={styles.agendaLog}>
        {day.logs.map(entry => <li key={entry.id}>
          <span>{entry.kind === 'estudo' ? kinds.estudo : `${entry.count} ${entry.kind === 'simulado'
            ? entry.count === 1 ? 'simulado' : 'simulados' : entry.count === 1 ? 'redação' : 'redações'}`}
          {entry.subject && ` · ${entry.subject}`}{entry.minutes > 0 && ` · ${studyDuration(entry.minutes)}`}</span>
          <button type="button" className="study-secondary" aria-label={`Remover registro de ${entry.subject || kinds[entry.kind]}`} onClick={() => onRemove(entry.id)}>Remover</button>
        </li>)}
      </ul>
    </li>)}</ul>
  </>
}
