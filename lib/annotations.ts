import type { Lesson } from './visual-lessons'

export type PageView = 'text' | 'map' | 'sheet'
export type Fragment = { part: string; start: number; text: string }
export type Anchor = {
  scope: string; book: string; chapter: string; view: PageView
  fragments: Fragment[]; quote: string
}

// The reader and the NVIDIA route use the same editorial passages.
export function passages(lesson: Lesson): Record<string,string> {
  return Object.fromEntries([
    ['intro',lesson.intro],
    ...lesson.branches.map((b,i) => ['p'+i,b[2]]),
    ['tip',lesson.tip], ['question',lesson.exercise[0]], ['solution',lesson.exercise[1]],
  ])
}

export function pageText(lesson: Lesson, view: PageView) {
  return [lesson.title, lesson.intro,
    ...lesson.branches.map(([name,words,text]) => name + ' — ' + (view === 'map' ? words.join(' · ') : text)),
    lesson.tip, ...lesson.exercise,
  ].join('\n\n')
}

export function extract(lesson: Lesson, fragments: Fragment[]) {
  if (!Array.isArray(fragments) || !fragments.length || fragments.length > 10) return ''
  const parts = passages(lesson)
  if (!fragments.every(f => f && typeof f.part === 'string' && Object.hasOwn(parts, f.part)
    && Number.isInteger(f.start) && f.start >= 0 && typeof f.text === 'string' && f.text.trim()
    && parts[f.part].slice(f.start, f.start + f.text.length) === f.text)) return ''
  return fragments.map(f => f.text).join('\n\n')
}

export function captureSelection(root: HTMLElement, range: Range) {
  if (!root.contains(range.startContainer) || !root.contains(range.endContainer) || range.collapsed) return []
  const pieces: Fragment[] = []
  for (const el of root.querySelectorAll<HTMLElement>('[data-passage]')) {
    if (!range.intersectsNode(el)) continue
    const piece = range.cloneRange()
    if (!el.contains(range.startContainer)) piece.setStart(el, 0)
    if (!el.contains(range.endContainer)) piece.setEnd(el, el.childNodes.length)
    const before = document.createRange()
    before.selectNodeContents(el)
    before.setEnd(piece.startContainer, piece.startOffset)
    const raw = piece.toString()
    if (raw.trim()) pieces.push({ part: el.dataset.passage!, start: before.toString().length + raw.length - raw.trimStart().length, text: raw.trim() })
  }
  return pieces
}
