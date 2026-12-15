import type { Topic } from './study'

export type StudyPlan = {
  days: number[]
  minutes: number
  startsOn: string
  completed: Record<string, number>
}

type Result = { topic: Topic; answered: number; correct: number }
export type TopicPerformance = { topic: Topic; attempts: number; answered: number; correct: number }
export type ContestChange = { from?: string; to: string; at: number; warned: boolean }
export type Syllabus = { role: string; topics: string }
export type StudyProfile = { strengths: string; priorities: string }
export type StudyAvailability = Pick<StudyPlan, 'days' | 'minutes'>

export const studySubjects = (text = '') => [...new Set(text.split('\n').map(item => item.trim()).filter(Boolean))]

export const nearExamDays = 30
export const planDurations = [15, 30, 45, 60, 90, 120, 150, 180, 240, 300, 360]
export const weekDays = [
  [1, 'Segunda'], [2, 'Terça'], [3, 'Quarta'], [4, 'Quinta'],
  [5, 'Sexta'], [6, 'Sábado'], [0, 'Domingo'],
] as const

const isoDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo', dateStyle: 'short' })
export const studyDate = (value = Date.now()) => isoDate.format(value)
const shortDate = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', dateStyle: 'short' })
export const formatPlanDate = (day: string) => shortDate.format(new Date(day))

const dayMs = 86_400_000
export const daysBetween = (start: string, end: string) => (Date.parse(end) - Date.parse(start)) / dayMs

export function studyWeek(plan: StudyPlan, today: string, exam?: string) {
  const time = Date.parse(today)
  const weekday = new Date(time).getUTCDay()
  const monday = time - ((weekday + 6) % 7) * dayMs
  return weekDays.flatMap(([index, label], offset) => {
    const date = new Date(monday + offset * dayMs).toISOString().slice(0, 10)
    if (date < plan.startsOn || (exam && date >= exam)) return []
    if (Object.hasOwn(plan.completed, date) || plan.days.includes(index)) return [{ date, label }]
    return []
  })
}

export function sessionIndex(plan: StudyPlan, date: string) {
  const elapsed = daysBetween(plan.startsOn, date)
  const startWeekday = new Date(plan.startsOn).getUTCDay()
  const partialWeek = plan.days.filter(day => ((day - startWeekday + 7) % 7) < elapsed % 7).length
  return Math.floor(elapsed / 7) * plan.days.length + partialWeek
}

export function summarizeResults(results: Result[]): TopicPerformance[] {
  const totals = new Map<Topic, TopicPerformance>()
  for (const result of results) {
    if (!result.answered) continue
    const row = totals.get(result.topic) ?? { topic: result.topic, attempts: 0, answered: 0, correct: 0 }
    row.attempts += 1
    row.answered += result.answered
    row.correct += result.correct
    totals.set(result.topic, row)
  }
  return [...totals.values()].sort((a, b) => a.correct / a.answered - b.correct / b.answered || b.answered - a.answered)
}

export function studyDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return [hours ? `${hours} h` : '', rest ? `${rest} min` : ''].filter(Boolean).join(' ') || '0 min'
}
