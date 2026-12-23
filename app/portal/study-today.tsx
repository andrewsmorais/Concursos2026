import { useState } from 'react'
import { ArrowRight, CalendarDays, RotateCcw } from 'lucide-react'
import { recordedMinutes, goalMet, cycleSubjects, dayBlocks, daysBetween, formatPlanDate, studyDate, studyDuration, studyWeek, updateDay } from '../../lib/study-plan'
import type { StudyLogEntry, StudyPlan, StudyProfile, Syllabus, TopicPerformance } from '../../lib/study-plan'
import { topicLabels as topics, type PerformanceTopic as Topic, type Track } from '../../lib/study'
import styles from './today.module.css'

export function Lumi() {
  return <svg width="66" height="70" viewBox="0 0 76 80" aria-hidden="true">
    <path d="M10 23 7 6l19 9a38 38 0 0 1 24 0l19-9-3 17q7 8 5 25c-3 35-64 35-66 0Q3 33 10 23Z" fill="#4b54ed"/>
    <path d="M14 59q23-33 48 0c-9 17-39 17-48 0Z" fill="#b9c5ff"/>
    {[25,51].map(cx => <g key={cx}><circle cx={cx} cy="34" r="15" fill="#fff"/><circle cx={cx} cy="35" r="8" fill="#141742"/><circle cx={cx + 2} cy="32" r="3" fill="#fff"/></g>)}
    <path d="M32 44 38 51 44 44 38 41Z" fill="#ffb12d"/>
    <path d="m13 51 25 7 25-7v18l-25 7-25-7Z" fill="#ffc458" stroke="#24275f" strokeWidth="2.4" strokeLinejoin="round"/>
    <path d="M38 58v17" stroke="#24275f" strokeWidth="2"/>
  </svg>
}

export default function StudyToday({ entries, track, plan, syllabus, exam, focus, profile, enabled, stats, ongoing, due, onPlan, onSave, onPractice, onReview, onMaterials }: {
  entries: StudyLogEntry[]
  track: Track; plan?: StudyPlan; syllabus?: Syllabus; exam?: string; focus: string; profile?: StudyProfile
  enabled: boolean; stats: TopicPerformance[]; ongoing: boolean; due: number
  onPlan?: () => void; onSave: (plan: StudyPlan) => void; onPractice: (topic: Topic) => void
  onReview: () => void; onMaterials: () => void
}) {
  const [details, setDetails] = useState(false)
  const today = studyDate()
  const scheduled = plan && studyWeek(plan, today, exam).some(s => s.date === today)
  const blocks = plan && scheduled ? dayBlocks(plan, today, cycleSubjects(track, syllabus, profile)) : []
  const logged = recordedMinutes(today,plan,entries)
  const todayGoal = blocks.reduce((n,block)=>n+block.minutes,0)
  const days = exam ? daysBetween(today,exam) : undefined
  const weak = stats.find(row => row.correct < row.answered)
  const next = ongoing ? ['Retomar simulado',() => onPractice('misto')] as const
    : due ? ['Revisar questões pendentes',onReview] as const
    : !plan && onPlan ? ['Montar meu plano',onPlan] as const
    : ['Continuar na apostila',onMaterials] as const
  return <>
    <section className={styles.focus} aria-labelledby="study-heading">
      <div>
        <h2 id="study-heading">Minha rotina</h2>
        <p className={styles.focusName}>{focus}</p>
        <p>{exam ? <><time dateTime={exam}>{formatPlanDate(exam)}</time>{days === 0 ? ' · Prova hoje' : days && days > 0 ? ` · Faltam ${days} dias` : ''}</>
          : track === 'enem' ? 'Próxima data no calendário do Enem' : 'Escolha um concurso para acompanhar a data da prova'}</p>
      </div>
      <div className={styles.next}>
        {todayGoal > 0 ? <><strong>Meta de hoje</strong><progress aria-label="Meta de hoje" value={Math.min(logged,todayGoal)} max={todayGoal}/>
          <span>{studyDuration(logged)} de {studyDuration(todayGoal)}</span></> : null}
        <button onClick={next[1]}>{next[0]} <ArrowRight size={16} aria-hidden="true"/></button>
      </div>
    </section>
    <div className={styles.today}>
    <div className={styles.schedule}>
      <div className={styles.row}><strong><CalendarDays size={18}/>Hoje · {formatPlanDate(today)}</strong>
        {onPlan && <button className="study-secondary" onClick={onPlan}>{plan ? 'Ver plano' : 'Criar plano'}</button>}
      </div>
      {plan && blocks.length > 0 ? <>
        <p>{syllabus?.role || 'Ciclo de estudo'}</p>
        {blocks.map((block, index) => <label key={index} className={styles.block}>
          <input type="checkbox" checked={block.done} onChange={() => onSave(updateDay(plan, today,
            blocks.map((b, i) => i === index ? { ...b, done: !b.done } : b)))} />
          <span>{block.title}</span><small>{studyDuration(block.minutes)}</small>
        </label>)}
        {goalMet(today,plan,entries) && <p role="status">Meta de hoje cumprida. Tempo registrado na agenda.</p>}
      </> : <p>{!plan ? 'Escolha seus dias e horários para receber a sequência de hoje.' : exam && today >= exam ? 'O ciclo chegou à data da prova.' : 'Hoje é um dia livre no seu plano.'}</p>}
      {exam && !syllabus?.topics && <p>Este ciclo é geral. <button className="study-secondary" onClick={onMaterials}>Incluir assuntos do edital</button></p>}
      <button className="study-secondary" onClick={onReview}><RotateCcw size={15}/> {due ? due + ' para revisar agora' : 'Ver caderno de erros'}</button>
    </div>
    {enabled && <aside className={styles.tutor}>
      <div className={styles.row}><Lumi/><strong>Lumi<br/><small>Tutora de estudos</small></strong></div>
      <p>{weak ? <>Comece por <strong>{topics[weak.topic]}</strong>. Você acertou {weak.correct} de {weak.answered} questões nessa disciplina. {weak.answered < 5 ? 'A amostra ainda é pequena.' : 'Refaça os erros antes de um novo treino.'}</> :
        stats.length ? 'Você acertou todas as questões recentes. Que tal misturar as matérias?' : 'Faça um treino misto para descobrir o que merece mais atenção.'}</p>
      <button onClick={() => onPractice(weak?.topic ?? 'misto')}>{ongoing ? 'Retomar simulado' : 'Praticar ' + (weak ? topics[weak.topic] : 'várias matérias')}</button>
      <button className="study-secondary" aria-expanded={details} onClick={() => setDetails(!details)}>Como escolheu?</button>
      {details && <div><p>Comparo o percentual de acertos por disciplina nos últimos 12 simulados desta preparação, inclusive nos mistos.</p>
        {stats.map(row => <p key={row.topic}>{topics[row.topic]} · {row.correct}/{row.answered}</p>)}</div>}
    </aside>}
    </div>
  </>
}
