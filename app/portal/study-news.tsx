import { enemCalendar, isPublishedContest } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import { daysBetween, formatPlanDate, nearExamDays, studyDate } from '../../lib/study-plan'
import { studyNotices } from '../../lib/study-news'
import type { Track } from '../../lib/study'
import { internalContestNotice } from '../../lib/contest-documents'
import { StudyPdf } from './study-pdf'
import styles from './portal.module.css'

export default function StudyNews({ track, contest, followed }: {
  track: Track
  contest?: Contest
  followed: string[]
}) {
  const today = studyDate()
  const days = contest ? daysBetween(today, contest.exam) : undefined
  const registration = contest ? daysBetween(today, contest.registration[1]) : undefined
  const notice = internalContestNotice(contest?.id)
  const notices = studyNotices.filter(item => item.published <= today && Boolean(item.contestId) === (track === 'concursos'))
    .filter(item => !item.contestId || isPublishedContest(item.contestId))
    .sort((a, b) => {
      const follows = (id?: string) => Number(Boolean(id && (id === contest?.id || followed.includes(id))))
      return follows(b.contestId) - follows(a.contestId) || b.published.localeCompare(a.published)
    })

  return <>
    <h2 id="study-heading">Notícias e avisos</h2>
    <p>Comunicados publicados pelo órgão, pela banca ou pelo Inep, conferidos pela equipe.</p>
    {notices.length ? <ul className={styles.list}>{notices.map(item => <li key={item.id}>
      <time className="study-note" dateTime={item.published}>{formatPlanDate(item.published)}</time>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <a href={item.source}>Abrir publicação oficial</a>
      {item.contestId && followed.includes(item.contestId) && <span className={styles.correctMark}>Concurso acompanhado</span>}
    </li>)}</ul> : <p>Ainda não há comunicados cadastrados para esta trilha.</p>}
    {track === 'enem' && <p><a href={enemCalendar}>Conferir cronograma oficial do Enem</a></p>}
    {contest && <>
      <h3>{contest.organization} · {contest.notice}</h3>
      <ul className={styles.list}>
        {days !== undefined && days >= 0 && days <= nearExamDays && <li><strong>{days === 0 ? 'Hoje é o dia da prova no cronograma' : `A prova está prevista para daqui a ${days} ${days === 1 ? 'dia' : 'dias'}`}</strong></li>}
        {registration !== undefined && registration >= 0 && registration <= 7 && <li><strong>Prazo de inscrição</strong> · Consulte o encerramento e o horário no edital.</li>}
        <li>Inscrições publicadas de {formatPlanDate(contest.registration[0])} a {formatPlanDate(contest.registration[1])}.</li>
        <li>Prova no cronograma em {formatPlanDate(contest.exam)}. {notice
          ? <StudyPdf title={contest.notice} source={notice}>Ler edital</StudyPdf>
          : <a href={contest.official}>Conferir edital e retificações</a>}</li>
      </ul>
    </>}
  </>
}
