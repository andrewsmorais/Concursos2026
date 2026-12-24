'use client'

import '@fontsource-variable/inter'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { BookOpenText, ChevronDown, Files, Menu, SquarePen, X } from 'lucide-react'
import { flushSync } from 'react-dom'
import CloudState from './cloud-state'
import { labels, type Membership } from '../../lib/subscription'
import StudyHistory from './study-history'
import ContestPractice from './contest-practice'
import Helper from './lumi'
import { validPhoto } from './photo-picker'
import StudyToday from './study-today'
import { performanceBySubject, type Memory } from '../../lib/reviews'
import { attemptLabel, attemptItems, draw, formatNumber, localExamForQuestion, localExamResult, matchesAnswer, objectiveExams, revisionCriteria, topicLabels, topics, tracks, writingGuide, writingThemes, type Question } from '../../lib/study'
import { chapterQuestions } from '../../lib/chapter-quiz'
import { chapterPractice, relatedChapters } from '../../lib/study-map'
import { tjspObjectiveThresholds } from '../../lib/tjsp-simulation'
import { enemBookletQuestions, enemYearsWithFullPapers, type EnemLanguage } from '../../lib/enem-booklets'
import { contestBookletForId, contestBookletQuestions, contestBooklets } from '../../lib/contest-booklets'
import type { EssayAssessment } from '../../lib/enem-writing'
import { EnemAssessmentForm, EnemAssessmentHistory } from './enem-assessment'
import type { ContestAssessment } from '../../lib/contest-writing'
import { ContestAssessmentForm, ContestAssessmentHistory } from './contest-assessment'
import EssayComparison from './essay-comparison'
import { lessons } from '../../lib/visual-lessons'
import { pastQuestions } from '../../lib/exam-history'
import { StudyPdf } from './study-pdf'
import { internalContestNotice, seresWritingFile } from '../../lib/contest-documents'
import type { PerformanceTopic, Topic, Track } from '../../lib/study'
import { contests, isPublishedContest, publishedContests, essayGuide, examFormats } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import { cycleSubjects, daysBetween, nearExamDays, studyDate } from '../../lib/study-plan'
import type { ContestChange, StudyLogEntry, StudyPlan, StudyProfile, Syllabus } from '../../lib/study-plan'
import WritingReview from './writing-review'
import Agenda from './agenda'
import Feedback, { FeedbackText } from './feedback'
import Notebook, { asBlocks, notebookText, NotebookPrint, NotebookText } from './notebook'
import type { WritingBlock } from './notebook'
import Progress, { formatStudyDate } from './progress'
import type { StudyResult } from './progress'
import StudyMaterials, { type Place } from './study-materials'
import PaperTools, { type PaperPrefs } from './paper-tools'
import Notes, { type StudyNote } from './notes'
import { availableBooks, chapterPlan, enemNotice } from '../../lib/study-library'
import StudyNews from './study-news'
import StudyCalendar from './study-calendar'
import StudyPlanner from './study-planner'
import PersonalProfileForm, { PortalSettings } from './study-profile'
import type { PersonalProfile } from './study-profile'
import type { ProfileChoice } from './study-setup'
import Sisu from './sisu'
import WritingTopicPicker from './writing-topic-picker'
import type { WritingChoice } from './writing-topic-picker'
import { contestWritingRubric, writingTopics } from '../../lib/writing-topics'
import { portalLanguages, portalText } from './portal-language'
import type { PortalLanguage } from './portal-language'
import { signOut } from '../entrar/actions'
import styles from './portal.module.css'

type Mode = 'written' | 'objective'
type ColorTheme = 'light' | 'dark'
type Section = 'agenda' | 'calendario' | 'simulado' | 'redacao' | 'progresso' | 'plano' | 'perfil' | 'configuracoes' | 'noticias' | 'materiais' | 'notas' | 'sisu' | 'pesquisar'
type Answer = { result: string; reasoning: string }
type Timer = { elapsed: number; runningSince?: number }
type Attempt = {
  track: Track; contestId?: string; topic: Topic; mode: Mode; count: number
  ids?: string[]; started: number; finished?: number; answers: Record<string, Answer>; timer?: Timer
  examView?: 'single' | 'list'; cursor?: string; flagged?: string[]; customLabel?: string
}
type FinishedAttempt = Attempt & StudyResult
type EssayVersion = {
  id: number; key: string; theme: string; text: string; blocks?: WritingBlock[]
  feedback?: Partial<Record<'NVIDIA' | 'OpenAI', string>>
  reviewed?: string[]
  assessment?: EssayAssessment
  contestAssessment?: ContestAssessment
}
export type Study = {
  bookmarks?: Record<string, Place>
  notes?: StudyNote[]
  paperPrefs?: PaperPrefs
  chapterSelection?: Record<string, string[]>
  reads?: Record<string, Record<string, number>>
  track?: Track
  attempt?: Attempt
  attempts: Record<string, Attempt>
  contestId?: string
  focusContestId?: string
  followedContests: string[]
  contestChange?: ContestChange
  plans: Record<string, StudyPlan>
  profiles: Record<string, StudyProfile>
  personalProfile?: PersonalProfile
  syllabi: Record<string, Syllabus>
  drafts: Record<string, string | WritingBlock[]>
  customEssayThemes: Record<string, string[]>
  lastWriting?: Record<string, WritingChoice>
  studyLog: Record<string, StudyLogEntry[]>
  errors?: Record<string, Memory>
  history: FinishedAttempt[]
  essays: EssayVersion[]
}
const storageKey = 'trilha-da-prova:estudo:v1'
const themeStorageKey = 'trilha-da-prova:tema'
const languageStorageKey = 'trilha-da-prova:idioma'
const emptyAnswer = { result: '', reasoning: '' }
const emptyStudy: Study = { drafts: {}, customEssayThemes: {}, studyLog: {}, history: [], essays: [], attempts: {}, plans: {}, profiles: {}, syllabi: {}, followedContests: [] }
const nav = [
  ['agenda', 'agenda'], ['simulado', 'exam'], ['redacao', 'essay'],
  ['progresso', 'progress'], ['materiais', 'materials'], ['notas','notes'], ['noticias', 'news'], ['configuracoes', 'settings'],
] as const
const emptyPersonalProfile: PersonalProfile = { name: '', age: '', email: '', phone: '' }
const preparationScope = (track: Track, contestId?: string) => track === 'concursos' && contestId ? `concurso:${contestId}` : track
const isAnswered = (answer?: Answer) => Boolean(answer?.result.trim() || answer?.reasoning.trim())
const completeAnswer = (mode: Mode, answer?: Answer) => Boolean(answer?.result.trim()
  && (mode === 'objective' || (/^-?\d+(?:[.,]\d+)?%?$/.test(answer.result.trim()) && answer.reasoning.trim())))
const elapsedTimer = (timer: Timer, now: number) => timer.elapsed
  + (timer.runningSince === undefined ? 0 : Math.max(0, now - timer.runningSince))
const formatClock = (ms: number) => {
  const seconds = Math.floor(Math.max(0, ms) / 1000)
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}

function ExamTimer({ timer, onToggle }: { timer: Timer; onToggle: () => void }) {
  const [now, setNow] = useState(0)
  const running = timer.runningSince !== undefined
  useEffect(() => {
    if (!running) return
    const interval = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(interval)
  }, [running])

  return <aside className={styles.examTimer} aria-label="Cronômetro do simulado">
    <strong>Cronômetro</strong>
    <time aria-label="Tempo registrado">{formatClock(elapsedTimer(timer, now))}</time>
    <button type="button" className="study-secondary" onClick={() => {
      setNow(Date.now())
      onToggle()
    }}>{running ? 'Pausar cronômetro' : timer.elapsed > 0 ? 'Retomar cronômetro' : 'Iniciar cronômetro'}</button>
  </aside>
}

export default function Portal({ providers, account, access, owner }: { owner?: boolean; access?: Membership; providers: { nvidia: boolean; openai: boolean; lumi:boolean; productionEssay:boolean }; account?: string }) {
  const accountStorage = account ? `${storageKey}:${account}` : storageKey
  const [study, setStudy] = useState<Study>(emptyStudy)
  const [ready, setReady] = useState(false)
  const [restoreId, setRestoreId] = useState(0)
  const [storageFailed, setStorageFailed] = useState(false)
  const [colorTheme, setColorTheme] = useState<ColorTheme>('light')
  const [language, setLanguage] = useState<PortalLanguage>('pt-BR')
  const copy = portalText[language]
  const [settingsKey,setSettingsKey] = useState(0)
  const [initialTab, setInitialTab] = useState<'billing' | 'profile' | 'preferences' | 'install' | 'history'>('preferences')
  const [section, setSection] = useState<Section>('agenda')
  const [simulationTarget, setSimulationTarget] = useState<string>()
  const [mobileMenu, setMobileMenu] = useState(false)
  const [preview,setPreview] = useState<string>()
  const [pastFilter,setPastFilter] = useState('')
  const [pastCount,setPastCount] = useState(10)
  const [foreign,setForeign] = useState<EnemLanguage>('ingles')
  const [bookletYear,setBookletYear] = useState<number>(enemYearsWithFullPapers[0])
  const [bookletDay,setBookletDay] = useState<1|2>(1)
  const [topic, setTopic] = useState<Topic>('misto')
  const [mode, setMode] = useState<Mode>('objective')
  const [count, setCount] = useState(10)
  const [essayChoice, setEssayChoice] = useState<WritingChoice>()
  const [writingPanel, setWritingPanel] = useState<'topic' | 'drafts' | 'guide'>()
  const feedbackStart = useRef<HTMLHeadingElement>(null)
  const [reviewing, setReviewing] = useState<FinishedAttempt>()
  const [mistakesOnly, setMistakesOnly] = useState(false)
  const [deliveryOpen, setDeliveryOpen] = useState(false)
  const [checkedText, setCheckedText] = useState('')
  const [finishedEssay, setFinishedEssay] = useState('')
  const [essayStatus, setEssayStatus] = useState('')
  const [printEssay, setPrintEssay] = useState<Pick<EssayVersion, 'theme' | 'text' | 'blocks'> & { page?: number }>()

  useEffect(() => {
    try {
      if (localStorage.getItem(themeStorageKey) === 'dark') setColorTheme('dark')
      const savedLanguage = localStorage.getItem(languageStorageKey)
      if (savedLanguage && Object.hasOwn(portalLanguages, savedLanguage)) setLanguage(savedLanguage as PortalLanguage)
      const saved = localStorage.getItem(accountStorage)
      if (saved) {
        const previous: Partial<Study> = JSON.parse(saved)
        const { attempt: last, ...savedStudy } = previous
        const restored = { ...emptyStudy, ...savedStudy, contestId: savedStudy.focusContestId }
        if (last?.finished && !restored.history.some(item => item.started === last.started)) {
          const questions = attemptItems(last)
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
    const preview = new URLSearchParams(window.location.search).get('livro')
    if (preview) setPreview(preview)
    const requestedTrack = new URLSearchParams(window.location.search).get('trilha')
    if (requestedTrack === 'enem' || requestedTrack === 'concursos') {
      setStudy(previous => ({ ...previous, track: previous.track ?? requestedTrack }))
      setSection(requestedTrack === 'enem' ? 'calendario' : 'pesquisar')
    }
    const url = new URL(window.location.href)
    const requestedSection = url.searchParams.get('secao')
    const target = requestedSection === 'provas' ? 'pesquisar' : requestedSection
    if (requestedSection === 'provas') {
      url.searchParams.set('secao', 'pesquisar')
      window.history.replaceState(null, '', url)
    }
    if (target === 'agenda' || target === 'plano' || target === 'progresso' || target === 'simulado' || target === 'pesquisar') {
      setStudy(previous => ({ ...previous, track: previous.track ?? (target === 'pesquisar' ? 'concursos' : 'enem') }))
      setSection(target)
    }
    if (target === 'notas' || target === 'redacao' || target === 'apostila' || target === 'instalar' || target === 'historico') {
      setStudy(previous => ({ ...previous, track: previous.track ?? 'enem' }))
      if (target === 'instalar' || target === 'historico') {
        setInitialTab(target === 'instalar' ? 'install' : 'history')
        setSection('configuracoes')
      } else setSection(target === 'apostila' ? 'materiais' : target === 'notas' ? 'notas' : 'redacao')
    }
    setReady(true)
  }, [accountStorage])

  function selectTheme(next: ColorTheme) {
    setColorTheme(next)
    try {
      localStorage.setItem(themeStorageKey, next)
    } catch {
      // The setting still applies for this visit when storage is unavailable.
    }
  }

  function selectLanguage(next: PortalLanguage) {
    setLanguage(next)
    try {
      localStorage.setItem(languageStorageKey, next)
    } catch {
      // The language still applies for this visit.
    }
  }

  useEffect(() => {
    if (!ready || account) return
    try {
      localStorage.setItem(accountStorage, JSON.stringify(study))
    } catch {
      setStorageFailed(true)
    }
  }, [account, accountStorage, ready, study])

  const [collapsed, setCollapsed] = useState(false)
  const [selectedNote, setSelectedNote] = useState<string>()
  const simTarget = section === 'simulado' && !reviewing ? simulationTarget : undefined
  const track = simTarget ? (simTarget === 'enem' ? 'enem' : 'concursos') : study.track
  const focusedContest = study.track === 'concursos' ? publishedContests.find(item => item.id === study.focusContestId) : undefined
  const contest = simTarget ? publishedContests.find(item => item.id === simTarget) : focusedContest
  const examFormat = contest && examFormats[contest.id]
  const contestExams = objectiveExams(contest?.id)
  const historicalContest = contestBooklets.find(item => item.contestId === contest?.id)
  const scope = preparationScope(track ?? 'enem', contest?.id)
  const editions = availableBooks(studyDate())
  const focus = editions.find(e => e.scope === scope)
  const chosenEdition = editions.find(e => e.scope === preview) ?? focus
  const edition = chosenEdition ?? editions[0]
  const bookScope = edition.scope
  const bookmark = study.bookmarks?.[bookScope]
  const place = bookmark?.scope === bookScope ? bookmark : undefined
  const planSyllabus = study.syllabi[scope] ?? (focus?.topics ? {
    topics: focus.topics, role:focus.subtitle.split(' · Prova')[0], source:'catalog' as const,
  } : undefined)
  const prefs = study.paperPrefs ?? { tone: 'white', zoom: 100 }
  function turn(value: Place) {
    const url = new URL(window.location.href)
    const focusScope = preparationScope(study.track ?? 'enem', focusedContest?.id)
    if (value.scope === focusScope) url.searchParams.delete('livro')
    else url.searchParams.set('livro',value.scope)
    window.history.replaceState(null,'',url)
    setPreview(value.scope === focusScope ? undefined : value.scope)
    if (value.chapter) setStudy(current => ({ ...current, bookmarks: { ...current.bookmarks, [value.scope]:value } }))
  }
  function saveNote(note: StudyNote, open: boolean) {
    setStudy(current => ({ ...current, notes: [note,...(current.notes ?? []).filter(n => n.id !== note.id)] }))
    if (open) { setSelectedNote(note.id); navigate('notas') }
  }
  const attempt = study.attempts[scope]
  const writtenAllowed = ['matematica','percentual','proporcao'].includes(topic)
  const plan = study.plans[scope]
  const personalProfile = study.personalProfile ?? { ...emptyPersonalProfile, studySupport: study.profiles[scope]?.studySupport }
  const studyLog = study.studyLog[scope] ?? []
  const scopedHistory = study.history.filter(item => preparationScope(item.track, item.contestId) === scope)
  const contestDays = contest ? daysBetween(studyDate(), contest.exam) : undefined
  const savedContests = track === 'concursos' ? publishedContests.filter(item => {
    const key = preparationScope('concursos', item.id)
    return item.id === contest?.id || study.followedContests.includes(item.id) || study.plans[key] || study.attempts[key] || study.syllabi[key]
      || study.history.some(result => result.contestId === item.id)
      || study.essays.some(essay => essay.key.startsWith(`${key}:`))
  }) : []
  function resetStudyView() {
    // The URL can set the initial track. Explicit selections take precedence on reload.
    const url = new URL(window.location.href)
    setPreview(undefined)
    setPastFilter('')
    setTopic('misto')
    if (url.searchParams.has('livro') || url.searchParams.has('trilha') || url.searchParams.has('secao')) {
      url.searchParams.delete('livro')
      url.searchParams.delete('trilha')
      url.searchParams.delete('secao')
      window.history.replaceState(null, '', url)
    }
    setEssayChoice(undefined)
    setWritingPanel(undefined)
    setReviewing(undefined)
    setMistakesOnly(false)
    setCheckedText('')
    setFinishedEssay('')
    setEssayStatus('')
  }

  function selectTrack(next: Track) {
    setMobileMenu(false)
    setSimulationTarget(undefined)
    if (study.track !== next) setSection(next === 'enem' ? 'calendario' : 'pesquisar')
    setStudy(previous => ({ ...previous, track: next }))
    resetStudyView()
  }

  function confirmContestChange(next: Contest): ContestChange | false | undefined {
    const previous = contests.find(item => item.id === study.focusContestId)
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

  function selectContest(next: Contest, destination: 'plano'|'materiais'|'agenda' = 'plano') {
    const change = confirmContestChange(next)
    if (change === false) return
    setStudy(current => ({
      ...current, track: 'concursos', contestId: next.id, focusContestId: next.id,
      followedContests: [...new Set([...current.followedContests, next.id])],
      contestChange: change ?? current.contestChange,
    }))
    resetStudyView()
    navigate(destination)
  }

  function selectSimulationTarget(value: string) {
    setSimulationTarget(value)
    setPastFilter('')
    setTopic('misto')
    setMistakesOnly(false)
    setDeliveryOpen(false)
  }

  function openContestBook(targetScope: string) {
    navigate('materiais')
    turn({ scope: targetScope, chapter: '', view: 'text' })
  }

  function openContestWriting() {
    navigate('redacao')
    if (!contest) return
    const topic = writingTopics('concursos', contest.id, study.customEssayThemes[scope] ?? [])[0]
    chooseTheme({ track: 'concursos', contestId: contest.id, year: topic.year?.toString() ?? '', topicId: topic.id })
  }

  function clearContestFocus() {
    setStudy(previous => ({ ...previous, contestId: undefined, focusContestId: undefined }))
    resetStudyView()
    navigate(section)
  }

  function saveSetup(choice: ProfileChoice) {
    const target = choice.track === 'concursos' ? publishedContests.find(item => item.id === choice.contestId) : undefined
    const change = target ? confirmContestChange(target) : undefined
    if (change === false) return false
    const key = preparationScope(choice.track, target?.id)
    const today = studyDate()
    setStudy(current => {
      const existing = current.plans[key]
      const nextPlan = {
        ...existing, ...choice.availability, startsOn: existing?.startsOn ?? today, completed: existing?.completed ?? {},
      }
      const focusContestId = choice.track === 'concursos' ? target?.id : current.focusContestId
      return {
        ...current,
        track: choice.track,
        contestId: focusContestId,
        focusContestId,
        followedContests: target ? [...new Set([...current.followedContests, target.id])] : current.followedContests,
        contestChange: change ?? current.contestChange,
        profiles: { ...current.profiles, [key]: choice.profile },
        plans: { ...current.plans, [key]: nextPlan },
      }
    })
    resetStudyView()
    setSection('agenda')
    const url = new URL(window.location.href)
    url.searchParams.set('secao','agenda')
    window.history.replaceState(null,'',url)
    requestAnimationFrame(() => document.getElementById('study-heading')?.focus())
    return true
  }

  function savePlan(next: StudyPlan) {
    setStudy(previous => ({ ...previous, plans: { ...previous.plans, [scope]: next } }))
  }

  function addStudyLog(logScope: string, entry: StudyLogEntry) {
    setStudy(previous => {
      const current = previous.studyLog[logScope] ?? []
      if (current.some(item => item.id === entry.id)) return previous
      return { ...previous, studyLog: { ...previous.studyLog, [logScope]: [entry, ...current] } }
    })
  }

  function removeStudyLog(id: string) {
    setStudy(previous => ({ ...previous, studyLog: {
      ...previous.studyLog, [scope]: (previous.studyLog[scope] ?? []).filter(item => item.id !== id),
    } }))
  }

  function addEssayToAgenda(version: EssayVersion) {
    addStudyLog(writingScope, { id: `redacao:${version.id}`, date: studyDate(version.id), kind: 'redacao',
      count: 1, minutes: 0, subject: version.theme })
  }

  const historical = pastFilter ? pastQuestions.filter(q => q.subject === pastFilter)
    : pastQuestions.filter(q => !['ingles','espanhol'].includes(q.subject) || q.subject === foreign).slice(0,pastCount)
  const chapters = focus ? chapterPlan(scope !== 'enem',study.syllabi[scope],study.chapterSelection?.[scope],focus.preset).selected : []
  const bookIds = chapters.flatMap(key => chapterQuestions.filter(q => q.chapter === key).map(q => q.id))
  function start(ids?: string[], customLabel?: string) {
    if (!track || (ids && !ids.length)) return
    const started = Date.now()
    setStudy(previous => ({
      ...previous, attempts: {
        ...previous.attempts, [scope]: { track, contestId: contest?.id, topic: ids ? 'misto' : topic,
          mode: !ids && writtenAllowed ? mode : 'objective', count: ids?.length ?? count,
          ids: ids ?? draw(track,topic,count), started, answers: {}, timer: { elapsed: 0 }, examView:'single', customLabel },
      },
    }))
  }

  function updateAttempt(updated: Attempt) {
    setStudy(previous => ({ ...previous, attempts: { ...previous.attempts, [scope]: updated } }))
  }

  function prepareNewAttempt() {
    setReviewing(undefined)
    setMistakesOnly(false)
    setStudy(previous => {
      if (!previous.attempts[scope]?.finished) return previous
      const attempts = { ...previous.attempts }
      delete attempts[scope]
      return { ...previous, attempts }
    })
  }

  const active = reviewing ?? attempt
  const questions = active ? attemptItems(active) : []
  const questionNumber = (question: Question, index: number) => active?.customLabel ? index + 1 : question.number ?? index + 1
  const currentQuestion = questions.find(item=>item.id===active?.cursor) ?? questions[0]
  const currentIndex = questions.indexOf(currentQuestion)
  const singleQuestion = active?.examView !== 'list'
  const pending = questions.filter(item=>active && !completeAnswer(active.mode,active.answers[item.id]))
  const marked = questions.filter(item=>active?.flagged?.includes(item.id))
  const isEnemBooklet = active?.ids?.[0]?.startsWith('inep-caderno-')
  const activeContestBooklet = contestBookletForId(active?.ids?.[0])
  const activeBooklet = isEnemBooklet || activeContestBooklet ? questions[0]?.exam : undefined
  const localExam = localExamForQuestion(active?.ids?.[0])
  const isTjspSimulation = !active?.customLabel && localExam?.prefix.startsWith('tjsp2607-')
  const localResult = active?.finished && !active.customLabel && localExam && active.ids?.length === localExam.questions.length &&
    active.ids.every((id,i) => id === localExam.questions[i].id) ? localExamResult(localExam,active.answers) : undefined
  const answered = questions.filter(item => isAnswered(active?.answers[item.id])).length
  const completed = active ? questions.filter(item => completeAnswer(active.mode, active.answers[item.id])).length : 0
  const correct = questions.filter(item => matchesAnswer(active?.answers[item.id]?.result ?? '', item.result)).length
  const savedChoice = study.lastWriting?.[scope]
  const writingChoice = (essayChoice && (!essayChoice.contestId || isPublishedContest(essayChoice.contestId)) ? essayChoice : undefined)
    ?? (savedChoice && preparationScope(savedChoice.track,savedChoice.contestId) === scope ? savedChoice : {
    track: track ?? 'enem', contestId: contest?.id ?? '', year: '', topicId: writingTopics(track ?? 'enem',contest?.id ?? '',[])[0].id,
  })
  const writingScope = preparationScope(writingChoice.track, writingChoice.contestId || undefined)
  const writingRubric = writingChoice.track === 'concursos' ? contestWritingRubric(writingChoice.contestId) : undefined
  const writingNotice = internalContestNotice(writingChoice.contestId)
  const essayTopics = writingTopics(writingChoice.track, writingChoice.contestId, study.customEssayThemes[writingScope] ?? [])
  const selectedTopic = essayTopics.find(item => item.id === writingChoice.topicId)
  const theme = selectedTopic?.title ?? ''
  const draftKey = `${writingScope}:${writingChoice.topicId}`
  const blocks = asBlocks(study.drafts[draftKey])
  const draft = notebookText(blocks)
  const savedVersions = study.essays.filter(item => item.key === draftKey)
  const recentDrafts = section === 'redacao' ? [writingScope].flatMap(key => {
    const track = key === 'enem' ? 'enem' as const : 'concursos' as const
    const contestId = key.split(':')[1] ?? ''
    return writingTopics(track, contestId, study.customEssayThemes[key] ?? []).flatMap(topic => {
      const writing = study.drafts[`${key}:${topic.id}`]
      if (!writing) return []
      const sheets = asBlocks(writing)
      const text = notebookText(sheets).trim()
      if (!text) return []
      const choice = { track, contestId, year: topic.year?.toString() ?? '', topicId: topic.id }
      const label = contests.find(item => item.id === contestId)?.organization ?? tracks[track]
      return [{ choice, title: topic.title, text, label, modified: Math.max(...sheets.map(sheet => sheet.modified ?? 0)) }]
    })
  }).sort((a, b) => b.modified - a.modified) : []

  function finish() {
    if (!active || active.finished || completed !== active.count) return
    const finished = Date.now()
    const result = { ...active, finished, answered, correct,
      timer: active.timer ? { elapsed: elapsedTimer(active.timer, finished) } : { elapsed: 0 } }
    setStudy(previous => ({
      ...previous, attempts: { ...previous.attempts, [scope]: result },
      history: [result, ...previous.history.filter(item => item.started !== result.started)],
    }))
    addStudyLog(scope, { id: `simulado:${active.started}`, date:studyDate(finished),kind:'simulado',count:1,
      minutes:Math.ceil(Math.max(result.timer.elapsed,0)/60000), subject:attemptLabel(active) })
    setMistakesOnly(false)
    setDeliveryOpen(false)
  }

  function chooseTheme(choice: WritingChoice) {
    setEssayChoice(choice)
    if (choice.topicId) setStudy(previous => ({ ...previous, lastWriting: { ...previous.lastWriting, [preparationScope(choice.track,choice.contestId)]: choice } }))
    setCheckedText('')
    setFinishedEssay('')
    setEssayStatus('')
  }

  function saveCustomTheme(title: string) {
    setStudy(previous => ({ ...previous, customEssayThemes: {
      ...previous.customEssayThemes,
      [writingScope]: [...new Set([...(previous.customEssayThemes[writingScope] ?? []), title])],
    } }))
    chooseTheme({ ...writingChoice, year: '', topicId: `custom:${title}` })
    setWritingPanel(undefined)
  }

  function saveEssay(finished=false) {
    if (!draft.trim()) return
    if (savedVersions[0]?.text === draft && JSON.stringify(asBlocks(savedVersions[0].blocks ?? savedVersions[0].text)) === JSON.stringify(blocks)) {
      if (finished) addEssayToAgenda(savedVersions[0])
      setEssayStatus('Esta versão já está guardada.')
      return
    }
    const version = { id: Date.now(), key: draftKey, theme, text: draft, blocks }
    if (finished) addEssayToAgenda(version)
    setStudy(previous => ({ ...previous, essays: [version, ...previous.essays] }))
    setEssayStatus(storageFailed ? 'Versão disponível apenas nesta sessão.' : 'Versão guardada.')
  }

  function saveFeedback(id: number, provider: 'NVIDIA' | 'OpenAI', text: string) {
    setStudy(previous => ({ ...previous, essays: previous.essays.map(item => item.id === id
      ? { ...item, feedback: { ...item.feedback, [provider]: text } } : item) }))
  }

  function assessEnemEssay(version: EssayVersion) {
    return <EnemAssessmentForm key={version.id} assessment={version.assessment} onSave={assessment => {
      setStudy(previous => ({ ...previous, essays: previous.essays.map(item =>
        item.id === version.id ? { ...item, assessment } : item) }))
    }}/>
  }

  function assessContestEssay(version: EssayVersion) {
    return <ContestAssessmentForm key={version.id} scale={writingRubric?.scale} manualScore={Boolean(writingRubric && 'manualScore' in writingRubric)} assessment={version.contestAssessment} onSave={contestAssessment => {
      setStudy(previous => ({ ...previous, essays: previous.essays.map(item =>
        item.id === version.id ? { ...item, contestAssessment } : item) }))
    }}/>
  }

  function selfReview(version: EssayVersion) {
    const criteria = writingRubric?.criteria ?? revisionCriteria[writingChoice.track]
    const done = version.reviewed ?? []
    return <details className={styles.exitNotice}>
      <summary>Minha revisão · {criteria.filter(([title]) => done.includes(title)).length} de {criteria.length} itens</summary>
      <p className="study-note">{writingChoice.track === 'enem'
        ? <>Revise o texto pelas cinco competências do Enem. <a href={essayGuide} target="_blank" rel="noopener noreferrer">Cartilha do Inep</a></>
        : writingRubric ? writingRubric.format
          : 'Use este roteiro geral com o enunciado e os critérios do edital da sua banca.'}</p>
      {criteria.map(([title, question]) => <label key={title} className={styles.reviewCheck}>
        <input type="checkbox" checked={done.includes(title)} onChange={event => {
          const reviewed = event.target.checked ? [...done, title] : done.filter(entry => entry !== title)
          setStudy(previous => ({ ...previous, essays: previous.essays.map(item =>
            item.id === version.id ? { ...item, reviewed } : item) }))
        }} />
        <span><strong>{title}</strong>{question}</span>
      </label>)}
    </details>
  }

  function printWriting(writing: Pick<EssayVersion, 'theme' | 'text' | 'blocks'>, page?: number) {
    flushSync(() => setPrintEssay({ ...writing, page }))
    window.print()
    setPrintEssay(undefined)
  }

  function changeAnswer(id: string, field: keyof Answer, value: string) {
    if (!attempt || attempt.finished) return
    updateAttempt({ ...attempt, answers: { ...attempt.answers, [id]: { ...(attempt.answers[id] ?? emptyAnswer), [field]: value } } })
  }

  function navigate(next: Section) {
    const url = new URL(window.location.href)
    if (!track) selectTrack(next === 'pesquisar' ? 'concursos' : 'enem')
    if(next==='configuracoes') setSettingsKey(n=>n+1)
    setInitialTab('preferences')
    if (next !== 'simulado') setSimulationTarget(undefined)
    url.searchParams.delete('secao')
    url.searchParams.delete('trilha')
    if (next !== 'materiais') { setPreview(undefined); url.searchParams.delete('livro') }
    if (next !== 'redacao') { setEssayChoice(undefined); setWritingPanel(undefined) }
    if (['agenda','plano','progresso','simulado','redacao','pesquisar'].includes(next)) url.searchParams.set('secao',next)
    if (next === 'materiais' || next === 'notas') url.searchParams.set('secao', next === 'materiais' ? 'apostila' : next)
    window.history.replaceState(null, '', url)
    setMobileMenu(false)
    setReviewing(undefined)
    setMistakesOnly(false)
    setDeliveryOpen(false)
    setSection(next)
    window.scrollTo({ top: 0 })
  }

  function practice(suggested: PerformanceTopic) {
    if (!attempt || attempt.finished) {
      const author = Object.hasOwn(topics,suggested)
      setTopic(author ? suggested as Topic : 'misto')
      setPastFilter(!author && pastQuestions.some(q => q.subject === suggested) ? suggested : '')
      setMode('objective')
      prepareNewAttempt()
    }
    navigate('simulado')
  }

  function practiceSelection(ids: string[]) {
    if (!attempt || attempt.finished) start(ids)
    navigate('simulado')
  }

  function goToQuestion(id: string) {
    if (!active || active.finished) return
    updateAttempt({ ...active,cursor:id })
    requestAnimationFrame(() => document.getElementById(`test-${id}`)?.focus())
  }

  function reviewTools(question: Question) {
    const related = relatedChapters(question,focus?.preset ?? [])
    const exact = question.chapter ?? question.exam?.chapter
    const selected = related[0]
    const next = chapterPractice(related,question.id).slice(0,3).map(item=>item.id)
    if (!selected) return track === 'enem' ? <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={()=>navigate('materiais')}>Abrir mapa do Enem</button>
    </div> : null
    return <div className={styles.actions}>
      <button type="button" className="study-secondary" onClick={() => {
        navigate('materiais')
        turn({scope,chapter:selected,view:'sheet'})
      }}>{selected === exact ? 'Revisar capítulo na apostila' : 'Ver material da disciplina'}</button>
      {next.length > 0 && <button type="button" className="study-secondary" onClick={()=>practiceSelection(next)}>
        {attempt && !attempt.finished ? 'Retomar simulado' : 'Praticar questões relacionadas'}
      </button>}
    </div>
  }

  return <div className={styles.portal} lang={language} data-tone={prefs.tone} data-collapsed={collapsed || undefined} style={{'--page-zoom': prefs.zoom/100} as React.CSSProperties} data-study-portal data-theme={colorTheme} data-writing={track && section === 'redacao' || undefined}>
    <header className={styles.header}>
      <button type="button" className={styles.menuToggle} aria-label={copy.menu} aria-expanded={mobileMenu || (!collapsed && ready && window.matchMedia("(min-width:851px)").matches)}
        aria-controls="portal-navigation" onClick={() => window.matchMedia("(min-width:851px)").matches ? setCollapsed(!collapsed) : setMobileMenu(!mobileMenu)}>
        {mobileMenu ? <X size={22} /> : <Menu size={22} />}
      </button>
      <Link className={styles.brand} href="/"><img src="/trilha.svg" alt="" width={34} height={34}/>Trilha da Prova</Link>
      <div className={styles.headerTools}>
        <button type="button" className={styles.avatar} aria-label="Abrir meu perfil" title={personalProfile.name||copy.profile}
          disabled={!ready} onClick={()=>{navigate('configuracoes'); setInitialTab('profile')}}>
          {validPhoto(personalProfile.photo) ? <img src={personalProfile.photo} width={36} height={36} alt=""/> :
            personalProfile.name?.slice(0,1).toUpperCase() || <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>}
        </button>
        <div className={styles.accountNav} data-open={mobileMenu}>
          {account ? <form action={signOut}><button type="submit" className="study-secondary">{copy.signOut}</button></form>
            : <Link href="/entrar">{copy.signIn}</Link>}
          <Link href="/">{copy.home}</Link>
        </div>
      </div>
    </header>
    <div className={styles.layout}>
      <aside className={styles.sidebar} id="portal-navigation" data-open={mobileMenu} aria-label={copy.menu}>
        <fieldset className={styles.tracks} disabled={!ready}>
          <legend>{copy.track}</legend>
          {(Object.keys(tracks) as Track[]).map(item => (
            <button key={item} onClick={() => selectTrack(item)} aria-pressed={study.track === item}>{tracks[item]}</button>
          ))}
        </fieldset>
        <nav className={styles.nav} aria-label={copy.studyAreas}>
          {nav.map(([id, label]) => <button key={id} disabled={!ready}
            aria-current={track && (section === id || (section==='plano' && id==='agenda')) ? 'page' : undefined} onClick={() => { if (id === "notas") setSelectedNote(undefined); navigate(id) }}>{copy[label]}</button>)}
          {track === 'enem' && <button type="button" aria-current={section === 'calendario' ? 'page' : undefined}
            onClick={() => navigate('calendario')}>{copy.calendar}</button>}
          {track === 'enem' && <button type="button" aria-current={section === 'sisu' ? 'page' : undefined}
            onClick={() => navigate('sisu')}>{copy.sisu}</button>}
        </nav>
        <nav className={styles.nav} aria-label={copy.searchMenu}>
          <button disabled={!ready} aria-current={section === 'pesquisar' ? 'page' : undefined}
            onClick={() => navigate('pesquisar')}>{copy.contests}</button>
        </nav>
        {owner && <Link className={styles.owner} href="/super-admin" prefetch={false}>Super Admin ↗</Link>}
      </aside>
      <main className={styles.main} data-print-essay={printEssay ? '' : undefined}>
        <h1>{track && section === 'redacao' ? copy.essay : copy.title}{study.track && <span className={styles.focusTag}>Em foco · {focusedContest?.organization ?? tracks[study.track]}</span>}</h1>
      {ready && account && <CloudState account={account} storage={accountStorage} study={study}
        writable={access?.status !== 'unavailable'} restore={data => {
          setRestoreId(id => id + 1)
          setStudy({ ...emptyStudy, ...data, contestId: data.focusContestId })
          setReviewing(undefined)
          setEssayChoice(undefined)
          setFinishedEssay('')
          setCheckedText('')
        }} />}
      {access && !access.active && <p role="status">{labels[access.status]}. <Link href="/assinar">Ver assinatura</Link> · <button className="study-secondary" onClick={() => navigate('configuracoes')}>Abrir configurações e histórico</button></p>}
      {storageFailed && <p role="status">O navegador não conseguiu salvar seus rascunhos. Mantenha esta página aberta durante o treino.</p>}
      {ready && !track && <>
        <p>Escolha Enem ou Concursos ou informe sua disponibilidade para montar um plano.</p>
        <button type="button" onClick={() => navigate('plano')}>Montar meu plano de estudo</button>
      </>}
      {track && (!access || access.active || section === 'configuracoes') && <>
        {contest && !simTarget && section !== 'progresso' && section !== 'materiais' && section !== 'notas' && <div className={styles.focusBanner}>
          <span>Preparação para <strong>{contest.organization}</strong> · {contest.notice}</span>
          {contestDays !== undefined && contestDays >= 0 && contestDays <= nearExamDays &&
            <button className="study-secondary" onClick={() => navigate('noticias')}>
              {contestDays === 0 ? 'Prova hoje' : `Prova em ${contestDays} ${contestDays === 1 ? 'dia' : 'dias'}`}
            </button>}
          <button className="study-secondary" onClick={clearContestFocus}>Limpar foco</button>
        </div>}
        <section key={restoreId} lang="pt-BR" className={section === 'progresso' ? styles.progressWorkspace : styles.workspace} aria-labelledby="study-heading">
          {(section === 'materiais' && chosenEdition || section === 'redacao' || section === 'notas' && selectedNote && study.notes?.some(n => n.id === selectedNote)) && <PaperTools key={section} prefs={prefs}
            change={paperPrefs => setStudy(prev => ({ ...prev, paperPrefs }))}/>}
          {section === 'notas' && <Notes scope={scope} key={scope} notes={study.notes ?? []} selected={selectedNote} onSelect={setSelectedNote}
            storageFailed={storageFailed} onChange={notes => setStudy(prev => ({ ...prev, notes }))}
            onBack={({scope,chapter,view,fragments}) => { turn({scope,chapter,view, part:fragments[0]?.part}); navigate('materiais') }}
            onPrint={(note,page) => printWriting({ theme: note.title || 'Notas', text: notebookText(note.blocks), blocks: note.blocks },page)}/>}
          {(section==='agenda'||section==='plano') && <nav className={styles.profileTabs} aria-label={copy.agenda}>
            <button type="button" className="study-secondary" aria-current={section==='agenda'?'page':undefined} onClick={()=>navigate('agenda')}>Agenda</button>
            <button type="button" className="study-secondary" aria-current={section==='plano'?'page':undefined} onClick={()=>navigate('plano')}>Plano de estudo</button>
          </nav>}
          {section === 'agenda' && <><StudyToday entries={studyLog} key={'today-' + scope} plan={plan} track={track} syllabus={planSyllabus}
            focus={contest ? `${contest.organization} · ${contest.title.split(' · ')[0]}` : tracks[track]}
            profile={study.profiles[scope]} exam={contest?.exam} enabled={Boolean(personalProfile.studySupport)} stats={personalProfile.studySupport ? performanceBySubject(scopedHistory) : []}
            ongoing={Boolean(attempt && !attempt.finished)} onSave={savePlan} onPlan={()=>navigate('plano')}
            onChooseContest={track === 'concursos' && !contest ? () => navigate('pesquisar') : undefined}
            onPractice={practice} onMaterials={() => navigate('materiais')} />
          <StudyCalendar groups={cycleSubjects(track,planSyllabus,study.profiles[scope])} onSave={savePlan} key={scope} plan={plan} contest={contest} entries={studyLog}
            onAdd={entry => addStudyLog(scope, entry)} onRemove={removeStudyLog}
            onMaterials={() => navigate('materiais')} onPractice={() => navigate('simulado')} onWriting={() => navigate('redacao')}
            onOfficial={() => navigate(track === 'enem' ? 'calendario' : 'pesquisar')} /></>}
          {(section === 'calendario' || section === 'pesquisar') && <Agenda key={`${track}-${section}`} track={track}
            onSeeCourses={() => navigate('sisu')}
            selectedContestId={contest?.id} onSelectContest={selectContest}
            onContestAgenda={item => selectContest(item, 'agenda')}
            onContestBook={item => openContestBook(preparationScope('concursos', item.id))}
            onContestSimulation={item => {
              navigate('simulado')
              selectSimulationTarget(item.id)
            }}
            view={section === 'pesquisar' ? section : undefined} onTrainEssay={theme => {
            chooseTheme({ track: 'enem', contestId: '', year: '', topicId: String(writingThemes.enem.indexOf(theme)) })
            setWritingPanel(undefined)
            setSection('redacao')
          }} />}

          {section === 'sisu' && track === 'enem' && <Sisu />}

          {section === 'configuracoes' && <PortalSettings key={settingsKey+'-'+initialTab} access={access}
            profilePanel={openBilling => <PersonalProfileForm access={access} profile={personalProfile}
              onSave={personalProfile => setStudy(previous => ({ ...previous, personalProfile }))}
              onSettings={openBilling} />}
            historyPanel={<StudyHistory study={study} />}
            language={language} onLanguage={selectLanguage} theme={colorTheme} onTheme={selectTheme} initialTab={initialTab}
            hasProfile={Boolean(personalProfile.photo || personalProfile.name || personalProfile.age || personalProfile.email || personalProfile.phone)}
            onClear={() => setStudy(previous => ({ ...previous, personalProfile: { ...emptyPersonalProfile, studySupport: personalProfile.studySupport } }))} />}

          {section === 'plano' && <StudyPlanner key={scope} track={track} plan={plan} contest={contest} syllabus={planSyllabus} profile={study.profiles[scope]}
            onSaveSetup={saveSetup}
            performance={performanceBySubject(scopedHistory)} savedContests={savedContests} provider={providers.nvidia} onSelect={selectContest}
            onSimulate={() => navigate('simulado')} onAgenda={() => navigate('pesquisar')} onMaterials={() => navigate('materiais')}
            onGeneral={clearContestFocus} />}

          {section === 'noticias' && <StudyNews track={track} contest={contest} followed={study.followedContests} />}

          {section === 'materiais' && !chosenEdition && <>
            <h2 id="study-heading">Apostila digital</h2>
            <label htmlFor="book-choice">Escolher apostila</label>
            <select id="book-choice" value="" onChange={event => turn({scope:event.target.value,chapter:'',view:'text'})}>
              <option value="" disabled>Selecione uma apostila</option>
              {editions.map(item => <option key={item.scope} value={item.scope}>{item.title}</option>)}
            </select>
          </>}
          {section === 'materiais' && chosenEdition && <div data-book><StudyMaterials nvidia={providers.nvidia} key={bookScope} edition={edition} editions={editions} place={place}
            active={scope} onFocus={edition.contest ? () => selectContest(edition.contest!, 'materiais') : bookScope === 'enem' ? () => {
              selectTrack('enem')
              navigate('materiais')
            } : undefined}
            turn={turn} notes={study.notes ?? []} saveNote={saveNote}
            selection={study.chapterSelection?.[bookScope]}
            onSelection={ids => setStudy(prev => ({ ...prev, chapterSelection: { ...prev.chapterSelection, [bookScope]: ids } }))}
            reads={study.reads?.[bookScope] ?? {}} ongoing={Boolean(attempt && !attempt.finished)} onPractice={bookScope === scope ? practice : undefined}
            onQuiz={bookScope === scope ? practiceSelection : undefined}
            onRead={id => {
              const now = Date.now()
              setStudy(prev => {
                const reads = { ...prev.reads?.[bookScope] }
                const wasRead = Boolean(reads[id])
                if (wasRead) delete reads[id]
                else reads[id] = now
                const entryId = `apostila:${id}`
                const entries = (prev.studyLog[bookScope] ?? []).filter(item => item.id !== entryId)
                const entry: StudyLogEntry = { id:entryId, date:studyDate(now),kind:'estudo',count:1,minutes:0,subject:lessons[id].title }
                return { ...prev, reads: { ...prev.reads, [bookScope]: reads },
                  studyLog: { ...prev.studyLog, [bookScope]: wasRead ? entries : [entry,...entries] } }
              })
            }} syllabus={study.syllabi[bookScope]}
            onSave={syllabus => setStudy(previous => {
              const chapterSelection = { ...previous.chapterSelection }
              delete chapterSelection[bookScope]
              return { ...previous, syllabi: { ...previous.syllabi, [bookScope]: syllabus }, chapterSelection }
            })}
          /></div>}

          {section === 'progresso' && <Progress results={scopedHistory} entries={studyLog} performance={performanceBySubject(scopedHistory)}
            focus={contest?.organization ?? tracks[track]} exam={contest?.exam} plan={plan}
            essayCount={study.essays.filter(item => item.key.startsWith(`${scope}:`)).length}
            onPlan={() => navigate('plano')} onAgenda={() => navigate('agenda')} onSimulate={() => navigate('simulado')}
            onReview={id => {
              setReviewing(study.history.find(item => item.started === id))
              setMistakesOnly(false)
              setSection('simulado')
            }} />}

          {section === 'simulado' && <>
            <h2 id="study-heading">{active?.finished ? 'Revisão do simulado' : 'Simulado por disciplina'}</h2>
            {!reviewing && <div className={styles.sourceBox}>
              <label htmlFor="simulation-target">Escolher concurso ou prova</label>
              <select id="simulation-target" value={track === 'enem' ? 'enem' : contest?.id ?? 'concursos'}
                onChange={event => selectSimulationTarget(event.target.value)}>
                <option value="enem">Enem</option>
                <option value="concursos">Concursos · Treino geral</option>
                {publishedContests.map(item => <option key={item.id} value={item.id}>{item.organization} · {item.title}</option>)}
              </select>
            </div>}
            {!active && <>
              {contestExams && contest && <ContestPractice key={contest.id} contest={contest} onStart={start}/>}
              {track === 'enem' && <div className={styles.sourceBox}>
                <h3>Prova completa do Enem</h3>
                <p>Abra o caderno azul do Inep e registre as respostas no portal. A correção exclui itens anulados e mostra os acertos por área.</p>
                <div className={styles.fields}>
                  <div><label htmlFor="booklet-edition">Edição</label>
                    <select id="booklet-edition" value={bookletYear} onChange={event => setBookletYear(Number(event.target.value))}>
                      {enemYearsWithFullPapers.map(year => <option key={year}>{year}</option>)}
                    </select>
                  </div>
                  <div><label htmlFor="booklet-day">Dia da prova</label>
                    <select id="booklet-day" value={bookletDay} onChange={event => setBookletDay(event.target.value === '2' ? 2 : 1)}>
                      <option value={1}>Dia 1 · Linguagens e Humanas</option>
                      <option value={2}>Dia 2 · Natureza e Matemática</option>
                    </select>
                  </div>
                  {bookletDay === 1 && <div><label htmlFor="booklet-language">Língua estrangeira</label>
                    <select id="booklet-language" value={foreign} onChange={e => setForeign(e.target.value === 'espanhol' ? 'espanhol' : 'ingles')}>
                      <option value="ingles">Inglês</option><option value="espanhol">Espanhol</option>
                    </select>
                  </div>}
                </div>
                <p>{bookletDay === 1 ? 'Reserve 5h30 para a prova objetiva e a redação. Escreva pela área de Redação com o tema da edição.' : 'Reserve 5 horas para a prova objetiva.'}</p>
                <button onClick={() => start(enemBookletQuestions(bookletYear,bookletDay,foreign).map(item => item.id))}>Iniciar caderno oficial</button>
              </div>}
              {track === 'enem' ? <div className={styles.sourceBox}>
                <h3>Provas anteriores do Enem</h3>
                <p>Questões dos cadernos azuis de 2023 a 2026. Abra o enunciado de cada questão e marque a alternativa aqui. A correção usa o gabarito do Inep.</p>
                <div className={styles.fields}><div><label htmlFor="past-subject">Matéria da prova anterior</label>
                <select id="past-subject" value={pastFilter} onChange={e => setPastFilter(e.target.value)}>
                  <option value="">Todas as matérias</option>
                  {[...new Set(pastQuestions.map(q => q.subject))].map(key => <option key={key} value={key}>{topicLabels[key]}</option>)}
                </select></div>
                {!pastFilter && <div><label htmlFor="past-count">Questões oficiais</label>
                  <select id="past-count" value={pastCount} onChange={e => setPastCount(Number(e.target.value))}><option>10</option><option>15</option></select>
                </div>}
                {!pastFilter && pastCount === 15 && <div><label htmlFor="past-language">Língua estrangeira</label>
                  <select id="past-language" value={foreign} onChange={e => setForeign(e.target.value === 'espanhol' ? 'espanhol' : 'ingles')}>
                    <option value="ingles">Inglês</option><option value="espanhol">Espanhol</option>
                  </select></div>}
                </div>
                <div className={styles.actions}>
                  <button onClick={() => start(historical.map(item => item.id))}>Treinar {historical.length} {historical.length === 1 ? 'questão oficial' : 'questões oficiais'}</button>
                  <button className="study-secondary" onClick={() => navigate('materiais')}>Consultar apostila</button>
                </div>
              </div> : <div className={styles.sourceBox}>
                <h3>{contest?.organization || 'Concursos'} · Programa e acervo</h3>
                <p>{planSyllabus?.role || 'Escolha um concurso para consultar seu programa.'} {contest && 'Veja os assuntos na apostila e confira se a prova anterior é do mesmo cargo.'}</p>
                <div className={styles.actions}>
                  {focus && (focus.source.url.startsWith('/editais/')
                    ? <StudyPdf title={focus.title} source={focus.source.url}>Ler edital</StudyPdf>
                    : <a href={focus.source.url} target="_blank" rel="noreferrer">{focus.source.label}</a>)}
                  <button className="study-secondary" onClick={() => openContestBook(scope)}>Revisar pela apostila</button>
                  <button className="study-secondary" onClick={() => navigate('pesquisar')}>Ver provas de concursos</button>
                </div>
              </div>}
              {examFormat && <div className={styles.sourceBox}>
                <h3>Formato da prova no edital</h3>
                <p>{examFormat.objective}</p>
                <p>{examFormat.writing}</p>
                {contestExams ? <button className="study-secondary" onClick={() => openContestBook(scope)}>Ver mapa do edital na apostila</button>
                  : <a href={examFormat.source} target="_blank" rel="noreferrer">Conferir na banca</a>}
              </div>}
              {contestExams && <div className={styles.sourceBox}>
                <h3>{contestExams[0].title} · Simulados objetivos</h3>
                <p>{contestExams[0].questions.length} questões por caderno, com acertos por bloco e gabarito comentado.</p>
                {contestExams.map((exam,index)=><div key={exam.prefix} className={styles.actions}>
                  <button onClick={() => start(exam.questions.map(item => item.id))}>Iniciar simulado {index + 1}</button>
                  <button className="study-secondary" onClick={async () => {
                    const { makeQuestionPaper } = await import('./study-sheet-pdf')
                    makeQuestionPaper(`${exam.title} · Caderno ${index + 1}`,exam.questions,exam.sections)
                      .save(`simulado-${contest?.id}-${index + 1}.pdf`)
                  }}>Baixar caderno {index + 1} em PDF</button>
                </div>)}
                <button className="study-secondary" onClick={openContestWriting}>Treinar redação</button>
              </div>}
              {historicalContest && <div className={styles.sourceBox}>
                <h3>Simular com uma prova anterior</h3>
                <p>{historicalContest.label} · {historicalContest.answers.length} questões. Leia o PDF e registre as alternativas no portal. A correção usa o gabarito publicado para esse caderno.</p>
                <button onClick={() => start(contestBookletQuestions.filter(item =>
                  contestBookletForId(item.id) === historicalContest).map(item => item.id))}>Iniciar prova anterior</button>
              </div>}
              {bookIds.length > 0 && <div className={styles.sourceBox}>
                <h3>Treino da apostila · {focus?.title}</h3>
                <p>Uma questão autoral para cada capítulo da sua seleção. {planSyllabus?.role}</p>
                <button onClick={() => start(bookIds)}>Treinar minha seleção ({bookIds.length})</button>
              </div>}
              {!contest && <>
              <h3>Simulado livre · Autoral</h3>
              <p>Treino complementar com questões próprias. A correção aparece ao terminar.</p>
              <p className="study-note">Para treinar cálculos com justificativa escrita, selecione Matemática, Porcentagem ou Razão e proporção.</p>
              <div className={writtenAllowed ? styles.fields : `${styles.fields} ${styles.objectiveFields}`}>
                <div><label htmlFor="test-topic">Disciplina ou tema</label><select id="test-topic" value={topic} onChange={e => setTopic(e.target.value as Topic)}>
                  {Object.entries(topics).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
                </select></div>
                {writtenAllowed && <div><label htmlFor="test-mode">Modalidade</label><select id="test-mode" value={mode} onChange={e => setMode(e.target.value as Mode)}>
                  <option value="objective">Objetiva</option><option value="written">Dissertativa</option>
                </select></div>}
                <div><label htmlFor="test-count">Questões</label><select id="test-count" value={count} onChange={e => setCount(Number(e.target.value))}>
                  {[10, 15, 20, 30].map(size => <option key={size}>{size}</option>)}
                </select></div>
              </div>
              <button onClick={() => start()}>Iniciar simulado</button>
              </>}
            </>}
            {active && !active.finished && <div className={styles.examLayout}>
              <div>
                <p><strong>{attemptLabel(active)}</strong> · {completed} de {active.count} completas</p>
                <div className={styles.actions}>
                  {activeBooklet && <StudyPdf title={attemptLabel(active)} source={activeBooklet.url}>Abrir caderno da prova</StudyPdf>}
                  <button className="study-secondary" onClick={()=>updateAttempt({...active,examView:singleQuestion?'list':'single'})}>
                    {singleQuestion ? 'Ver todas as questões' : 'Ver uma questão por vez'}
                  </button>
                </div>
                <progress aria-label="Questões completas" value={completed} max={active.count} />
                <div className={styles.questionIndex} role="group" aria-label="Navegar pelas questões">
                  {questions.map((item, index) => {
                    const done = completeAnswer(active.mode, active.answers[item.id])
                  const number = questionNumber(item, index)
                    const flagged = active.flagged?.includes(item.id)
                    return <button key={item.id} type="button"
                      aria-label={`Questão ${number}, ${done ? 'respondida' : 'pendente'}${flagged ? ', marcada para voltar' : ''}`}
                      aria-current={currentQuestion?.id === item.id ? 'step' : undefined}
                      data-flagged={flagged} data-complete={done} onClick={()=>goToQuestion(item.id)}>{number}</button>
                  })}
                </div>
                {questions.map((item, index) => {
                  if (singleQuestion && item.id !== currentQuestion?.id) return null
                  const answer = active.answers[item.id] ?? emptyAnswer
                  const flagged = active.flagged?.includes(item.id) ?? false
                  return <section className={styles.examQuestion} aria-labelledby={`test-${item.id}`} key={item.id}>
                    <h3 id={`test-${item.id}`} tabIndex={-1}>Questão {questionNumber(item, index)} · {topicLabels[item.subject]}</h3>
                    <button type="button" className="study-secondary" aria-pressed={flagged} onClick={() => {
                      const marks = active.flagged ?? []
                      updateAttempt({...active,cursor:item.id,flagged:flagged ? marks.filter(id=>id!==item.id) : [...marks,item.id]})
                    }}>{flagged ? 'Remover marcação' : 'Marcar para voltar'}</button>
                    <p>{item.prompt}</p>
                    {item.exam && !activeBooklet && <StudyPdf title={item.exam.label} source={item.exam.url}>Ver questão no caderno azul</StudyPdf>}
                    {active.mode === 'written' ? <>
                      <label htmlFor={`test-result-${item.id}`}>Resultado numérico</label>
                      <input id={`test-result-${item.id}`} inputMode="decimal" value={answer.result} onChange={e => changeAnswer(item.id, 'result', e.target.value)} maxLength={32} />
                      <label htmlFor={`test-reasoning-${item.id}`}>Justifique sua resposta</label>
                      <textarea id={`test-reasoning-${item.id}`} value={answer.reasoning} onChange={e => changeAnswer(item.id, 'reasoning', e.target.value)} maxLength={3000} rows={4} />
                    </> : <fieldset className={styles.answers}>
                      <legend>Selecione uma alternativa</legend>
                      {item.options.map(option => <label key={option}><input type="radio" name={item.id}
                        checked={answer.result === String(option)} onChange={() => changeAnswer(item.id, 'result', String(option))} />{formatNumber(option)}</label>)}
                    </fieldset>}
                  </section>
                })}
                <div className={styles.actions}>
                  {singleQuestion && <>
                    <button type="button" className="study-secondary" disabled={currentIndex<=0} onClick={()=>goToQuestion(questions[currentIndex-1].id)}>Anterior</button>
                    <button type="button" disabled={currentIndex>=questions.length-1} onClick={()=>goToQuestion(questions[currentIndex+1].id)}>Próxima questão</button>
                  </>}
                  <button type="button" className="study-secondary" aria-expanded={deliveryOpen} onClick={()=>setDeliveryOpen(!deliveryOpen)}>Conferir entrega</button>
                </div>
                {deliveryOpen && <section className={styles.sourceBox} aria-label="Conferência da entrega">
                  <h3>Conferência da entrega</h3>
                  <p>{pending.length} pendentes · {marked.length} marcadas para voltar</p>
                  {pending[0] && <button className="study-secondary" onClick={()=>goToQuestion(pending[0].id)}>Ir à primeira pendente</button>}
                  {marked.length>0 && <div className={styles.actions}>{marked.map(item=><button key={item.id} type="button" className="study-secondary"
                    onClick={()=>goToQuestion(item.id)}>Questão {questionNumber(item, questions.indexOf(item))}</button>)}</div>}
                  <button onClick={finish} disabled={completed < active.count}>Entregar e corrigir</button>
                  {pending.length>0 && <p className="study-note">Complete todas as respostas para liberar a correção.</p>}
                </section>}
              </div>
              <ExamTimer timer={active.timer ?? { elapsed: 0 }} onToggle={() => {
                const now = Date.now()
                const timer = active.timer ?? { elapsed: 0 }
                updateAttempt({ ...active, timer: timer.runningSince === undefined
                  ? { ...timer, runningSince: now }
                  : { elapsed: elapsedTimer(timer, now) } })
              }} />
            </div>}
            {active?.finished && <>
              <p><strong>{correct} de {active.count} resultados corretos</strong> · {answered} respondidas · {
                active.timer && active.timer.elapsed === 0 ? 'Tempo não registrado'
                  : formatClock(active.timer?.elapsed ?? active.finished - active.started)
              }</p>
              <p>{active.count - correct} para revisar.</p>
              {isTjspSimulation && (() => {
                const subjects = [...new Set(questions.map(item => item.subject))]
                const scores = subjects.map(subject => {
                  const items = questions.filter(item => item.subject === subject)
                  return {subject,total:items.length,correct:items.filter(item => matchesAnswer(active.answers[item.id]?.result ?? '',item.result)).length}
                })
                const portuguese = scores.find(score => score.subject === 'portugues')?.correct ?? 0
                const law = scores.find(score => score.subject === 'direito')?.correct ?? 0
                const thresholds = tjspObjectiveThresholds(portuguese,law,correct)
                return <div className={styles.sourceBox}>
                  <h3>Acertos por disciplina e mínimos do edital</h3>
                  <ul>{scores.map(score => <li key={score.subject}>{topicLabels[score.subject]} · {score.correct} de {score.total}</li>)}</ul>
                  <p>Português · mínimo de 8 {thresholds.portuguese ? 'atingido' : 'pendente'}. Direito · mínimo de 15 {thresholds.law ? 'atingido' : 'pendente'}. Total · mínimo de 35 {thresholds.total ? 'atingido' : 'pendente'}.</p>
                  <p>Os acertos são deste treino. A correção oficial da redação também depende da classificação na objetiva e das regras do edital.</p>
                </div>
              })()}
              {localResult && localExam && !isTjspSimulation && <div className={styles.sourceBox}>
                <h3>Resultado por bloco</h3>
                <ul>{localResult.sections.map(({label,correct,total}) => <li key={label}>{label} · {correct} de {total} acertos</li>)}</ul>
                <p><strong>{localResult.score} de {localExam.questions.length * localExam.points} pontos.</strong> {localResult.meetsMinimum
                  ? 'Atingiu os mínimos da objetiva neste treino.' : 'Ficou abaixo dos mínimos da objetiva neste treino.'}
                  {localExam.noZero && ' A referência exige pelo menos 60 pontos e acertos em todas as disciplinas.'}</p>
                <button className="study-secondary" onClick={openContestWriting}>Treinar redação</button>
              </div>}
              {activeBooklet && <div className={styles.sourceBox}>
                <h3>{isEnemBooklet ? 'Acertos por área' : 'Acertos por disciplina'}</h3>
                <ul>{[...new Set(questions.map(item => item.subject))].map(subject => {
                  const items = questions.filter(item => item.subject === subject)
                  const hits = items.filter(item => matchesAnswer(active.answers[item.id]?.result ?? '',item.result)).length
                  return <li key={subject}>{topicLabels[subject]} · {hits} de {items.length}</li>
                })}</ul>
                <div className={styles.actions}>
                  <StudyPdf title={attemptLabel(active)} source={activeBooklet.url}>Reabrir caderno da prova</StudyPdf>
                  {activeBooklet.key.startsWith('/editais/') && <StudyPdf title={attemptLabel(active)} source={activeBooklet.key}>Ver gabarito publicado</StudyPdf>}
                </div>
                <p>{isEnemBooklet
                  ? 'A contagem de acertos deste treino não calcula a nota pelo método TRI.'
                  : 'O resultado corresponde a esta prova anterior. Para treinar os critérios do edital atual, use o simulado autoral.'}</p>
              </div>}
              {!active.customLabel && active.ids?.[0]?.startsWith('pmes2603-') && <div className={styles.sourceBox}>
                <h3>Desempenho por disciplina</h3>
                <ul>
                  {[
                    {label:'Português', subjects:['portugues']},
                    {label:'Matemática', subjects:['matematica']},
                    {label:'Conhecimentos Gerais', subjects:['historia','geografia','atualidades']},
                    {label:'Informática', subjects:['informatica']},
                    {label:'Administração Pública', subjects:['administracao']},
                  ].map(({ label, subjects }) => {
                    const items = questions.filter(item => subjects.includes(item.subject))
                    const hits = items.filter(item => matchesAnswer(active.answers[item.id]?.result ?? '',item.result)).length
                    return <li key={label}>{label} · {hits} de {items.length}</li>
                  })}
                </ul>
                <p>{correct >= 30 ? 'Você atingiu a referência de 30 acertos da objetiva.' : 'A referência da objetiva no edital é de 30 acertos.'} A Vunesp também avalia a redação e aplica os critérios de classificação do edital.</p>
              </div>}
              <button type="button" className="study-secondary"
                disabled={studyLog.some(item => item.id === `simulado:${active.started}`)}
                onClick={() => {
                  const date = studyDate(active.finished)
                  const elapsed = active.timer?.elapsed ?? (active.finished ?? active.started) - active.started
                  addStudyLog(scope, { id: `simulado:${active.started}`, date, kind: 'simulado', count: 1,
                    minutes: Math.ceil(Math.max(elapsed, 0) / 60_000), subject: attemptLabel(active) })
                }}>{studyLog.some(item => item.id === `simulado:${active.started}`) ? 'Simulado registrado na agenda' : 'Registrar simulado na agenda'}</button>
              <button type="button" className="study-secondary" onClick={() => navigate('agenda')}>Ver minha agenda</button>
              {active.mode === 'written' && <p className="study-note">O total considera o resultado numérico. Confira o raciocínio comparando sua justificativa com a resolução.</p>}
              <p>{activeBooklet ? 'Abra as questões para comparar suas respostas com o gabarito.'
                : correct < active.count ? 'Abra as questões abaixo para ver a resolução e o que treinar a seguir.'
                : 'Todos os resultados conferem. Revise a justificativa passo a passo para consolidar o método.'}</p>
              {correct < active.count && <button className="study-secondary" aria-pressed={mistakesOnly}
                onClick={() => setMistakesOnly(!mistakesOnly)}>{mistakesOnly ? 'Mostrar todas as questões' : 'Mostrar só as questões para revisar'}</button>}
              <div className={styles.review}>
                {questions.map((item, index) => {
                  const entry = active.answers[item.id] ?? emptyAnswer
                  const isCorrect = matchesAnswer(entry.result, item.result)
                  if (isCorrect && mistakesOnly) return null
                  const state = isCorrect ? 'Resultado correto' : entry.result.trim() ? 'Resultado divergente' : entry.reasoning.trim() ? 'Só justificativa' : 'Em branco'
                  return <details key={item.id}>
                    <summary>Questão {questionNumber(item, index)} <span className={isCorrect ? styles.correctMark : styles.reviewMark}>{state}</span></summary>
                    <h3>{item.prompt}</h3>
                    {item.exam && !activeBooklet && <div className={styles.actions}>
                      <StudyPdf title={item.exam.label} source={item.exam.url}>Rever questão</StudyPdf>
                      <StudyPdf title={item.exam.label} source={item.exam.key}>Ver gabarito do Inep</StudyPdf>
                    </div>}
                    {!isCorrect && reviewTools(item)}
                    <p>Seu resultado: {entry.result || 'em branco'}. {active.mode === 'objective' ? 'Alternativa correta' : 'Resultado esperado'}: {formatNumber(item.result)}.</p>
                    {entry.reasoning && <p className="feedback-text"><strong>Sua justificativa</strong><br />{entry.reasoning}</p>}
                    <p><strong>{isCorrect ? 'Resolução' : 'Por que o resultado não confere'}</strong> {item.explanation}</p>
                    {!isCorrect && <p><strong>O que melhorar</strong> {item.tip}</p>}
                    {providers.nvidia && entry.reasoning.trim() && <Feedback label="NVIDIA" payload={{ kind: 'question', track, topic: active.topic, id: item.id, result: entry.result, answer: entry.reasoning }} />}
                  </details>
                })}
              </div>
              <div className={styles.actions}>
                {reviewing
                  ? <button onClick={() => { setReviewing(undefined); setSection('progresso') }}>Voltar ao progresso</button>
                  : <button onClick={prepareNewAttempt}>Novo simulado</button>}
                <button className="study-secondary" onClick={() => {
                  document.querySelectorAll<HTMLDetailsElement>(`.${styles.review} details`).forEach(el => { el.open = true })
                  window.print()
                }}>Imprimir revisão</button>
              </div>
            </>}
          </>}

          {section === 'redacao' && <>
            <div className={styles.writingTools}>
              <button type="button" aria-expanded={writingPanel === 'topic'} onClick={() => setWritingPanel(writingPanel === 'topic' ? undefined : 'topic')}>
                <SquarePen />Escolher tema<ChevronDown />
              </button>
              <button type="button" aria-expanded={writingPanel === 'drafts'} onClick={() => setWritingPanel(writingPanel === 'drafts' ? undefined : 'drafts')}>
                <Files />Meus textos
              </button>
              <button type="button" aria-label="Roteiro de escrita" aria-expanded={writingPanel === 'guide'} onClick={() => setWritingPanel(writingPanel === 'guide' ? undefined : 'guide')}>
                <BookOpenText /><span>Roteiro<span className={styles.guideSuffix}> de escrita</span></span>
              </button>
            </div>
            {writingPanel === 'topic' && <div className={styles.writingPanel}>
              <WritingTopicPicker choice={writingChoice} topics={essayTopics} selected={selectedTopic} onChange={chooseTheme} onCustom={saveCustomTheme} />
              <button type="button" disabled={!selectedTopic} onClick={() => setWritingPanel(undefined)}>Escrever sobre este tema</button>
            </div>}
            {writingPanel === 'drafts' && <div className={styles.writingPanel}>
              {recentDrafts.length === 0 && <p>Quando você começar a escrever, seus rascunhos aparecerão aqui.</p>}
              {recentDrafts.map(item => <button type="button" className={styles.draftRow}
                key={`${item.choice.track}:${item.choice.contestId}:${item.choice.topicId}`}
                onClick={() => { chooseTheme(item.choice); setWritingPanel(undefined) }}>
                <strong>{item.title}</strong><span>{item.label} · {item.text.slice(0, 120)}</span>
              </button>)}
            </div>}
            {writingPanel === 'guide' && <div className={styles.writingPanel}>
              {writingRubric && <p>{writingRubric.format}</p>}
              <ol>{writingRubric ? writingRubric.criteria.map(([title, question]) => <li key={title}><strong>{title}</strong> {question}</li>)
                : writingGuide[writingChoice.track].map(step => <li key={step}>{step}</li>)}</ol>
            </div>}
            <div className={styles.prompt}>
              <span>{selectedTopic?.source && writingChoice.track === 'concursos' ? selectedTopic.label
                : `${tracks[writingChoice.track]} · ${selectedTopic?.year ?? (selectedTopic?.id.startsWith('custom:') ? 'Tema personalizado' : 'Treino')}`}</span>
              <h2 id="study-heading">{theme || 'Escolha outro tema para escrever'}</h2>
              <div className={styles.actions}>
                {selectedTopic?.source && (selectedTopic.source.includes('www.vunesp.com.br')
                  ? <a href={selectedTopic.source} target="_blank" rel="noreferrer">Acervo da Vunesp · 2025</a>
                  : <StudyPdf title={selectedTopic.label} source={selectedTopic.source}>{selectedTopic.source === seresWritingFile ? 'Ler padrão oficial de resposta' : 'Ler proposta original'}</StudyPdf>)}
                {writingChoice.track === 'enem' ? <a href={enemNotice.url} target="_blank" rel="noreferrer">{enemNotice.label}</a>
                  : writingNotice ? <StudyPdf title="Edital da prova discursiva" source={writingNotice}>Ler edital</StudyPdf>
                    : writingChoice.contestId && <a href={contests.find(c => c.id === writingChoice.contestId)?.official} target="_blank" rel="noreferrer">Conferir edital da banca</a>}
              </div>
              {writingChoice.track === 'concursos' && !selectedTopic?.source && !selectedTopic?.id.startsWith('custom:') &&
                <p>Exercício autoral. Confira no edital se há prova discursiva e qual o gênero exigido.</p>}
              {selectedTopic?.guide && <details className={styles.exitNotice}>
                <summary>Ver proposta e roteiro comentado</summary>
                <p>{selectedTopic.guide[0]}</p>
                <ul>{selectedTopic.guide.slice(1).map(step => <li key={step}>{step}</li>)}</ul>
              </details>}
            </div>
            {selectedTopic && <>
            <Notebook key={draftKey} storageFailed={storageFailed} blocks={blocks} onPrintPage={page => printWriting({ theme, text: draft, blocks }, page)} onChange={next => {
              setStudy(previous => ({ ...previous, drafts: { ...previous.drafts, [draftKey]: next } }))
              setCheckedText('')
              setFinishedEssay('')
              setEssayStatus('')
            }} />
            <div className={styles.actions}>
              <button disabled={!draft.trim() || finishedEssay === draftKey} onClick={() => {
                saveEssay(true)
                setFinishedEssay(draftKey)
                requestAnimationFrame(() => feedbackStart.current?.focus())
              }}>Terminei</button>
              <button className="study-secondary" disabled={!draft.trim()} onClick={()=>saveEssay()}>Guardar versão</button>
              <button className="study-secondary" disabled={!draft.trim()} onClick={() => setCheckedText(draft)}>Checar português</button>
              <button className="study-secondary" disabled={!draft.trim()} onClick={() => printWriting({ theme, text: draft, blocks })}>Imprimir redação</button>
            </div>
            {essayStatus && <p role="status">{essayStatus}</p>}
            {checkedText && finishedEssay !== draftKey && <WritingReview key={checkedText} text={checkedText} />}
            {finishedEssay === draftKey && <>
              <h3 ref={feedbackStart} tabIndex={-1}>Corrigir redação</h3>
              {!checkedText && <button type="button" className="study-secondary" onClick={() => setCheckedText(draft)}>Revisar português</button>}
              {checkedText && <WritingReview key={checkedText} text={checkedText} />}
              {savedVersions[0] && selfReview(savedVersions[0])}
              {selectedTopic?.model && <details className={styles.exitNotice}>
                <summary>Ver resposta comentada</summary>
                {selectedTopic.model.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </details>}
              {writingChoice.track === 'enem' && savedVersions[0] && assessEnemEssay(savedVersions[0])}
              {writingRubric && savedVersions[0] && assessContestEssay(savedVersions[0])}
              {savedVersions[0] && <button type="button" className="study-secondary"
                disabled={study.studyLog[writingScope]?.some(item => item.id === `redacao:${savedVersions[0].id}`)}
                onClick={() => addEssayToAgenda(savedVersions[0])}>
                {study.studyLog[writingScope]?.some(item => item.id === `redacao:${savedVersions[0].id}`) ? 'Redação registrada na agenda' : 'Registrar redação na agenda'}
              </button>}
              {savedVersions[0]?.feedback?.NVIDIA ? <FeedbackText label="NVIDIA" text={savedVersions[0].feedback.NVIDIA} />
                : (providers.nvidia || providers.productionEssay) && savedVersions[0] && <Feedback label="NVIDIA" actionLabel="Corrigir redação com NVIDIA"
                notice={providers.productionEssay ? 'Ao pedir uma correção, o texto é enviado à NVIDIA. Evite incluir nomes, contatos ou outros dados pessoais.' : undefined}
                onFeedback={text => saveFeedback(savedVersions[0].id, 'NVIDIA', text)}
                payload={{ kind: 'essay', track: writingChoice.track, contestId: writingChoice.contestId, theme, answer: draft }} />}
              {savedVersions[0]?.feedback?.OpenAI ? <FeedbackText label="OpenAI" text={savedVersions[0].feedback.OpenAI} />
                : providers.openai && <details className={styles.exitNotice}>
                <summary>Revisão adicional com OpenAI</summary>
                <p className="study-note">A solicitação usa créditos da API da OpenAI.</p>
                <Feedback label="OpenAI" actionLabel="Corrigir redação com OpenAI"
                  onFeedback={text => saveFeedback(savedVersions[0].id, 'OpenAI', text)}
                  payload={{ kind: 'essay', provider: 'openai', track: writingChoice.track, contestId: writingChoice.contestId, theme, answer: draft }} />
              </details>}
              {!providers.nvidia && !providers.openai && !providers.productionEssay && <p>A correção com IA está indisponível. Você pode usar a checagem de português e o roteiro de escrita.</p>}
            </>}
            {savedVersions.length > 0 && <>
              <h3>Minhas versões deste tema</h3>
              {writingChoice.track === 'enem' && <EnemAssessmentHistory versions={savedVersions} />}
              {writingRubric && <ContestAssessmentHistory versions={savedVersions} scale={writingRubric.scale} />}
              {savedVersions.length>=2 && <EssayComparison key={draftKey} versions={savedVersions}/>}
              <div className={styles.review}>{savedVersions.map(version => <details key={version.id}>
                <summary>Versão de {formatStudyDate(version.id)}{version.feedback && ' · Com correção'}</summary>
                <NotebookText blocks={asBlocks(version.blocks ?? version.text)} />
                {(finishedEssay !== draftKey || version.id !== savedVersions[0].id) && selfReview(version)}
                {writingChoice.track === 'enem' && (finishedEssay !== draftKey || version.id !== savedVersions[0].id) && assessEnemEssay(version)}
                {writingRubric && (finishedEssay !== draftKey || version.id !== savedVersions[0].id) && assessContestEssay(version)}
                {Object.entries(version.feedback ?? {}).map(([label, text]) => <FeedbackText key={label} label={label} text={text} />)}
                <div className={styles.actions}>
                  <button className="study-secondary" onClick={() => printWriting(version)}>Imprimir versão</button>
                  {(finishedEssay !== draftKey || version.id !== savedVersions[0].id) && <button type="button" className="study-secondary"
                    disabled={study.studyLog[writingScope]?.some(item => item.id === `redacao:${version.id}`)}
                    onClick={() => addEssayToAgenda(version)}>
                    {study.studyLog[writingScope]?.some(item => item.id === `redacao:${version.id}`) ? 'Redação registrada na agenda' : 'Registrar redação na agenda'}
                  </button>}
                </div>
              </details>)}</div>
            </>}
            </>}
          </>}
          {printEssay && <NotebookPrint theme={printEssay.theme} blocks={asBlocks(printEssay.blocks ?? printEssay.text)} page={printEssay.page} />}
        </section>
      </>}
      </main>
    </div>
    {ready && !mobileMenu && <Helper key={scope} contest={contest} plan={plan}
      groups={cycleSubjects(track??'enem',planSyllabus,study.profiles[scope])}
      stats={personalProfile.studySupport ? performanceBySubject(scopedHistory) : []}
      enabled={providers.lumi && (!access || access.active)}
      navigate={(to,button)=>{
        if ((to==='sisu'||to==='calendario') && track!=='enem') selectTrack('enem')
        navigate(access && !access.active ? 'configuracoes' : to)
        if (to==='configuracoes' && button==='Meu perfil') setInitialTab('profile')
        if (button==='Assinatura') setInitialTab('billing')
      }}/>}
    <footer className={styles.footer}>{account ? 'Conta conectada · Trilha da Prova' : 'Prévia local · Progresso salvo neste navegador.'}</footer>
  </div>
}
