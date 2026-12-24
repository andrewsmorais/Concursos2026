import type { Lesson } from './visual-lessons'
import type { Question } from './study'

export function linkedLessons(questions: Question[], entries: Record<string, {
  subject: string; title: string; focus: string; intro: string; source: [string, string]
  sections: [name: string, text: string][]
}>): Record<string, Lesson> {
  return Object.fromEntries(Object.entries(entries).map(([id, { sections, ...entry }]) => {
    const question = questions.find(item => item.chapter === id)
    if (!question) throw new Error('Capítulo sem exercício: ' + id)
    return [id, {
      ...entry,
      branches: sections.map(([name, text]) => [name, [], text]),
      exercise: [question.prompt, question.explanation],
      tip: 'Compare as regras em um exemplo e responda à questão antes de conferir a resolução.',
    } satisfies Lesson]
  }))
}

export function linkedChapterQuestions(questions: Question[], lessons: Record<string, Lesson>): Question[] {
  return Object.keys(lessons).map(chapter => {
    const item = questions.find(question => question.chapter === chapter)!
    const unusedOption = item.options.find(option => option !== item.result)
    return { ...item, number: undefined, id: 'book-v1-' + chapter,
      options: item.options.filter(option => option !== unusedOption) }
  })
}
