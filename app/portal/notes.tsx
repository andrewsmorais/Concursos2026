import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { BookOpen, ChevronDown, Ellipsis, LayoutGrid, Lightbulb, Maximize2, Menu, Minimize2, Pencil, Plus, RotateCcw, Share2, Star, Target, Trash2, X } from 'lucide-react'
import type { Anchor } from '../../lib/annotations'
import { lessons } from '../../lib/visual-lessons'
import { descendants, duplicatePages, noteName, pageContent, pageLabel, updatePage, type PageContent, type StudyNote } from '../../lib/note-pages'
import Notebook, { asBlocks, notebookText } from './notebook'
import NoteSketch from './note-sketch'
import EssayPaperPicker from './essay-paper'
import { noteTemplates, templateContent, type NoteTemplate } from '../../lib/note-templates'
import NoteSharing, { SharedNotes } from './note-sharing'
import css from './notes.module.css'

export type { StudyNote } from '../../lib/note-pages'

const icons = { livro: BookOpen, ideia: Lightbulb, meta: Target, revisao: RotateCcw }
const fonts = { sistema: 'Inter Variable, sans-serif', livro: 'Georgia, serif', classica: 'Times New Roman, serif', fixa: 'Courier New, monospace' }
const coverLabels = { indigo: 'Índigo', verde: 'Verde', ambar: 'Âmbar' }

function Templates({ create }: { create: (template: NoteTemplate) => void }) {
  return <div className={css.templates}>
    {(Object.keys(noteTemplates) as NoteTemplate[]).map(id => {
      const model = noteTemplates[id]
      const Icon = icons[model.icon]
      return <button type="button" key={id} aria-label={'Criar ' + model.title} onClick={() => create(id)}>
        <span className={css.miniature} data-model={id} aria-hidden="true">
          <span><Icon size={15}/>{model.title}</span>
          <span/><span/><span/>
        </span>
        <strong>{model.title}</strong><small>{model.description}</small>
      </button>
    })}
  </div>
}

function exportNote(note: StudyNote) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(note)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.download = noteName(note).replace(/[^\p{L}\p{N} _-]/gu, '_').slice(0, 90) + '.json'
  link.href = url
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 30_000)
}

export function createNote(anchor?: Anchor, explanation?: string): StudyNote {
  return { id: crypto.randomUUID(), title: anchor ? (lessons[anchor.chapter]?.title ?? 'Apostila') + (anchor.fragments.length ? ' · Trecho' : ' · Página') : '',
    updated: Date.now(), blocks: asBlocks(), anchor, explanation }
}

export function NoteSource({ note }: { note: StudyNote }) {
  return <>
    {note.anchor && <div className={css.source}><strong>{note.anchor.book} · {lessons[note.anchor.chapter]?.title}</strong>
      <blockquote>{note.anchor.quote}</blockquote></div>}
    {note.explanation && <div className={css.source}><strong>Corujinha</strong><p>{note.explanation}</p></div>}
  </>
}

type PageActions = { edit: (page: StudyNote) => void; remove: (page: StudyNote) => void }

function NoteActions({ page, edit, remove }: PageActions & { page: StudyNote }) {
  if (page.locked) return <span className={css.locked}>Bloqueada</span>
  return <div className={css.quickActions}>
    <button type="button" aria-label={`Editar ${noteName(page)}`} onClick={() => edit(page)}>
      <Pencil size={15} aria-hidden="true"/>Editar
    </button>
    <button type="button" className={css.deletePage} aria-label={`Excluir ${noteName(page)}`} onClick={() => remove(page)}>
      <Trash2 size={15} aria-hidden="true"/>Excluir
    </button>
  </div>
}

function NoteTree({ notes, parent, selected, pick, edit, remove, trail = [] }: PageActions & {
  notes: StudyNote[]; parent?: string; selected?: string; pick: (id: string) => void; trail?: string[]
}) {
  const [closed, setClosed] = useState<string[]>([])
  return <ul className={css.tree}>{notes.filter(page => page.parent === parent && !trail.includes(page.id)).map(page => {
    const nested = notes.some(child => child.parent === page.id && !trail.includes(child.id))
    const Icon = icons[page.icon ?? 'livro']
    return <li key={page.id}>
      <div className={css.noteEntry}>
        <div className={css.treeRow}>
          {nested && <button type="button" className={css.disclosure} aria-expanded={!closed.includes(page.id)}
            aria-label={`Subpáginas de ${noteName(page)}`} onClick={() => setClosed(current =>
              current.includes(page.id) ? current.filter(id => id !== page.id) : [...current, page.id])}><ChevronDown size={14}/></button>}
          <button type="button" className={css.treePage} aria-current={selected === page.id ? 'page' : undefined} onClick={() => pick(page.id)}>
            <Icon size={15} aria-hidden="true"/><span>{noteName(page)}</span>
          </button>
        </div>
        <NoteActions page={page} edit={edit} remove={remove}/>
      </div>
      {nested && !closed.includes(page.id) && <NoteTree notes={notes} parent={page.id} selected={selected} pick={pick}
        edit={edit} remove={remove} trail={[...trail, page.id]}/>}
    </li>
  })}</ul>
}

export default function Notes({ scope, notes, selected, onSelect, onChange, onBack, onPrint, storageFailed, paperTools, account, syncStatus, cloudIds }: {
  scope: string; notes: StudyNote[]; selected?: string; onSelect: (id?: string) => void
  onChange: (next: StudyNote[]) => void; onBack: (anchor: Anchor) => void
  onPrint: (note: StudyNote, page: number) => void; storageFailed: boolean; paperTools: ReactNode
  account?: string; syncStatus: string; cloudIds: Set<string>
}) {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'pages' | 'favorites' | 'trash' | 'shared'>('pages')
  const [layout, setLayout] = useState<'list' | 'page'>(selected ? 'page' : 'list')
  const [focus, setFocus] = useState(false)
  const [drawing, setDrawing] = useState(false)
  const [panel, setPanel] = useState<'actions' | 'appearance' | 'move' | 'duplicate' | 'history' | 'share' | 'comments'>()
  const [reload, setReload] = useState(0)
  const [editRequest, setEditRequest] = useState(0)
  const [message, setMessage] = useState('')
  const title = useRef<HTMLInputElement>(null)
  const gallery = useRef<HTMLDialogElement>(null)
  const moves = useId()
  const note = notes.find(page => page.id === selected && !page.trashed)
  const visible = notes.filter(page => !page.trashed)
  const needle = query.trim().toLocaleLowerCase('pt-BR')
  const listing = (view === 'trash' ? notes.filter(page => page.trashed)
    : view === 'favorites' ? visible.filter(page => page.favorite) : visible)
    .filter(page => !needle || [page.title, notebookText(page.blocks), page.anchor?.quote, ...(page.sources?.map(source => source.quote) ?? [])]
      .join(' ').toLocaleLowerCase('pt-BR').includes(needle))
    .sort((a, b) => b.updated - a.updated)
  const tree = visible.map(page => page.parent && !visible.some(parent => parent.id === page.parent) ? { ...page, parent: undefined } : page)
  const onlyTree = view === 'pages' && !needle
  const activeId = note?.id

  useEffect(() => {
    if (!activeId) return
    if (!title.current?.value) title.current?.focus()
  }, [activeId, layout])
  useEffect(() => {
    if (new URL(location.href).searchParams.has('compartilhadas')) {
      setView('shared')
      setLayout('page')
    }
  }, [])
  useEffect(() => {
    if (!focus) return
    function escape(event: KeyboardEvent) { if (event.key === 'Escape' && !panel && !document.querySelector('dialog[open]')) setFocus(false) }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [focus, panel])

  function open(id?: string) {
    setLayout(id ? 'page' : 'list')
    setEditRequest(0)
    setDrawing(false)
    setPanel(undefined)
    setMessage('')
    onSelect(id)
  }
  function edit(page: StudyNote) {
    if (page.locked || page.trashed) return
    open(page.id)
    setEditRequest(editRequest + 1)
  }
  function create(parent?: string, template?: NoteTemplate) {
    const page = { ...createNote(), ...(template ? templateContent(template) : {}), scope, parent }
    onChange([page, ...notes])
    setView('pages')
    setQuery('')
    open(page.id)
    if (template) requestAnimationFrame(() => title.current?.select())
  }
  function createFromTemplate(template: NoteTemplate) {
    gallery.current?.close()
    create(undefined, template)
  }
  function update(change: Partial<PageContent>) {
    if (note) onChange(notes.map(page => page.id === note.id ? updatePage(page, change) : page))
  }
  function trash(page: StudyNote, restore = false) {
    if (!restore && page.locked) return
    const ids = descendants(notes, page.id)
    const count = notes.filter(item => item.id !== page.id && ids.has(item.id) && !item.trashed).length
    const nested = count ? ` e ${count} ${count === 1 ? 'subpágina' : 'subpáginas'}` : ''
    if (!restore && !window.confirm(`Mover “${noteName(page)}”${nested} para a Lixeira? Você pode restaurar depois.`)) return
    onChange(notes.map(item => {
      const matches = restore ? item.trashed === page.trashed : ids.has(item.id) && !item.trashed
      return matches ? { ...item, updated: Date.now(), trashed: restore ? undefined : page.id } : item
    }))
    if (restore || !note || ids.has(note.id)) {
      setQuery('')
      setView('pages')
      open(restore ? page.id : undefined)
      if (!restore) setFocus(false)
    }
    setMessage(restore ? 'Página restaurada.' : 'Página excluída. Você pode recuperá-la na Lixeira.')
  }
  function toggle(next: typeof panel) { setPanel(current => current === next ? undefined : next) }

  return <div className={css.workspace} data-focus={focus || undefined} data-mobile={note || view === 'shared' ? layout : 'list'}>
    <aside className={css.sidebar} aria-label="Páginas do caderno">
      <div className={css.sidebarTitle}><h2 id="study-heading">Notas</h2>
        <button type="button" className={css.primary} onClick={() => create()}><Plus size={17}/>Nova página</button>
        <button type="button" className={css.browse} aria-haspopup="dialog" onClick={() => gallery.current?.showModal()}>
          <LayoutGrid size={16}/>Modelos de notas
        </button>
      </div>
      {message && (!note || layout === 'list') && <p className={css.quiet} role="status">{message}</p>}
      {view !== 'shared' && <input type="search" aria-label="Buscar nas notas" placeholder="Buscar nas notas" value={query} onChange={event => setQuery(event.target.value)}/>}
      <nav className={css.tabs} aria-label="Filtrar páginas">
        {([['pages', 'Páginas'], ['favorites', 'Favoritas'], ['trash', 'Lixeira'], ...(account ? [['shared', 'Compartilhadas']] : [])] as const)
          .map(([id, label]) => <button key={id} type="button" aria-pressed={view === id} onClick={() => {
            setView(id as typeof view); setQuery(''); setMessage('')
            if (id === 'shared') { open(); setLayout('page') }
          }}>{label}</button>)}
      </nav>
      {view !== 'shared' && <>
        {!listing.length && <p className={css.quiet}>{needle ? 'Nenhuma página encontrada.' : view === 'trash' ? 'A lixeira está vazia.'
          : view === 'favorites' ? 'Adicione uma estrela para encontrar a página aqui.' : 'Crie uma página ou envie um trecho da apostila.'}</p>}
        {onlyTree ? <NoteTree notes={tree} selected={selected} pick={open} edit={edit} remove={trash}/> :
          <ul className={css.tree}>{listing.map(page => <li key={page.id}>
            {view === 'trash' ? <div className={css.treeRow}><span>{noteName(page)}</span><button type="button" title="Restaurar página"
              aria-label={`Restaurar ${noteName(page)}`} onClick={() => trash(page, true)}><RotateCcw size={16}/>Restaurar</button></div> :
              <div className={css.noteEntry}>
                <div className={css.treeRow}>
                  <button type="button" className={css.treePage} aria-current={selected === page.id ? 'page' : undefined}
                    onClick={() => open(page.id)}><span>{pageLabel(notes, page)}</span></button>
                </div>
                <NoteActions page={page} edit={edit} remove={trash}/>
              </div>}
          </li>)}</ul>}
      </>}
    </aside>
    <dialog ref={gallery} className={css.gallery} aria-labelledby="note-gallery-title"
      onClick={event => { if (event.target === event.currentTarget) gallery.current?.close() }}>
      <div className={css.start}>
        <div className={css.galleryHeading}><h2 id="note-gallery-title">Modelos de notas</h2>
          <button type="button" aria-label="Fechar modelos" onClick={() => gallery.current?.close()}><X size={20}/></button>
        </div>
        <p>Escolha um modelo para criar uma nova página. Você pode editar todos os blocos.</p>
        <Templates create={createFromTemplate}/>
      </div>
    </dialog>
    <div className={css.page}>
      <div className={css.topbar}>
        <button type="button" className={css.mobileBack} aria-label="Páginas" onClick={() => setLayout('list')}><Menu size={17}/><span>Páginas</span></button>
        <span className={css.path}>{note ? pageLabel(notes, note) : 'Caderno de estudo'}</span>
        {note && <>
          <button type="button" aria-label={focus ? 'Sair do modo foco' : 'Modo foco'} title={focus ? 'Sair do modo foco' : 'Modo foco'}
            onClick={() => setFocus(!focus)}>{focus ? <Minimize2 size={18}/> : <Maximize2 size={18}/>}</button>
          <button type="button" aria-label={note.favorite ? 'Remover dos favoritos' : 'Favoritar página'} aria-pressed={Boolean(note.favorite)}
            onClick={() => update({ favorite: !note.favorite })}><Star size={18} fill={note.favorite ? 'currentColor' : 'none'}/></button>
          <button type="button" className={css.share} aria-label="Compartilhar" title="Compartilhar" aria-expanded={panel === 'share'} onClick={() => toggle('share')}><Share2 size={17}/><span>Compartilhar</span></button>
          <button type="button" aria-label="Ações da página" aria-expanded={panel === 'actions'} onClick={() => toggle('actions')}><Ellipsis size={20}/></button>
        </>}
      </div>
      {message && note && layout === 'page' && <p className={css.feedback} role="status">{message}</p>}
      {view === 'shared' ? <div className={css.document}><SharedNotes account={account}/></div> :
        !note && <div className={css.start}>
          <h2>Comece com um modelo</h2>
          <p>Escolha uma página na lateral ou crie uma nota com blocos editáveis.</p>
          <Templates create={createFromTemplate}/>
        </div>}
      {note && <>
        {panel && <div className={css.actions} aria-label="Opções da página">
          <button className={css.close} type="button" onClick={() => setPanel(undefined)}>Fechar opções</button>
          {panel === 'actions' && <>
            <button type="button" disabled={note.locked} onClick={() => {
              setPanel(undefined)
              title.current?.focus()
              title.current?.select()
            }}><Pencil size={16}/>Renomear</button>
            {!note.locked && <button onClick={() => create(note.id)}>Nova subpágina</button>}
            <button onClick={() => setPanel('duplicate')}>Duplicar</button>
            <button type="button" onClick={() => exportNote(note)}>Exportar cópia com versões (.json)</button>
            <button onClick={() => setPanel('move')} disabled={note.locked}>Mover para</button>
            <button onClick={() => setPanel('history')}>Histórico de versões</button>
            <button onClick={() => setPanel('appearance')}>Aparência da página</button>
            <button onClick={() => setPanel('comments')}>Comentários</button>
            <button onClick={() => { update({ locked: !note.locked }); setPanel(undefined) }}>{note.locked ? 'Desbloquear página' : 'Bloquear página'}</button>
            <button type="button" className={css.deletePage} disabled={note.locked} onClick={() => trash(note)}><Trash2 size={16}/>Excluir página</button>
          </>}
          {panel === 'appearance' && <>
            <label>Ícone<select value={note.icon ?? ''} disabled={note.locked}
              onChange={event => update({ icon: (event.target.value || undefined) as StudyNote['icon'] })}>
              <option value="">Sem ícone</option><option value="livro">Livro</option><option value="ideia">Ideia</option>
              <option value="meta">Meta</option><option value="revisao">Revisão</option>
            </select></label>
            <label>Capa<select value={note.cover ?? ''} disabled={note.locked}
              onChange={event => update({ cover: (event.target.value || undefined) as StudyNote['cover'] })}>
              <option value="">Sem capa</option>{Object.entries(coverLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select></label>
            <label>Fonte<select value={note.font ?? 'sistema'} disabled={note.locked} onChange={event => update({ font: event.target.value as StudyNote['font'] })}>
              <option value="sistema">Inter</option><option value="livro">Georgia</option><option value="classica">Times New Roman</option><option value="fixa">Courier New</option>
            </select></label>
            {paperTools}
          </>}
          {panel === 'move' && <label htmlFor={moves}>Mover página para
            <select id={moves} value={note.parent ?? ''} disabled={note.locked} onChange={event => {
              update({ parent: event.target.value || undefined }); setPanel(undefined)
            }}><option value="">Raiz do caderno</option>
              {visible.filter(page => !descendants(notes, note.id).has(page.id)).map(page =>
                <option key={page.id} value={page.id}>{pageLabel(notes, page)}</option>)}
            </select>
          </label>}
          {panel === 'duplicate' && [false, true].map(children => <button type="button" key={String(children)} onClick={() => {
            const { copy, id } = duplicatePages(notes, note, children)
            onChange([...copy, ...notes]); open(id)
          }}>{children ? 'Incluir subpáginas' : 'Só esta página'}</button>)}
          {panel === 'history' && <div>
            <h3>Histórico de versões</h3>
            {!note.history?.length && <p>Nenhuma versão anterior disponível.</p>}
            {note.history?.map((version, index) => <button disabled={note.locked} key={version.at + '-' + index} onClick={() => {
              onChange(notes.map(page => page.id === note.id ? { ...version.content, id: page.id, updated: Date.now(),
                parent: page.parent, trashed: page.trashed, history: [{ at: Date.now(), content: pageContent(page) }, ...(page.history ?? [])].slice(0, 20) } : page))
              setReload(i => i + 1); setPanel(undefined); setMessage('Versão restaurada.')
            }}>Restaurar {new Date(version.at).toLocaleString('pt-BR')}</button>)}
          </div>}
          {(panel === 'share' || panel === 'comments') && <NoteSharing key={note.id + panel} mode={panel} account={account}
            pages={visible} ready={cloudIds.has(note.id)} note={note}/>}
        </div>}
        {note.cover && <div className={css.cover} data-cover={note.cover} aria-hidden="true"/>}
        <div className={css.document}>
          <div className={css.appearance}>
            {note.icon && (() => { const Icon = icons[note.icon]; return <Icon size={34} aria-hidden="true"/> })()}
            <button type="button" onClick={() => toggle('appearance')}>{note.icon || note.cover ? 'Editar ícone e capa' : 'Adicionar ícone e capa'}</button>
            <button type="button" onClick={() => toggle('comments')}>Comentários</button>
          </div>
          <input className={css.title} ref={title} aria-label="Título da página" maxLength={120} placeholder="Nova página"
            value={note.title} readOnly={note.locked} onChange={event => update({ title: event.target.value })}/>
          <div className={css.noteStatus}>
            <p className={css.quiet} role="status">{syncStatus}</p>
            {note.locked ? <button type="button" onClick={() => update({ locked: false })}>Desbloquear para editar</button>
              : <NoteActions page={note} edit={edit} remove={trash}/>}
          </div>
          {(note.anchor || note.explanation) && <details className={css.source}>
            <summary>Anotação da apostila</summary><NoteSource note={note}/>
            {note.anchor && <button type="button" onClick={() => onBack(note.anchor!)}>Voltar ao trecho</button>}
          </details>}
          {note.sources?.map((source, index) => <details className={css.source} key={index}>
            <summary>{source.book} · {lessons[source.chapter]?.title ?? 'Trecho da apostila'}</summary>
            <blockquote>{source.quote}</blockquote><button type="button" onClick={() => onBack(source)}>Voltar ao trecho</button>
          </details>)}
          <div className={css.appearance}>
            <button type="button" aria-pressed={!drawing} onClick={() => setDrawing(false)}>Escrever</button>
            <button type="button" aria-pressed={drawing} onClick={() => setDrawing(true)}>Desenhar</button>
            {!note.locked && <EssayPaperPicker value={note.template ?? 'blank'} change={template => update({ template })}/>}
          </div>
          <div hidden={drawing} style={{ '--note-font': fonts[note.font ?? 'sistema'] } as React.CSSProperties}>
            <Notebook key={note.id + ':' + reload} blocks={note.blocks} storageFailed={storageFailed}
              blockMenu editRequest={editRequest} readOnly={note.locked} template={note.template ?? 'blank'} onChange={blocks => update({ blocks })}
              onPrintPage={page => onPrint(note, page)}/>
          </div>
          {drawing && <NoteSketch key={note.id} strokes={note.strokes ?? []} template={note.template ?? 'blank'}
            readOnly={note.locked} onChange={strokes => update({ strokes })}/>}
        </div>
      </>}
    </div>
  </div>
}
