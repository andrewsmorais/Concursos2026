'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './portal.module.css'

type BlockKind = 'p' | 'h1' | 'h2' | 'h3'
type BoldRange = [number, number]
export type WritingBlock = { id: string; kind: BlockKind; text: string; bold?: BoldRange[]; pageBefore?: true }
const formats: [BlockKind, string, string][] = [
  ['p', 'Texto', 'Parágrafo'],
  ['h1', 'H1', 'Título principal'],
  ['h2', 'H2', 'Título de seção'],
  ['h3', 'H3', 'Subtítulo'],
]
export const notebookLimit = 6000

export function asBlocks(value: string | WritingBlock[] = ''): WritingBlock[] {
  return typeof value === 'string' || value.length === 0
    ? [{ id: 'first', kind: 'p', text: typeof value === 'string' ? value : '' }]
    : value
}

export function notebookText(blocks: WritingBlock[]) {
  return blocks.map(block => block.text).join('\n\n')
}

export function notebookPages(blocks: WritingBlock[]) {
  const pages: WritingBlock[][] = []
  for (const block of blocks) {
    if (pages.length === 0 || block.pageBefore) pages.push([])
    pages[pages.length - 1].push(block)
  }
  return pages
}

function replaceText(block: WritingBlock, text: string, start: number, end: number): WritingBlock {
  const shift = text.length - block.text.length
  const bold = block.bold?.flatMap<BoldRange>(([left, right]) => {
    if (right <= start) return [[left, right]]
    if (left >= end) return [[left + shift, right + shift]]
    if (left <= start && right >= end && right + shift > left) return [[left, right + shift]]
    if (left < start) return [[left, start]]
    if (right > end) return [[end + shift, right + shift]]
    return []
  })
  return { ...block, text, bold: bold?.length ? bold : undefined }
}

function editText(block: WritingBlock, text: string) {
  let start = 0
  while (start < Math.min(block.text.length, text.length) && block.text[start] === text[start]) start++
  let tail = 0
  while (tail < Math.min(block.text.length, text.length) - start
    && block.text[block.text.length - tail - 1] === text[text.length - tail - 1]) tail++
  return replaceText(block, text, start, block.text.length - tail)
}

function toggleBold(block: WritingBlock, start: number, end: number): WritingBlock {
  const marks = new Uint8Array(block.text.length)
  for (const [left, right] of block.bold ?? []) marks.fill(1, left, right)
  const alreadyBold = marks.slice(start, end).every(mark => mark === 1)
  marks.fill(alreadyBold ? 0 : 1, start, end)
  const bold: BoldRange[] = []
  for (let i = 0; i < marks.length;) {
    if (!marks[i]) { i++; continue }
    const left = i
    while (marks[i]) i++
    bold.push([left, i])
  }
  return { ...block, bold: bold.length ? bold : undefined }
}

function RichText({ block }: { block: WritingBlock }) {
  let offset = 0
  return <>
    {block.bold?.map(([start, end]) => {
      const plain = block.text.slice(offset, start)
      offset = end
      return <span key={start}>{plain}<strong>{block.text.slice(start, end)}</strong></span>
    })}
    {block.text.slice(offset)}
  </>
}

export function NotebookText({ blocks }: { blocks: WritingBlock[] }) {
  return <div className={styles.notebookReading}>
    {blocks.filter(block => block.text.trim()).map(block => {
      const Tag = block.kind
      return <Tag key={block.id}><RichText block={block} /></Tag>
    })}
  </div>
}

export function NotebookPrint({ blocks, theme, page }: { blocks: WritingBlock[]; theme: string; page?: number }) {
  return <div className={styles.printEssay}>
    {notebookPages(blocks).map((sheet, index) => (page === undefined || page === index) &&
      <div key={sheet[0].id} className={styles.printSheet}>
        <div className={styles.printHeading}><strong>{theme}</strong><span>Folha {index + 1}</span></div>
        <div className={styles.printRules}>
          <div aria-hidden="true" className={styles.ruleLines}>{Array.from({ length: 30 }, (_, i) => <div key={i} />)}</div>
          <NotebookText blocks={sheet} />
        </div>
      </div>)}
  </div>
}

export default function Notebook({ blocks, onChange, onPrintPage }: {
  blocks: WritingBlock[]
  onChange: (blocks: WritingBlock[]) => void
  onPrintPage: (page: number) => void
}) {
  const [selected, setSelected] = useState(blocks[0].id)
  const [undo, setUndo] = useState<WritingBlock[]>()
  const pendingFocus = useRef<{ id: string; range?: BoldRange } | null>(null)
  const editors = useRef(new Map<string, HTMLTextAreaElement>())
  const active = blocks.find(block => block.id === selected) ?? blocks[0]
  const pages = notebookPages(blocks)
  const pageIndex = pages.findIndex(page => page.includes(active))
  const sheet = pages[pageIndex]
  const length = notebookText(blocks).length
  const remaining = Math.max(0, notebookLimit - length)

  useEffect(() => {
    const requested = pendingFocus.current
    if (!requested) return
    const editor = editors.current.get(requested.id)
    editor?.focus()
    if (requested.range) editor?.setSelectionRange(...requested.range)
    pendingFocus.current = null
  }, [blocks, selected])

  function insert(newPage: boolean) {
    if (remaining < 2) return
    const index = blocks.indexOf(newPage ? sheet[sheet.length - 1] : active) + 1
    const id = crypto.randomUUID()
    const block: WritingBlock = { id, kind: 'p', text: '', pageBefore: newPage ? true : undefined }
    pendingFocus.current = { id }
    setSelected(id)
    setUndo(undefined)
    onChange([...blocks.slice(0, index), block, ...blocks.slice(index)])
  }

  function remove() {
    if (blocks.length <= 1) return
    const index = blocks.indexOf(active)
    const next = blocks.filter(block => block.id !== active.id)
    if (active.pageBefore && next[index] && !next[index].pageBefore && index < blocks.indexOf(sheet[sheet.length - 1])) {
      next[index] = { ...next[index], pageBefore: index > 0 ? true : undefined }
    }
    if (next[0].pageBefore) next[0] = { ...next[0], pageBefore: undefined }
    const id = next[Math.min(index, next.length - 1)].id
    pendingFocus.current = { id }
    setSelected(id)
    setUndo(blocks)
    onChange(next)
  }

  function changeBlock(updated: WritingBlock, remembered?: WritingBlock[]) {
    setUndo(remembered)
    onChange(blocks.map(block => block.id === active.id ? updated : block))
  }

  function formatText(action: 'bold' | 'upper' | 'lower' | 'erase') {
    if (!active.text) return
    const editor = editors.current.get(active.id)
    const selectedText = editor && editor.selectionStart !== editor.selectionEnd
    const start = selectedText ? editor.selectionStart : 0
    const end = selectedText ? editor.selectionEnd : active.text.length
    if (action === 'bold') {
      pendingFocus.current = { id: active.id, range: [start, end] }
      changeBlock(toggleBold(active, start, end))
      return
    }
    const segment = active.text.slice(start, end)
    const replacement = action === 'erase' ? '' : action === 'upper' ? segment.toLocaleUpperCase('pt-BR') : segment.toLocaleLowerCase('pt-BR')
    const text = active.text.slice(0, start) + replacement + active.text.slice(end)
    if (text.length > active.text.length + remaining) return
    pendingFocus.current = { id: active.id, range: [start, start + replacement.length] }
    changeBlock(replaceText(active, text, start, end), action === 'erase' ? blocks : undefined)
  }

  return <div className={styles.notebook}>
    <div className={styles.notebookToolbar} role="group" aria-label="Formatação do caderno">
      {formats.map(([kind, label, title]) => <button key={kind} type="button" title={title} aria-pressed={active.kind === kind}
        onClick={() => {
          if (active.kind !== kind) changeBlock({ ...active, kind })
        }}>{label}</button>)}
      <button type="button" onClick={() => formatText('bold')} title="Aplica negrito ao trecho selecionado ou ao bloco">Negrito</button>
      <button type="button" onClick={() => formatText('upper')} title="Transformar em maiúsculas">MAIÚSCULAS</button>
      <button type="button" onClick={() => formatText('lower')} title="Transformar em minúsculas">minúsculas</button>
      <button type="button" onClick={() => formatText('erase')} title="Apaga o trecho selecionado ou o bloco" disabled={!active.text}>Borracha</button>
      <button type="button" disabled={!undo} onClick={() => {
        if (!undo) return
        onChange(undo)
        setUndo(undefined)
      }}>Desfazer exclusão</button>
      <button type="button" className={styles.addBlock} onClick={() => insert(false)} disabled={remaining < 2}>Novo bloco</button>
      {blocks.length > 1 && <button type="button" onClick={remove}>Remover bloco</button>}
      <button type="button" className={styles.addBlock} onClick={() => insert(true)} disabled={remaining < 2}>Nova folha</button>
    </div>
    <div className={styles.sheetNavigation} role="group" aria-label="Folhas do caderno">
      {pages.map((page, i) => <button key={page[0].id} type="button" aria-current={pageIndex === i ? 'page' : undefined}
        onClick={() => {
          pendingFocus.current = { id: page[0].id }
          setSelected(page[0].id)
        }}>Folha {i + 1}</button>)}
      <button type="button" disabled={!sheet.some(block => block.text.trim())}
        onClick={() => onPrintPage(pageIndex)}>Imprimir esta folha</button>
    </div>
    <div className={styles.notebookSheet}>
      {sheet.map(block => <div key={block.id} className={styles.notebookEditor} data-kind={block.kind}>
        {Boolean(block.bold?.length) && <div aria-hidden="true" className={styles.notebookOverlay}><RichText block={block} /></div>}
        <textarea
        ref={element => { if (element) editors.current.set(block.id, element); else editors.current.delete(block.id) }}
        className={styles.notebookBlock}
        data-kind={block.kind}
        data-selected={active.id === block.id ? '' : undefined}
        data-formatted={block.bold?.length ? '' : undefined}
        aria-label={block.id === blocks[0].id ? 'Seu rascunho' : `Bloco ${blocks.indexOf(block) + 1}`}
        placeholder={block.id === sheet[0].id ? 'Comece a escrever aqui' : undefined}
        rows={1}
        spellCheck
        lang="pt-BR"
        value={block.text}
        maxLength={block.text.length + remaining}
        onFocus={() => setSelected(block.id)}
        onChange={event => {
          const text = event.target.value
          setUndo(undefined)
          onChange(blocks.map(item => item.id === block.id ? editText(item, text) : item))
        }}
        />
      </div>)}
    </div>
  </div>
}
