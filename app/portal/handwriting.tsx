import { useEffect, useRef, useState } from 'react'
import { Check, LoaderCircle } from 'lucide-react'
import type { Manuscript } from '../../lib/handwriting'
import type { EssayPaper } from './essay-paper'
import { readDevice, writeDevice } from './device-storage'
import { FeedbackText } from './feedback'
import WritingReview from './writing-review'
import InkSheet, { renderInk } from './ink-sheet'
import css from './handwriting.module.css'

type Props = {
  storage: string
  paper: EssayPaper
  claude: boolean
  production: boolean
  activity: { track: 'enem' | 'concursos'; contestId?: string; theme: string }
  saved: { text: string; feedback?: { Claude?: string; NVIDIA?: string } }[]
  record: (text: string, feedback?: string) => void
}

export default function Handwriting({ storage, paper, claude, production, activity, saved, record }: Props) {
  const [sheet, setSheet] = useState<Manuscript>()
  const [status, setStatus] = useState('')
  const [review, setReview] = useState(false)
  const [pageNumber, setPageNumber] = useState(0)
  const [busy, setBusy] = useState<'read' | 'correct'>()
  const [error, setError] = useState('')
  const [spelling, setSpelling] = useState('')
  const pending = useRef<AbortController | null>(null)
  const revision = useRef(0)
  const reviewBox = useRef<HTMLTextAreaElement>(null)
  const empty = { strokes: [], text: '', stale: false }
  useEffect(() => {
    let active = true
    readDevice<Manuscript>(storage).then(data => {
      if (!active) return
      setSheet(data ?? { strokes: [], text: '', stale: false })
      if (data?.text) setReview(true)
      if (data) setStatus('Folha guardada neste aparelho')
    }).catch(() => {
      if (active) {
        setSheet({ strokes: [], text: '', stale: false })
        setStatus('Sem acesso ao armazenamento. Baixe o PDF antes de sair.')
      }
    })
    return () => { active = false; pending.current?.abort() }
  }, [storage])

  function update(next: Manuscript) {
    setSheet(next)
    setSpelling('')
    setError('')
    const id = ++revision.current
    setStatus('Salvando neste aparelho…')
    const remove = !next.strokes.length && !next.text
    writeDevice(storage, remove ? undefined : next).then(() => {
      if (id === revision.current) setStatus(remove ? 'Folha vazia' : 'Folha guardada neste aparelho')
    }).catch(() => {
      if (id === revision.current) setStatus('Não foi possível salvar. Baixe seu PDF antes de sair.')
    })
  }

  function openReview() {
    setReview(true)
    requestAnimationFrame(() => reviewBox.current?.scrollIntoView({ block: 'center' }))
  }

  async function request(kind: 'read'|'correct') {
    if (pending.current || !sheet) return
    if (kind === 'read' && sheet.text && !confirm('Substituir a transcrição atual por uma nova leitura?')) return
    const controller = new AbortController()
    pending.current = controller
    setBusy(kind)
    setError('')
    const reading = kind === 'read'
    try {
      const body = reading ? await new Promise<Blob>((resolve,reject) => {
        renderInk(sheet.strokes).toBlob(blob => blob ? resolve(blob) : reject(new Error('Não foi possível gerar a folha.')), 'image/png')
      }) : JSON.stringify({ kind: 'essay', ...activity, answer: sheet.text.trim() })
      const response = await fetch(reading ? '/api/study/handwriting' : '/api/study/feedback', {
        method: 'POST', body, signal: controller.signal,
        headers: { 'Content-Type': reading ? 'image/png' : 'application/json' },
      })
      const data = await response.json().catch(() => ({}))
      if (controller.signal.aborted) return
      if (!response.ok) throw new Error(data.error || 'Não foi possível concluir. Tente novamente.')
      if (reading && data.text) {
        update({ ...sheet, text: data.text, stale: false })
        openReview()
      } else if (!reading && data.feedback) record(sheet.text.trim(), data.feedback)
      else throw new Error('A resposta veio vazia. Tente novamente.')
    } catch (e) {
      if (!controller.signal.aborted) setError(e instanceof Error && !(e instanceof TypeError)
        ? e.message : 'Confira sua conexão e tente novamente. O manuscrito foi mantido.')
    } finally {
      pending.current = null
      if (!controller.signal.aborted) setBusy(undefined)
    }
  }

  if (!sheet) return <div data-ruled="" role="status">Abrindo folha…</div>
  const text = sheet.text.trim()
  const previous = !sheet.stale && saved.find(version => version.text === text)
  const feedback = previous && (previous.feedback?.Claude ?? previous.feedback?.NVIDIA)
  const hasInk = sheet.strokes.length > 0
  const uncertain = /\[ilegível\]/iu.test(text)
  return <div className={css.handwriting} data-ruled="" aria-busy={Boolean(busy)}>
    <InkSheet key={pageNumber} strokes={sheet.strokes} paper={paper} busy={Boolean(busy)}
      change={strokes => update({ ...sheet, strokes, stale: !!sheet.text })}/>
    <p className={css.hint}>{status || 'O manuscrito fica apenas neste navegador e neste aparelho.'}</p>
    <div className={css.review}>
      <div className={css.title}><img src="/marca-coruja.svg" alt="" width="34" height="34"/>
        <h3>Revisar com a Corujinha</h3></div>
      {claude ? <p>Ao pedir a leitura, você envia à Anthropic (Claude) uma imagem da escrita. Confira o texto antes da correção. Evite dados pessoais.</p>
        : <p>Transcreva o que escreveu para revisar o português e guardar sua versão. Também pode usar a escrita à mão do teclado do tablet.</p>}
      {production && claude && <p className={css.hint}>A leitura e a correção usam uma solicitação cada do limite diário de três.</p>}
      <div className={css.options}>
        {claude && <button disabled={!hasInk || !!busy} onClick={() => request('read')}>
          {busy === 'read' ? <><LoaderCircle size={17}/>Lendo a folha…</> : 'Ler minha escrita'}
        </button>}
        {!review && <button className={claude ? 'study-secondary' : undefined} disabled={!hasInk || !!busy}
          onClick={openReview}>Transcrever manualmente</button>}
      </div>
      {review && <>
        <label>Confira a transcrição
          <textarea ref={reviewBox} value={sheet.text} maxLength={6000} rows={8} readOnly={!!busy}
            placeholder="Confira cada frase com a folha acima." onChange={event => update({ ...sheet, text: event.target.value })}/>
        </label>
        <p className={css.hint}>{sheet.text.length.toLocaleString('pt-BR')} / 6.000 caracteres</p>
        {uncertain && <p role="alert">Substitua cada “[ilegível]” pelo que você escreveu.</p>}
        {sheet.stale && <p role="status">A folha mudou depois da transcrição. Confira o texto novamente.
          <button className="study-secondary" disabled={!!busy} onClick={() => update({ ...sheet, stale: false })}>Conferi as alterações</button></p>}
        {claude && !feedback && <p className={css.hint}>Ao corrigir, o texto conferido e o tema são enviados à Anthropic (Claude) e a versão é registrada na agenda.</p>}
        <div className={css.options}>
          {claude && !feedback && <button disabled={!text || !!busy || sheet.stale || uncertain} onClick={() => request('correct')}>
            {busy === 'correct' ? 'Corrigindo…' : 'Corrigir com a Corujinha'}
          </button>}
          <button className="study-secondary" disabled={!text || !!busy || sheet.stale || uncertain}
            onClick={() => setSpelling(text)}>Checar português</button>
          {!previous && <button disabled={!text || !!busy || sheet.stale || uncertain} className="study-secondary"
            onClick={() => record(text)}>Guardar versão e registrar na agenda</button>}
        </div>
        {previous && <p role="status"><Check size={17}/> Versão registrada na agenda</p>}
        {feedback && <FeedbackText label="Corujinha" text={feedback}/>}
        {spelling && <WritingReview key={spelling} text={spelling}/>}
      </>}
      {error && <p role="alert" className="study-error">{error}</p>}
      {(hasInk || sheet.text) && <button type="button" className="study-secondary" disabled={!!busy} onClick={() => {
        if (!confirm('Apagar os traços e a transcrição deste aparelho? As versões já guardadas ficam no histórico.')) return
        update(empty)
        setPageNumber(value => value+1)
        setReview(false)
      }}>Excluir rascunho manuscrito</button>}
    </div>
  </div>
}
