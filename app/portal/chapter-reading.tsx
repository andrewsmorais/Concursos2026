import { Bookmark, Lightbulb } from 'lucide-react'
import { Passage } from './annotations'
import type { Lesson } from '../../lib/visual-lessons'
import book from './mind-map.module.css'
import page from './book.module.css'

const palette = ['#17804d', '#bf5016', '#bf306d', '#7543ac', '#1264a8', '#976508']
export default function ChapterReading({ lesson }: {lesson: Lesson}) {
  return <article className={book.reading}>
    <div className={`${book.cover} ${page.readingHeader}`}>
      <small><Bookmark size={16}/> {lesson.subject} · {lesson.focus}</small>
      <h3>{lesson.title}</h3>
      <p><Passage part="intro" text={lesson.intro}/></p>
    </div>
    {lesson.branches.map(([name, words, body], index) => {
      const accent = words.find(word => body.toLowerCase().includes(word.toLowerCase())) ?? body.split(/[.,]/)[0]
      return <section key={name} style={{ '--tone': palette[index] } as React.CSSProperties}>
        <h4><span>{String(index + 1).padStart(2, '0')}</span> {name}</h4>
        <p data-paragraph><Passage part={'p'+index} text={body} accent={accent.length > 65 ? accent.split(' ').slice(0,5).join(' ') : accent}/></p>
        <div className={book.words}>{words.map(w => <small key={w}>{w}</small>)}</div>
      </section>
    })}
    <div className={book.remember}><Lightbulb size={22}/><strong>Para lembrar</strong><p><Passage part="tip" text={lesson.tip}/></p></div>
  </article>
}
