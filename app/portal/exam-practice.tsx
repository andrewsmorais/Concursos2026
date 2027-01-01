import { useState } from 'react'
import { contestPracticeBank, drawPractice, makeQuestions, topicLabels } from '../../lib/study'
import type { Contest } from '../../lib/exam-catalog'
import { lessons } from '../../lib/visual-lessons'
import { pastQuestions } from '../../lib/exam-history'
import styles from './portal.module.css'

const enemBank = [...pastQuestions, ...makeQuestions('enem', 'misto')].map(question => ({
  question, discipline: topicLabels[question.subject], theme: question.exam?.chapter,
}))

export default function ExamPractice({ contest, initialDiscipline, history, onStart }: {
  contest?: Contest
  history: {answers: Record<string, {result: string; reasoning?: string}>}[]
  initialDiscipline?: string
  onStart: (ids: string[], label: string, mode: 'objective' | 'written') => void
}) {
  const questions = contest ? contestPracticeBank(contest.id) : enemBank
  const subjects = [...new Set(questions.map(item => item.discipline))]
  const [discipline, setDiscipline] = useState(subjects.find(subject => subject === initialDiscipline) ?? '')
  const [theme, setTheme] = useState('')
  const [quantity, setQuantity] = useState<string>()
  const [mode, setMode] = useState<'objective' | 'written'>('objective')
  const available = mode === 'written' ? questions.filter(item => !item.question.exam) : questions
  const availableSubjects = subjects.filter(subject => available.some(item => item.discipline === subject))
  const byDiscipline = discipline ? available.filter(item => item.discipline === discipline) : available
  const themes = [...new Set(byDiscipline.flatMap(item => item.theme && lessons[item.theme] ? [item.theme] : []))]
    .sort((first, second) => lessons[first].title.localeCompare(lessons[second].title, 'pt-BR'))
  const pool = (theme ? byDiscipline.filter(item => item.theme === theme) : byDiscipline).map(item => item.question)
  const answered = new Set<string>()
  for (const attempt of history) {
    for (const [id, answer] of Object.entries(attempt.answers)) {
      if ((answer.result?.trim() && answer.result !== 'Em branco') || answer.reasoning?.trim()) answered.add(id)
    }
  }
  const fresh = pool.filter(question => !answered.has(question.id)).length
  const count = quantity ?? String(Math.min(10, pool.length))
  const size = Number(count)
  const max = Math.min(pool.length, 180)

  return <form className={styles.sourceBox} onSubmit={event => {
    event.preventDefault()
    if (!Number.isInteger(size) || size < 1 || size > max) return
    const detail = theme ? lessons[theme].title : discipline || 'Matérias misturadas'
    onStart(drawPractice(pool, size, answered), `${contest?.organization ?? 'Enem'} · ${detail}`, mode)
  }}>
    <h3>Montar simulado</h3>
    {!contest && mode === 'objective' && <p className="study-note">Os temas do filtro vêm de questões já aplicadas no Enem. Sem filtro de tema, o treino também inclui questões autorais.</p>}
    <label htmlFor="practice-mode">Tipo de resposta</label>
    <select id="practice-mode" value={mode} onChange={event => {
      const next = event.target.value === 'written' ? 'written' : 'objective'
      if (next === 'written' && !questions.some(item => item.discipline === discipline && !item.question.exam)) setDiscipline('')
      setMode(next)
      setTheme('')
      setQuantity(undefined)
    }}>
      <option value="objective">Objetiva · marcar alternativa</option>
      <option value="written">Dissertativa · escrever resposta</option>
    </select>
    {mode === 'written' && <p className="study-note">Escreva com suas palavras e compare sua resposta com a resolução ao entregar.</p>}
    <div className={styles.fields}>
      <div><label htmlFor="contest-practice-discipline">Disciplina</label>
        <select id="contest-practice-discipline" value={discipline} onChange={event => {
          setDiscipline(event.target.value)
          setTheme('')
          setQuantity(undefined)
        }}>
          <option value="">Todas as disciplinas</option>
          {availableSubjects.map(subject => <option key={subject} value={subject}>{subject}</option>)}
        </select>
      </div>
      <div><label htmlFor="contest-practice-theme">Tema</label>
        <select id="contest-practice-theme" value={theme} disabled={!themes.length} aria-describedby={!themes.length ? 'theme-help' : undefined} onChange={event => {
          setTheme(event.target.value)
          setQuantity(undefined)
        }}>
          <option value="">Todos os temas</option>
          {themes.map(id => <option key={id} value={id}>{lessons[id].title}</option>)}
        </select>
        {!themes.length && <p className="study-note" id="theme-help">{!contest && mode === 'written'
          ? 'O treino dissertativo do Enem usa questões autorais. Filtre por disciplina ou escolha Objetiva para ver temas de provas anteriores.'
          : 'Sem temas para este filtro. Escolha outra disciplina ou treine com todas as questões disponíveis.'}</p>}
      </div>
      <div><label htmlFor="contest-practice-count">Quantidade de questões</label>
        <input id="contest-practice-count" type="number" min={1} max={max} step={1}
          required value={count} onChange={event => setQuantity(event.target.value)} aria-describedby="contest-practice-available" />
      </div>
    </div>
    <div className={styles.actions}>
      <button type="submit" disabled={!pool.length}>Iniciar simulado</button>
      <span id="contest-practice-available" aria-live="polite">{pool.length} {pool.length === 1 ? 'questão disponível' : 'questões disponíveis'}</span>
    </div>
    {fresh < pool.length && <p className="study-note" aria-live="polite">
      {fresh === 0 ? 'Você já respondeu a todas as questões desta seleção. Agora pode refazê-las para revisar.'
        : `Ainda falta responder a ${fresh} ${fresh === 1 ? 'questão' : 'questões'}. O sorteio dá prioridade a ${fresh === 1 ? 'ela' : 'elas'}.`}
    </p>}
  </form>
}
