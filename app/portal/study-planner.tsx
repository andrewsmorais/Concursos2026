import { useState } from 'react'
import { publishedContests } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import { topicLabels as topics } from '../../lib/study'
import type { Topic, Track } from '../../lib/study'
import {
  daysBetween, formatPlanDate, studyDate, studySubjects,
} from '../../lib/study-plan'
import type { StudyAvailability, StudyPlan, StudyProfile, Syllabus } from '../../lib/study-plan'
import Feedback from './feedback'
import type { TopicPerformance } from '../../lib/study-plan'
import StudyAvailabilityFields from './study-availability'
import StudySetup from './study-setup'
import type { ProfileChoice } from './study-setup'
import styles from './portal.module.css'

export default function StudyPlanner({ track, plan, contest, syllabus, profile, performance, savedContests, provider, onSaveSetup, onSelect, onSimulate, onAgenda, onGeneral, onMaterials }: {
  track: Track
  plan?: StudyPlan
  contest?: Contest
  syllabus?: Syllabus
  profile?: StudyProfile
  performance: TopicPerformance[]
  savedContests: Contest[]
  provider: boolean
  onSaveSetup: (setup: ProfileChoice) => boolean
  onSelect: (contest: Contest) => void
  onSimulate: (topic?: Topic) => void
  onAgenda: () => void
  onGeneral: () => void
  onMaterials: () => void
}) {
  const [availability, setAvailability] = useState<StudyAvailability>(plan ?? { days: [], minutes: 120 })
  const [choice, setChoice] = useState<Omit<ProfileChoice, 'availability'>>({
    track, contestId: contest?.id, profile: profile ?? { strengths: '', priorities: '' },
  })
  const [saved, setSaved] = useState(false)
  const today = studyDate()
  const remaining = contest ? daysBetween(today, contest.exam) : undefined
  const target = publishedContests.find(item => choice.track === 'concursos' && choice.contestId === item.id)
  const targetPassed = Boolean(target && target.exam <= today)
  const priority = performance.find(item => item.correct < item.answered)
  const examTopics = studySubjects(syllabus?.topics)
  const priorities = studySubjects(profile?.priorities)
  const strengths = studySubjects(profile?.strengths)

  return <>
    <h2 id="study-heading" tabIndex={-1}>Plano de estudo</h2>
    {contest && <p><strong>{contest.organization}</strong> · {syllabus?.role && <>{syllabus.role} · </>}{contest.notice} · Prova no cronograma em {formatPlanDate(contest.exam)}</p>}
    {syllabus?.source === 'catalog' && <p className="study-note">Ciclo baseado no resumo do edital para esse cargo. Confira o programa completo e ajuste os assuntos na apostila.</p>}
    {savedContests.length > 0 && <div className={styles.actions} aria-label="Concursos acompanhados">
      {savedContests.map(item => <button key={item.id} type="button" className="study-secondary" aria-pressed={item.id === contest?.id}
        onClick={() => onSelect(item)}>{item.organization}</button>)}
      <button type="button" className="study-secondary" onClick={onAgenda}>Pesquisar concursos</button>
      {contest && <button type="button" className="study-secondary" onClick={onGeneral}>Estudo geral de concursos</button>}
    </div>}
    {remaining !== undefined && remaining <= 0 && <p>A rotina deste concurso foi encerrada na data da prova. Você ainda pode consultar seu histórico ou escolher outra prova.</p>}
    <form className={styles.plannerForm}
      onSubmit={event => {
        event.preventDefault()
        if (!availability.days.length || targetPassed) return
        const { priorities, strengths, studySupport } = choice.profile
        setSaved(onSaveSetup({ ...choice, profile: { priorities: priorities.trim(), strengths: strengths.trim(), studySupport }, availability }))
      }}>
      <StudySetup choice={choice} initialContestId={contest?.id} onChange={next => { setChoice(next); setSaved(false) }} />
      <h3>Disponibilidade</h3>
      <StudyAvailabilityFields availability={availability} onChange={next => { setAvailability(next); setSaved(false) }} />
      <button type="submit" disabled={availability.days.length === 0 || targetPassed}>{plan ? 'Atualizar plano' : 'Criar meu plano'}</button>
      {saved && <p role="status">Plano atualizado.</p>}
    </form>
    <h3>O que priorizar</h3>
    {priorities.length > 0 && <p><strong>Assuntos para desenvolver</strong> · {priorities.join(', ')}</p>}
    {strengths.length > 0 && <p><strong>Assuntos para manter em revisão</strong> · {strengths.join(', ')}</p>}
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
    <button className="study-secondary" onClick={() => onSimulate()}>Abrir simulados</button>
    {provider && performance.length > 0 && <Feedback label="NVIDIA" dataOnly
      key={JSON.stringify([contest?.id, performance, plan?.days, plan?.minutes])}
      payload={{ kind: 'plan', performance, contestId: contest?.id, days: plan?.days.length, minutes: plan?.minutes }} />}
  </>
}
