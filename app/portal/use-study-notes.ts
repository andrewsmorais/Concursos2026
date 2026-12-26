import { useEffect, useRef, useState } from 'react'
import type { StudyNote } from '../../lib/note-pages'

type Entry = { id: string; revision: number; data: StudyNote; pending?: boolean }
type Snapshot = Record<string, Entry>
const endpoint = '/api/study/notes'
const empty: StudyNote[] = []

export default function useStudyNotes(storage: string, ready: boolean, account: string | undefined, writable: boolean, legacy = empty) {
  const key = storage + ':notas:1'
  const [snapshot, setSnapshot] = useState<Snapshot>({})
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState('')
  const [failed, setFailed] = useState(false)
  const current = useRef<Snapshot>({})
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const run = useRef<() => Promise<void>>(async () => {})
  const syncing = useRef(false)

  function commit(next: Snapshot) {
    current.current = next
    setSnapshot(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setFailed(false)
    } catch { setFailed(true) }
  }

  useEffect(() => {
    if (!ready) return
    let cached: Snapshot = {}
    try { cached = JSON.parse(localStorage.getItem(key) ?? '{}') ?? {} } catch {}
    const additions = legacy.filter(note => !cached[note.id])
    for (const note of additions) cached[note.id] = { id: note.id, revision: 0, data: note, pending: Boolean(account) }
    commit(cached)
    setLoaded(true)
  }, [ready, key])

  useEffect(() => {
    if (!loaded || !legacy.some(note => !current.current[note.id])) return
    const next = { ...current.current }
    for (const data of legacy) if (!next[data.id]) next[data.id] = { id: data.id, revision: 0, data, pending: Boolean(account) }
    commit(next)
    queue()
  }, [legacy, account, loaded])

  function queue() {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { void run.current() }, 850)
  }

  function update(notes: StudyNote[]) {
    const next = { ...current.current }
    for (const data of notes) {
      const previous = next[data.id]
      if (previous?.data !== data) next[data.id] = { id: data.id, revision: previous?.revision ?? 0, data, pending: Boolean(account) }
    }
    commit(next)
    if (account) { setStatus('Salvo neste aparelho · sincronização pendente'); queue() }
  }

  function conflict(local: Entry, remote: Entry) {
    const next = { ...current.current, [remote.id]: remote }
    if (local.data.updated !== remote.data.updated) {
      const id = crypto.randomUUID()
      const data = { ...local.data, id, title: (local.data.title.trim() || 'Sem título').slice(0, 97) + ' · cópia de recuperação',
        updated: Date.now() }
      next[id] = { id, data, revision: 0, pending: true }
      setStatus('Outra edição foi encontrada. A versão deste aparelho foi guardada como cópia de recuperação.')
    }
    commit(next)
  }

  run.current = async () => {
    if (!loaded || !account || syncing.current || !navigator.onLine) return
    syncing.current = true
    try {
      const read = await fetch(endpoint, { cache: 'no-store', signal: AbortSignal.timeout(12_000) })
      if (!read.ok) throw new Error('read')
      const { pages } = await read.json() as { pages: Entry[] }
      const next = { ...current.current }
      let changed = false
      for (const remote of pages) {
        const local = next[remote.id]
        if (!local || !local.pending && remote.revision !== local.revision ||
          local.pending && local.revision === 0 && remote.data.updated >= local.data.updated) {
          next[remote.id] = remote
          changed = true
        }
      }
      if (changed) commit(next)
      if (!writable) { setStatus('Edições salvas neste aparelho'); return }
      let recovered = false
      const pending = Object.values(current.current).filter(entry => entry.pending)
      for (const item of pending) {
        const entry = current.current[item.id]
        if (!entry?.pending) continue
        const write = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(12_000), body: JSON.stringify({ action: 'save', id: entry.id, revision: entry.revision, note: entry.data }) })
        const result = await write.json()
        const latest = current.current[entry.id]
        if (write.status === 409 && result.remote) {
          conflict(latest, result.remote)
          recovered = true
          continue
        }
        if (!write.ok) throw new Error(String(write.status))
        commit({ ...current.current, [entry.id]: {
          ...latest, revision: result.revision, pending: latest.data !== entry.data,
        } })
      }
      if (Object.values(current.current).some(entry => entry.pending)) queue()
      else if (!recovered) setStatus('Sincronizado com sua conta')
    } catch (error) {
      setStatus(error instanceof Error && error.message === '413'
        ? 'Salvo neste aparelho · a página excede o limite da nuvem'
        : 'Salvo neste aparelho · sincronização pendente')
    } finally { syncing.current = false }
  }

  useEffect(() => {
    if (!loaded || !account) return
    function sync() { void run.current() }
    const interval = window.setInterval(sync, 30_000)
    window.addEventListener('online', sync)
    window.addEventListener('focus', sync)
    sync()
    return () => {
      window.clearInterval(interval)
      clearTimeout(timer.current)
      window.removeEventListener('online', sync)
      window.removeEventListener('focus', sync)
    }
  }, [loaded, account, writable])

  return {
    notes: loaded ? Object.values(snapshot).map(entry => entry.data) : legacy,
    update, failed, status: failed ? 'Armazenamento deste aparelho indisponível' : account ? status || 'Conferindo páginas na nuvem…' : 'Salvo neste aparelho',
    cloudIds: new Set(Object.values(snapshot).filter(entry => entry.revision > 0 && !entry.pending).map(entry => entry.id)),
  }
}
