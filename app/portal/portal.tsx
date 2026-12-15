'use client'

import '@fontsource-variable/inter'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { formatNumber, makeQuestions, matchesAnswer, topics, tracks, writingGuide, writingThemes } from '../../lib/study'
import type { Topic, Track } from '../../lib/study'
import { contests, enemEditions } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import { daysBetween, nearExamDays, studyDate } from '../../lib/study-plan'
import type { ContestChange, StudyPlan, StudyProfile, Syllabus } from '../../lib/study-plan'
import WritingReview from './writing-review'
import Agenda, { contestViews } from './agenda'
import type { ContestView } from './agenda'
import Feedback from './feedback'
import Notebook, { asBlocks, notebookLimit, notebookText, NotebookPrint, NotebookText } from './notebook'
import type { WritingBlock } from './notebook'
import Progress, { formatStudyDate } from './progress'
import type { StudyResult } from './progress'
import StudyMaterials from './study-materials'
import StudyNews from './study-news'
import StudyPlanner from './study-planner'
import ProfileForm from './study-profile'
import type { ProfileChoice } from './study-profile'
import Sisu from './sisu'
import styles from './portal.module.css'

type Mode = 'written' | 'objective'
type Section = 'agenda' | 'simulado' | 'redacao' | 'progresso' | 'plano' | 'perfil' | 'noticias' | 'materiais' | 'sisu' | ContestView
type Answer = { result: string; reasoning: string }
type Attempt = {
  track: Track; contestId?: string; topic: Topic; mode: Mode; count: number; index: number
  started: number; finished?: number; answers: Record<string, Answer>
}
type FinishedAttempt = Attempt & StudyResult
type EssayVersion = { id: number; key: string; theme: string; text: string; blocks?: WritingBlock[] }
type Study = {
  track?: Track
  attempt?: Attempt
  attempts: Record<string, Attempt>
  contestId?: string
  followedContests: string[]
  contestChange?: ContestChange
  plans: Record<string, StudyPlan>
  profiles: Record<string, StudyProfile>
  syllabi: Record<string, Syllabus>
  drafts: Record<string, string | WritingBlock[]>
  history: FinishedAttempt[]
  essays: EssayVersion[]
}
const storageKey = 'trilha-da-prova:estudo:v1'
const themeStorageKey = 'trilha-da-prova:tema'
const emptyAnswer = { result: '', reasoning: '' }
const emptyStudy: Study = { drafts: {}, history: [], essays: [], attempts: {}, plans: {}, profiles: {}, syllabi: {}, followedContests: [] }
const nav: [Section, string][] = [
  ['agenda', 'Agenda'], ['perfil', 'Meu perfil'], ['plano', 'Plano de estudo'], ['simulado', 'Simulado'], ['redacao', 'Redação'],
  ['progresso', 'Meu progresso'], ['materiais', 'Materiais de estudo'], ['noticias', 'Notícias e avisos'],
]
const preparationScope = (track: Track, contestId?: string) => contestId ? `concurso:${contestId}` : track
const themeLabels = {
  enem: ['Acesso à leitura', 'Desperdício de alimentos', ...enemEditions.map(edition => `Tema oficial · Enem ${edition.year}`)],
  concursos: ['Acessibilidade digital', 'Transparência e privacidade'],
}
const isAnswered = (answer?: Answer) => Boolean(answer?.result.trim() || answer?.reasoning.trim())
const completeAnswer = (mode: Mode, answer?: Answer) => Boolean(answer?.result.trim()
  && (mode === 'objective' || (/^-?\d+(?:[.,]\d+)?%?$/.test(answer.result.trim()) && answer.reasoning.trim())))

export default function Portal({ providers }: { providers: { nvidia: boolean; openai: boolean } }) {
  const [study, setStudy] = useState<Study>(emptyStudy)
  const [ready, setReady] = useState(false)
  const [storageFailed, setStorageFailed] = useState(false)
  const [colorTheme, setColorTheme] = useState<'light' | 'dark'>('light')
  const [section, setSection] = useState<Section>('progresso')
  const [topic, setTopic] = useState<Topic>('percentual')
  const [mode, setMode] = useState<Mode>('written')
  const [count, setCount] = useState(10)
  const [themeIndex, setThemeIndex] = useState(0)
  const [now, setNow] = useState(0)
  const [reviewing, setReviewing] = useState<FinishedAttempt>()
  const [mistakesOnly, setMistakesOnly] = useState(false)
  const [checkedText, setCheckedText] = useState('')
  const [finishedEssay, setFinishedEssay] = useState('')
  const [essayStatus, setEssayStatus] = useState('')
  const [printEssay, setPrintEssay] = useState<Pick<EssayVersion, 'theme' | 'text' | 'blocks'> & { page?: number }>()

  useEffect(() => {
    try {
      if (localStorage.getItem(themeStorageKey) === 'dark') setColorTheme('dark')
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const previous: Partial<Study> = JSON.parse(saved)
        const { attempt: last, ...savedStudy } = previous
        const restored = { ...emptyStudy, ...savedStudy }
        if (last?.finished && !restored.history.some(item => item.started === last.started)) {
          const questions = makeQuestions(last.track, last.topic).slice(0, last.count)
          restored.history = [{
            ...last, finished: last.finished,
            answered: questions.filter(item => isAnswered(last.answers[item.id])).length,
            correct: questions.filter(item => matchesAnswer(last.answers[item.id]?.result ?? '', item.result)).length,
          }, ...restored.history]
        }
        if (last) {
          const key = preparationScope(last.track, last.contestId)
          restored.attempts = { [key]: last, ...restored.attempts }
        }
        setStudy(restored)
      }
    } catch {
      setStorageFailed(true)
    }
    const requestedTrack = new URLSearchParams(window.location.search).get('trilha')
    if (requestedTrack === 'enem' || requestedTrack === 'concursos') {
      setStudy(previous => ({ ...previous, track: requestedTrack }))
      setSection('agenda')
    }
    setReady(true)
  }, [])

  function toggleTheme() {
    const next = colorTheme === 'dark' ? 'light' : 'dark'
    setColorTheme(next)
    try {
      localStorage.setItem(themeStorageKey, next)
    } catch {
      // The setting still applies for this visit when storage is unavailable.
    }
  }

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(study))
    } catch {
      setStorageFailed(true)
    }
  }, [ready, study])

  const { track } = study
  const contest = track === 'concursos' ? contests.find(item => item.id === study.contestId) : undefined
  const scope = preparationScope(track ?? 'enem', contest?.id)
  const attempt = study.attempts[scope]
  const plan = study.plans[scope]
  const scopedHistory = study.history.filter(item => preparationScope(item.track, item.contestId) === scope)
  const contestDays = contest ? daysBetween(studyDate(), contest.exam) : undefined
  const savedContests = track === 'concursos' ? contests.filter(item => {
    const key = preparationScope('concursos', item.id)
    return item.id === contest?.id || study.followedContests.includes(item.id) || study.plans[key] || study.attempts[key] || study.syllabi[key]
      || study.history.some(result => result.contestId === item.id)
      || study.essays.some(essay => essay.key.startsWith(`${key}:`))
  }) : []
  useEffect(() => {
    if (!attempt || attempt.finished) return
    setNow(Date.now())
    const interval = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [attempt?.started, attempt?.finished])

  function resetStudyView() {
    // The URL can set the initial track. Explicit selections take precedence on reload.
    const url = new URL(window.location.href)
    if (url.searchParams.has('trilha')) {
      url.searchParams.delete('trilha')
      window.history.replaceState(null, '', url)
    }
    setThemeIndex(0)
    setReviewing(undefined)
    setMistakesOnly(false)
    setCheckedText('')
    setFinishedEssay('')
    setEssayStatus('')
  }

  function selectTrack(next: Track) {
    if (track !== next) setSection('agenda')
    setStudy(previous => ({ ...previous, track: next }))
    resetStudyView()
  }

  function confirmContestChange(next: Contest): ContestChange | false | undefined {
    const previous = contests.find(item => item.id === study.contestId)
    if (previous?.id === next.id) return undefined
    const today = studyDate()
    const warnings = [previous, next].flatMap(item => {
      if (!item) return []
      const days = daysBetween(today, item.exam)
      if (days < 0 && item.id === next.id) return [`A data da prova de ${item.organization} já passou.`]
      if (days < 0 || days > nearExamDays) return []
      return [days === 0 ? `A prova de ${item.organization} está prevista para hoje.`
        : `A prova de ${item.organization} está prevista para daqui a ${days} ${days === 1 ? 'dia' : 'dias'}.`]
    })
    if (warnings.length && !window.confirm(`${warnings.join('\n')}\n\nConfirmar a seleção? Seu histórico ficará guardado.`)) return false
    return { from: previous?.id, to: next.id, at: Date.now(), warned: warnings.length > 0 }
  }

  function selectContest(next: Contest) {
    const change = confirmContestChange(next)
    if (change === false) return
    setStudy(current => ({
      ...current, track: 'concursos', contestId: next.id,
      followedContests: [...new Set([...current.followedContests, next.id])],
      contestChange: change ?? current.contestChange,
    }))
    resetStudyView()
    setSection('plano')
  }

  function saveProfile(choice: ProfileChoice) {
    const target = choice.track === 'concursos' ? contests.find(item => item.id === choice.contestId) : undefined
    const change = target ? confirmContestChange(target) : undefined
    if (change === false) return
    const key = preparationScope(choice.track, target?.id)
    const today = studyDate()
    setStudy(current => {
      const existing = current.plans[key]
      const nextPlan = {
        ...choice.availability, startsOn: existing?.startsOn ?? today, completed: existing?.completed ?? {},
      }
      return {
        ...current,
        track: choice.track,
        contestId: choice.track === 'concursos' ? target?.id : current.contestId,
        followedContests: target ? [...new Set([...current.followedContests, target.id])] : current.followedContests,
        contestChange: change ?? current.contestChange,
        profiles: { ...current.profiles, [key]: choice.profile },
        plans: { ...current.plans, [key]: nextPlan },
      }
    })
    resetStudyView()
    setSection('plano')
    requestAnimationFrame(() => document.getElementById('study-heading')?.focus())
  }

  function savePlan(next: StudyPlan) {
    setStudy(previous => ({ ...previous, plans: { ...previous.plans, [scope]: next } }))
  }

  function start() {
    if (!track) return
    const started = Date.now()
    setNow(started)
    setStudy(previous => ({
      ...previous, attempts: {
        ...previous.attempts, [scope]: { track, contestId: contest?.id, topic, mode, count, started, index: 0, answers: {} },
      },
    }))
  }

  function updateAttempt(updated: Attempt) {
    setStudy(previous => ({ ...previous, attempts: { ...previous.attempts, [scope]: updated } }))
  }

  const active = reviewing ?? attempt
  const questions = active ? makeQuestions(active.track, active.topic).slice(0, active.count) : []
  const question = active && questions[active.index]
  const current = question && active ? active.answers[question.id] ?? emptyAnswer : emptyAnswer
  const answered = questions.filter(item => isAnswered(active?.answers[item.id])).length
  const completed = active ? questions.filter(item => completeAnswer(active.mode, active.answers[item.id])).length : 0
  const correct = questions.filter(item => matchesAnswer(active?.answers[item.id]?.result ?? '', item.result)).length
  const elapsed = active ? Math.max(0, Math.floor(((active.finished ?? now) - active.started) / 1000)) : 0
  const clock = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`
  const theme = track ? writingThemes[track][themeIndex] : ''
  const draftKey = `${scope}:${themeIndex}`
  const blocks = asBlocks(study.drafts[draftKey])
  const draft = notebookText(blocks)
  const savedVersions = study.essays.filter(item => item.key === draftKey)

  function finish() {
    if (!active || active.finished || completed !== active.count) return
    const result = { ...active, finished: Date.now(), answered, correct }
    setStudy(previous => ({
      ...previous, attempts: { ...previous.attempts, [scope]: result },
      history: [result, ...previous.history.filter(item => item.started !== result.started)],
    }))
    setMistakesOnly(false)
  }

  function chooseTheme(index: number) {
    setThemeIndex(index)
    setCheckedText('')
    setFinishedEssay('')
    setEssayStatus('')
  }

  function saveEssay() {
    if (!draft.trim()) return
    if (savedVersions[0]?.text === draft && JSON.stringify(asBlocks(savedVersions[0].blocks ?? savedVersions[0].text)) === JSON.stringify(blocks)) {
      setEssayStatus('Esta versão já está guardada.')
      return
    }
    const version = { id: Date.now(), key: draftKey, theme, text: draft, blocks }
    setStudy(previous => ({ ...previous, essays: [version, ...previous.essays] }))
    setEssayStatus('Versão guardada neste navegador.')
  }

  function printWriting(writing: Pick<EssayVersion, 'theme' | 'text' | 'blocks'>, page?: number) {
    flushSync(() => setPrintEssay({ ...writing, page }))
    window.print()
    setPrintEssay(undefined)
  }

  function changeAnswer(field: keyof Answer, value: string) {
    if (!active || !question) return
    updateAttempt({ ...active, answers: { ...active.answers, [question.id]: { ...current, [field]: value } } })
  }

  function navigate(next: Section) {
    if (!track) selectTrack(Object.hasOwn(contestViews, next) ? 'concursos' : 'enem')
    setReviewing(undefined)
    setMistakesOnly(false)
    setSection(next)
  }

  return <div className={styles.portal} data-study-portal data-theme={colorTheme}>
    <header className={styles.header}>
      <Link className={styles.brand} href="/">Trilha da Prova</Link>
      <div className={styles.headerTools}>
        <button type="button" className={`${styles.themeButton} study-secondary`} aria-pressed={colorTheme === 'dark'}
          disabled={!ready} onClick={toggleTheme}>Tema escuro</button>
        <Link href="/">Voltar ao site</Link>
      </div>
    </header>
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Menu do portal">
        <fieldset className={styles.tracks} disabled={!ready}>
          <legend>Sua trilha</legend>
          {(Object.keys(tracks) as Track[]).map(item => (
            <button key={item} onClick={() => selectTrack(item)} aria-pressed={track === item}>{tracks[item]}</button>
          ))}
        </fieldset>
        <nav className={styles.nav} aria-label="Áreas de estudo">
          {nav.map(([id, label]) => <button key={id} disabled={!ready}
            aria-current={track && section === id ? 'page' : undefined} onClick={() => navigate(id)}>{label}</button>)}
          {track === 'enem' && <button type="button" aria-current={section === 'sisu' ? 'page' : undefined}
            onClick={() => navigate('sisu')}>Cursos pelo Sisu</button>}
        </nav>
        <nav className={styles.nav} aria-label="Busca de concursos e provas">
          {Object.entries(contestViews).map(([id, label]) => <button key={id} disabled={!ready}
            aria-current={section === id ? 'page' : undefined} onClick={() => navigate(id as ContestView)}>{label}</button>)}
        </nav>
      </aside>
      <main className={styles.main} data-print-essay={printEssay ? '' : undefined}>
        <h1>Portal de estudos</h1>
      {storageFailed && <p role="status">O navegador não conseguiu salvar seus rascunhos. Mantenha esta página aberta durante o treino.</p>}
      {ready && !track && <>
        <p>Escolha Enem ou Concursos para abrir a agenda da sua trilha, ou informe sua disponibilidade para montar um plano.</p>
        <button type="button" onClick={() => navigate('perfil')}>Montar meu plano de estudo</button>
      </>}
      {track && <>
        {contest && section !== 'progresso' && <div className={styles.focusBanner}>
          <span>Preparação para <strong>{contest.organization}</strong> · {contest.notice}</span>
          {contestDays !== undefined && contestDays >= 0 && contestDays <= nearExamDays &&
            <button className="study-secondary" onClick={() => navigate('noticias')}>
              {contestDays === 0 ? 'Prova hoje' : `Prova em ${contestDays} ${contestDays === 1 ? 'dia' : 'dias'}`}
            </button>}
        </div>}
        <section className={section === 'progresso' ? styles.progressWorkspace : styles.workspace} aria-labelledby="study-heading">
          {(section === 'agenda' || Object.hasOwn(contestViews, section)) && <Agenda key={`${track}-${section}`} track={track}
            onSeeCourses={() => navigate('sisu')}
            selectedContestId={study.contestId} onSelectContest={selectContest}
            view={section === 'agenda' ? undefined : section as ContestView} onTrainEssay={theme => {
            chooseTheme(writingThemes[track].indexOf(theme))
            setSection('redacao')
          }} />}

          {section === 'sisu' && track === 'enem' && <Sisu />}

          {section === 'perfil' && <ProfileForm key={scope} initialTrack={track} initialContestId={contest?.id}
            profile={study.profiles[scope]} plan={plan} onSave={saveProfile} />}

          {section === 'plano' && <StudyPlanner key={scope} plan={plan} contest={contest} syllabus={study.syllabi[scope]} profile={study.profiles[scope]}
            results={scopedHistory} savedContests={savedContests} provider={providers.nvidia} onSave={savePlan} onSelect={selectContest}
            onSimulate={() => navigate('simulado')} onAgenda={() => navigate('agenda')} onMaterials={() => navigate('materiais')}
            onGeneral={() => setStudy(previous => ({ ...previous, contestId: undefined }))} />}

          {section === 'noticias' && <StudyNews contest={contest} plan={plan} change={track === 'concursos' ? study.contestChange : undefined}
            onPlan={() => navigate('plano')} />}

          {section === 'materiais' && <StudyMaterials key={scope} isContestTrack={track === 'concursos'} contest={contest} syllabus={study.syllabi[scope]}
            onSave={syllabus => setStudy(previous => ({ ...previous, syllabi: { ...previous.syllabi, [scope]: syllabus } }))}
            onAgenda={() => navigate('agenda')} />}

          {section === 'progresso' && <Progress results={scopedHistory}
            focus={contest?.organization ?? tracks[track]} exam={contest?.exam} plan={plan}
            essayCount={study.essays.filter(item => item.key.startsWith(`${scope}:`)).length}
            onPlan={() => navigate('plano')} onAgenda={() => navigate('agenda')} onSimulate={() => navigate('simulado')}
            onReview={id => {
              setReviewing(study.history.find(item => item.started === id))
              setMistakesOnly(false)
              setSection('simulado')
            }} />}

          {section === 'simulado' && <>
            <h2 id="study-heading">{active?.finished ? 'Revisão do simulado' : 'Simulado por tema'}</h2>
            {!active && <>
              <p>Treine com questões próprias de matemática. Na modalidade dissertativa, registre o cálculo e justifique a resposta.</p>
              {track === 'enem' && <p className="study-note">O treino dissertativo é complementar à prova objetiva do Enem.</p>}
              <div className={styles.fields}>
                <div><label htmlFor="test-topic">Tema</label><select id="test-topic" value={topic} onChange={e => setTopic(e.target.value as Topic)}>
                  {Object.entries(topics).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
                </select></div>
                <div><label htmlFor="test-mode">Modalidade</label><select id="test-mode" value={mode} onChange={e => setMode(e.target.value as Mode)}>
                  <option value="written">Dissertativa</option><option value="objective">Objetiva</option>
                </select></div>
                <div><label htmlFor="test-count">Questões</label><select id="test-count" value={count} onChange={e => setCount(Number(e.target.value))}>
                  {[10, 20, 30].map(size => <option key={size}>{size}</option>)}
                </select></div>
              </div>
              <button onClick={start}>Iniciar simulado</button>
            </>}
            {active && question && !active.finished && <>
              <div className={styles.progress}>
                <span>{topics[active.topic]} · Questão {active.index + 1} de {active.count}</span>
                <span aria-label="Tempo decorrido">{clock}</span>
              </div>
              <progress aria-label="Questões completas" value={completed} max={active.count} />
              <div className={styles.questionIndex} role="group" aria-label="Navegar pelas questões">
                {questions.map((item, index) => {
                  const done = completeAnswer(active.mode, active.answers[item.id])
                  return <button key={item.id} type="button" aria-current={index === active.index ? 'step' : undefined}
                    aria-label={`Questão ${index + 1}, ${done ? 'respondida' : 'pendente'}`}
                    data-complete={done} onClick={() => updateAttempt({ ...active, index })}>{index + 1}</button>
                })}
              </div>
              <h3>{question.prompt}</h3>
              {active.mode === 'written' ? <>
                <label htmlFor="test-result">Resultado numérico</label>
                <input id="test-result" value={current.result} onChange={e => changeAnswer('result', e.target.value)} maxLength={32} />
                <label htmlFor="test-reasoning">Justifique sua resposta</label>
                <textarea id="test-reasoning" value={current.reasoning} onChange={e => changeAnswer('reasoning', e.target.value)} maxLength={3000} rows={5} />
              </> : <fieldset className={styles.answers}>
                <legend>Selecione uma alternativa</legend>
                {question.options.map(option => (
                  <label key={option}><input type="radio" name={question.id} checked={current.result === String(option)} onChange={() => changeAnswer('result', String(option))} />{formatNumber(option)}</label>
                ))}
              </fieldset>}
              <div className={styles.actions}>
                <button className="study-secondary" disabled={active.index === 0} onClick={() => updateAttempt({ ...active, index: active.index - 1 })}>Anterior</button>
                <button className="study-secondary" disabled={active.index + 1 === active.count} onClick={() => updateAttempt({ ...active, index: active.index + 1 })}>Próxima</button>
                <button onClick={finish} disabled={completed < active.count}>Corrigir simulado</button>
              </div>
              <p aria-live="polite" className="study-note">{completed} de {active.count} questões completas. {completed === active.count
                ? 'Seu simulado está pronto para corrigir.'
                : active.mode === 'written' ? 'Preencha o resultado numérico e a justificativa em cada questão para liberar a correção.'
                  : 'Marque uma alternativa em cada questão para liberar a correção.'}</p>
            </>}
            {active?.finished && <>
              <p><strong>{correct} de {active.count} resultados corretos</strong> · {answered} respondidas · {clock}</p>
              <p>{active.count - correct} para revisar.</p>
              {active.mode === 'written' && <p className="study-note">O total considera o resultado numérico. Confira o raciocínio comparando sua justificativa com a resolução.</p>}
              <p>{correct < active.count ? 'Abra as questões abaixo para ver a resolução e o que treinar a seguir.' : 'Todos os resultados conferem. Revise a justificativa passo a passo para consolidar o método.'}</p>
              {correct < active.count && <button className="study-secondary" aria-pressed={mistakesOnly}
                onClick={() => setMistakesOnly(!mistakesOnly)}>{mistakesOnly ? 'Mostrar todas as questões' : 'Mostrar só as questões para revisar'}</button>}
              <div className={styles.review}>
                {questions.map((item, index) => {
                  const entry = active.answers[item.id] ?? emptyAnswer
                  const isCorrect = matchesAnswer(entry.result, item.result)
                  if (isCorrect && mistakesOnly) return null
                  const state = isCorrect ? 'Resultado correto' : entry.result.trim() ? 'Resultado divergente' : entry.reasoning.trim() ? 'Só justificativa' : 'Em branco'
                  return <details key={item.id}>
                    <summary>Questão {index + 1} <span className={isCorrect ? styles.correctMark : styles.reviewMark}>{state}</span></summary>
                    <h3>{item.prompt}</h3>
                    <p>Seu resultado: {entry.result || 'em branco'}. {active.mode === 'objective' ? 'Alternativa correta' : 'Resultado esperado'}: {formatNumber(item.result)}.</p>
                    {entry.reasoning && <p className="feedback-text"><strong>Sua justificativa</strong><br />{entry.reasoning}</p>}
                    <p><strong>{isCorrect ? 'Resolução' : 'Por que o resultado não confere'}</strong> {item.explanation}</p>
                    {!isCorrect && <p><strong>O que melhorar</strong> {item.tip} Revise {topics[active.topic].toLowerCase()} e refaça o cálculo antes de consultar o resultado.</p>}
                    {providers.nvidia && entry.reasoning.trim() && <Feedback label="NVIDIA" payload={{ kind: 'question', track, topic: active.topic, id: item.id, result: entry.result, answer: entry.reasoning }} />}
                  </details>
                })}
              </div>
              <div className={styles.actions}>
                {reviewing
                  ? <button onClick={() => { setReviewing(undefined); setSection('progresso') }}>Voltar ao progresso</button>
                  : <button onClick={() => {
                    setMistakesOnly(false)
                    setStudy(previous => {
                      const attempts = { ...previous.attempts }
                      delete attempts[scope]
                      return { ...previous, attempts }
                    })
                  }}>Novo simulado</button>}
                <button className="study-secondary" onClick={() => {
                  document.querySelectorAll<HTMLDetailsElement>(`.${styles.review} details`).forEach(el => { el.open = true })
                  window.print()
                }}>Imprimir revisão</button>
              </div>
            </>}
          </>}

          {section === 'redacao' && <>
            <h2 id="study-heading">Treino de redação</h2>
            <label htmlFor="essay-topic">Tema</label><select id="essay-topic" value={themeIndex} onChange={e => chooseTheme(Number(e.target.value))}>
              {themeLabels[track].map((item, i) => <option key={item} value={i}>{item}</option>)}
            </select>
            <p>{theme}</p>
            <details className={styles.exitNotice}>
              <summary>Roteiro de escrita</summary>
              <ol>{writingGuide[track].map(step => <li key={step}>{step}</li>)}</ol>
            </details>
            <h3>Meu caderno</h3>
            <Notebook key={draftKey} blocks={blocks} onPrintPage={page => printWriting({ theme, text: draft, blocks }, page)} onChange={next => {
              setStudy(previous => ({ ...previous, drafts: { ...previous.drafts, [draftKey]: next } }))
              setCheckedText('')
              setFinishedEssay('')
              setEssayStatus('')
            }} />
            <p className="study-note">{formatNumber(draft.length)} de {formatNumber(notebookLimit)} caracteres · Rascunho salvo neste navegador quando o armazenamento está disponível.</p>
            <div className={styles.actions}>
              <button disabled={!draft.trim() || finishedEssay === draftKey} onClick={() => { saveEssay(); setFinishedEssay(draftKey) }}>Terminei</button>
              <button className="study-secondary" disabled={!draft.trim()} onClick={saveEssay}>Guardar versão</button>
              <button className="study-secondary" disabled={!draft.trim()} onClick={() => setCheckedText(draft)}>Checar português</button>
              <button className="study-secondary" disabled={!draft.trim()} onClick={() => printWriting({ theme, text: draft, blocks })}>Imprimir redação</button>
            </div>
            {essayStatus && <p role="status">{essayStatus}</p>}
            {checkedText && <WritingReview key={checkedText} text={checkedText} />}
            {finishedEssay === draftKey && <>
              <h3>Corrigir redação</h3>
              {providers.openai
                ? <Feedback key={`${draftKey}:${draft}`} label="OpenAI" actionLabel="Corrigir redação com OpenAI"
                  payload={{ kind: 'essay', track, theme, answer: draft }} />
                : <p>A correção com IA está indisponível neste ambiente. Você pode usar a checagem de português e o roteiro de escrita.</p>}
            </>}
            {savedVersions.length > 0 && <>
              <h3>Minhas versões deste tema</h3>
              <div className={styles.review}>{savedVersions.map(version => <details key={version.id}>
                <summary>Versão de {formatStudyDate(version.id)}</summary>
                <NotebookText blocks={asBlocks(version.blocks ?? version.text)} />
                <button className="study-secondary" onClick={() => printWriting(version)}>Imprimir versão</button>
              </details>)}</div>
            </>}
            {printEssay && <NotebookPrint theme={printEssay.theme} blocks={asBlocks(printEssay.blocks ?? printEssay.text)} page={printEssay.page} />}
          </>}
        </section>
      </>}
      </main>
    </div>
    <footer className={styles.footer}>Ambiente de treino · Progresso salvo neste navegador.</footer>
  </div>
}
