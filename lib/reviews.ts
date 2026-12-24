import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs'
import { attemptItems, hasAutomaticScore, matchesAnswer, type Topic, type Track } from './study'
import { summarizeResults } from './study-plan'

const scheduler = fsrs({ enable_fuzz: false })
export type Memory = Record<string, Card>
type Exam = {
  track: Track; topic: Topic; count: number; ids?: string[]; finished: number
  mode?: string; customLabel?: string
  answers: Record<string, { result: string }>
}

export function rate(previous: Card | undefined, grade: Grade, now: Date): Card {
  const card = previous ? { ...previous, due: new Date(previous.due),
    last_review: previous.last_review && new Date(previous.last_review) } : createEmptyCard(now)
  return scheduler.next(card, now, grade).card
}

export function registerErrors(previous: Memory = {}, exam: Exam) {
  if (!hasAutomaticScore(exam)) return previous
  const cards = { ...previous }
  for (const item of attemptItems(exam)) {
    if (!matchesAnswer(exam.answers[item.id]?.result ?? '', item.result)) {
      cards[item.id] = rate(cards[item.id], Rating.Again, new Date(exam.finished))
    }
  }
  return cards
}

export function performanceBySubject(history: Exam[]) {
  return summarizeResults(history.filter(hasAutomaticScore).slice(0, 12).flatMap(exam => {
    const questions = attemptItems(exam)
    return [...new Set(questions.map(q => q.subject))].map(topic => {
      const items = questions.filter(q => q.subject === topic)
      return { topic, answered: items.length,
        correct: items.filter(q => matchesAnswer(exam.answers[q.id]?.result ?? '', q.result)).length }
    })
  }))
}
