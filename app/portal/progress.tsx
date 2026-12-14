import { topics } from '../../lib/study'
import type { Topic } from '../../lib/study'
import styles from './portal.module.css'

export type StudyResult = {
  started: number
  finished: number
  mode: 'written' | 'objective'
  topic: Topic
  count: number
  correct: number
  answered: number
}

export const formatStudyDate = (value: number) => new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(value)

export default function Progress({ results, essayCount, focus, onReview }: {
  results: StudyResult[]
  essayCount: number
  focus?: string
  onReview: (id: number) => void
}) {
  const latest = results[0]
  const similar = latest && results.find((item, index) => index > 0 && item.topic === latest.topic && item.mode === latest.mode && item.count === latest.count)
  const percent = (item: StudyResult) => item.correct * 100 / item.count
  const delta = similar ? percent(latest) - percent(similar) : undefined
  const signedPercent = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1, signDisplay: 'exceptZero' })

  return <>
    <h2 id="study-heading">Meu progresso</h2>
    {focus && <p><strong>{focus}</strong></p>}
    <p>{results.length} simulados no histórico · {essayCount} versões de redação guardadas</p>
    {!latest && <p>Conclua um simulado nesta trilha para começar seu histórico.</p>}
    {latest && <>
      <p><strong>Último resultado</strong> {latest.correct}/{latest.count} · {topics[latest.topic]}</p>
      <p className="study-note">{delta === undefined
        ? 'Faça outro simulado com o mesmo tema, modalidade e tamanho para comparar o resultado.'
        : `Variação em relação ao simulado anterior comparável: ${signedPercent.format(delta)} pontos percentuais.`}</p>
      <ul className={styles.list}>
        {results.map(item => <li key={item.started} className={styles.historyRow}>
          <div>
            <strong>{topics[item.topic]} · {item.correct}/{item.count}</strong>
            <div className="study-note">{formatStudyDate(item.finished)} · {item.mode === 'written' ? 'Dissertativa' : 'Objetiva'} · {item.answered} respondidas</div>
          </div>
          <button className="study-secondary" onClick={() => onReview(item.started)} aria-label={`Rever correção de ${topics[item.topic]}, ${formatStudyDate(item.finished)}`}>Rever correção</button>
        </li>)}
      </ul>
      <p className="study-note">O histórico mostra resultados numéricos, incluindo exercícios repetidos. Use as justificativas e a revisão para avaliar se você entendeu o método.</p>
    </>}
  </>
}
