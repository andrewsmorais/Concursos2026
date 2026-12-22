import { useState, useEffect, useRef, Fragment } from 'react'
import { Bookmark, Lightbulb, Sparkles } from 'lucide-react'
import { lessons } from '../../lib/visual-lessons'
import Feedback from './feedback'
import book from './mind-map.module.css'

const palette = ['#17804d', '#bf5016', '#bf306d', '#7543ac', '#1264a8', '#976508']

export default function Reading({ id, nvidia }: { id: string; nvidia: boolean }) {
  const lesson = lessons[id]
  const root = useRef<HTMLElement>(null)
  const [excerpt, setExcerpt] = useState<{ index: number; text: string }>()
  useEffect(() => {
    function capture() {
      const selection = window.getSelection()
      if (!selection?.rangeCount || selection.isCollapsed || !root.current) return
      const range = selection.getRangeAt(0)
      if (!root.current.contains(range.commonAncestorContainer)) return
      const text = selection.toString().trim()
      const index = Array.from(root.current.querySelectorAll('[data-paragraph]')).findIndex(el =>
        el.contains(range.startContainer) && el.contains(range.endContainer))
      if (index !== -1 && text.length >= 3 && lesson.branches[index][2].includes(text)) setExcerpt({ index, text })
    }
    document.addEventListener('selectionchange', capture)
    return () => document.removeEventListener('selectionchange', capture)
  }, [lesson])

  return <article className={book.reading} ref={root}>
    <div className={book.cover}>
      <small><Bookmark size={16}/> {lesson.subject} · {lesson.focus}</small>
      <h3>{lesson.title}</h3>
      <p>{lesson.intro}</p>
    </div>
    {id === 'artigo37' && <blockquote>Art. 37, caput, trecho central<br/>“obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência”</blockquote>}
    <p className={book.noPrint}><Sparkles size={17}/> Selecione um trecho de um parágrafo para pedir uma explicação à Lumi.</p>
    {lesson.branches.map(([name, words, body], index) => {
      const color = palette[index]
      const highlighted = words.find(word => body.toLowerCase().includes(word.toLowerCase())) ?? body.split(/[.,]/)[0]
      const start = body.toLowerCase().indexOf(highlighted.toLowerCase())
      const end = start + (highlighted.length > 65 ? highlighted.split(' ').slice(0, 5).join(' ').length : highlighted.length)
      return <Fragment key={name}>
        <section style={{ '--tone': color } as React.CSSProperties}>
          <h4><span>{String(index + 1).padStart(2, '0')}</span> {name}</h4>
          <p data-paragraph>{body.slice(0, start)}<mark>{body.slice(start, end)}</mark>{body.slice(end)}</p>
          <div className={book.words}>{words.map(w => <small key={w}>{w}</small>)}</div>
        </section>
        {excerpt?.index === index && <aside className={book.help} aria-live="polite">
          <strong>Lumi · Trecho selecionado</strong>
          <blockquote>{excerpt.text}</blockquote>
          {nvidia ? <Feedback key={excerpt.text} label="NVIDIA" actionLabel="Falar com a Lumi" notice="A NVIDIA receberá apenas o trecho e o contexto deste parágrafo."
            payload={{ kind: 'lesson', track: id === 'artigo37' ? 'concursos' : 'enem', lesson: id, answer: excerpt.text }}/> :
            <p>A explicação com NVIDIA está indisponível neste ambiente. Consulte o ramo {name} no mapa visual.</p>}
          <button className="study-secondary" onClick={() => setExcerpt(undefined)}>Fechar ajuda</button>
        </aside>}
      </Fragment>
    })}
    <div className={book.remember}><Lightbulb size={26}/><strong>Para lembrar</strong><p>{lesson.tip}</p></div>
  </article>
}
