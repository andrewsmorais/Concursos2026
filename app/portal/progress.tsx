import type { CSSProperties } from 'react'
import { attemptLabel, hasAutomaticScore, topicLabels as topics } from '../../lib/study'
import type { Topic } from '../../lib/study'
import { daysBetween, formatPlanDate, studyDate, studyDuration, studyWeek, calendarWeek, goalMet, recordedMinutes } from '../../lib/study-plan'
import type { StudyPlan, StudyLogEntry, TopicPerformance } from '../../lib/study-plan'
import dashboard from './progress.module.css'
import styles from './portal.module.css'

export type StudyResult = {
  started: number
  finished: number
  mode: 'written' | 'objective'
  ids?: string[]
  customLabel?: string
  topic: Topic
  count: number
  correct: number
  answered: number
}

export const formatStudyDate = (value: number) => new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(value)
const dayAndMonth = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' })
const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 })
const signed = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1, signDisplay: 'exceptZero' })
const percent = (item: StudyResult) => item.count ? item.correct * 100 / item.count : 0
const topicName = attemptLabel
const assessmentMode = (item: StudyResult) => item.mode === 'written' ? 'Dissertativa' : 'Objetiva'

export default function Progress({ entries, performance, results, essayCount, focus, exam, plan, onReview, onPlan, onAgenda, onSimulate }: {
  entries: StudyLogEntry[]
  performance: TopicPerformance[]
  results: StudyResult[]
  essayCount: number
  focus: string
  exam?: string
  plan?: StudyPlan
  onReview: (id: number) => void
  onPlan: () => void
  onAgenda: () => void
  onSimulate: () => void
}) {
  const today = studyDate()
  const daysLeft = exam ? daysBetween(today, exam) : undefined
  const sessions = plan ? studyWeek(plan, today, exam) : []
  const completed = sessions.filter(({ date }) => goalMet(date,plan,entries))
  const goalReached = sessions.length > 0 && completed.length === sessions.length
  const progress = sessions.length ? Math.round(100 * completed.length / sessions.length) : 0
  const loggedTime = calendarWeek(today).reduce((total, {date}) => total + recordedMinutes(date, plan, entries), 0)
  const lastSession = completed.at(-1)
  const scored = results.filter(hasAutomaticScore)
  const latest = scored[0]
  const recentAttempt = results[0]
  const similar = latest && scored.find((item, index) => index > 0 && topicName(item) === topicName(latest) && (!/^(inep|book)-/.test(latest.ids?.[0] ?? '') || item.ids?.join() === latest.ids?.join()) && item.mode === latest.mode && item.count === latest.count)
  const delta = similar ? percent(latest) - percent(similar) : undefined
  const recent = scored.slice(0, 6).reverse()
  const gaps = performance.filter(item => item.correct < item.answered)

  return <div className={dashboard.dashboard}>
    <div className={dashboard.heading}>
      <div>
        <h2 id="study-heading">Meu progresso</h2>
        <p>{focus} · <time dateTime={today}>{formatPlanDate(today)}</time></p>
      </div>
      <div className={styles.actions}>
        <button type="button" className="study-secondary" onClick={onAgenda}>Minha rotina</button>
      </div>
    </div>

    <dl className={dashboard.metrics}>
      <div className={dashboard.primaryMetric}>
        <dt>Meta da semana</dt>
        <dd>{sessions.length ? `${completed.length}/${sessions.length}` : '—'}</dd>
        <dd>{goalReached && lastSession ? `Meta batida · ${formatPlanDate(lastSession.date)}`
          : sessions.length ? 'Sessões concluídas' : plan ? 'Semana sem sessões previstas' : 'Crie seu plano para definir uma meta'}</dd>
      </div>
      <div>
        <dt>Tempo estudado</dt>
        <dd>{studyDuration(loggedTime)}</dd>
        <dd>Registrado nesta semana</dd>
      </div>
      <div>
        <dt>Último simulado</dt>
        <dd>{recentAttempt ? (hasAutomaticScore(recentAttempt) ? `${decimal.format(percent(recentAttempt))}%` : 'Revisão guiada') : '—'}</dd>
        <dd>{recentAttempt ? topicName(recentAttempt) : 'Faça um simulado para começar'}</dd>
      </div>
      <div>
        <dt>Próxima prova</dt>
        <dd>{daysLeft === undefined ? '—' : daysLeft > 0 ? `${daysLeft} ${daysLeft === 1 ? 'dia' : 'dias'}` : daysLeft === 0 ? 'Hoje' : 'Data passada'}</dd>
        <dd>{exam ? <time dateTime={exam}>{formatPlanDate(exam)}</time> : 'Data a confirmar na agenda'}</dd>
      </div>
    </dl>

    <div className={dashboard.columns}>
      <section className={dashboard.panel} aria-labelledby="study-results">
        <h3 id="study-results">Evolução nos simulados</h3>
        {latest ? <>
          <p>{delta === undefined
            ? 'Faça outra tentativa com o mesmo tema, modalidade e tamanho para medir a evolução.'
            : <><strong data-trend={Math.sign(delta)}>{signed.format(delta)} p.p.</strong> na última tentativa comparável de {topicName(latest).toLowerCase()}.</>}</p>
          <ol className={dashboard.chart} aria-label="Aproveitamento dos últimos simulados em ordem cronológica">
            {recent.map(item => {
              const score = `${decimal.format(percent(item))}%`
              return <li key={item.started} style={{ '--score': `${percent(item)}%` } as CSSProperties}>
                <button type="button" title={`${topicName(item)} · ${assessmentMode(item)} · ${item.correct}/${item.count}`}
                  aria-label={`Rever ${topicName(item)} em ${formatStudyDate(item.finished)}, aproveitamento de ${score}`}
                  onClick={() => onReview(item.started)}>
                  <span>{score}</span>
                  <i aria-hidden="true"><b /></i>
                  <time dateTime={studyDate(item.finished)}>{dayAndMonth.format(item.finished)}</time>
                </button>
              </li>
            })}
          </ol>
        </> : <div className={dashboard.empty}>
          <p>As barras aparecem quando você conclui o primeiro simulado.</p>
          <button type="button" className="study-secondary" onClick={onSimulate}>Abrir simulado</button>
        </div>}
      </section>

      <section className={dashboard.panel} aria-labelledby="study-week-heading">
        <h3 id="study-week-heading">Ritmo semanal</h3>
        {sessions.length ? <>
          <div className={dashboard.donut} style={{ '--progress': `${progress}%` } as CSSProperties} role="img"
            aria-label={`${progress}% da meta semanal, ${completed.length} de ${sessions.length} sessões concluídas`}>
            <span aria-hidden="true"><strong>{progress}%</strong><small>da meta</small></span>
          </div>
          <dl className={dashboard.legend}>
            <div><dt>Concluídas</dt><dd>{completed.length}</dd></div>
            <div><dt>Pendentes</dt><dd>{sessions.length - completed.length}</dd></div>
          </dl>
        </> : <div className={dashboard.empty}>
          <p>{plan ? 'Sua agenda de estudo está sem sessões nesta semana.' : 'Escolha os dias de estudo no seu plano para acompanhar a meta.'}</p>
          <button type="button" className="study-secondary" onClick={onPlan}>Abrir plano</button>
        </div>}
      </section>
    </div>

    <section className={dashboard.panel} aria-labelledby="study-priority-heading">
      <h3 id="study-priority-heading">Onde melhorar</h3>
      {gaps.length ? <ul className={styles.list}>
        {gaps.map(item => <li key={item.topic}>
          <strong>{topics[item.topic]}</strong> · {item.answered - item.correct} de {item.answered} respostas para revisar
        </li>)}
      </ul> : <p>{latest ? 'Os temas avaliados nas tentativas recentes estão em dia. Pratique outros assuntos para ampliar o diagnóstico.'
        : 'O painel identifica temas para revisar à medida que você conclui simulados.'}</p>}
      {gaps.length > 0 && <button type="button" className="study-secondary" onClick={onPlan}>Revisar no plano de estudo</button>}
    </section>

    <section className={dashboard.panel} aria-labelledby="study-history-heading">
      <h3 id="study-history-heading">Histórico de estudo</h3>
      <p>{results.length} {results.length === 1 ? 'simulado' : 'simulados'} · {essayCount} {essayCount === 1 ? 'versão de redação guardada' : 'versões de redação guardadas'}</p>
      {latest && <ul className={styles.list}>
        {results.map(item => <li key={item.started} className={styles.historyRow}>
          <div>
            <strong>{topicName(item)} · {hasAutomaticScore(item) ? `${item.correct}/${item.count}` : 'Revisão guiada'}</strong>
            <div className="study-note">{formatStudyDate(item.finished)} · {assessmentMode(item)} · {item.answered} respondidas</div>
          </div>
          <button type="button" className="study-secondary" onClick={() => onReview(item.started)} aria-label={`Rever correção de ${topicName(item)}, ${formatStudyDate(item.finished)}`}>Rever correção</button>
        </li>)}
      </ul>}
    </section>
  </div>
}
