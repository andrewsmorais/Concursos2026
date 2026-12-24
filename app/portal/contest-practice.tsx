import { useState } from 'react'
import { contestPracticeQuestions, drawContestPractice, topicLabels } from '../../lib/study'
import type { Contest } from '../../lib/exam-catalog'
import { lessons } from '../../lib/visual-lessons'
import styles from './portal.module.css'

export default function ContestPractice({ contest, onStart }: {
  contest: Contest
  onStart: (ids: string[], label: string) => void
}) {
  const [discipline, setDiscipline] = useState('')
  const [theme, setTheme] = useState('')
  const [quantity, setQuantity] = useState<string>()
  const questions = contestPracticeQuestions(contest.id)
  const labelFor = (subject: keyof typeof topicLabels) =>
    contest.id === 'seduc-sp-01-2026' && subject === 'administracao' ? 'Gestão de sala de aula' : topicLabels[subject]
  const subjects = [...new Set(questions.map(question => question.subject))]
  const byDiscipline = discipline ? questions.filter(question => question.subject === discipline) : questions
  const themes = [...new Set(byDiscipline.flatMap(question => question.chapter && lessons[question.chapter] ? [question.chapter] : []))]
    .sort((first, second) => lessons[first].title.localeCompare(lessons[second].title, 'pt-BR'))
  const pool = theme ? byDiscipline.filter(question => question.chapter === theme) : byDiscipline
  const count = quantity ?? String(Math.min(10, pool.length))
  const size = Number(count)

  return <form className={styles.sourceBox} onSubmit={event => {
    event.preventDefault()
    if (!Number.isInteger(size) || size < 1 || size > pool.length) return
    const subject = subjects.find(item => item === discipline)
    const detail = theme ? lessons[theme].title : subject ? labelFor(subject) : 'Matérias misturadas'
    onStart(drawContestPractice(pool, size), `${contest.organization} · ${detail}`)
  }}>
    <h3>Montar simulado</h3>
    <div className={styles.fields}>
      <div><label htmlFor="contest-practice-discipline">Disciplina</label>
        <select id="contest-practice-discipline" value={discipline} onChange={event => {
          setDiscipline(event.target.value)
          setTheme('')
          setQuantity(undefined)
        }}>
          <option value="">Todas as disciplinas</option>
          {subjects.map(subject => <option key={subject} value={subject}>{labelFor(subject)}</option>)}
        </select>
      </div>
      <div><label htmlFor="contest-practice-theme">Tema</label>
        <select id="contest-practice-theme" value={theme} disabled={!themes.length} onChange={event => {
          setTheme(event.target.value)
          setQuantity(undefined)
        }}>
          <option value="">Todos os temas</option>
          {themes.map(id => <option key={id} value={id}>{lessons[id].title}</option>)}
        </select>
      </div>
      <div><label htmlFor="contest-practice-count">Quantidade de questões</label>
        <input id="contest-practice-count" type="number" min={1} max={pool.length} step={1}
          required value={count} onChange={event => setQuantity(event.target.value)} aria-describedby="contest-practice-available" />
      </div>
    </div>
    <div className={styles.actions}>
      <button type="submit" disabled={!pool.length}>Iniciar simulado personalizado</button>
      <span id="contest-practice-available" aria-live="polite">{pool.length} {pool.length === 1 ? 'questão disponível' : 'questões disponíveis'}</span>
    </div>
  </form>
}
