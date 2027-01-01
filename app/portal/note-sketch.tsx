import { useEffect, useRef, useState } from 'react'
import { PenTool } from 'lucide-react'
import type { EssayPaper } from './essay-paper'
import styles from './book.module.css'

type Point = [number, number]
export type InkStroke = { color: string; points: Point[] }
export type NotePaper = EssayPaper

const pens = [
  ['#172449', 'Azul-escuro'],
  ['#3656d4', 'Azul'],
  ['#b73238', 'Vermelho'],
  ['#19704c', 'Verde'],
] as const

export default function NoteSketch({ strokes, template, onChange, readOnly }: {
  strokes: InkStroke[]
  template: NotePaper
  onChange: (next: InkStroke[]) => void
  readOnly?: boolean
}) {
  const [color, setColor] = useState<string>(pens[0][0])
  const [penOnly, setPenOnly] = useState(false)
  useEffect(() => {
    try { setPenOnly(localStorage.getItem('trilha:pen-only') === 'true') } catch {}
  }, [])
  const [draft, setDraft] = useState<InkStroke>()
  const current = useRef<{ pointer: number; stroke: InkStroke } | undefined>(undefined)

  function point(event: globalThis.PointerEvent, bounds: DOMRect): Point {
    const scale = Math.min(bounds.width / 800, bounds.height / 500)
    const coordinate = (value: number, origin: number, length: number, extent: number) =>
      Math.round(Math.max(0, Math.min(extent, (value - origin - (length - extent * scale) / 2) / scale)))
    return [coordinate(event.clientX, bounds.left, bounds.width, 800), coordinate(event.clientY, bounds.top, bounds.height, 500)]
  }

  function finish(pointer: number, cancel = false) {
    if (current.current?.pointer !== pointer) return
    if (!cancel && !readOnly) onChange([...strokes, current.current.stroke])
    current.current = undefined
    setDraft(undefined)
  }

  return <section className={styles.sketch}>
    {!readOnly && <div className={styles.sketchTools}>
      <div role="group" aria-label="Cor da caneta" className={styles.inkColors}>
        {pens.map(([value, label]) => <button type="button" key={value} aria-label={label} aria-pressed={color === value}
          title={label} style={{ backgroundColor: value }} onClick={() => setColor(value)}/>)}
      </div>
      <button type="button" className={styles.penMode} aria-pressed={penOnly} disabled={Boolean(draft)}
        onClick={() => {
          setPenOnly(!penOnly)
          try { localStorage.setItem('trilha:pen-only', String(!penOnly)) } catch {}
        }}><PenTool size={17} aria-hidden="true"/>Só caneta</button>
      <button type="button" className="study-secondary" disabled={!strokes.length || Boolean(draft)} onClick={() => onChange(strokes.slice(0, -1))}>Desfazer traço</button>
      <button type="button" className="study-secondary" disabled={!strokes.length || Boolean(draft)} onClick={() => {
        if (confirm('Apagar todos os traços desta nota?')) onChange([])
      }}>Limpar desenho</button>
    </div>}
    {penOnly && !readOnly && <p className={styles.penHint}>A folha ignora o dedo e a palma. Se a caneta funcionar como toque, desative “Só caneta”.</p>}
    <svg viewBox="0 0 800 500" data-template={template} aria-label="Folha de desenho"
      onPointerCancel={event => finish(event.pointerId, true)}
      onPointerDown={event => {
        if (penOnly && event.pointerType !== 'pen') return
        if (readOnly || current.current || event.button !== 0 || strokes.length >= 120) return
        event.currentTarget.setPointerCapture(event.pointerId)
        const stroke = { color, points: [point(event.nativeEvent, event.currentTarget.getBoundingClientRect())] }
        current.current = { pointer: event.pointerId, stroke }
        setDraft(stroke)
      }}
      onPointerMove={event => {
        const active = current.current
        if (active?.pointer !== event.pointerId) return
        const samples = event.nativeEvent.getCoalescedEvents?.()
        const bounds = event.currentTarget.getBoundingClientRect()
        const points = [...active.stroke.points]
        for (const sample of samples?.length ? samples : [event.nativeEvent]) {
          const next = point(sample, bounds)
          const previous = points[points.length - 1]
          if (next[0] !== previous[0] || next[1] !== previous[1]) points.push(next)
        }
        // Keep the saved stroke within the existing point limit, without clipping long lines.
        active.stroke = { ...active.stroke, points: points.length > 500
          ? Array.from({length: 300}, (_, i) => points[Math.round(i * (points.length - 1) / 299)]) : points }
        setDraft(active.stroke)
      }}
      onPointerUp={event => finish(event.pointerId)}
      onLostPointerCapture={event => finish(event.pointerId)}>
      {template === 'exam' && <g fill="#667592" fontSize="11" aria-hidden="true" pointerEvents="none">
        {Array.from({length: 30}, (_, i) => <text key={i} x="9" y={(i + .76) * 500 / 30}>{i+1}</text>)}
      </g>}
      {[...strokes, ...(draft ? [draft] : [])].map(({color: ink, points}, index) => points.length === 1
        ? <circle key={index} cx={points[0][0]} cy={points[0][1]} r="2.3" fill={ink}/>
        : <polyline key={index} points={points.map(position => position.join(',')).join(' ')} fill="none"
          stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>)}
    </svg>
    {strokes.length >= 120 && <p role="status">Limite de traços nesta nota. Desfaça um traço para continuar.</p>}
  </section>
}
