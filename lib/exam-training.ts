import type { Question } from './study'

export type TrainingItem = [
  chapter: string, prompt: string, answer: string,
  wrong: [string, string, string, string], explanation: string,
]

export function trainingQuestions(prefix: string, groups: [Question['subject'], TrainingItem[]][]): Question[] {
  return groups.flatMap(([subject, items]) => items.map(item => ({ subject, item })))
    .map(({ subject, item: [chapter, prompt, result, wrong, explanation] }, index) => {
      const options = [...wrong]
      const slot = (index * 3 + Math.floor(index / 5)) % 5
      options.splice(slot, 0, result)
      return { id: prefix + (index + 1), number: index + 1, chapter, subject, prompt, result, options,
        explanation, tip: 'Leia a resolução e revise o capítulo associado.' }
    })
}
