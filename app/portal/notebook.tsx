'use client'

import dynamic from 'next/dynamic'
import { createElement } from 'react'
import type { JSONContent } from '@tiptap/core'
import type { EssayPaper } from './essay-paper'
import styles from './portal.module.css'
import paper from './notebook.module.css'

// Old drafts store individual paragraphs. New edits save one structured document per sheet.
export type WritingBlock = {
  id: string
  kind: 'p' | 'h1' | 'h2' | 'h3'
  text: string
  bold?: [number, number][]
  pageBefore?: true
  doc?: JSONContent
  modified?: number
}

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

export function sheetDocument(sheet: WritingBlock[]): JSONContent {
  if (sheet[0].doc) return sheet[0].doc
  return { type: 'doc', content: sheet.map(block => {
    const content: JSONContent[] = []
    function append(text: string, bold = false) {
      text.split('\n').forEach((line, index) => {
        if (index) content.push({ type: 'hardBreak' })
        if (line) content.push({ type: 'text', text: line, marks: bold ? [{ type: 'bold' }] : [] })
      })
    }
    let offset = 0
    for (const [start, end] of block.bold ?? []) {
      append(block.text.slice(offset, start))
      append(block.text.slice(start, end), true)
      offset = end
    }
    append(block.text.slice(offset))
    return block.kind === 'p' ? { type: 'paragraph', content }
      : { type: 'heading', attrs: { level: Number(block.kind[1]) }, content }
  }) }
}

// Render only the supported text formats, without injecting saved HTML into the portal.
const tags = new Map(Object.entries({
  paragraph: 'p', bulletList: 'ul', orderedList: 'ol', taskList: 'ul', listItem: 'li', taskItem: 'li',
  table: 'table', tableRow: 'tr', tableHeader: 'th', tableCell: 'td',
}))
const marks = new Map(Object.entries({ bold: 'strong', italic: 'em', strike: 's', underline: 'u', highlight: 'mark' }))

function ReadNode({ node }: { node: JSONContent }) {
  if (node.type === 'hardBreak') return <br />
  if (node.type === 'text') return (node.marks ?? []).reduce<React.ReactNode>((text, mark) =>
    createElement(marks.get(mark.type) ?? 'span', {}, text), node.text)
  const content = node.content?.map((item, index) => <ReadNode key={index} node={item} />)
  if (node.type === 'doc') return content
  if (node.type === 'table') return <table><tbody>{content}</tbody></table>
  if (node.type === 'taskItem') return <li data-checked={!!node.attrs?.checked}>{content}</li>
  const tag = node.type === 'heading' ? ['p', 'h1', 'h2', 'h3'][node.attrs?.level] ?? 'p' : tags.get(node.type ?? '') ?? 'div'
  return createElement(tag, {}, content?.length ? content : <br />)
}

export function NotebookText({ blocks }: { blocks: WritingBlock[] }) {
  return <div className={`${styles.notebookReading} ${paper.rich}`}>
    {notebookPages(blocks).map(sheet => <ReadNode key={sheet[0].id} node={sheetDocument(sheet)} />)}
  </div>
}

export function NotebookPrint({ blocks, theme, page, template = 'lined' }: { blocks: WritingBlock[]; theme: string; page?: number; template?: EssayPaper }) {
  return <div className={styles.printEssay}>
    {notebookPages(blocks).map((sheet, index) => (page === undefined || page === index) &&
      <div key={sheet[0].id} className={styles.printSheet}>
        <div className={styles.printHeading}><strong>{theme}</strong><span>Folha {index + 1}</span></div>
        <div className={styles.printRules} data-template={template}>
          {template !== 'blank' && <div aria-hidden="true" className={styles.ruleLines}>
            {Array.from({ length: 30 }, (_, i) => <div key={i}>{template === 'exam' && i + 1}</div>)}
          </div>}
          <NotebookText blocks={sheet} />
        </div>
      </div>)}
  </div>
}

export default dynamic(() => import('./notebook-editor'), {
  ssr: false,
  loading: () => <p role="status">Abrindo caderno…</p>,
})
