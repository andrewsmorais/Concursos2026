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

export function explainFromBook(lesson: Lesson, fragments: Fragment[], question: string) {
  const terms = (text: string): string[] => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[a-z0-9]+/g) ?? []
  const ignored = ['qual', 'quais', 'como', 'quando', 'porque', 'esse', 'essa', 'isso', 'trecho', 'significa', 'explica', 'explique', 'sobre']
  const words = [...new Set(terms(question).filter(word => word.length >= 4 && !ignored.includes(word)))]
  const selectedPart = fragments.find(fragment => /^p[0-5]$/.test(fragment.part))?.part
  const selected = selectedPart ? lesson.branches[Number(selectedPart.slice(1))] : undefined
  const found = lesson.branches.map(branch => {
    const wordsInTitle = new Set(terms([branch[0], ...branch[1]].join(' ')))
    const wordsInBody = new Set(terms(branch[2]))
    const score = words.reduce((total, word) => total + (wordsInTitle.has(word) ? 2 : Number(wordsInBody.has(word))), 0)
    return { branch, score }
  }).sort((a,b) => b.score - a.score)[0]
  const branch = found?.score ? found.branch : selected
  if (branch) return [branch[0] + '. ' + branch[2], 'Para revisar: ' + lesson.tip].join('\n\n')
  if (words.length && !words.some(word => terms(lesson.title + ' ' + lesson.intro).includes(word))) {
    return 'Não encontrei essa resposta neste capítulo. Experimente perguntar por um termo do texto ou selecionar o trecho que gerou a dúvida.'
  }
  const part = fragments[0]?.part
  const text = part === 'question' || part === 'solution' ? lesson.exercise[1] : lesson.intro
  return [text, 'Para revisar: ' + lesson.tip].join('\n\n')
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
