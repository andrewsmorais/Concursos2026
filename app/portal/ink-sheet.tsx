import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Download, Eraser, Hand, PenLine, Redo2, Trash2, Undo2 } from 'lucide-react'
import { inkWidth as width, inkHeight as height, hitStroke, type Stroke } from '../../lib/handwriting'
import type { EssayPaper } from './essay-paper'
import css from './handwriting.module.css'

function paint(ctx: CanvasRenderingContext2D, stroke: Stroke, offset = 0) {
  ctx.strokeStyle = '#14264c'
  ctx.lineCap = ctx.lineJoin = 'round'
  ctx.lineWidth = 3.2
  ctx.beginPath()
  ctx.moveTo(stroke[offset], stroke[offset + 1])
  if (stroke.length === 2) ctx.lineTo(stroke[0] + .1, stroke[1])
  for (let i = offset + 2; i < stroke.length; i += 2) ctx.lineTo(stroke[i], stroke[i+1])
  ctx.stroke()
}

// Only export ink on white to the recognizer. The guides belong to the screen and PDF.
export function renderInk(strokes: Stroke[], paper?: EssayPaper) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, width, height)
  if (paper && paper !== 'blank') {
    ctx.fillStyle = '#c1cbe0'
    for (let i = 1; i <= 30; i++) {
      const y = Math.round(i * height / 30)
      if (paper === 'dots') {
        for (let x = 0; x < width; x += 30) {
          ctx.fillRect(x,y-1,2,2)
          ctx.fillRect(x,y-31,2,2)
        }
      } else ctx.fillRect(0, y - 1, width, 1)
      if (paper === 'exam') {
        ctx.font = '21px sans-serif'
        ctx.fillStyle = '#596580'
        ctx.fillText(String(i), 14, y-21)
        ctx.fillStyle = '#c1cbe0'
      }
    }
    if (paper === 'grid') for (let x = 0; x < width; x += 60) ctx.fillRect(x, 0, 1, height)
    if (paper === 'exam' || paper === 'margin') {
      if (paper === 'margin') ctx.fillStyle = '#dc9898'
      ctx.fillRect(64,0,2,height)
    }
  }
  strokes.forEach(stroke => paint(ctx, stroke))
  return canvas
}

async function download(strokes: Stroke[], paper: EssayPaper) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ format: 'a4', unit: 'mm', compress: true })
  pdf.addImage(renderInk(strokes, paper).toDataURL(), 'PNG', 6, 8.5, 198, 280)
  pdf.save('redacao-manuscrita.pdf')
}

type Gesture = { id: number; stroke: Stroke; erased?: Stroke[] }

export default function InkSheet({ strokes, paper, change, busy }: {
  strokes: Stroke[]; paper: EssayPaper; change: (strokes: Stroke[]) => void; busy: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const active = useRef<Gesture | null>(null)
  const [mode, setMode] = useState<'pen'|'eraser'|'pan'>('pen')
  const [touch, setTouch] = useState(false)
  const [undo, setUndo] = useState<Stroke[][]>([])
  const [redo, setRedo] = useState<Stroke[][]>([])
  const [issue, setIssue] = useState('')
  const [drawing, setDrawing] = useState(false)

  function redraw(lines: Stroke[]) {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0,0,width,height)
    lines.forEach(line => paint(ctx,line))
  }
  useEffect(() => { redraw(strokes) }, [strokes])

  function edit(lines: Stroke[]) {
    if (lines === strokes) return
    setUndo(list => [...list.slice(-49), strokes])
    setRedo([])
    change(lines)
  }

  function sample(event: ReactPointerEvent<HTMLCanvasElement>) {
    const current = active.current
    if (!current || event.pointerId !== current.id) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const events = event.nativeEvent.getCoalescedEvents?.()
    const stroke = current.stroke
    const offset = Math.max(stroke.length-2,0)
    const previous = current.erased
    for (const point of events?.length ? events : [event.nativeEvent]) {
      const x = Math.round((point.clientX - bounds.left) * width / bounds.width)
      const y = Math.round((point.clientY - bounds.top) * height / bounds.height)
      if (x < 0 || x > width || y < 0 || y > height) continue
      if (current.erased) {
        const rest = current.erased.filter(line => !hitStroke(line,x,y,14))
        if (rest.length !== current.erased.length) current.erased = rest
      } else if (x !== stroke.at(-2) || y !== stroke.at(-1)) stroke.push(x,y)
    }
    if (current.erased) {
      if (previous !== current.erased) redraw(current.erased)
    } else if (stroke.length) paint(event.currentTarget.getContext('2d')!,stroke,offset)
  }

  function finish(event: ReactPointerEvent<HTMLCanvasElement>, cancel = false) {
    const current = active.current
    if (!current || event.pointerId !== current.id) return
    if (!cancel) sample(event)
    active.current = null
    setDrawing(false)
    if (cancel) redraw(strokes)
    else if (current.erased) edit(current.erased)
    else if (current.stroke.length) edit([...strokes, current.stroke])
  }
  const disabled = busy || drawing
  return <>
    <div className={css.toolbar} role="group" aria-label="Ferramentas da caneta">
      {([['pen','Caneta',PenLine], ['eraser','Borracha',Eraser], ['pan','Mover folha',Hand]] as const).map(([id,label,Icon]) =>
        <button type="button" key={id} aria-label={label} title={label} aria-pressed={mode === id} disabled={disabled}
          onClick={() => setMode(id)}><Icon size={19}/><span>{label}</span></button>)}
      <button type="button" aria-label="Desfazer traço" title="Desfazer traço" disabled={disabled || !undo.length}
        onClick={() => { setRedo([...redo,strokes]); change(undo.at(-1)!); setUndo(undo.slice(0,-1)) }}><Undo2 size={19}/></button>
      <button type="button" aria-label="Refazer traço" title="Refazer traço" disabled={disabled || !redo.length}
        onClick={() => { setUndo([...undo,strokes]); change(redo.at(-1)!); setRedo(redo.slice(0,-1)) }}><Redo2 size={19}/></button>
      <button type="button" aria-label="Limpar folha" title="Limpar folha" disabled={disabled || !strokes.length}
        onClick={() => { if (confirm('Apagar todos os traços desta folha? A transcrição será mantida.')) edit([]) }}>
        <Trash2 size={18}/></button>
    </div>
    <div className={css.options}>
      <label><input type="checkbox" checked={touch} disabled={disabled} onChange={e => setTouch(e.target.checked)}/>Escrever com o dedo</label>
      <button type="button" disabled={drawing || !strokes.length} onClick={() => {
        setIssue('')
        void download(strokes, paper).catch(() => setIssue('Não foi possível baixar o PDF. Tente novamente.'))
      }}><Download size={17}/>Baixar PDF</button>
    </div>
    {issue && <p role="alert">{issue}</p>}
    <p className={css.hint}>{mode === 'pan' ? 'Arraste para navegar pela folha. Toque na caneta para voltar a escrever.'
      : mode === 'eraser' ? 'Passe sobre um traço para apagá-lo por inteiro.'
      : touch ? 'O toque também escreve. Use a mão na barra para mover a folha.'
      : 'Use a caneta do tablet ou o mouse. O dedo não deixa marcas. Toque no ícone da mão para rolar a folha.'}</p>
    <div className={css.scroll}>
      <div className={css.page} data-paper={paper}>
        {paper === 'exam' && <div className={css.numbers} aria-hidden="true">
          {Array.from({ length: 30 }, (_, i) => <span key={i}>{i+1}</span>)}
        </div>}
        <canvas ref={canvas} width={width} height={height} data-mode={mode} aria-label="Folha de redação manuscrita"
          onPointerDown={event => {
            if (busy || mode === 'pan' || active.current || (event.pointerType === 'touch' && !touch)) return
            const erase = mode === 'eraser' || (event.pointerType === 'pen' && event.button === 5)
            if (!erase && event.button !== 0) return
            event.preventDefault()
            event.currentTarget.setPointerCapture(event.pointerId)
            active.current = { id: event.pointerId, stroke: [], erased: erase ? strokes : undefined }
            setDrawing(true)
            sample(event)
          }}
          onPointerMove={sample} onPointerUp={event => finish(event)}
          onPointerCancel={event => finish(event,true)} onLostPointerCapture={event => finish(event,true)}
          onContextMenu={e => e.preventDefault()}/>
      </div>
    </div>
  </>
}
