import { useEffect, useRef, useState } from 'react'
import type { Study } from './portal'

type Snapshot = { revision: number; data?: Study }
const endpoint = '/api/study/sync'

// Keep pending drafts locally across reloads. Only acknowledge the exact snapshot
// sent, even when a newer edit has already been made.
export default function CloudState({ account, storage, study, restore, writable }: {
  account: string; storage: string; study: Study; restore: (data: Study) => void; writable: boolean
}) {
  const [message, setMessage] = useState('Conferindo estudos na nuvem…')
  const [conflict, setConflict] = useState<Snapshot>()
  const [retry, setRetry] = useState(false)
  const current = useRef(study)
  const remote = useRef<Snapshot | undefined>(undefined)
  const saving = useRef(false)
  const next = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const run = useRef<() => void>(() => {})
  const meta = storage + ':revision'
  const state = useRef({ revision: 0, dirty: false })
  const online = useRef(false)

  function cache(data: Study, revision: number, dirty: boolean) {
    state.current = { revision, dirty }
    current.current = data
    try {
      localStorage.setItem(storage, JSON.stringify(data))
      localStorage.setItem(meta, JSON.stringify(state.current))
    } catch { setMessage('Sem espaço local. Aguarde a confirmação na nuvem.') }
  }

  function takeCloud(snapshot: Snapshot) {
    if (!snapshot.data) return
    cache(snapshot.data, snapshot.revision, false)
    restore(snapshot.data)
    setMessage('Estudos sincronizados')
  }

  async function sync() {
    if (!online.current || saving.current || remote.current) return
    saving.current = true
    const headers = { 'x-study-account': account, 'Content-Type': 'application/json' }
    let again = false
    try {
      setRetry(false)
      const read = await fetch(endpoint, { headers, cache: 'no-store', signal: AbortSignal.timeout(15000) })
      if (!read.ok) throw new Error(String(read.status))
      const snapshot: Snapshot = await read.json()
      if (!online.current) return
      const local = state.current
      if (snapshot.data && snapshot.revision !== local.revision) {
        if (!local.dirty || !writable) takeCloud(snapshot)
        else {
          remote.current = snapshot
          setMessage('Há alterações em dois aparelhos. Escolha qual versão continuar.')
          setConflict(snapshot)
        }
        return
      }
      if (!local.dirty || !writable) { setMessage('Estudos sincronizados'); return }
      const data = current.current
      const write = await fetch(endpoint, { method: 'PUT', headers, signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ revision: snapshot.revision, data }) })
      if (write.status === 409) { again = true; return }
      if (!write.ok) throw new Error(String(write.status))
      const result: Snapshot = await write.json()
      if (!online.current) return
      again = data !== current.current
      cache(current.current, result.revision, again)
      if (!again) setMessage('Estudos sincronizados')
    } catch (error) {
      const status = error instanceof Error ? error.message : ''
      setMessage(status === '402' ? 'Seu acesso de estudo terminou. Abra Assinatura para retomar a sincronização.' :
        status === '401' ? 'Entre novamente para sincronizar.' : status === '413' ?
        'O histórico ultrapassou o limite de sincronização de 3,5 MB.' : 'Sincronização pendente. Mantenha esta página aberta.')
      setRetry(true)
    } finally {
      saving.current = false
      if (again) next.current = setTimeout(() => run.current(), 500)
    }
  }

  useEffect(() => { run.current = () => { void sync() } })
  useEffect(() => {
    online.current = true
    try {
      const saved = localStorage.getItem(meta)
      state.current = saved ? JSON.parse(saved) : { revision: 0, dirty: !!localStorage.getItem(storage) }
    } catch { /* also works without persistent storage */ }
    const check = () => run.current()
    next.current = setTimeout(check, 0)
    window.addEventListener('focus', check)
    window.addEventListener('online', check)
    return () => {
      online.current = false
      clearTimeout(next.current)
      window.removeEventListener('focus', check)
      window.removeEventListener('online', check)
    }
  }, [meta, storage])
  useEffect(() => {
    if (study === current.current || !writable) return
    cache(study, state.current.revision, true)
    if (remote.current) return
    setMessage('Sincronizando alterações…')
    clearTimeout(next.current)
    next.current = setTimeout(() => run.current(), 850)
  }, [study, writable])

  function resolve(cloud: boolean) {
    if (!conflict) return
    const backup = cloud ? current.current : conflict.data
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }))
    a.download = 'trilha-copia-' + Date.now() + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 3000)
    remote.current = undefined
    setConflict(undefined)
    if (cloud) takeCloud(conflict)
    else { cache(current.current, conflict.revision, true); void sync() }
  }

  return <div className="study-note" role="status">{message}
    {retry && <button className="study-secondary" onClick={() => run.current()}>Tentar sincronizar</button>}
    {conflict && <><p>A outra versão será baixada como cópia de segurança. O arquivo contém seus dados pessoais.</p>
      <button onClick={() => resolve(true)}>Continuar com a nuvem</button>
      <button className="study-secondary" onClick={() => resolve(false)}>Usar este aparelho</button></>}
  </div>
}
