import { catalogChecked, contests } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import { daysBetween, formatPlanDate, nearExamDays, studyDate, studyWeek } from '../../lib/study-plan'
import type { ContestChange, StudyPlan } from '../../lib/study-plan'
import styles from './portal.module.css'

export default function StudyNews({ contest, change, plan, onPlan }: {
  contest?: Contest
  change?: ContestChange
  plan?: StudyPlan
  onPlan: () => void
}) {
  const today = studyDate()
  const previous = contests.find(item => item.id === change?.from)
  const current = contests.find(item => item.id === change?.to)
  const days = contest ? daysBetween(today, contest.exam) : undefined
  const registration = contest ? daysBetween(today, contest.registration[1]) : undefined
  const sessions = plan ? studyWeek(plan, today, contest?.exam) : []
  const missed = sessions.filter(({ date }) => date < today && plan && !Object.hasOwn(plan.completed, date)).length
  const pending = sessions.some(({ date }) => date === today && plan && !Object.hasOwn(plan.completed, date))

  return <>
    <h2 id="study-heading">Notícias e avisos</h2>
    <h3>Sua rotina</h3>
    {pending && <p>Seu plano tem uma sessão para hoje.</p>}
    {missed > 0 && <p>{missed === 1 ? 'Uma sessão desta semana ficou sem registro.' : `${missed} sessões desta semana ficaram sem registro.`} Abra o plano para retomar o estudo ou registrar uma sessão feita.</p>}
    {!pending && missed === 0 && <p>{plan ? 'Seu plano está em dia com a programação desta semana.' : 'Crie seu plano para acompanhar as próximas sessões.'}</p>}
    <button className="study-secondary" onClick={onPlan}>Ver plano de estudo</button>
    {contest && <>
      <h3>{contest.organization} · {contest.notice}</h3>
      <ul className={styles.list}>
        {days !== undefined && days >= 0 && days <= nearExamDays && <li><strong>{days === 0 ? 'Hoje é o dia da prova no cronograma' : `A prova está prevista para daqui a ${days} ${days === 1 ? 'dia' : 'dias'}`}</strong></li>}
        {registration !== undefined && registration >= 0 && registration <= 7 && <li><strong>Prazo de inscrição</strong> · Consulte o encerramento e o horário no edital.</li>}
        <li>Inscrições publicadas de {formatPlanDate(contest.registration[0])} a {formatPlanDate(contest.registration[1])}.</li>
        <li>Prova no cronograma em {formatPlanDate(contest.exam)}. <a href={contest.official}>Conferir edital e retificações</a></li>
      </ul>
    </>}
    {change && current && <p><strong>{change.warned ? 'Seleção com aviso de prazo' : 'Concurso selecionado'}</strong> · {formatPlanDate(studyDate(change.at))}.
      {' '}{previous ? `Você mudou de ${previous.organization} para ${current.organization}. Seu histórico continua acessível no plano de cada concurso.` : `Você selecionou ${current.organization}.`}</p>}
    <p className="study-note">Os avisos aparecem no portal com base na rotina salva neste navegador e no catálogo consultado em {catalogChecked}. Para atualizações, confira a fonte oficial.</p>
  </>
}
