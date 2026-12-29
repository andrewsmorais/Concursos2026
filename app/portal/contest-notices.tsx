import { studyNotices } from '../../lib/study-news'
import { formatPlanDate, studyDate } from '../../lib/study-plan'
import styles from './portal.module.css'
import { pmAmendment, tjAmendment } from '../../lib/contest-documents'
import { StudyPdf } from './study-pdf'

export function ContestNotices({ contestId }: { contestId?: string }) {
  const today = studyDate()
  const notices = studyNotices.filter(item => item.contestId === contestId && item.published <= today)
    .sort((a, b) => b.published.localeCompare(a.published))
  if (!notices.length) return null
  return <details className={styles.exitNotice}>
    <summary>Comunicados do edital</summary>
    <ul className={styles.list}>{notices.map(item => <li key={item.id}>
      <time className="study-note" dateTime={item.published}>{formatPlanDate(item.published)}</time>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      {item.id === 'tjsp2607-retificacao' && <StudyPdf title={item.title} source={tjAmendment}>Ler retificação</StudyPdf>}
      {item.id === 'pmes2603-prazo-pcd' && <StudyPdf title={item.title} source={pmAmendment}>Ler comunicado DP-34/321/26</StudyPdf>}
    </li>)}</ul>
  </details>
}
