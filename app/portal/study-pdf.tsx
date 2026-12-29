import { useId, useRef, useState } from 'react'
import styles from './portal.module.css'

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
      <p className="study-note">{source.startsWith('/editais/')
        ? <a href={source.split('#')[0]} download>Baixar PDF</a>
        : <a href={source} target="_blank" rel="noreferrer">Abrir PDF em outra aba</a>}</p>
    </dialog>
  </>
}
