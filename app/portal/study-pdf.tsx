import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import styles from './portal.module.css'
import { readDevice, writeDevice } from './device-storage'

// The archive and the answer card use the same local copy, never synced with study data.
type Copy = { url: string; blob: Blob; remember: boolean }
const LocalCopy = createContext<{sources:Record<string,Copy>; storage:string; setFile:(edition:string,source?:Copy)=>void} | null>(null)

export function PersonalBookletSession({ children, storage }: { children: ReactNode; storage:string }) {
  const files = useRef<Record<string,Copy>>({})
  const [sources,setSources] = useState(files.current)
  function setFile(edition:string, source?:Copy) {
    const old = files.current[edition]
    if (old && old.url !== source?.url) URL.revokeObjectURL(old.url)
    files.current = {...files.current}
    if (source) files.current[edition] = source
    else delete files.current[edition]
    setSources(files.current)
  }
  useEffect(() => () => { Object.values(files.current).forEach(file => URL.revokeObjectURL(file.url)) }, [])
  return <LocalCopy.Provider value={{sources, setFile, storage}}>{children}</LocalCopy.Provider>
}

export function PersonalBooklet({ title, edition = 'sjp-545' }: { title: string; edition?:string }) {
  const input = useRef<HTMLInputElement>(null)
  const {sources, setFile, storage} = useContext(LocalCopy)!
  const copy = sources[edition]
  const source = copy?.url
  const remember = !!copy?.remember
  const key = storage + ':booklet:' + edition
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (source) return
    let current = true
    readDevice<Blob>(key).then(blob => {
      if (!current || !blob) return
      setFile(edition, { url: URL.createObjectURL(blob), blob, remember: true })
    }).catch(() => {})
    return () => { current = false }
  }, [key, edition, source])

  async function persist(keep:boolean) {
    setBusy(true)
    setError('')
    try {
      await writeDevice(key, keep ? copy.blob : undefined)
      setFile(edition, { ...copy, remember: keep })
    } catch {
      setError('Não foi possível alterar o armazenamento neste aparelho.')
    } finally { setBusy(false) }
  }
  return <div>
    <p className="study-note">Confira a capa do seu PDF de {edition === 'trt23-08' ? '2022 · FCC · T17, tipo 001 (60 questões)' : '2017 · Fundatec · Cargo 01 (40 questões)'}. O arquivo fica no seu aparelho, sem envio ao servidor.</p>
    <input type="file" ref={input} aria-label="PDF do caderno pessoal" style={{ display: 'none' }}
      accept=".pdf,application/pdf" disabled={busy} onChange={async event => {
      const file = event.currentTarget.files?.[0]
      event.currentTarget.value = ''
      if (!file) return
      setBusy(true)
      try {
        if (await file.slice(0,5).text() !== '%PDF-') { setError('Escolha um arquivo PDF válido.'); return }
        const blob = new Blob([file], { type: 'application/pdf' })
        if (remember) await writeDevice(key,blob)
        if (!input.current) return
        setFile(edition, { url: URL.createObjectURL(blob), blob, remember })
        setError('')
      } catch { setError('Não foi possível abrir ou guardar o PDF. Tente novamente.') }
      finally { setBusy(false) }
    }}/>
    <div className={styles.actions}>
      {source && <StudyPdf title={title} source={source}>Ler meu caderno</StudyPdf>}
      <button type="button" className="study-secondary" disabled={busy} onClick={() => input.current?.click()}>
        {source ? 'Trocar PDF' : 'Escolher meu PDF'}
      </button>
      {source && <button type="button" className="study-secondary" disabled={busy} onClick={async () => {
        setBusy(true)
        try {
          if (remember) await writeDevice(key)
          setFile(edition)
          setError('')
        } catch { setError('Não foi possível apagar o arquivo salvo. Tente de novo.') }
        finally { setBusy(false) }
      }}>Remover PDF</button>}
    </div>
    {source && <label><input type="checkbox" checked={remember} disabled={busy}
      onChange={event => persist(event.target.checked)}/> Guardar neste navegador para o próximo treino</label>}
    {source && <p className="study-note">{remember ? 'PDF guardado. Remova a cópia antes de compartilhar o aparelho.' : 'O PDF sai ao recarregar ou fechar esta aba.'}</p>}
    {error && <p role="alert">{error}</p>}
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
