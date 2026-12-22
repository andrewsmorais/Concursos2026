import { useState } from 'react'
import { ArrowLeft, NotebookPen, Plus, Trash2 } from 'lucide-react'
import type { Anchor } from '../../lib/annotations'
import { lessons } from '../../lib/visual-lessons'
import Notebook, { asBlocks, notebookText, type WritingBlock } from './notebook'
import css from './book.module.css'
import styles from './portal.module.css'

export const fonts = { sistema: 'Inter Variable, sans-serif', livro: 'Georgia, serif', classica: 'Times New Roman, serif', fixa: 'Courier New, monospace' }
export type StudyNote = {
  id: string; title: string; updated: number; blocks: WritingBlock[]
  scope?: string; anchor?: Anchor; font?: keyof typeof fonts; explanation?: string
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

export default function Notes({ scope, notes, selected, onSelect, onChange, onBack, onPrint, storageFailed }: {
  scope:string; notes: StudyNote[]; selected?: string; onSelect: (id?: string) => void; onChange: (next: StudyNote[]) => void
  onBack: (anchor: Anchor) => void; onPrint: (note: StudyNote, page: number) => void; storageFailed: boolean
}) {
  const [all,setAll] = useState(false)
  const [query,setQuery] = useState('')
  const note = notes.find(n => n.id === selected)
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
        onChange([created,...notes]); onSelect(created.id); setQuery('')
      }}><Plus size={17}/> Nova nota</button>
    </div>
    {!note ? <>
      <button type="button" className="study-secondary" aria-pressed={all} onClick={() => setAll(!all)}>{all ? 'Mostrar só meu foco' : 'Ver notas de todas as preparações'}</button>
      <label htmlFor="search-notes">Buscar no caderno</label>
      <input type="search" id="search-notes" placeholder="Título, apostila ou trecho" value={query} onChange={e => setQuery(e.target.value)}/>
      {!filtered.length && <p>{notes.length ? (!all && !scoped.length ? 'Suas notas estão em outra preparação. Use “Ver notas de todas as preparações” para consultá-las.' : 'Nenhuma nota encontrada.') : 'Crie uma nota ou selecione um trecho na apostila para guardar aqui.'}</p>}
      <div className={css.cards}>
        {filtered.map(n => <button className="study-secondary" key={n.id} onClick={() => onSelect(n.id)}>
          <small><NotebookPen size={15}/> {new Date(n.updated).toLocaleDateString('pt-BR')} · {n.anchor?.book ?? 'Pessoal'}</small>
          <strong>{n.title || 'Sem título'}</strong>
          <span>{(notebookText(n.blocks).trim() || n.anchor?.quote || 'Nota em branco').slice(0,150)}</span>
        </button>)}
      </div>
    </> : <>
      <div className={styles.actions} data-desk-tools>
        <button className="study-secondary" onClick={() => onSelect()}><ArrowLeft size={15}/> Todas as notas</button>
        {note.anchor && <button className="study-secondary" onClick={() => onBack(note.anchor!)}>Voltar à apostila</button>}
        <button className="study-secondary" onClick={() => {
          if (confirm(note.anchor ? 'Excluir a nota e remover o grifo da apostila?' : 'Excluir esta nota?')) {
            onChange(notes.filter(n => n !== note)); onSelect()
          }
        }}><Trash2 size={15}/> Excluir</button>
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
      <div className={css.noteEditor} style={{'--note-font': fonts[note.font ?? 'sistema']} as React.CSSProperties}>
        <Notebook key={note.id} blocks={note.blocks} storageFailed={storageFailed}
          onChange={blocks => update({blocks})} onPrintPage={page => onPrint(note,page)} />
      </div>
    </>}
  </>
}
