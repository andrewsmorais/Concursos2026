'use client'

import '@fontsource-variable/inter'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { deviceKeys } from './device-storage'
import ink from './handwriting.module.css'
import { useEffect, useRef, useState } from 'react'
import { BookOpenText, CalendarDays, ChartNoAxesColumn, ChevronDown, ClipboardList, Files, House, Keyboard, Menu, NotebookPen, PenLine, Search, Settings, SquarePen, X } from 'lucide-react'
import { flushSync } from 'react-dom'
import CloudState from './cloud-state'
import { labels, type Membership } from '../../lib/subscription'
import StudyHistory from './study-history'
import ExamPractice from './exam-practice'
import Helper from './lumi'
import { validPhoto } from './photo-picker'
import StudyToday from './study-today'
import { performanceBySubject, type Memory } from '../../lib/reviews'
import { attemptLabel, attemptItems, contestPracticeBank, draw, formatNumber, localExamForQuestion, localExamResult, matchesAnswer, objectiveExams, revisionCriteria, topicLabels, topics, tracks, writingGuide, writingThemes, type Question } from '../../lib/study'
import { tjspObjectiveThresholds } from '../../lib/tjsp-simulation'
import { enemBookletQuestions, enemYearsWithFullPapers, type EnemLanguage } from '../../lib/enem-booklets'
import { contestBookletForId, contestBooklets, questionsForBooklet, sjpHistoricalResult } from '../../lib/contest-booklets'
import { HistoricalScore, QuestionSource, SjpDownload } from './sjp-papers'
import type { EssayAssessment } from '../../lib/enem-writing'
import { EnemAssessmentForm, EnemAssessmentHistory } from './enem-assessment'
import type { ContestAssessment } from '../../lib/contest-writing'
import { ContestAssessmentForm, ContestAssessmentHistory } from './contest-assessment'
import EssayComparison from './essay-comparison'
import { lessons } from '../../lib/visual-lessons'
import { PersonalBooklet, PersonalBookletSession, StudyPdf } from './study-pdf'
import { internalContestNotice, seresWritingFile } from '../../lib/contest-documents'
import type { PerformanceTopic, Topic, Track } from '../../lib/study'
import { contests, isPublishedContest, publishedContests, essayGuide } from '../../lib/exam-catalog'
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
import { paperModels, type EssayPaper } from './essay-paper'
import Notes, { createNote, type StudyNote } from './notes'
import useStudyNotes from './use-study-notes'
import { addPassage } from '../../lib/note-pages'
import type { Anchor } from '../../lib/annotations'
import { availableBooks, enemNotice } from '../../lib/study-library'
import StudyCalendar from './study-calendar'
import StudyPlanner from './study-planner'
import PersonalProfileForm, { PortalSettings } from './study-profile'
import type { PersonalProfile } from './study-profile'
import type { ProfileChoice } from './study-setup'
import WritingTopicPicker from './writing-topic-picker'
import type { WritingChoice } from './writing-topic-picker'
import { contestWritingRubric, writingTopics } from '../../lib/writing-topics'
import { portalLanguages, portalText } from './portal-language'
import type { PortalLanguage } from './portal-language'
import { signOut } from '../entrar/actions'
import styles from './portal.module.css'

const Handwriting = dynamic(() => import('./handwriting'), { ssr: false })

type Mode = 'written' | 'objective'
type ColorTheme = 'light' | 'dark'
type Section = 'agenda' | 'calendario' | 'simulado' | 'redacao' | 'progresso' | 'plano' | 'perfil' | 'configuracoes' | 'materiais' | 'notas' | 'pesquisar'
const scopedSections = new Set(['simulado','agenda','plano','redacao','progresso'])
type Answer = { result: string; reasoning: string }
type Timer = { elapsed: number; runningSince?: number }
type Attempt = {
  track: Track; contestId?: string; topic: Topic; mode: Mode; count: number
  ids?: string[]; optionSeed?: number; started: number; finished?: number; answers: Record<string, Answer>; timer?: Timer
  examView?: 'single' | 'list'; cursor?: string; flagged?: string[]; customLabel?: string
}
type FinishedAttempt = Attempt & StudyResult
type EssayVersion = {
  id: number; key: string; theme: string; text: string; blocks?: WritingBlock[]
  handwritten?: boolean
  feedback?: Partial<Record<'NVIDIA' | 'OpenAI' | 'Claude', string>>
  reviewed?: string[]
  assessment?: EssayAssessment
  contestAssessment?: ContestAssessment
}
export type Study = {
  bookmarks?: Record<string, Place>
  notes?: StudyNote[]
  paperPrefs?: PaperPrefs
  essayPaper?: EssayPaper
  writeByHand?: boolean
  bookPaperPrefs?: PaperPrefs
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
  ['agenda', 'agenda', House], ['simulado', 'exam', ClipboardList], ['redacao', 'essay', SquarePen],
  ['materiais', 'materials', BookOpenText],
  ['notas','notes', NotebookPen], ['configuracoes', 'settings', Settings],
] as const
const routine = [
  ['agenda', 'schedule', CalendarDays], ['plano', 'plan', ClipboardList], ['progresso', 'progress', ChartNoAxesColumn],
] as const
const emptyPersonalProfile: PersonalProfile = { name: '', age: '', email: '', phone: '' }
const preparationScope = (track: Track, contestId?: string) => track === 'concursos' && contestId ? `concurso:${contestId}` : track
const isAnswered = (answer?: Answer) => Boolean(answer?.result.trim() || answer?.reasoning.trim())
const completeAnswer = (mode: Mode, answer?: Answer, guidedReview = false) => guidedReview ? Boolean(answer?.reasoning.trim()) : Boolean(answer?.result.trim()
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

export default function Portal({ providers, account, access, owner }: { owner?: boolean; access?: Membership; providers: { nvidia: boolean; openai: boolean; lumi:boolean; productionEssay:boolean; claude:boolean }; account?: string }) {
  const accountStorage = account ? `${storageKey}:${account}` : storageKey
  const [study, setStudy] = useState<Study>(emptyStudy)
  const [ready, setReady] = useState(false)
  const notebook = useStudyNotes(accountStorage, ready, account, Boolean(access?.active), study.notes)
  const [restoreId, setRestoreId] = useState(0)
  const [storageFailed, setStorageFailed] = useState(false)
  const [colorTheme, setColorTheme] = useState<ColorTheme>('light')
  const [language, setLanguage] = useState<PortalLanguage>('pt-BR')
  const copy = portalText[language]
  const [settingsKey,setSettingsKey] = useState(0)
  const [initialTab, setInitialTab] = useState<'billing' | 'profile' | 'preferences' | 'install' | 'history'>('preferences')
  const [section, setSection] = useState<Section>('agenda')
  const inRoutine = routine.some(([id]) => section === id)
  const [simulationTarget, setSimulationTarget] = useState<string>()
  const [mobileMenu, setMobileMenu] = useState(false)
  const [compactNav, setCompactNav] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)
  const swipeStart = useRef<{x: number; y: number} | null>(null)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 1100px), (pointer: coarse)')
    function resize() {
      setCompactNav(media.matches)
      setMobileMenu(false)
    }
    resize()
    media.addEventListener('change', resize)
    return () => media.removeEventListener('change', resize)
  }, [])
  useEffect(() => {
    const menu = drawer.current
    if (mobileMenu && compactNav && menu) {
      menu.showModal()
      menu.scrollTop = 0
    }
    else menu?.close()
  }, [mobileMenu, compactNav])
  const [preview,setPreview] = useState<string>()
  const [bookOpening, setBookOpening] = useState<string>()
  const [suggestedSubject, setSuggestedSubject] = useState<PerformanceTopic>()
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
      setStudy(previous => ({ ...previous, track: requestedTrack }))
      setSection(requestedTrack === 'enem' ? 'calendario' : 'pesquisar')
    }
    const url = new URL(window.location.href)
    const requestedSection = url.searchParams.get('secao')
    const target = requestedSection === 'provas' ? 'pesquisar' : requestedSection
    const requestedExam = url.searchParams.get('prova')
    if (target && scopedSections.has(target) && requestedExam &&
      (requestedExam === 'enem' || requestedExam === 'concursos' || isPublishedContest(requestedExam))) {
      setSimulationTarget(requestedExam)
    } else setSimulationTarget(undefined)
    if (requestedSection === 'provas') {
      url.searchParams.set('secao', 'pesquisar')
      window.history.replaceState(null, '', url)
    }
    if (target === 'agenda' || target === 'plano' || target === 'progresso' || target === 'simulado' || target === 'pesquisar') {
      setStudy(previous => ({ ...previous, track: target === 'pesquisar' ? 'concursos' : previous.track ?? 'enem' }))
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
  const simTarget = simulationTarget
  const track = simTarget ? (simTarget === 'enem' ? 'enem' : 'concursos') : study.track
  const focusedContest = study.track === 'concursos' ? publishedContests.find(item => item.id === study.focusContestId) : undefined
  const contest = simTarget ? publishedContests.find(item => item.id === simTarget) : focusedContest
  const contestExams = objectiveExams(contest?.id)
  const historicalContests = contestBooklets.filter(item => item.contestId === contest?.id)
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
  const essayPaper = study.essayPaper && Object.hasOwn(paperModels, study.essayPaper) ? study.essayPaper : 'lined'
  const bookPrefs = study.bookPaperPrefs ?? { tone: 'system', zoom: 100 }
  const bookTone = bookPrefs.tone === 'system' ? (colorTheme === 'dark' ? 'night' : 'white') : bookPrefs.tone
  function turn(value: Place) {
    const url = new URL(window.location.href)
    const focusScope = preparationScope(study.track ?? 'enem', focusedContest?.id)
    if (value.scope === focusScope) url.searchParams.delete('livro')
    else url.searchParams.set('livro',value.scope)
    window.history.replaceState(null,'',url)
    setPreview(value.scope === focusScope ? undefined : value.scope)
    setStudy(current => ({ ...current, bookmarks: { ...current.bookmarks, [value.scope]: value } }))
  }
  function saveNote(note: StudyNote, open: boolean) {
    notebook.update([note])
    if (open) { setSelectedNote(note.id); navigate('notas') }
  }
  function sendNote(anchor: Anchor, destination: string, open: boolean) {
    const page = notebook.notes.find(note => note.id === destination && !note.trashed && !note.locked)
    const target = page ?? { ...createNote(), scope: anchor.scope, title: lessons[anchor.chapter]?.title ?? anchor.book }
    saveNote(addPassage(target, anchor), open)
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
    setSimulationTarget(undefined)
    url.searchParams.delete('prova')
    setPreview(undefined)
    setBookOpening(undefined)
    setSuggestedSubject(undefined)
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
    if (study.track === next && !simTarget) return
    window.scrollTo({ top: 0 })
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
    navigate(destination, null)
  }

  function selectSimulationTarget(value: string) {
    navigate('simulado', value === (focusedContest?.id ?? study.track) ? null : value)
    setSuggestedSubject(undefined)
    setTopic('misto')
    setMode('objective')
  }

  function openContestBook(targetScope: string, view?: 'text' | 'map') {
    navigate('materiais')
    const bookmark = study.bookmarks?.[targetScope]
    turn({ scope: targetScope, chapter: bookmark?.chapter ?? '', view: view ?? (bookmark?.view === 'map' ? 'map' : 'text') })
    setBookOpening(targetScope)
  }

  function clearContestFocus() {
    setStudy(previous => ({ ...previous, contestId: undefined, focusContestId: undefined }))
    resetStudyView()
    navigate(section, null)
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

  function openContestSimulation(item: Contest, key?:string) {
    const booklet = key && contestBooklets.find(b => b.contestId === item.id && b.key === key)
    if (booklet) {
      const ongoing = study.attempts[preparationScope('concursos', item.id)]
      if (ongoing && !ongoing.finished) {
        if (contestBookletForId(ongoing.ids?.[0]) !== booklet) {
          window.alert('Há outro simulado deste concurso em andamento. Termine-o antes de abrir este caderno. Suas respostas foram mantidas.')
        }
      } else {
        start(questionsForBooklet(booklet).map(q => q.id), undefined, 'objective', item.id)
      }
    }
    selectSimulationTarget(item.id)
  }

  function start(ids?: string[], customLabel?: string, customMode?: Mode, targetContest?:string) {
    const targetTrack = targetContest ? 'concursos' : track
    const contestId = targetContest ?? contest?.id
    if (!targetTrack || (ids && !ids.length)) return
    const started = Date.now()
    const optionSeed = targetTrack === 'concursos' && ids?.some(localExamForQuestion) ? Math.floor(Math.random() * 4294967296) : undefined
    setStudy(previous => ({
      ...previous, attempts: {
        ...previous.attempts, [preparationScope(targetTrack,contestId)]: { track:targetTrack, contestId, topic: ids ? 'misto' : topic,
          mode: customMode ?? (!ids && writtenAllowed ? mode : 'objective'), count: ids?.length ?? count,
          ids: ids ?? draw(targetTrack,topic,count), optionSeed, started, answers: {}, timer: { elapsed: 0 }, examView:'single', customLabel },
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
  const guidedReview = Boolean(active?.mode === 'written' && active.customLabel)
  const questions = active ? attemptItems(active) : []
  const disciplines = active?.customLabel && active.contestId
    ? new Map(contestPracticeBank(active.contestId).map(item => [item.question.id, item.discipline]))
    : undefined
  const questionNumber = (question: Question, index: number) => active?.customLabel ? index + 1 : question.number ?? index + 1
  const currentQuestion = questions.find(item=>item.id===active?.cursor) ?? questions[0]
  const currentIndex = questions.indexOf(currentQuestion)
  const singleQuestion = active?.examView !== 'list'
  const pending = questions.filter(item=>active && !completeAnswer(active.mode,active.answers[item.id],guidedReview))
  const marked = questions.filter(item=>active?.flagged?.includes(item.id))
  const isEnemBooklet = active?.ids?.[0]?.startsWith('inep-caderno-')
  const activeContestBooklet = contestBookletForId(active?.ids?.[0])
  const activeBooklet = isEnemBooklet || activeContestBooklet ? questions[0]?.exam : undefined
  const historicalScore = active?.finished && activeContestBooklet ? sjpHistoricalResult(activeContestBooklet, active.answers) : undefined
  const localExam = localExamForQuestion(active?.ids?.[0])
  const fullLocalExam = !active?.customLabel && localExam && active?.ids?.length === localExam.questions.length &&
    active.ids.every((id,i) => id === localExam.questions[i].id) ? localExam : undefined
  const printable = active?.contestId === 'sjp-545' || fullLocalExam?.cutoffs || fullLocalExam?.weighted ? fullLocalExam : undefined
  const download = active && (printable || activeContestBooklet?.contestId === 'sjp-545') &&
    <SjpDownload title={attemptLabel(active)} questions={questions} sections={printable?.sections}
      finished={Boolean(active.finished)} note={activeContestBooklet?.note}
      review={historicalScore && {score:historicalScore,answers:active.answers}}/>
  const isTjspSimulation = !active?.customLabel && localExam?.prefix.startsWith('tjsp2607-')
  const localResult = active?.finished && fullLocalExam ? localExamResult(fullLocalExam,active.answers) : undefined
  const answered = questions.filter(item => isAnswered(active?.answers[item.id])).length
  const completed = active ? questions.filter(item => completeAnswer(active.mode, active.answers[item.id],guidedReview)).length : 0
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
  const inkPrefix = accountStorage + ':ink:' + writingScope + ':'
  const [inkDrafts, setInkDrafts] = useState<string[]>([])
  useEffect(() => {
    if (section !== 'redacao' || writingPanel !== 'drafts') return
    let current = true
    deviceKeys(inkPrefix).then(keys => { if (current) setInkDrafts(keys) })
      .catch(() => { if (current) setInkDrafts([]) })
    return () => { current = false }
  }, [section, writingPanel, inkPrefix])
  const recentDrafts = section === 'redacao' ? [writingScope].flatMap(key => {
    const track = key === 'enem' ? 'enem' as const : 'concursos' as const
    const contestId = key.split(':')[1] ?? ''
    return writingTopics(track, contestId, study.customEssayThemes[key] ?? []).flatMap(topic => {
      const writing = study.drafts[`${key}:${topic.id}`]
      const sheets = asBlocks(writing)
      const text = notebookText(sheets).trim()
      const choice = { track, contestId, year: topic.year?.toString() ?? '', topicId: topic.id }
      const label = contests.find(item => item.id === contestId)?.organization ?? tracks[track]
      const rows = text ? [{ choice, title: topic.title, text, label, hand: false, modified: Math.max(...sheets.map(sheet => sheet.modified ?? 0)) }] : []
      if (inkDrafts.includes(inkPrefix + topic.id)) {
        rows.push({ choice, title: topic.title, label, hand: true, text: 'Manuscrito neste aparelho', modified: 0 })
      }
      return rows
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
    if (!savedVersions[0]?.handwritten && savedVersions[0]?.text === draft && JSON.stringify(asBlocks(savedVersions[0].blocks ?? savedVersions[0].text)) === JSON.stringify(blocks)) {
      if (finished) addEssayToAgenda(savedVersions[0])
      setEssayStatus('Esta versão já está guardada.')
      return
    }
    const version = { id: Date.now(), key: draftKey, theme, text: draft, blocks }
    if (finished) addEssayToAgenda(version)
    setStudy(previous => ({ ...previous, essays: [version, ...previous.essays] }))
    setEssayStatus(storageFailed ? 'Versão disponível apenas nesta sessão.' : 'Versão guardada.')
  }

  function saveFeedback(id: number, provider: 'NVIDIA' | 'OpenAI' | 'Claude', text: string) {
    setStudy(previous => ({ ...previous, essays: previous.essays.map(item => item.id === id
      ? { ...item, feedback: { ...item.feedback, [provider]: text } } : item) }))
  }

  function recordManuscript(text: string, feedback?: string) {
    const saved = savedVersions.find(v => v.handwritten && v.text === text)
    if (saved) {
      if (feedback) saveFeedback(saved.id, 'Claude', feedback)
      addEssayToAgenda(saved)
      return
    }
    const version: EssayVersion = { id: Date.now(), key: draftKey, theme, text, handwritten: true,
      feedback: feedback ? { Claude: feedback } : undefined }
    setStudy(previous => ({ ...previous, essays: [version, ...previous.essays] }))
    addEssayToAgenda(version)
  }

  function assessEnemEssay(version: EssayVersion) {
    return <EnemAssessmentForm key={version.id} assessment={version.assessment} onSave={assessment => {
      setStudy(previous => ({ ...previous, essays: previous.essays.map(item =>
        item.id === version.id ? { ...item, assessment } : item) }))
    }}/>
  }

  function assessContestEssay(version: EssayVersion) {
    return <ContestAssessmentForm key={version.id} scale={writingRubric?.scale} rubric={writingRubric && 'quadrix' in writingRubric ? 'quadrix' : writingRubric && 'fcc' in writingRubric ? 'fcc' : undefined} manualScore={Boolean(writingRubric && 'manualScore' in writingRubric)} assessment={version.contestAssessment} onSave={contestAssessment => {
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

  function navigate(next: Section, target: string | null = simTarget ?? null) {
    const url = new URL(window.location.href)
    if (next === 'pesquisar' && study.track !== 'concursos') selectTrack('concursos')
    else if (!track) selectTrack('enem')
    if(next==='configuracoes') setSettingsKey(n=>n+1)
    setInitialTab('preferences')
    const temporary = target && scopedSections.has(next) ? target : undefined
    setSimulationTarget(temporary)
    if (temporary) url.searchParams.set('prova', temporary)
    else url.searchParams.delete('prova')
    if (next !== 'simulado') setSuggestedSubject(undefined)
    url.searchParams.delete('secao')
    url.searchParams.delete('trilha')
    url.searchParams.delete('compartilhadas')
    url.searchParams.delete('pagina')
    if (next !== 'materiais') { setPreview(undefined); setBookOpening(undefined); url.searchParams.delete('livro') }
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
      setSuggestedSubject(suggested)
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

  const accountLinks = <div className={styles.accountNav}>
    {account ? <form action={signOut}><button type="submit" className="study-secondary">{copy.signOut}</button></form>
      : <Link href="/entrar">{copy.signIn}</Link>}
    <Link href="/">{copy.home}</Link>
  </div>
  const navigation = <>
    <fieldset className={styles.tracks} disabled={!ready}>
      <legend>{copy.track}</legend>
      {(Object.keys(tracks) as Track[]).map(item => (
        <button key={item} onClick={() => selectTrack(item)} aria-pressed={track === item}>{tracks[item]}</button>
      ))}
    </fieldset>
    <nav className={styles.nav} aria-label={copy.studyAreas}>
      {nav.map(([id, label, Icon]) => <button key={id} disabled={!ready}
        aria-current={track && (section === id || (inRoutine && id === 'agenda')) ? 'page' : undefined}
        onClick={() => { if (id === 'notas' && section !== id) setSelectedNote(undefined); navigate(id) }}>
        <Icon size={19} aria-hidden="true"/>{copy[label]}
      </button>)}
      {track === 'enem' && <button type="button" aria-current={section === 'calendario' ? 'page' : undefined}
        onClick={() => navigate('calendario')}><CalendarDays size={19} aria-hidden="true"/>{copy.calendar}</button>}
    </nav>
    {track === 'concursos' && <nav className={styles.nav} aria-label={copy.searchMenu}>
      <button disabled={!ready} aria-current={section === 'pesquisar' ? 'page' : undefined}
        onClick={() => navigate('pesquisar')}><Search size={19} aria-hidden="true"/>{copy.contests}</button>
    </nav>}
    {owner && <Link className={styles.owner} href="/super-admin" prefetch={false}>Super Admin ↗</Link>}
  </>
  return <PersonalBookletSession key={accountStorage} storage={accountStorage}>
  <div className={styles.portal} lang={language} data-tone={prefs.tone} data-collapsed={collapsed || undefined} style={{'--page-zoom': prefs.zoom/100} as React.CSSProperties} data-study-portal data-theme={colorTheme} data-writing={track && section === 'redacao' || undefined}>
    <header className={styles.header}>
      <button type="button" className={styles.menuToggle} aria-label={copy.menu} aria-expanded={compactNav ? mobileMenu : !collapsed}
        aria-controls="portal-navigation" aria-haspopup={compactNav ? 'dialog' : undefined}
        onClick={() => compactNav ? setMobileMenu(true) : setCollapsed(!collapsed)}>
        <Menu size={22} />
      </button>
      <Link className={styles.brand} href="/"><img src="/marca-coruja.svg" alt="" width={34} height={34}/><span>Trilha da Prova</span></Link>
      <div className={styles.headerTools}>
        <button type="button" className={styles.avatar} aria-label="Abrir meu perfil" title={personalProfile.name||copy.profile}
          disabled={!ready} onClick={()=>{navigate('configuracoes'); setInitialTab('profile')}}>
          {validPhoto(personalProfile.photo) ? <img src={personalProfile.photo} width={36} height={36} alt=""/> :
            personalProfile.name?.slice(0,1).toUpperCase() || <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>}
        </button>
        {!compactNav && accountLinks}
      </div>
    </header>
    <div className={styles.layout}>
      {compactNav ? <dialog className={styles.drawer} id="portal-navigation" ref={drawer} aria-label={copy.menu}
        onClose={() => setMobileMenu(false)}
        onTouchStart={event => {
          const touch = event.touches[0]
          swipeStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
        }}
        onTouchCancel={() => { swipeStart.current = null }}
        onTouchEnd={event => {
          const start = swipeStart.current
          swipeStart.current = null
          const end = event.changedTouches[0]
          if (start && end && start.x - end.clientX > 75 && Math.abs(end.clientY - start.y) < 40) setMobileMenu(false)
        }}
        onClick={event => {
          if (event.target === event.currentTarget && event.clientX >= event.currentTarget.getBoundingClientRect().right) setMobileMenu(false)
        }}>
        <div className={styles.drawerHead}>
          <div className={styles.brand}><img src="/marca-coruja.svg" alt="" width={32} height={32}/>Trilha da Prova</div>
          <button type="button" aria-label={copy.closeMenu} onClick={() => setMobileMenu(false)}><X size={22}/></button>
        </div>
        {navigation}
        {accountLinks}
      </dialog> : <aside className={styles.sidebar} id="portal-navigation" aria-label={copy.menu}>{navigation}</aside>}
      <main className={styles.main} data-print-essay={printEssay ? '' : undefined}>
        <h1>{track && section === 'redacao' ? copy.essay : copy.title}{track && <span className={styles.focusTag}>{simTarget ? 'Nesta tela' : 'Em foco'} · {contest?.organization ?? tracks[track]}</span>}</h1>
        {simTarget && study.track && <button className="study-secondary" onClick={() => {
          setSuggestedSubject(undefined)
          setTopic('misto')
          setEssayChoice(undefined)
          navigate(section, null)
        }}>Voltar ao foco · {focusedContest?.organization ?? tracks[study.track]}</button>}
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
      {track && (!access || access.active || section === 'configuracoes' || section === 'notas') && <>
        {contest && !simTarget && section !== 'progresso' && section !== 'materiais' && section !== 'notas' && <div className={styles.focusBanner}>
          <span>Preparação para <strong>{contest.organization}</strong> · {contest.notice}</span>
          {contestDays !== undefined && contestDays >= 0 && contestDays <= nearExamDays &&
            <button className="study-secondary" onClick={() => navigate('pesquisar')}>
              {contestDays === 0 ? 'Prova hoje' : `Prova em ${contestDays} ${contestDays === 1 ? 'dia' : 'dias'}`}
            </button>}
          <button className="study-secondary" onClick={clearContestFocus}>Limpar foco</button>
        </div>}
        {inRoutine && <nav className={styles.routineTabs} aria-label={copy.agenda}>
          {routine.map(([id, label, Icon]) => <button key={id} type="button"
            aria-current={section === id ? 'page' : undefined} onClick={() => navigate(id)}>
            <Icon size={18} aria-hidden="true"/>{copy[label]}
          </button>)}
        </nav>}
        <section key={restoreId} lang="pt-BR" data-section={section} className={section === 'progresso' ? styles.progressWorkspace : styles.workspace} aria-labelledby="study-heading">
          {section === 'redacao' && <PaperTools key={section} prefs={prefs}
            model={essayPaper} changeModel={essayPaper => setStudy(prev => ({ ...prev, essayPaper }))}
            change={paperPrefs => setStudy(prev => ({ ...prev, paperPrefs }))}/>}
          {section === 'notas' && <Notes scope={scope} key={scope} notes={notebook.notes} selected={selectedNote} onSelect={setSelectedNote}
            account={account} syncStatus={notebook.status} cloudIds={notebook.cloudIds}
            paperTools={<PaperTools prefs={prefs} showFocus={false} change={paperPrefs => setStudy(prev => ({ ...prev, paperPrefs }))}/>}
            storageFailed={notebook.failed} onChange={notebook.update}
            onBack={({scope,chapter,view,fragments}) => {
              navigate('materiais')
              turn({scope,chapter,view, part:fragments[0]?.part})
              setBookOpening(scope)
            }}
            onPrint={(note,page) => printWriting({ theme: note.title || 'Notas', text: notebookText(note.blocks), blocks: note.blocks },page)}/>}
          {section === 'agenda' && <><StudyToday entries={studyLog} key={'today-' + scope} plan={plan} track={track} syllabus={planSyllabus}
            focus={contest ? `${contest.organization} · ${contest.title.split(' · ')[0]}` : tracks[track]}
            profile={study.profiles[scope]} exam={contest?.exam} enabled={Boolean(personalProfile.studySupport)} stats={personalProfile.studySupport ? performanceBySubject(scopedHistory) : []}
            ongoing={Boolean(attempt && !attempt.finished)} onSave={savePlan} onPlan={()=>navigate('plano')}
            onChooseContest={track === 'concursos' && !contest ? () => navigate('pesquisar') : undefined}
            onPractice={practice} onMaterials={() => openContestBook(scope)} />
          <StudyCalendar groups={cycleSubjects(track,planSyllabus,study.profiles[scope])} onSave={savePlan} key={scope} plan={plan} contest={contest} entries={studyLog}
            onAdd={entry => addStudyLog(scope, entry)} onRemove={removeStudyLog}
            onMaterials={() => openContestBook(scope)} onPractice={() => navigate('simulado')} onWriting={() => navigate('redacao')}
            onOfficial={() => navigate(track === 'enem' ? 'calendario' : 'pesquisar')} /></>}
          {(section === 'calendario' || section === 'pesquisar') && <Agenda key={`${track}-${section}`} track={track}
            selectedContestId={contest?.id} onSelectContest={selectContest}
            onContestAgenda={item => selectContest(item, 'agenda')}
            onContestBook={item => openContestBook(preparationScope('concursos', item.id))}
            onContestSimulation={openContestSimulation}
            view={section === 'pesquisar' ? section : undefined} onTrainEssay={theme => {
            chooseTheme({ track: 'enem', contestId: '', year: '', topicId: String(writingThemes.enem.indexOf(theme)) })
            setWritingPanel(undefined)
            setSection('redacao')
          }} />}

          {section === 'configuracoes' && <PortalSettings key={settingsKey+'-'+initialTab} access={access}
            profilePanel={openBilling => <PersonalProfileForm access={access} profile={personalProfile}
              onSave={personalProfile => setStudy(previous => ({ ...previous, personalProfile }))}
              onSettings={openBilling} />}
            historyPanel={<StudyHistory study={{ ...study, notes: notebook.notes.filter(note => !note.trashed) }} />}
            language={language} onLanguage={selectLanguage} theme={colorTheme} onTheme={selectTheme} initialTab={initialTab}
            hasProfile={Boolean(personalProfile.photo || personalProfile.name || personalProfile.age || personalProfile.email || personalProfile.phone)}
            onClear={() => setStudy(previous => ({ ...previous, personalProfile: { ...emptyPersonalProfile, studySupport: personalProfile.studySupport } }))} />}

          {section === 'plano' && <StudyPlanner key={scope} track={track} plan={plan} contest={contest} syllabus={planSyllabus} profile={study.profiles[scope]}
            onSaveSetup={saveSetup}
            performance={performanceBySubject(scopedHistory)} savedContests={savedContests} provider={providers.nvidia} onSelect={selectContest}
            onSimulate={() => navigate('simulado')} onAgenda={() => navigate('pesquisar')} onMaterials={() => openContestBook(scope)}
            onGeneral={clearContestFocus} />}

          {section === 'materiais' && !chosenEdition && <>
            <h2 id="study-heading">Apostila digital</h2>
            <form onSubmit={event => {
              event.preventDefault()
              const fields = new FormData(event.currentTarget)
              const selected = editions.find(item => item.scope === fields.get('book'))
              if (selected) openContestBook(selected.scope, fields.get('format') === 'map' ? 'map' : 'text')
            }}>
              <div className={`${styles.fields} ${styles.objectiveFields}`}>
                <div><label htmlFor="book-choice">Escolher apostila</label>
                  <select id="book-choice" name="book" defaultValue="" required>
                    <option value="" disabled>Selecione uma apostila</option>
                    {editions.map(item => <option key={item.scope} value={item.scope}>{item.title}</option>)}
                  </select></div>
                <div><label htmlFor="book-format">Formato de estudo</label>
                  <select id="book-format" name="format"><option value="text">Modo leitura</option><option value="map">Mapa visual</option></select>
                </div>
              </div>
              <button type="submit">Abrir apostila</button>
            </form>
          </>}
          {section === 'materiais' && chosenEdition && <div data-book data-book-tone={bookTone}
            style={{'--page-zoom': bookPrefs.zoom / 100} as React.CSSProperties}>
            <StudyMaterials nvidia={providers.nvidia} key={bookScope} edition={edition} editions={editions} place={place}
            openOnMount={bookOpening === bookScope} onClose={() => setBookOpening(undefined)}
            onSelectBook={target => turn(study.bookmarks?.[target] ?? { scope: target, chapter: '', view: 'text' })}
            paperTools={<PaperTools prefs={bookPrefs} followPortal showFocus={false} change={bookPaperPrefs => setStudy(prev => ({ ...prev, bookPaperPrefs }))}/>}
            active={scope} onFocus={edition.contest ? () => selectContest(edition.contest!, 'materiais') : bookScope === 'enem' ? () => {
              selectTrack('enem')
              navigate('materiais')
            } : undefined}
            turn={turn} notes={notebook.notes.filter(note => !note.trashed)} saveNote={saveNote} sendNote={sendNote}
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
            onPlan={() => navigate('plano')} onSimulate={() => navigate('simulado')}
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
              {(contest || track === 'enem') && <ExamPractice key={'practice-' + scope} contest={contest} history={scopedHistory}
                initialDiscipline={track === 'enem' && suggestedSubject ? topicLabels[suggestedSubject] : undefined} onStart={start}/>}
              {track === 'enem' && <details className={styles.exitNotice}>
                <summary>Prova completa do Enem</summary>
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
                <button onClick={() => start(enemBookletQuestions(bookletYear,bookletDay,foreign).map(item => item.id))}>Iniciar caderno</button>
              </details>}
              {contestExams && <details key={'booklet-' + scope} className={styles.exitNotice}>
                <summary>Prova completa</summary>
                <form onSubmit={event => {
                  event.preventDefault()
                  const selected = new FormData(event.currentTarget).get('booklet')
                  const historical = historicalContests.find(booklet => booklet.key === selected)
                  const questions = historical
                    ? questionsForBooklet(historical)
                    : contestExams.find(exam => exam.prefix === selected)?.questions
                  if (questions?.length) start(questions.map(item => item.id))
                }}>
                  <label htmlFor="contest-booklet">Caderno</label>
                  <select id="contest-booklet" name="booklet">
                    {contestExams.map((exam, index) => <option value={exam.prefix} key={exam.prefix}>
                      Caderno {index + 1} · {exam.questions.length} questões
                    </option>)}
                    {historicalContests.map(booklet => <option key={booklet.key} value={booklet.key}>{booklet.label}</option>)}
                  </select>
                  <button type="submit">Iniciar caderno</button>
                </form>
              </details>}
              {!contest && track === 'concursos' && <>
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
            {active && !active.finished && <div className={styles.examLayout} data-paper={!singleQuestion || undefined}>
              <div>
                <p><strong>{attemptLabel(active)}</strong> · {completed} de {active.count} completas</p>
                {activeContestBooklet?.note && <p className="study-note">{activeContestBooklet.note}</p>}
                {fullLocalExam?.cutoffs && <p className="study-note">Cada acerto soma 1 ponto e cada erro desconta 1. Marque “Em branco” para registrar zero.</p>}
                {fullLocalExam?.weighted && <p className="study-note">A nota de básicos tem peso 1 e a de específicos tem peso 3.</p>}
                <div className={styles.actions}>
                  {activeBooklet && (activeBooklet.url
                    ? <StudyPdf title={attemptLabel(active)} source={activeBooklet.url}>Abrir caderno da prova</StudyPdf>
                    : <PersonalBooklet edition={activeContestBooklet?.contestId} title={attemptLabel(active)}/>)}
                  {download}
                  <button className="study-secondary" onClick={()=>updateAttempt({...active,examView:singleQuestion?'list':'single'})}>
                    {singleQuestion ? 'Versão prova' : 'Uma questão por vez'}
                  </button>
                  {activeContestBooklet && <button type="button" className="study-secondary" onClick={() => {
                    if ((completed || active.flagged?.length) && !window.confirm('Descartar as respostas e marcações deste caderno em andamento?')) return
                    setDeliveryOpen(false)
                    setStudy(previous => {
                      if (previous.attempts[scope]?.started !== active.started) return previous
                      const attempts = {...previous.attempts}
                      delete attempts[scope]
                      return {...previous, attempts}
                    })
                  }}>Sair deste caderno</button>}
                </div>
                <progress aria-label="Questões completas" value={completed} max={active.count} />
                <div className={styles.questionIndex} role="group" aria-label="Navegar pelas questões">
                  {questions.map((item, index) => {
                    const done = completeAnswer(active.mode, active.answers[item.id], guidedReview)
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
                    <h3 id={`test-${item.id}`} tabIndex={-1}>Questão {questionNumber(item, index)} · {disciplines?.get(item.id) ?? topicLabels[item.subject]}</h3>
                    <button type="button" className="study-secondary" aria-pressed={flagged} onClick={() => {
                      const marks = active.flagged ?? []
                      updateAttempt({...active,cursor:item.id,flagged:flagged ? marks.filter(id=>id!==item.id) : [...marks,item.id]})
                    }}>{flagged ? 'Remover marcação' : 'Marcar para voltar'}</button>
                    <p>{item.prompt}</p>
                    {item.exam && !activeBooklet && <StudyPdf title={item.exam.label} source={item.exam.url}>Ver questão no caderno azul</StudyPdf>}
                    {guidedReview ? <>
                      <label htmlFor={`test-reasoning-${item.id}`}>Sua resposta</label>
                      <textarea id={`test-reasoning-${item.id}`} value={answer.reasoning} onChange={e => changeAnswer(item.id, 'reasoning', e.target.value)} maxLength={3000} rows={5}/>
                    </> : active.mode === 'written' ? <>
                      <label htmlFor={`test-result-${item.id}`}>Resultado numérico</label>
                      <input id={`test-result-${item.id}`} inputMode="decimal" value={answer.result} onChange={e => changeAnswer(item.id, 'result', e.target.value)} maxLength={32} />
                      <label htmlFor={`test-reasoning-${item.id}`}>Justifique sua resposta</label>
                      <textarea id={`test-reasoning-${item.id}`} value={answer.reasoning} onChange={e => changeAnswer(item.id, 'reasoning', e.target.value)} maxLength={3000} rows={4} />
                    </> : <fieldset className={styles.answers}>
                      <legend>Selecione uma alternativa</legend>
                      {item.options.map((option, optionIndex) => <label key={option}><input type="radio" name={item.id}
                        checked={answer.result === String(option)} onChange={() => changeAnswer(item.id, 'result', String(option))} />
                        {(!singleQuestion || printable) && !activeBooklet && !item.exam && !item.options.includes('Em branco') && <span className={styles.optionLetter}>{String.fromCharCode(65 + optionIndex)}</span>}
                        {formatNumber(option)}</label>)}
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
                  <button onClick={finish} disabled={completed < active.count}>{guidedReview ? 'Entregar e ver resolução' : 'Entregar e corrigir'}</button>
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
              <p>{!guidedReview && <><strong>{correct} de {active.count} resultados corretos</strong> · </>}{answered} respondidas · {
                active.timer && active.timer.elapsed === 0 ? 'Tempo não registrado'
                  : formatClock(active.timer?.elapsed ?? active.finished - active.started)
              }</p>
              {!guidedReview && <p>{active.count - correct} para revisar.</p>}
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
                {download}
                <h3>Resultado por bloco</h3>
                <ul>{localResult.sections.map(({label,correct,total,wrong,blank,points},i) => <li key={label}>{label} · {correct} de {total} acertos
                  {localExam.cutoffs && <> · {wrong} erros · {blank} em branco · {points} pontos (mínimo {localExam.cutoffs[i]})</>}
                  {localExam.weighted && <> · nota {formatNumber(points)} · peso {i===0?1:3}</>}</li>)}</ul>
                <p><strong>{formatNumber(localResult.score)} de {localExam.questions.length * localExam.points} pontos.</strong> {localExam.weighted
                  ? 'Média ponderada. Mínimo de 6 na ampla concorrência ou 4,8 nas condições do item 11.4 do edital.'
                  : localResult.meetsMinimum
                  ? 'Atingiu os mínimos da objetiva neste treino.' : 'Ficou abaixo dos mínimos da objetiva neste treino.'}
                  {localExam.cutoffs && <> Mínimo total de {localExam.minimum} pontos, além dos cortes por bloco. A classificação também afeta a correção da discursiva.</>}
                  {localExam.noZero && ' A referência exige pelo menos 60 pontos e acertos em todas as disciplinas.'}</p>
              </div>}
              {activeBooklet && <div className={styles.sourceBox}>
                {historicalScore ? <HistoricalScore result={historicalScore}/> : <>
                <h3>{isEnemBooklet ? 'Acertos por área' : 'Acertos por disciplina'}</h3>
                <ul>{[...new Set(questions.map(item => item.subject))].map(subject => {
                  const items = questions.filter(item => item.subject === subject)
                  const hits = items.filter(item => matchesAnswer(active.answers[item.id]?.result ?? '',item.result)).length
                  return <li key={subject}>{topicLabels[subject]} · {hits} de {items.length}</li>
                })}</ul>
                </>}
                <div className={styles.actions}>
                  {activeBooklet.url
                    ? <StudyPdf title={attemptLabel(active)} source={activeBooklet.url}>Reabrir caderno da prova</StudyPdf>
                    : <PersonalBooklet edition={activeContestBooklet?.contestId} title={attemptLabel(active)}/>}
                  {activeBooklet.key.startsWith('/editais/') && <StudyPdf title={attemptLabel(active)} source={activeBooklet.key}>Ver gabarito publicado</StudyPdf>}
                  {download}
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
              {active.mode === 'written' && !guidedReview && <p className="study-note">O total considera o resultado numérico. Confira o raciocínio comparando sua justificativa com a resolução.</p>}
              <p>{guidedReview ? 'Compare suas respostas com as resoluções de referência.' : activeBooklet ? 'Abra as questões para comparar suas respostas com o gabarito.'
                : correct < active.count ? 'Abra as questões abaixo para ver a resolução e o que treinar a seguir.'
                : 'Todos os resultados conferem. Revise a justificativa passo a passo para consolidar o método.'}</p>
              {!guidedReview && correct < active.count && <button className="study-secondary" aria-pressed={mistakesOnly}
                onClick={() => setMistakesOnly(!mistakesOnly)}>{mistakesOnly ? 'Mostrar todas as questões' : 'Mostrar só as questões para revisar'}</button>}
              <div className={styles.review}>
                {questions.map((item, index) => {
                  const entry = active.answers[item.id] ?? emptyAnswer
                  const isCorrect = matchesAnswer(entry.result, item.result)
                  if (isCorrect && mistakesOnly) return null
                  const state = guidedReview ? 'Revisão guiada' : isCorrect ? 'Resultado correto' : entry.result === 'Em branco' ? 'Em branco' : entry.result.trim() ? 'Resultado divergente' : entry.reasoning.trim() ? 'Só justificativa' : 'Em branco'
                  return <details key={item.id}>
                    <summary>Questão {questionNumber(item, index)} <span className={isCorrect ? styles.correctMark : styles.reviewMark}>{state}</span></summary>
                    <h3>{item.prompt}</h3>
                    {item.exam && !activeBooklet && <div className={styles.actions}>
                      <StudyPdf title={item.exam.label} source={item.exam.url}>Rever questão</StudyPdf>
                      <StudyPdf title={item.exam.label} source={item.exam.key}>Ver gabarito do Inep</StudyPdf>
                    </div>}
                    {guidedReview ? <p><strong>Resposta de referência</strong> {formatNumber(item.result)}</p> :
                      <p>Seu resultado: {entry.result || 'em branco'}. {active.mode === 'objective' ? 'Alternativa correta' : 'Resultado esperado'}: {formatNumber(item.result)}.</p>}
                    {entry.reasoning && <p className="feedback-text"><strong>{guidedReview ? 'Sua resposta' : 'Sua justificativa'}</strong><br />{entry.reasoning}</p>}
                    <p><strong>{activeBooklet ? 'Conferência' : guidedReview || isCorrect || entry.result === 'Em branco' ? 'Resolução' : 'Por que o resultado não confere'}</strong> {item.explanation}</p>
                    {historicalScore && <QuestionSource question={item}/>}
                    {!isCorrect && <p><strong>O que melhorar</strong> {item.tip}</p>}
                    {!guidedReview && providers.nvidia && entry.reasoning.trim() && <Feedback label="NVIDIA" payload={{ kind: 'question', track, topic: active.topic, id: item.id, result: entry.result, answer: entry.reasoning }} />}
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
                key={`${item.choice.track}:${item.choice.contestId}:${item.choice.topicId}:${item.hand}`}
                onClick={() => {
                  chooseTheme(item.choice)
                  setStudy(previous => ({ ...previous, writeByHand: item.hand }))
                  setWritingPanel(undefined)
                }}>
                <strong>{item.title}</strong><span>{item.label} · {item.text.slice(0, 120)}</span>
              </button>)}
            </div>}
            {writingPanel === 'guide' && <div className={styles.writingPanel}>
              {writingRubric && <p>{writingRubric.format}</p>}
              <ol>{writingRubric ? writingRubric.criteria.map(([title, question]) => <li key={title}><strong>{title}</strong> {question}</li>)
                : writingGuide[writingChoice.track].map(step => <li key={step}>{step}</li>)}</ol>
            </div>}
            <div className={styles.prompt}>
              <span>{selectedTopic && writingChoice.track === 'concursos' ? selectedTopic.label
                : `${tracks[writingChoice.track]} · ${selectedTopic?.year ?? (selectedTopic?.id.startsWith('custom:') ? 'Tema personalizado' : 'Treino')}`}</span>
              <h2 id="study-heading">{theme || 'Escolha outro tema para escrever'}</h2>
              <div className={styles.actions}>
                {selectedTopic?.source && (selectedTopic.source.includes('www.vunesp.com.br')
                  ? <a href={selectedTopic.source} target="_blank" rel="noreferrer">Acervo da Vunesp · 2025</a>
                  : <StudyPdf title={selectedTopic.label} source={selectedTopic.source}>{selectedTopic.source === seresWritingFile ? 'Ler padrão oficial de resposta' : 'Ler proposta original'}</StudyPdf>)}
                {writingChoice.track === 'enem' ? <StudyPdf title={enemNotice.label} source={enemNotice.url}>Ler edital</StudyPdf>
                  : writingNotice ? <StudyPdf title="Edital da prova discursiva" source={writingNotice}>Ler edital</StudyPdf>
                    : writingChoice.contestId && <a href={contests.find(c => c.id === writingChoice.contestId)?.official} target="_blank" rel="noreferrer">Conferir edital da banca</a>}
              </div>
              {writingChoice.track === 'concursos' && !selectedTopic?.year && !selectedTopic?.source && !selectedTopic?.id.startsWith('custom:') &&
                <p>Exercício autoral. Confira no edital se há prova discursiva e qual o gênero exigido.</p>}
              {selectedTopic?.guide && <details className={styles.exitNotice}>
                <summary>Ver proposta e roteiro comentado</summary>
                <p>{selectedTopic.guide[0]}</p>
                <ul>{selectedTopic.guide.slice(1).map(step => <li key={step}>{step}</li>)}</ul>
              </details>}
            </div>
            {selectedTopic && <>
            <div className={ink.modes} role="group" aria-label="Como escrever" data-ruled="">
              {([['Digitar', Keyboard, false], ['Escrever à mão', PenLine, true]] as const).map(([label, Icon, hand]) =>
                <button type="button" key={label} aria-pressed={Boolean(study.writeByHand) === hand} onClick={() => {
                  setStudy(previous => ({ ...previous, writeByHand: hand }))
                  setFinishedEssay('')
                  setCheckedText('')
                  setEssayStatus('')
                }}><Icon size={18}/>{label}</button>)}
            </div>
            {study.writeByHand ? <Handwriting key={draftKey} storage={accountStorage + ':ink:' + draftKey}
              paper={essayPaper} claude={providers.claude}
              production={providers.productionEssay} activity={{ track: writingChoice.track, contestId: writingChoice.contestId, theme }}
              saved={savedVersions.filter(v => v.handwritten)} record={recordManuscript}/> : <>
            <Notebook key={draftKey} template={essayPaper} storageFailed={storageFailed} blocks={blocks} onPrintPage={page => printWriting({ theme, text: draft, blocks }, page)} onChange={next => {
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
              {savedVersions[0]?.feedback?.NVIDIA && <FeedbackText label="NVIDIA" text={savedVersions[0].feedback.NVIDIA} />}
              {savedVersions[0]?.feedback?.Claude ? <FeedbackText label="Corujinha" text={savedVersions[0].feedback.Claude} />
                : providers.claude && savedVersions[0] && <Feedback label="Corujinha" actionLabel="Corrigir com a Corujinha"
                notice="Ao pedir a correção, o texto e o tema são enviados à Anthropic (Claude). Evite incluir dados pessoais."
                onFeedback={text => saveFeedback(savedVersions[0].id, 'Claude', text)}
                payload={{ kind: 'essay', track: writingChoice.track, contestId: writingChoice.contestId, theme, answer: draft }} />}
              {savedVersions[0]?.feedback?.OpenAI ? <FeedbackText label="OpenAI" text={savedVersions[0].feedback.OpenAI} />
                : providers.openai && <details className={styles.exitNotice}>
                <summary>Revisão adicional com OpenAI</summary>
                <p className="study-note">A solicitação usa créditos da API da OpenAI.</p>
                <Feedback label="OpenAI" actionLabel="Corrigir redação com OpenAI"
                  onFeedback={text => saveFeedback(savedVersions[0].id, 'OpenAI', text)}
                  payload={{ kind: 'essay', provider: 'openai', track: writingChoice.track, contestId: writingChoice.contestId, theme, answer: draft }} />
              </details>}
            </>}
            </>}
            {savedVersions.length > 0 && <>
              <h3>Minhas versões deste tema</h3>
              {writingChoice.track === 'enem' && <EnemAssessmentHistory versions={savedVersions} />}
              {writingRubric && <ContestAssessmentHistory versions={savedVersions} scale={writingRubric.scale} />}
              {savedVersions.length>=2 && <EssayComparison key={draftKey} versions={savedVersions}/>}
              <div className={styles.review}>{savedVersions.map(version => <details key={version.id}>
                <summary>Versão de {formatStudyDate(version.id)}{version.handwritten && ' · Manuscrito transcrito'}{version.feedback && ' · Com correção'}</summary>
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
          {printEssay && <NotebookPrint theme={printEssay.theme} blocks={asBlocks(printEssay.blocks ?? printEssay.text)}
            template={section === 'redacao' ? essayPaper : notebook.notes.find(n => n.id === selectedNote)?.template} page={printEssay.page} />}
        </section>
      </>}
      </main>
    </div>
    {ready && <Helper key={scope} contest={contest} enem={track === 'enem'} plan={plan}
      groups={cycleSubjects(track??'enem',planSyllabus,study.profiles[scope])}
      stats={personalProfile.studySupport ? performanceBySubject(scopedHistory) : []}
      enabled={providers.lumi && (!access || access.active)}
      navigate={(to,button)=>{
        if (to==='calendario' && track!=='enem') selectTrack('enem')
        navigate(access && !access.active ? 'configuracoes' : to)
        if (to==='configuracoes' && button==='Meu perfil') setInitialTab('profile')
        if (button==='Assinatura') setInitialTab('billing')
      }}/>}
    <footer className={styles.footer}>{account ? 'Conta conectada · Trilha da Prova' : 'Prévia local · Progresso salvo neste navegador.'}</footer>
  </div>
  </PersonalBookletSession>
}
