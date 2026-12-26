import { useRef, useState, type PointerEvent } from 'react'
import styles from './book.module.css'

type Point = [number, number]
export type InkStroke = { color: string; points: Point[] }
export type NotePaper = 'lined' | 'grid' | 'blank'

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
  const [draft, setDraft] = useState<InkStroke>()
  const current = useRef<{ pointer: number; stroke: InkStroke } | undefined>(undefined)

  function point(event: PointerEvent<SVGSVGElement>): Point {
    const bounds = event.currentTarget.getBoundingClientRect()
    const scale = Math.min(bounds.width / 800, bounds.height / 500)
    const coordinate = (value: number, origin: number, length: number, extent: number) =>
      Math.round(Math.max(0, Math.min(extent, (value - origin - (length - extent * scale) / 2) / scale)))
    return [coordinate(event.clientX, bounds.left, bounds.width, 800), coordinate(event.clientY, bounds.top, bounds.height, 500)]
  }

  function finish(pointer: number) {
    if (current.current?.pointer !== pointer) return
    onChange([...strokes, current.current.stroke])
    current.current = undefined
    setDraft(undefined)
  }

  return <section className={styles.sketch}>
    {!readOnly && <div className={styles.sketchTools}>
      <div role="group" aria-label="Cor da caneta" className={styles.inkColors}>
        {pens.map(([value, label]) => <button type="button" key={value} aria-label={label} aria-pressed={color === value}
          title={label} style={{ backgroundColor: value }} onClick={() => setColor(value)}/>)}
      </div>
      <button type="button" className="study-secondary" disabled={!strokes.length || Boolean(draft)} onClick={() => onChange(strokes.slice(0, -1))}>Desfazer traço</button>
      <button type="button" className="study-secondary" disabled={!strokes.length || Boolean(draft)} onClick={() => {
        if (confirm('Apagar todos os traços desta nota?')) onChange([])
      }}>Limpar desenho</button>
    </div>}
    <svg viewBox="0 0 800 500" data-template={template} aria-label="Folha de desenho"
      onPointerDown={event => {
        if (readOnly || current.current || event.button !== 0 || strokes.length >= 120) return
        event.currentTarget.setPointerCapture(event.pointerId)
        const stroke = { color, points: [point(event)] }
        current.current = { pointer: event.pointerId, stroke }
        setDraft(stroke)
      }}
      onPointerMove={event => {
        const active = current.current
        if (active?.pointer !== event.pointerId || active.stroke.points.length >= 500) return
        active.stroke = { ...active.stroke, points: [...active.stroke.points, point(event)] }
        setDraft(active.stroke)
      }}
      onPointerUp={event => finish(event.pointerId)}
      onLostPointerCapture={event => finish(event.pointerId)}>
      {[...strokes, ...(draft ? [draft] : [])].map(({color: ink, points}, index) => points.length === 1
        ? <circle key={index} cx={points[0][0]} cy={points[0][1]} r="2.3" fill={ink}/>
        : <polyline key={index} points={points.map(position => position.join(',')).join(' ')} fill="none"
          stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>)}
    </svg>
    {strokes.length >= 120 && <p role="status">Limite de traços nesta nota. Desfaça um traço para continuar.</p>}
  </section>
}
