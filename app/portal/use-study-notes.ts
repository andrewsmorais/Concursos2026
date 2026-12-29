import { useEffect, useRef, useState } from 'react'
import type { StudyNote } from '../../lib/note-pages'

type Entry = { id: string; revision: number; data: StudyNote; pending?: boolean; imported?: boolean }
type Snapshot = Record<string, Entry>
const endpoint = '/api/study/notes'
const empty: StudyNote[] = []

// PostgreSQL jsonb can reorder keys. Only compare the editable snapshot.
function content({ updated: _updated, history: _history, ...data }: StudyNote) {
  return JSON.stringify(data, (_, value) => value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b))) : value)
}

async function readChanges(local: Snapshot) {
  const changes: Entry[] = []
  async function get(params: string) {
    const response = await fetch(endpoint + '?' + params, { cache: 'no-store', signal: AbortSignal.timeout(12_000) })
    if (!response.ok) throw new Error('read')
    return response.json()
  }
  let after = ''
  do {
    const { index, next } = await get('index=1' + (after ? '&after=' + encodeURIComponent(after) : '')) as {
      index: Pick<Entry, 'id' | 'revision'>[]; next: string | null
    }
    if (next !== null && (!next || next <= after)) throw new Error('cursor')
    after = next ?? ''
    const missing = new Set(index.filter(row => local[row.id]?.revision !== row.revision).map(row => row.id))
    while (missing.size) {
      const { pages } = await get('ids=' + Array.from(missing).slice(0,20).join(',')) as { pages: Entry[] }
      if (!pages.length || pages.some(row => !missing.delete(row.id))) throw new Error('incomplete')
      changes.push(...pages)
    }
  } while (after)
  return changes
}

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
  const generation = useRef(0)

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
    setStatus('')
    const additions = legacy.filter(note => !cached[note.id])
    for (const note of additions) cached[note.id] = { id: note.id, revision: 0, data: note, pending: Boolean(account), imported: true }
    commit(cached)
    setLoaded(true)
    return () => { generation.current++; syncing.current = false; clearTimeout(timer.current) }
  }, [ready, key])

  useEffect(() => {
    if (!loaded || !legacy.some(note => !current.current[note.id])) return
    const next = { ...current.current }
    for (const data of legacy) if (!next[data.id]) next[data.id] = { id: data.id, revision: 0, data, pending: Boolean(account), imported: true }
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

  function reconcile(next: Snapshot, remote: Entry) {
    const local = next[remote.id]
    next[remote.id] = remote
    if (local?.pending && !local.imported && content(local.data) !== content(remote.data)) {
      const id = crypto.randomUUID()
      const data = { ...local.data, id, title: (local.data.title.trim() || 'Sem título').slice(0, 97) + ' · cópia de recuperação',
        parent: undefined, trashed: local.data.trashed ? id : undefined,
        updated: Date.now() }
      next[id] = { id, data, revision: 0, pending: true }
      return true
    }
    return false
  }

  run.current = async () => {
    if (!ready || !loaded || !account || syncing.current || !navigator.onLine) return
    syncing.current = true
    const session = generation.current
    try {
      const pages = await readChanges(current.current)
      if (session !== generation.current) return
      let recovered = false
      if (pages.length) {
        const next = { ...current.current }
        for (const remote of pages) recovered = reconcile(next, remote) || recovered
        commit(next)
      }
      if (!writable) { setStatus('Edições salvas neste aparelho'); return }
      const blocked = new Set<Entry>()
      const warnings: string[] = []
      const pending = Object.values(current.current).filter(entry => entry.pending)
      for (const item of pending) {
        const entry = current.current[item.id]
        if (!entry?.pending) continue
        const title = '“' + (entry.data.title.trim() || 'Sem título') + '”'
        try {
          const body = JSON.stringify({ action: 'save', id: entry.id, revision: entry.revision, note: entry.data })
          const size = new Blob([body]).size
          if (size > 3_000_000) throw new Error('413')
          const write = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(12_000), body })
          if (session !== generation.current) return
          if (!write.ok && write.status !== 409) throw new Error(String(write.status))
          const result = await write.json()
          if (session !== generation.current) return
          const latest = current.current[entry.id]
          if (write.status === 409 && result.remote) {
            const next = { ...current.current }
            recovered = reconcile(next, result.remote) || recovered
            commit(next)
            continue
          }
          if (!write.ok || !Number.isSafeInteger(result.revision)) throw new Error('save')
          commit({ ...current.current, [entry.id]: {
            ...latest, revision: result.revision, pending: latest.data !== entry.data,
          } })
          if (size > 2_700_000) warnings.push(title + ' está perto do limite de 3 MB.')
        } catch (error) {
          if (session !== generation.current) return
          blocked.add(entry)
          warnings.push(title + (error instanceof Error && error.message === '413'
            ? ' excede o limite da nuvem. Exporte uma cópia em Ações da página e divida o conteúdo.'
            : ' aguarda nova tentativa.'))
        }
      }
      const remaining = Object.values(current.current).filter(entry => entry.pending)
      if (remaining.some(entry => !blocked.has(entry))) queue()
      if (recovered) warnings.push('Uma edição deste aparelho foi guardada como cópia de recuperação.')
      setStatus([remaining.length ? 'Sincronização pendente.' : 'Sincronizado com sua conta', ...warnings].join(' '))
    } catch {
      if (session === generation.current) setStatus('Sincronização pendente. Vamos tentar novamente.')
    } finally { if (session === generation.current) syncing.current = false }
  }

  useEffect(() => {
    if (!loaded || !ready || !account) return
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
  }, [loaded, account, writable, key, ready])

  return {
    notes: loaded ? Object.values(snapshot).map(entry => entry.data) : legacy,
    update, failed, status: failed ? 'Falha ao salvar neste aparelho. Exporte uma cópia em Ações da página. ' + status : account ? status || 'Conferindo páginas na nuvem…' : 'Salvo neste aparelho',
    cloudIds: new Set(Object.values(snapshot).filter(entry => entry.revision > 0 && !entry.pending).map(entry => entry.id)),
  }
}
