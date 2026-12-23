import { chapterQuestions } from './chapter-quiz'
import type { Question } from './study'

const enemSections: [string,Question['subject'][]][] = [
  ['Linguagens',['portugues','artes','edfisica','ingles','espanhol','linguagens']],
  ['Ciências Humanas',['historia','geografia','filosofia','sociologia','humanas']],
  ['Ciências da Natureza',['biologia','fisica','quimica','natureza']],
  ['Matemática',['matematica']],
  ['Redação',['escrita']],
]

export function relatedChapters(question: Question, chapters: string[]) {
  const exact = question.chapter ?? question.exam?.chapter
  const related = chapterQuestions.filter(item => item.chapter && item.subject === question.subject && chapters.includes(item.chapter))
    .map(item => item.chapter!)
  return [...new Set([...(exact && chapters.includes(exact) ? [exact] : []), ...related])]
}

export function chapterPractice(chapters: string[], excludeQuestion?: string) {
  return chapters.flatMap(chapter => chapterQuestions.filter(item => item.chapter === chapter && item.id !== excludeQuestion))
}

export function enemMap(chapters: string[]) {
  const questions = chapterPractice(chapters)
  return enemSections.map(([area,subjects]) => ({
    area, chapters: questions.filter(question=>subjects.includes(question.subject)).map(question=>question.chapter!),
  })).filter(group=>group.chapters.length>0)
}
