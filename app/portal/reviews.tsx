import { useState } from 'react'
import { Rating, type Grade } from 'ts-fsrs'
import { additional, professional, enemAreas, sciences } from '../../lib/exam-history'
import { StudyPdf } from './study-pdf'
import { disciplines as basic } from '../../lib/question-bank'
import { attemptItems, formatNumber, matchesAnswer, type Question, type Track } from '../../lib/study'
import { rate, type Memory } from '../../lib/reviews'
import styles from './portal.module.css'

const disciplines = { ...basic, ...sciences, ...additional, ...professional, ...enemAreas }
const when = (date: Date) => new Date(date).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })

export default function Reviews({ track, cards, now, onSave, onPractice, reviewTools }: {
  track: Track; cards: Memory; now: number; onSave: (cards: Memory) => void; onPractice: () => void
  reviewTools: (question: Question) => React.ReactNode
}) {
  const [filter, setFilter] = useState('')
  const [current, setCurrent] = useState<Question>()
  const [choice, setChoice] = useState('')
  const [checked, setChecked] = useState(false)
  const [message, setMessage] = useState('')
  const ids = Object.keys(cards)
  const saved = attemptItems({ track, topic:'misto', count:ids.length, ids })
  const entries = saved.filter(q => !filter || filter === q.subject)
    .sort((a, b) => +new Date(cards[a.id].due) - +new Date(cards[b.id].due))
  const due = entries.filter(q => +new Date(cards[q.id].due) <= now)
  const right = current && matchesAnswer(choice, current.result)

  function save(grade: Grade) {
    if (!current) return
    const updated = rate(cards[current.id], grade, new Date())
    onSave({ ...cards, [current.id]: updated })
    setMessage('Revisão registrada. Próxima vez em ' + when(updated.due) + ' (Brasília).')
    setCurrent(undefined)
  }

  return <>
    <h2 id="study-heading">Caderno de erros</h2>
    <p>Os erros dos simulados entram aqui. O FSRS ajusta o intervalo de cada revisão conforme você pratica.</p>
    {current ? <section className={styles.examQuestion}>
      <strong>{disciplines[current.subject]}</strong>
      <h3>{current.prompt}</h3>
      {current.exam && <StudyPdf title={current.exam.label} source={current.exam.url}>Abrir caderno da questão</StudyPdf>}
      <fieldset className={styles.answers} disabled={checked}>
        <legend>Escolha a resposta</legend>
        {current.options.map(option => <label key={option}><input type="radio" name="review"
          checked={choice === String(option)} onChange={() => setChoice(String(option))} />{formatNumber(option)}</label>)}
      </fieldset>
      {!checked ? <div className={styles.actions}>
        <button disabled={!choice} onClick={() => setChecked(true)}>Conferir resposta</button>
        <button className="study-secondary" onClick={() => setCurrent(undefined)}>Voltar à lista</button>
      </div> : <>
        <p role="status"><strong>{right ? 'Acertou!' : 'Vamos revisar.'}</strong> A resposta é {formatNumber(current.result)}. {current.explanation}</p>
        {current.exam && <a href={current.exam.key} target="_blank" rel="noreferrer">Ver gabarito publicado</a>}
        {reviewTools(current)}
        {right ? <><p>Quanto esforço você fez para lembrar?</p>
          <div className={styles.actions}>
            <button onClick={() => save(Rating.Hard)}>Foi difícil</button>
            <button onClick={() => save(Rating.Good)}>Lembrei bem</button>
            <button onClick={() => save(Rating.Easy)}>Foi fácil</button>
          </div></> : <><p>{current.tip}</p><button onClick={() => save(Rating.Again)}>Reagendar para revisar</button></>}
      </>}
    </section> : <>
      <label htmlFor="review-subject">Disciplina</label>
      <select id="review-subject" value={filter} onChange={e => setFilter(e.target.value)}>
        <option value="">Todas as disciplinas</option>
        {Object.entries(disciplines).filter(([key]) => Object.hasOwn(basic,key) || saved.some(q => q.subject === key)).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
      {message && <p role="status">{message}</p>}
      <h3>{due.length} para revisar agora · {entries.length - due.length} agendadas</h3>
      {!entries.length && <><p>Sem erros registrados nesta seleção.</p><button onClick={onPractice}>Abrir simulado</button></>}
      {!!entries.length && <p className="study-note">Horário de Brasília. Você também pode antecipar uma revisão.</p>}
      {entries.map(q => <article key={q.id} className={styles.examQuestion}>
        <strong>{disciplines[q.subject]} · {when(cards[q.id].due)}</strong>
        <p>{q.prompt}</p>
        <button className={due.includes(q) ? '' : 'study-secondary'} onClick={() => {
          setChecked(false); setChoice(''); setCurrent(q); setMessage('')
          document.getElementById('study-heading')?.scrollIntoView({ block: 'center' })
        }}>{due.includes(q) ? 'Revisar agora' : 'Antecipar revisão'}</button>
      </article>)}
    </>}
  </>
}
