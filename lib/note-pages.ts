import type { Anchor } from './annotations'
import type { WritingBlock } from '../app/portal/notebook'
import type { InkStroke, NotePaper } from '../app/portal/note-sketch'

export const noteIcons = ['livro', 'ideia', 'meta', 'revisao'] as const
export const noteCovers = ['indigo', 'verde', 'ambar'] as const
export type PageContent = {
  title: string
  blocks: WritingBlock[]
  scope?: string
  anchor?: Anchor
  sources?: Anchor[]
  explanation?: string
  font?: 'sistema' | 'livro' | 'classica' | 'fixa'
  template?: NotePaper
  strokes?: InkStroke[]
  parent?: string
  icon?: typeof noteIcons[number]
  cover?: typeof noteCovers[number]
  favorite?: boolean
  locked?: boolean
  trashed?: string
}
export type NoteVersion = { at: number; content: PageContent }
export type StudyNote = PageContent & {
  id: string
  updated: number
  history?: NoteVersion[]
}
export type SharedRole = 'view' | 'comment'
export type NoteComment = { id: string; text: string; quote: string | null; created_at: string; author: string }
export const noteName = (note: Pick<StudyNote, 'title'>) => note.title.trim() || 'Sem título'

export function pageContent({ id: _id, updated: _updated, history: _history, ...content }: StudyNote): PageContent {
  return content
}

export function descendants(notes: StudyNote[], id: string) {
  const ids = new Set([id])
  let size = 0
  while (ids.size !== size) {
    size = ids.size
    for (const note of notes) if (note.parent && ids.has(note.parent)) ids.add(note.id)
  }
  return ids
}

export function updatePage(note: StudyNote, change: Partial<PageContent>, at = Date.now()) {
  const history = note.history ?? []
  const keepSnapshot = !history.length || at - history[0].at >= 60_000
  return {
    ...note, ...change, updated: at,
    history: keepSnapshot ? [{ at, content: pageContent(note) }, ...history].slice(0, 20) : history,
  }
}

export function duplicatePages(notes: StudyNote[], root: StudyNote, includeChildren: boolean, makeId = () => crypto.randomUUID()) {
  const ids = includeChildren ? descendants(notes.filter(note => !note.trashed), root.id) : new Set([root.id])
  const copies = new Map([...ids].map(id => [id, makeId()]))
  const copy = notes.filter(note => ids.has(note.id)).map(note => ({
    ...pageContent(note),
    id: copies.get(note.id)!, updated: Date.now(),
    title: note.id === root.id ? (noteName(note).slice(0, 112) + ' · cópia') : note.title,
    parent: note.id === root.id ? note.parent : copies.get(note.parent ?? ''),
    favorite: false, locked: false, trashed: undefined, anchor: undefined,
    sources: note.anchor ? [note.anchor, ...(note.sources ?? [])] : note.sources,
  }))
  return { copy, id: copies.get(root.id)! }
}

export function addPassage(note: StudyNote, source: Anchor) {
  const blocks = [...note.blocks]
  const last = blocks.at(-1)
  if (last?.doc) {
    blocks[blocks.length - 1] = { ...last,
      text: [last.text, source.quote].filter(Boolean).join('\n\n'),
      doc: { ...last.doc, content: [...(last.doc.content ?? []), {
        type: 'paragraph', content: [{ type: 'text', text: source.quote }],
      }] },
    }
  } else blocks.push({ id: crypto.randomUUID(), kind: 'p', text: source.quote })
  return updatePage(note, { blocks, sources: [...(note.sources ?? []), source] })
}

export function pageLabel(notes: StudyNote[], note: StudyNote) {
  const index = new Map(notes.map(page => [page.id, page]))
  const labels = [noteName(note)]
  const seen = new Set([note.id])
  let parent = note.parent
  while (parent && !seen.has(parent)) {
    const page = index.get(parent)
    if (!page || page.trashed) break
    seen.add(parent)
    labels.unshift(noteName(page))
    parent = page.parent
  }
  return labels.join(' / ')
}
