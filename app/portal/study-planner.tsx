import { useState } from 'react'
import type { Contest } from '../../lib/exam-catalog'
import { topics } from '../../lib/study'
import {
  daysBetween, formatPlanDate, planDurations, sessionIndex, studyDate, studyDuration, studyWeek, summarizeResults, syllabusTopics, weekDays,
} from '../../lib/study-plan'
import type { StudyPlan, Syllabus } from '../../lib/study-plan'
import Feedback from './feedback'
import type { StudyResult } from './progress'
import styles from './portal.module.css'

const habit = [
  'Revise a teoria e resolva questões sobre o assunto prioritário.',
  'Faça um simulado curto e anote por que cada erro aconteceu.',
  'Refaça questões com erro e compare seu raciocínio com a resolução.',
]

export default function StudyPlanner({ plan, contest, syllabus, results, savedContests, provider, onSave, onSelect, onSimulate, onAgenda, onGeneral, onMaterials }: {
  plan?: StudyPlan
  contest?: Contest
  syllabus?: Syllabus
  results: StudyResult[]
  savedContests: Contest[]
  provider: boolean
  onSave: (plan: StudyPlan) => void
  onSelect: (contest: Contest) => void
  onSimulate: () => void
  onAgenda: () => void
  onGeneral: () => void
  onMaterials: () => void
}) {
  const [days, setDays] = useState(plan?.days ?? [1, 3, 5])
  const [minutes, setMinutes] = useState(plan?.minutes ?? 120)
  const [saved, setSaved] = useState(false)
  const today = studyDate()
  const remaining = contest ? daysBetween(today, contest.exam) : undefined
  const sessions = plan ? studyWeek(plan, today, contest?.exam) : []
  const done = sessions.filter(session => plan && Object.hasOwn(plan.completed, session.date)).length
  const performance = summarizeResults(results.slice(0, 12))
  const priority = performance.find(item => item.correct < item.answered)
  const examTopics = syllabusTopics(syllabus)
  const allocated = plan ? sessions.reduce((total, { date }) => total + (plan.completed[date] ?? plan.minutes), 0) : 0
  const totalLogged = plan ? Object.values(plan.completed).reduce((total, minutes) => total + minutes, 0) : 0

  return <>
    <h2 id="study-heading">Plano de estudo</h2>
    {contest && <p><strong>{contest.organization}</strong> · {syllabus?.role && <>{syllabus.role} · </>}{contest.notice} · Prova no cronograma em {formatPlanDate(contest.exam)}</p>}
    {savedContests.length > 0 && <div className={styles.actions} aria-label="Concursos acompanhados">
      {savedContests.map(item => <button key={item.id} type="button" className="study-secondary" aria-pressed={item.id === contest?.id}
        onClick={() => onSelect(item)}>{item.organization}</button>)}
      <button type="button" className="study-secondary" onClick={onAgenda}>Consultar agenda</button>
      {contest && <button type="button" className="study-secondary" onClick={onGeneral}>Estudo geral de concursos</button>}
    </div>}
    {remaining !== undefined && remaining <= 0 ? <p>A rotina deste concurso foi encerrada na data da prova. Você ainda pode consultar seu histórico.</p> : <form className={styles.plannerForm}
      onSubmit={event => {
        event.preventDefault()
        if (!days.length) return
        onSave({ days, minutes, startsOn: plan?.startsOn ?? today, completed: plan?.completed ?? {} })
        setSaved(true)
      }}>
      <fieldset className={styles.planDays}>
        <legend>Em quais dias você pode estudar?</legend>
        {weekDays.map(([index, label]) => <label key={index}>
          <input type="checkbox" checked={days.includes(index)} onChange={() => {
            setDays(current => current.includes(index) ? current.filter(day => day !== index) : [...current, index])
            setSaved(false)
          }} />
          {label}
        </label>)}
      </fieldset>
      <label htmlFor="daily-study-time">Quanto tempo por dia?</label>
      <select id="daily-study-time" value={minutes} onChange={event => { setMinutes(Number(event.target.value)); setSaved(false) }}>
        {planDurations.map(value => <option key={value} value={value}>{studyDuration(value)}</option>)}
      </select>
      <p>{days.length} {days.length === 1 ? 'dia' : 'dias'} por semana · {studyDuration(days.length * minutes)}</p>
      <button type="submit" disabled={days.length === 0}>{plan ? 'Atualizar plano' : 'Criar meu plano'}</button>
      {saved && <p role="status">Plano guardado neste navegador.</p>}
    </form>}
    {plan && <>
      <h3>Progresso desta semana</h3>
      <p>{done} de {sessions.length} sessões concluídas · {studyDuration(allocated)} na semana · {studyDuration(totalLogged)} registradas desde o início</p>
      {sessions.length > 0 && <progress aria-label="Sessões concluídas nesta semana" value={done} max={sessions.length} />}
      {sessions.length === 0 && <p>Nenhuma sessão prevista nesta semana.</p>}
      <ul className={styles.list}>
        {sessions.map(({ date, label }) => {
          const complete = Object.hasOwn(plan.completed, date)
          const index = sessionIndex(plan, date)
          return <li className={styles.historyRow} key={date}>
            <div>
              <strong>{label}, {formatPlanDate(date)}</strong>
              {examTopics.length > 0 && <div>{examTopics[index % examTopics.length]}</div>}
              <div>{studyDuration(plan.completed[date] ?? plan.minutes)} · {habit[index % habit.length]}</div>
            </div>
            <button type="button" className="study-secondary" disabled={date > today} aria-pressed={complete}
              aria-label={`${complete ? 'Desmarcar' : 'Concluir'} sessão de ${label}, ${formatPlanDate(date)}`}
              onClick={() => {
                const completed = { ...plan.completed }
                if (complete) delete completed[date]
                else completed[date] = plan.minutes
                onSave({ ...plan, completed })
              }}>{complete ? 'Concluída' : date > today ? 'Agendada' : 'Marcar como concluída'}</button>
          </li>
        })}
      </ul>
    </>}
    <h3>O que priorizar</h3>
    {contest && <p><button className="study-secondary" onClick={onMaterials}>
      {examTopics.length ? 'Revisar assuntos do edital' : 'Adicionar assuntos do edital'}
    </button></p>}
    {!performance.length && <p>Conclua um simulado para identificar quais assuntos precisam de mais treino.</p>}
    {priority && <p>Comece por <strong>{topics[priority.topic]}</strong>. O histórico recente registra {priority.answered - priority.correct} respostas divergentes em {priority.answered} questões respondidas nesse tema.</p>}
    {performance.length > 0 && !priority && <p>Os resultados recentes estão corretos nos temas praticados. Treine com outros assuntos do edital e compare seu desempenho.</p>}
    {performance.length > 0 && <ul>
      {performance.map(item => <li key={item.topic}>{topics[item.topic]} · {item.correct} de {item.answered} corretas em {item.attempts} {item.attempts === 1 ? 'simulado' : 'simulados'}</li>)}
    </ul>}
    {contest && <p className="study-note">As sugestões usam os temas disponíveis no banco atual. Confira as demais matérias e o peso de cada etapa no <a href={contest.official}>edital do concurso</a>.</p>}
    <button className="study-secondary" onClick={onSimulate}>Abrir simulados</button>
    {provider && performance.length > 0 && <Feedback label="NVIDIA" dataOnly
      key={JSON.stringify([contest?.id, performance, plan?.days, plan?.minutes])}
      payload={{ kind: 'plan', performance, contestId: contest?.id, days: plan?.days.length, minutes: plan?.minutes }} />}
  </>
}
