import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Maximize2, Minimize2, NotebookPen, Plus, Trash2, X } from 'lucide-react'
import type { Anchor } from '../../lib/annotations'
import { lessons } from '../../lib/visual-lessons'
import Notebook, { asBlocks, notebookText, type WritingBlock } from './notebook'
import NoteSketch, { type InkStroke, type NotePaper } from './note-sketch'
import css from './book.module.css'
import styles from './portal.module.css'

export const fonts = { sistema: 'Inter Variable, sans-serif', livro: 'Georgia, serif', classica: 'Times New Roman, serif', fixa: 'Courier New, monospace' }
export type StudyNote = {
  id: string; title: string; updated: number; blocks: WritingBlock[]
  scope?: string; anchor?: Anchor; font?: keyof typeof fonts; explanation?: string
  template?: NotePaper; strokes?: InkStroke[]
}

export function createNote(anchor?: Anchor, explanation?: string): StudyNote {
  return { id: crypto.randomUUID(), title: anchor ? lessons[anchor.chapter].title + (anchor.fragments.length ? ' · Trecho' : ' · Página') : '',
    updated: Date.now(), blocks: asBlocks(), anchor, explanation }
}

export function NoteSource({ note }: {note: StudyNote}) {
  return <>
    {note.anchor && <div className={css.quote}><strong>{note.anchor.book} · {lessons[note.anchor.chapter]?.title}</strong>
      <blockquote>{note.anchor.quote}</blockquote></div>}
    {note.explanation && <div className={css.quote}><strong>Lumi · NVIDIA</strong><p>{note.explanation}</p></div>}
  </>
}

export default function Notes({ scope, notes, selected, onSelect, onChange, onBack, onPrint, storageFailed, paperTools }: {
  scope:string; notes: StudyNote[]; selected?: string; onSelect: (id?: string) => void; onChange: (next: StudyNote[]) => void
  onBack: (anchor: Anchor) => void; onPrint: (note: StudyNote, page: number) => void; storageFailed: boolean
  paperTools: ReactNode
}) {
  const [all,setAll] = useState(false)
  const [query,setQuery] = useState('')
  const [compact,setCompact] = useState(false)
  const [drawing,setDrawing] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const note = notes.find(n => n.id === selected)
  const noteId = note?.id
  useEffect(() => {
    if (noteId && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [noteId])
  function open(id: string) {
    setCompact(false)
    setDrawing(false)
    onSelect(id)
  }
  function update(change: Partial<StudyNote>) {
    onChange(notes.map(n => n === note ? { ...n, ...change, updated: Date.now() } : n))
  }
  const scoped = notes.filter(n => !(n.scope ?? n.anchor?.scope) || (n.scope ?? n.anchor?.scope) === scope)
  const filtered = (all ? notes : scoped).filter(n => [n.title,n.anchor?.book,n.anchor?.quote,n.explanation,notebookText(n.blocks)]
    .join(' ').toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR').trim())).sort((a,b) => b.updated - a.updated)
  return <>
    <div className={css.heading}>
      <h2 id="study-heading">Notas</h2>
      <button onClick={() => {
        const created = { ...createNote(), scope }
        onChange([created,...notes]); open(created.id); setQuery('')
      }}><Plus size={17}/> Nova nota</button>
    </div>
    {!note ? <>
      <button type="button" className="study-secondary" aria-pressed={all} onClick={() => setAll(!all)}>{all ? 'Mostrar só meu foco' : 'Ver notas de todas as preparações'}</button>
      <label htmlFor="search-notes">Buscar no caderno</label>
      <input type="search" id="search-notes" placeholder="Título, apostila ou trecho" value={query} onChange={e => setQuery(e.target.value)}/>
      {!filtered.length && <p>{notes.length ? (!all && !scoped.length ? 'Suas notas estão em outra preparação. Use “Ver notas de todas as preparações” para consultá-las.' : 'Nenhuma nota encontrada.') : 'Crie uma nota ou selecione um trecho na apostila para guardar aqui.'}</p>}
      <div className={css.cards}>
        {filtered.map(n => <button className="study-secondary" key={n.id} onClick={() => open(n.id)}>
          <small><NotebookPen size={15}/> {new Date(n.updated).toLocaleDateString('pt-BR')} · {n.anchor?.book ?? 'Pessoal'}</small>
          <strong>{n.title || 'Sem título'}</strong>
          <span>{(notebookText(n.blocks).trim() || n.anchor?.quote || 'Nota em branco').slice(0,150)}</span>
        </button>)}
      </div>
    </> : <dialog ref={dialog} className={css.reader} data-size={compact ? 'compact' : 'full'}
      aria-labelledby={titleId} onClose={() => onSelect()}>
      <header className={css.readerHeader}>
        <div className={css.readerTop}>
          <h2 id={titleId}>{note.title.trim() || 'Nova nota'}</h2>
          <div className={styles.actions}>
            <button type="button" className="study-secondary" onClick={() => setCompact(!compact)}>
              {compact ? <Maximize2 size={16}/> : <Minimize2 size={16}/>} {compact ? 'Tela cheia' : 'Minimizar'}
            </button>
            <button type="button" className="study-secondary" aria-label="Fechar nota" title="Fechar nota" onClick={() => dialog.current?.close()}><X size={20}/></button>
          </div>
        </div>
      </header>
      <div className={css.readerTools}>
        <div className={styles.actions}>
          <button onClick={() => {
            update({ title: note.title.trim() || 'Sem título' })
            dialog.current?.close()
          }}>Salvar nota</button>
        {note.anchor && <button className="study-secondary" onClick={() => onBack(note.anchor!)}>Voltar à apostila</button>}
        <button className="study-secondary" onClick={() => {
          if (confirm(note.anchor ? 'Excluir a nota e remover o grifo da apostila?' : 'Excluir esta nota?')) {
            onChange(notes.filter(n => n !== note)); onSelect()
          }
        }}><Trash2 size={15}/> Excluir</button>
        </div>
        {paperTools}
      </div>
      <div className={css.readerTools}>
        <label>Modelo da folha
          <select value={note.template ?? 'lined'} onChange={event => update({template: event.target.value as NotePaper})}>
            <option value="lined">Pautada</option><option value="grid">Quadriculada</option><option value="blank">Em branco</option>
          </select>
        </label>
        <div className={css.switcher} role="group" aria-label="Ferramenta da nota">
          <button type="button" aria-pressed={!drawing} onClick={() => setDrawing(false)}>Escrever</button>
          <button type="button" aria-pressed={drawing} onClick={() => setDrawing(true)}>Desenhar</button>
        </div>
      </div>
      <div className={css.noteHead}>
        <label>Título da nota<input value={note.title} maxLength={120} placeholder="Sem título" onChange={e => update({title:e.target.value})}/></label>
        <label>Fonte da nota<select value={note.font ?? 'sistema'} onChange={e => update({font:e.target.value as StudyNote['font']})}>
          <option value="sistema">Inter</option><option value="livro">Georgia</option><option value="classica">Times New Roman</option><option value="fixa">Courier New</option>
        </select></label>
      </div>
      {note.anchor && <details className={css.edition} key={note.id} open={!!note.anchor.fragments.length}>
        <summary>{note.anchor.fragments.length ? 'Trecho grifado' : 'Página salva'} · {note.anchor.book}</summary>
        <NoteSource note={note}/>
      </details>}
      <div hidden={drawing} className={css.noteEditor} style={{'--note-font': fonts[note.font ?? 'sistema']} as React.CSSProperties}>
        <Notebook key={note.id} blocks={note.blocks} storageFailed={storageFailed}
          template={note.template ?? 'lined'}
          onChange={blocks => update({blocks})} onPrintPage={page => onPrint(note,page)} />
      </div>
      {drawing && <NoteSketch key={note.id} strokes={note.strokes ?? []} template={note.template ?? 'lined'}
        onChange={strokes => update({strokes})}/>}
    </dialog>}
  </>
}
