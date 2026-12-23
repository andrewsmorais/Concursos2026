import { BookOpen, Lightbulb, ListChecks, Target } from 'lucide-react'
import type { Lesson } from '../../lib/visual-lessons'
import { Passage } from './annotations'
import sheet from './study-sheet.module.css'

export default function StudySheet({lesson}:{lesson:Lesson}) {
  return <article className={sheet.sheet} aria-label="Ficha visual">
    <header className={sheet.header}>
      <div><span>{lesson.subject}</span><h3>{lesson.title}</h3></div>
      <BookOpen size={38} strokeWidth={1.6} aria-hidden="true"/>
    </header>
    <p className={sheet.intro}><Lightbulb aria-hidden="true"/><Passage part="intro" text={lesson.intro}/></p>
    <div className={sheet.grid}>
      {lesson.branches.map(([title,words,body],index) => <section key={title} className={sheet.tile} data-color={index}>
        <h4>{title}</h4>
        <p><Passage part={'p'+index} text={body}/></p>
        <small>{words.join(' · ')}</small>
      </section>)}
    </div>
    <aside className={sheet.reminder}><Target aria-hidden="true"/><div><strong>Leve para a prova</strong><p><Passage part="tip" text={lesson.tip}/></p></div></aside>
    <section className={sheet.exercise}>
      <h4><ListChecks aria-hidden="true"/> Para fixar</h4>
      <p><Passage part="question" text={lesson.exercise[0]}/></p>
      <details><summary>Ver explicação</summary><p><Passage part="solution" text={lesson.exercise[1]}/></p></details>
    </section>
  </article>
}
