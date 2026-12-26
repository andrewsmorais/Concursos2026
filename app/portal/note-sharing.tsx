import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { NoteComment, SharedRole, StudyNote } from '../../lib/note-pages'
import { noteName, pageLabel } from '../../lib/note-pages'
import { noteInvite, noteInviteDestination } from '../../lib/note-invite'
import { NotebookText } from './notebook'
import NoteSketch from './note-sketch'
import styles from './notes.module.css'

type Grant = { email: string; permission: SharedRole }
type Shared = { owner: string; id: string; title: string; role: SharedRole }
type Page = { role: SharedRole | 'owner'; note: StudyNote; comments: NoteComment[] }
const api = '/api/study/notes'
const pageQuery = (owner: string, id: string) => '?owner=' + encodeURIComponent(owner) + '&page=' + encodeURIComponent(id)
const urlFor = (owner: string, id?: string) => noteInviteDestination(id ? owner + '.' + id : 'caderno')
const label = (role: SharedRole) => role === 'comment' ? 'Comentar' : 'Visualizar'
async function request(path: string, body?: object) {
  return fetch(api + path, {
    cache: 'no-store', method: body ? 'POST' : 'GET', signal: AbortSignal.timeout(10_000),
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body && JSON.stringify(body),
  })
}

function Comments({ page, owner, id, quote, setQuote, refresh }: {
  page: Page; owner: string; id: string; quote: string; setQuote: (quote: string) => void; refresh: () => void
}) {
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  return <div className={styles.sharing}>
    <h3>Comentários</h3>
    {!page.comments.length && <p>Nenhum comentário nesta página.</p>}
    {page.comments.length > 0 && <ol>{page.comments.map(comment => <li key={comment.id}>
      <strong>{comment.author}</strong> · <time dateTime={comment.created_at}>{new Date(comment.created_at).toLocaleString('pt-BR')}</time>
      {comment.quote && <blockquote>{comment.quote}</blockquote>}
      <p>{comment.text}</p>
    </li>)}</ol>}
    {page.role !== 'view' && <form onSubmit={async event => {
      event.preventDefault()
      if (!text.trim() || busy) return
      setBusy(true)
      try {
        const response = await request('', { action: 'comment', id, owner, text, quote: quote || undefined })
        if (!response.ok) throw Error()
        setText(''); setQuote(''); setMessage('Comentário salvo.'); refresh()
      } catch { setMessage('Não foi possível salvar o comentário.'); refresh() }
      finally { setBusy(false) }
    }}>
      {quote && <><blockquote>{quote}</blockquote><button type="button" onClick={() => setQuote('')}>Comentar sem trecho</button></>}
      <label>Seu comentário<textarea rows={3} maxLength={2000} value={text} required onChange={event => setText(event.target.value)}/></label>
      <button type="submit" disabled={busy || !text.trim()}>Enviar comentário</button>
    </form>}
    {message && <p role="status">{message}</p>}
  </div>
}

function SharedDocument({ owner, id, title, commentsOnly = false, onBack }: {
  owner: string; id: string; title?: string; commentsOnly?: boolean; onBack?: () => void
}) {
  const [page, setPage] = useState<Page>()
  const [status, setStatus] = useState('Carregando página…')
  const [quote, setQuote] = useState('')
  const content = useRef<HTMLDivElement>(null)
  const load = useRef<() => void>(() => {})
  useEffect(() => {
    let active = true
    async function refresh() {
      try {
        const response = await request(pageQuery(owner, id))
        if (!active) return
        if (!response.ok) {
          setPage(undefined)
          setStatus(response.status === 404 ? 'Esta página está indisponível para sua conta.' : 'Não foi possível carregar a página.')
          return
        }
        setPage(await response.json())
        setStatus('')
      } catch { if (active) setStatus('Não foi possível atualizar a página.') }
    }
    load.current = () => { void refresh() }
    load.current()
    const interval = window.setInterval(load.current, 20_000)
    window.addEventListener('focus', load.current)
    return () => { active = false; window.clearInterval(interval); window.removeEventListener('focus', load.current) }
  }, [owner, id])
  return <section className={styles.sharing} aria-label={title || 'Página compartilhada'}>
    {onBack && <button type="button" onClick={onBack}>Voltar às compartilhadas</button>}
    {status && <p role="status">{status}</p>}
    {page && <>
      {!commentsOnly && <>
        {page.note.cover && <div className={styles.cover} data-cover={page.note.cover} aria-hidden="true"/>}
        <h2>{noteName(page.note)}</h2>
      </>}
      {page.role !== 'view' && <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => {
        const selection = window.getSelection()
        if (selection?.anchorNode && selection.focusNode && content.current?.contains(selection.anchorNode) && content.current.contains(selection.focusNode))
          setQuote(selection.toString().trim().slice(0, 500))
      }}>Comentar trecho selecionado</button>}
      <div ref={content} className={styles.sharedContent}>
        <NotebookText blocks={page.note.blocks}/>
        {[...(page.note.anchor ? [page.note.anchor] : []), ...(page.note.sources ?? [])].map((source, index) => <details key={index}>
          <summary>{source.book}</summary><blockquote>{source.quote}</blockquote>
          <Link href={`/portal?trilha=${source.scope === 'enem' ? 'enem' : 'concursos'}&secao=apostila&livro=${encodeURIComponent(source.scope)}`}>Abrir apostila no portal</Link>
        </details>)}
      </div>
      {!commentsOnly && page.note.strokes?.length ? <NoteSketch readOnly strokes={page.note.strokes} template={page.note.template ?? 'lined'} onChange={() => {}}/> : null}
      <Comments page={page} owner={owner} id={id} quote={quote} setQuote={setQuote} refresh={() => load.current()}/>
    </>}
  </section>
}

export function SharedNotes({ account }: { account?: string }) {
  const [pages, setPages] = useState<Shared[]>([])
  const [message, setMessage] = useState('Buscando convites…')
  const [selected, setSelected] = useState<Shared>()
  const [invite, setInvite] = useState('caderno')
  useEffect(() => {
    setInvite(noteInvite(new URL(location.href).searchParams.get('pagina')) ?? 'caderno')
    if (!account) return
    let active = true
    const link = new URL(location.href).searchParams.get('pagina')?.split('.')
    if (link?.length === 2 && link.every(value => /^[a-f\d-]{36}$/i.test(value)))
      setSelected({ owner: link[0], id: link[1], title: '', role: 'view' })
    async function refresh() {
      try {
        const result = await request('?shared=1')
        if (!result.ok) throw Error()
        const { shared } = await result.json()
        if (active) { setPages(shared); setMessage(shared.length ? '' : 'Nenhuma página compartilhada com sua conta.') }
      } catch { if (active) setMessage('Não foi possível consultar as páginas compartilhadas.') }
    }
    void refresh()
    window.addEventListener('focus', refresh)
    return () => { active = false; window.removeEventListener('focus', refresh) }
  }, [account])
  if (!account) return <p>Entre com o e-mail convidado para ver as páginas. <Link href={`/entrar?convite=${invite}`}>Entrar na conta</Link></p>
  if (selected) return <SharedDocument key={selected.owner + selected.id} owner={selected.owner} id={selected.id}
    title={selected.title} onBack={() => {
      setSelected(undefined)
      const url = new URL(location.href); url.searchParams.delete('pagina'); window.history.replaceState(null, '', url)
    }}/>
  return <div className={styles.sharing}>
    <h3>Compartilhadas comigo</h3>{message && <p role="status">{message}</p>}
    <ul>{pages.map(page => <li key={page.owner + page.id}><button type="button" onClick={() => setSelected(page)}>
      {noteName(page)} · {label(page.role)}
    </button></li>)}</ul>
  </div>
}

export default function NoteSharing({ mode, note, account, ready, pages }: {
  mode: 'share' | 'comments'; note: StudyNote; account?: string; ready: boolean; pages: StudyNote[]
}) {
  const [grants, setGrants] = useState<Grant[]>([])
  const [email, setEmail] = useState('')
  const [permission, setPermission] = useState<SharedRole>('view')
  const [intent, setIntent] = useState<'page' | 'group'>('page')
  const [chosen, setChosen] = useState<string[]>([note.id])
  const [message, setMessage] = useState('')
  const [invited, setInvited] = useState<{ email: string; target?: string }>()
  const [busy, setBusy] = useState(false)
  async function readGrants() {
    try {
      const response = await request('?manage=' + encodeURIComponent(note.id))
      if (!response.ok) throw Error()
      setGrants((await response.json()).grants)
    } catch { setMessage('Não foi possível consultar as permissões.') }
  }
  useEffect(() => { if (mode === 'share' && account && ready) void readGrants() }, [mode, note.id, account, ready])
  if (!account) return <p>Entre com sua conta para compartilhar páginas e comentar. <Link href="/entrar">Entrar</Link></p>
  if (!ready) return <p role="status">Aguarde a página ser sincronizada para continuar.</p>
  if (mode === 'comments') return <SharedDocument owner={account} id={note.id} commentsOnly />
  const link = invited ? new URL(urlFor(account, invited.target), window.location.origin).href : ''
  return <div className={styles.sharing}>
    <h3>Compartilhar</h3>
    <form onSubmit={async event => {
      event.preventDefault()
      const ids = intent === 'page' ? [note.id] : chosen
      if (!ids.length || busy) return
      setBusy(true); setInvited(undefined)
      try {
        const response = await request('', { action: 'grant', ids, email: email.trim(), permission })
        if (!response.ok) throw Error(String(response.status))
        setInvited({ email: email.trim(), target: ids.length === 1 ? ids[0] : undefined })
        setMessage('Acesso concedido. Envie o convite para a pessoa.')
        void readGrants()
      } catch (error) {
        setMessage(error instanceof Error && error.message === '404' ? 'Sincronize todas as páginas escolhidas antes de compartilhar.' : 'Não foi possível conceder acesso.')
      } finally { setBusy(false) }
    }}>
      <label>O que compartilhar<select value={intent} onChange={event => setIntent(event.target.value as typeof intent)}>
        <option value="page">Esta página</option><option value="group">Selecionar páginas do caderno</option>
      </select></label>
      {intent === 'group' && <fieldset><legend>Páginas que terão acesso liberado</legend>
        {pages.map(page => <label key={page.id}><input type="checkbox" checked={chosen.includes(page.id)} onChange={() =>
          setChosen(current => current.includes(page.id) ? current.filter(id => id !== page.id) : [...current, page.id])}/>
          {pageLabel(pages, page)}</label>)}
      </fieldset>}
      <label>E-mail do convidado<input type="email" maxLength={254} required value={email} onChange={event => setEmail(event.target.value)}/></label>
      <label>Permissão<select value={permission} onChange={event => setPermission(event.target.value as SharedRole)}>
        <option value="view">Visualizar</option><option value="comment">Comentar</option>
      </select></label>
      <button type="submit" disabled={busy || intent === 'group' && !chosen.length}>Conceder acesso</button>
    </form>
    {invited && <div>
      <a href={`mailto:${encodeURIComponent(invited.email)}?subject=${encodeURIComponent('Convite para Notas da Trilha da Prova')}&body=${encodeURIComponent('Entre com este e-mail para acessar: ' + link)}`}>Abrir convite no e-mail</a>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(link); setMessage('Link copiado.') } catch { setMessage('Selecione e copie o link exibido.') }
      }}>Copiar link do convite</button>
      <input aria-label="Link do convite" value={link} readOnly onFocus={event => event.target.select()}/>
    </div>}
    {message && <p role="status">{message}</p>}
    <h4>Acesso a esta página</h4>
    {grants.length ? <ul>{grants.map(grant => <li key={grant.email}>{grant.email} · {label(grant.permission)}
      <button type="button" onClick={async () => {
        try {
          const result = await request('', { action: 'revoke', ids: [note.id], email: grant.email })
          if (!result.ok) throw Error()
          setInvited(undefined); setMessage('Acesso revogado.'); void readGrants()
        } catch { setMessage('Não foi possível revogar o acesso.') }
      }}>Revogar</button>
    </li>)}</ul> : <p>Nenhum convidado tem acesso a esta página.</p>}
  </div>
}
