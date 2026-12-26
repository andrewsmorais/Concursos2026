import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Highlighter, MessageCircle, NotebookPen, X } from 'lucide-react'
import { captureSelection, explainFromBook, extract, pageText, type Anchor, type Fragment, type PageView } from '../../lib/annotations'
import { lessons } from '../../lib/visual-lessons'
import { pageLabel } from '../../lib/note-pages'
import type { Edition } from '../../lib/study-library'
import type { StudyNote } from './notes'
import { createNote, NoteSource } from './notes'
import { NotebookText } from './notebook'
import Feedback from './feedback'
import styles from './portal.module.css'
import css from './book.module.css'

const Context = createContext<{ notes: StudyNote[]; show: (note: StudyNote) => void }>({ notes: [], show: () => {} })

// Keep offsets relative to the original passage even when automatic emphasis splits a text node.
export function Passage({ part, text, accent = '' }: { part: string; text: string; accent?: string }) {
  const {notes,show} = useContext(Context)
  const hits = notes.flatMap(note => (note.anchor?.fragments ?? []).filter(f => f.part === part
    && text.slice(f.start,f.start+f.text.length) === f.text).map(f => ({ note, start: f.start, end: f.start+f.text.length })))
  const start = accent ? text.toLocaleLowerCase().indexOf(accent.toLocaleLowerCase()) : -1
  const cuts = [...new Set([0,text.length,...(start < 0 ? [] : [start,start+accent.length]),
    ...hits.flatMap(h => [h.start,h.end])])].sort((a,b) => a-b)
  return <span data-passage={part}>{cuts.slice(0,-1).map((offset,i) => {
    const word = text.slice(offset,cuts[i+1])
    const matches = hits.filter(h => h.start <= offset && h.end > offset)
    if (matches.length) return <mark role="button" tabIndex={0} key={offset} className={css.highlight}
      title="Ver anotação" onClick={() => { if (window.getSelection()?.isCollapsed) show(matches[0].note) }}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); show(matches[0].note)} }}>{word}</mark>
    return offset >= start && offset < start + accent.length ? <mark key={offset}>{word}</mark> : word
  })}</span>
}

export default function Annotations({ edition, chapter, view, notes, nvidia, save, edit, send, children }: {
  edition: Edition; chapter: string; view: PageView; notes: StudyNote[]; nvidia: boolean
  save: (note: StudyNote, open: boolean) => void; edit: (note: StudyNote) => void; children: React.ReactNode
  send: (anchor: Anchor, destination: string, open: boolean) => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const [pieces,setPieces] = useState<Fragment[]>([])
  const [opened,setOpened] = useState(false)
  const [preview,setPreview] = useState<StudyNote>()
  const [response,setResponse] = useState('')
  const [question,setQuestion] = useState('')
  const [destination, setDestination] = useState<string>()
  const [notice, setNotice] = useState('')
  const lesson = lessons[chapter]
  const related = notes.filter(n => n.anchor?.scope === edition.scope && n.anchor.chapter === chapter)
  const quote = extract(lesson, pieces) || pageText(lesson, view)
  const anchor: Anchor = { book: edition.title, scope: edition.scope, chapter, view, quote, fragments: pieces }
  function show(note?: StudyNote) {
    setPreview(note)
    setOpened(true)
  }
  function close() {
    setOpened(false); setPreview(undefined); setPieces([]); setResponse(''); setQuestion(''); setDestination(undefined)
    window.getSelection()?.removeAllRanges()
  }
  useEffect(() => {
    function capture() {
      const selection = window.getSelection()
      if (!selection?.rangeCount || selection.isCollapsed || !root.current) return
      const range = selection.getRangeAt(0)
      if (!root.current.contains(range.commonAncestorContainer)) return
      const selected = captureSelection(root.current,range)
      if (extract(lesson,selected)) {
        setPieces(selected); setResponse(''); setQuestion(''); setPreview(undefined); setOpened(true)
      }
    }
    document.addEventListener('selectionchange',capture)
    return () => document.removeEventListener('selectionchange',capture)
  }, [lesson])
  function add(open: boolean) {
    const current = related.find(n => n.anchor?.quote === quote && n.anchor.view === view &&
      JSON.stringify(n.anchor.fragments) === JSON.stringify(pieces))
    const note = current ? {...current, explanation: response || current.explanation} : createNote(anchor, response || undefined)
    save(note,open)
    close()
  }
  const data = preview?.anchor ?? anchor
  return <>
    <Context.Provider value={{notes: related,show}}>
      <div ref={root}>{children}</div>
    </Context.Provider>
    <div className={css.interaction}>
      {notice && <p role="status">{notice}</p>}
      {related.length > 0 && <details className={css.edition}>
        <summary>Minhas anotações neste capítulo · {related.length}</summary>
        {related.map(n => <button className="study-secondary" key={n.id} onClick={() => show(n)}>{n.title} · {n.anchor?.quote.slice(0,40)}…</button>)}
      </details>}
      <button className={css.lumi} aria-expanded={opened} aria-label="Corujinha, anotações e grifos" onClick={() => opened ? close() : show()}>
        {opened ? <X size={19}/> : <img src="/marca-coruja.svg" width={23} height={23} alt=""/>} Corujinha
      </button>
      {opened && <aside className={css.popover} aria-label="Corujinha e anotações" onKeyDown={e => {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close() }
      }}>
        <div className={css.heading}><strong>{preview ? 'Minha anotação' : pieces.length ? 'Trecho selecionado' : 'Página atual'} · {lesson.title}</strong>
          <button aria-label="Fechar anotações" className="study-secondary" onClick={close}><X size={17}/></button>
        </div>
        {preview ? <>
          <NoteSource note={preview}/>
          <NotebookText blocks={preview.blocks}/>
          <button onClick={() => edit(preview)}>Editar em Notas</button>
        </> : <>
          <div className={css.quote}><blockquote>{quote}</blockquote></div>
          <div className={styles.actions}>
            {pieces.length > 0 && <button type="button" className="study-secondary" onClick={async () => {
              try { await navigator.clipboard.writeText(quote); setNotice('Trecho copiado.') }
              catch { setNotice('Selecione o trecho e use a opção Copiar do seu dispositivo.') }
            }}>Copiar</button>}
            <button onClick={() => setDestination(destination === undefined ? '' : undefined)}><NotebookPen size={16}/> Enviar para Notas</button>
            <button className="study-secondary" onClick={() => add(false)}><Highlighter size={16}/> {pieces.length ? 'Grifar e salvar' : 'Salvar página'}</button>
            {pieces.length > 0 && <button className="study-secondary" onClick={() => {setPieces([]);setResponse('');window.getSelection()?.removeAllRanges()}}>Usar página inteira</button>}
          </div>
          {destination !== undefined && <div>
            <label>Página de destino
              <select value={destination} onChange={event => setDestination(event.target.value)}>
                <option value="">Criar nova página</option>
                {notes.filter(note => !note.trashed && !note.locked).map(note =>
                  <option key={note.id} value={note.id}>{pageLabel(notes, note)}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => { send(anchor, destination, false); close(); setNotice('Trecho guardado em Notas.') }}>Salvar e continuar lendo</button>
            <button type="button" className="study-secondary" onClick={() => { close(); send(anchor, destination, true) }}>Salvar e abrir em Notas</button>
          </div>}
        </>}
        <h3><MessageCircle size={16}/> Perguntar à Corujinha</h3>
        <label>Qual é a sua dúvida?
          <textarea value={question} onChange={event => {setQuestion(event.target.value); setResponse('')}}
            rows={2} maxLength={300} placeholder="Ou peça uma explicação do conteúdo selecionado."/>
        </label>
        {nvidia ? <Feedback key={JSON.stringify([data,preview?.id,question])} label="Corujinha"
          actionLabel={question.trim() ? 'Responder minha dúvida' : data.fragments.length ? 'Explicar trecho' : 'Explicar página'}
          payload={{ kind:'lesson', lesson: chapter, track: edition.scope === 'enem' ? 'enem' : 'concursos', answer:data.quote,
            page:data.fragments.length ? undefined : data.view === 'sheet' ? 'text' : data.view, fragments:data.fragments, question:question.trim() }}
          notice="O trecho da apostila e a pergunta serão usados para responder. Suas anotações ficam de fora." onFeedback={setResponse}/>
          : <>
            <button type="button" onClick={() => setResponse(explainFromBook(lesson, data.fragments, question))}>
              {question.trim() ? 'Consultar a apostila' : data.fragments.length ? 'Explicar trecho' : 'Explicar página'}
            </button>
            {response && <div className={css.quote} aria-live="polite">
              <strong>Da sua apostila</strong><p>{response}</p>
            </div>}
          </>}
        {response && <button onClick={() => {
          if (preview) { save({...preview,explanation:response,updated:Date.now()},true); close() }
          else add(true)
        }}>Guardar explicação em Notas</button>}
      </aside>}
    </div>
  </>
}
