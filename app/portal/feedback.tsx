'use client'

import { useState } from 'react'

export function FeedbackText({ label, text }: { label: string; text: string }) {
  return <><h4>Feedback estimado · {label}</h4><p className="feedback-text">{text}</p></>
}

export default function Feedback({ label, notice, payload, dataOnly = false, actionLabel, onFeedback }: {
  label: string
  notice?: string
  payload: object
  dataOnly?: boolean
  actionLabel?: string
  onFeedback?: (feedback: string) => void
}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'done'>('idle')
  const [message, setMessage] = useState('')

  async function requestFeedback() {
    setStatus('loading')
    setMessage('')
    try {
      const response = await fetch('/api/study/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      setStatus('done')
      setMessage(data.feedback)
      onFeedback?.(data.feedback)
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error && error.message ? error.message : 'Tente novamente em instantes.')
    }
  }

  return <div className="feedback">
    {status !== 'done' && <>
      <p className="study-note">{notice ?? (dataOnly ? `O resumo por tema e o tempo de estudo serão enviados à API da ${label}.` : `O texto será enviado à API da ${label}. Use exemplos sem dados pessoais.`)}</p>
      <button className="study-secondary" onClick={requestFeedback} disabled={status === 'loading'}>
        {status === 'loading' ? 'Analisando…' : status === 'error' ? 'Tentar novamente' :
          actionLabel ?? (dataOnly ? `Analisar dificuldades com ${label}` : `Receber feedback com ${label}`)}
      </button>
    </>}
    <div aria-live="polite">
      {status === 'error' && <p className="study-error">{message}</p>}
      {status === 'done' && <FeedbackText label={label} text={message} />}
    </div>
  </div>
}
