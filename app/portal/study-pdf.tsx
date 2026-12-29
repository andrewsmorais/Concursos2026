import { useEffect, useId, useRef, useState } from 'react'
import styles from './portal.module.css'

// Keep personal copies in this reader only, outside the synced study data.
export function PersonalBooklet({ title }: { title: string }) {
  const input = useRef<HTMLInputElement>(null)
  const [source, setSource] = useState('')
  const [error, setError] = useState(false)
  useEffect(() => () => { if (source) URL.revokeObjectURL(source) }, [source])
  return <div>
    <p className="study-note">Use o caderno impresso ou abra seu PDF neste aparelho. O arquivo fica só nesta tela.</p>
    <input type="file" ref={input} aria-label="PDF do caderno pessoal" style={{ display: 'none' }}
      accept=".pdf,application/pdf" onChange={async event => {
      const file = event.currentTarget.files?.[0]
      event.currentTarget.value = ''
      if (!file) return
      try {
        if (await file.slice(0,5).text() !== '%PDF-') throw new Error('PDF inválido')
        if (!input.current) return
        setSource(URL.createObjectURL(new Blob([file], { type: 'application/pdf' })))
        setError(false)
      } catch { setError(true) }
    }}/>
    <div className={styles.actions}>
      {source && <StudyPdf title={title} source={source}>Ler meu caderno</StudyPdf>}
      <button type="button" className="study-secondary" onClick={() => input.current?.click()}>
        {source ? 'Trocar PDF' : 'Escolher meu PDF'}
      </button>
    </div>
    {error && <p role="alert">Escolha um arquivo PDF válido.</p>}
  </div>
}

export function StudyPdf({ title, source, children }: { title: string; source: string; children: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const heading = useId()
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" ref={button} className="study-secondary" onClick={() => {
      setOpen(true)
      dialog.current?.showModal()
    }}>{children}</button>
    <dialog ref={dialog} className={styles.pdfDialog} aria-labelledby={heading}
      onClose={() => { setOpen(false); button.current?.focus() }}>
      <div className={styles.pdfToolbar}>
        <h3 id={heading}>{title}</h3>
        <button type="button" className="study-secondary" onClick={() => dialog.current?.close()}>Fechar PDF</button>
      </div>
      {open && <iframe className={styles.pdfDocument} src={source} title={title} referrerPolicy="no-referrer" />}
      {!source.startsWith('blob:') && <p className="study-note">{source.startsWith('/editais/')
        ? <a href={source.split('#')[0]} download>Baixar PDF</a>
        : <a href={source} target="_blank" rel="noreferrer">Abrir PDF em outra aba</a>}</p>}
    </dialog>
  </>
}
