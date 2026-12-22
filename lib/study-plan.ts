import type { PerformanceTopic as Topic } from './study'

export type StudyPlan = {
  days: number[]
  minutes: number
  startsOn: string
  completed: Record<string, number>
  blocks?: Record<string, StudyBlock[]>
}

type Result = { topic: Topic; answered: number; correct: number }
export type TopicPerformance = { topic: Topic; attempts: number; answered: number; correct: number }
export type ContestChange = { from?: string; to: string; at: number; warned: boolean }
export type Syllabus = { role: string; topics: string; source?: 'iffar' | 'manual' | 'catalog' }
export type StudyProfile = { strengths: string; priorities: string; studySupport?: boolean }
export type StudyAvailability = Pick<StudyPlan, 'days' | 'minutes'>
export type StudyLogEntry = {
  id: string
  date: string
  kind: 'estudo' | 'simulado' | 'redacao'
  count: number
  minutes: number
  subject: string
}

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

export function calendarWeek(today: string) {
  const time = Date.parse(today)
  const weekday = new Date(time).getUTCDay()
  const monday = time - ((weekday + 6) % 7) * dayMs
  return weekDays.map(([index, label], offset) => ({
    date: new Date(monday + offset * dayMs).toISOString().slice(0, 10), label, index,
  }))
}

export function studyWeek(plan: StudyPlan, today: string, exam?: string) {
  return calendarWeek(today).filter(({ date, index }) => date >= plan.startsOn && (!exam || date < exam)
    && (Object.hasOwn(plan.completed, date) || plan.days.includes(index)))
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

export type StudyBlock = { title: string; minutes: number; done: boolean }

export function subjectGroups(lines: string[]) {
  const groups = new Map<string, string[]>()
  for (const line of lines) {
    const [name, ...rest] = line.split('|').map(item => item.trim())
    const subject = name || 'Outros'
    const content = rest.join(' ').trim()
    const group = groups.get(subject) ?? []
    if (!group.includes(content)) group.push(content)
    groups.set(subject, group)
  }
  return [...groups.entries()]
}

export function cycleSubjects(track: 'enem' | 'concursos', syllabus?: Syllabus, profile?: StudyProfile) {
  const custom = studySubjects(syllabus?.topics)
  const base = custom.length ? custom : track === 'enem'
    ? ['Português', 'Matemática', 'História', 'Geografia', 'Redação', 'Biologia', 'Química', 'Física', 'Filosofia', 'Sociologia', 'Língua estrangeira', 'Artes', 'Educação Física']
    : ['Português', 'Matemática', 'Redação']
  return subjectGroups([...studySubjects(profile?.priorities), ...base, ...studySubjects(profile?.strengths)])
}

export function dayBlocks(plan: StudyPlan, date: string, groups: ReturnType<typeof subjectGroups>) {
  if (plan.blocks?.[date]?.length) return plan.blocks[date]
  if (!groups.length) return []
  const count = Math.min(groups.length, Math.ceil(plan.minutes / 40))
  const start = sessionIndex(plan, date) * count
  return Array.from({ length: count }, (_, i) => {
    const turn = start + i
    const [name, topics] = groups[turn % groups.length]
    const topic = topics[Math.floor(turn / groups.length) % topics.length]
    return {
      title: topic ? name + ' · ' + topic : name,
      minutes: Math.floor(plan.minutes / count) + Number(i < plan.minutes % count),
      done: Object.hasOwn(plan.completed, date),
    }
  })
}

export function updateDay(plan: StudyPlan, date: string, blocks: StudyBlock[]): StudyPlan {
  const completed = { ...plan.completed }
  if (blocks.every(b => b.done)) completed[date] = blocks.reduce((sum, b) => sum + b.minutes, 0)
  else delete completed[date]
  return { ...plan, completed, blocks: { ...plan.blocks, [date]: blocks } }
}

// Manual logs can describe the same work as a plan check-off.
export function recordedMinutes(date: string, plan: StudyPlan | undefined, logs: StudyLogEntry[]) {
  const blocks = plan?.blocks?.[date]?.filter(b => b.done) ?? []
  const planned = blocks.reduce((n, b) => n + b.minutes, 0)
  const reported = logs.filter(item => item.date === date).reduce((n, item) => n + item.minutes, 0)
  return Math.max(planned, reported, plan?.completed[date] ?? 0)
}

export function goalMet(date: string, plan: StudyPlan | undefined, logs: StudyLogEntry[]) {
  return !!plan && (Object.hasOwn(plan.completed,date) || recordedMinutes(date,plan,logs) >= plan.minutes)
}
