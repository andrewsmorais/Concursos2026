import { currentAccount } from '../../../../lib/auth-session'
import { privateDb } from '../../../../lib/data.server'
import { membership } from '../../../../lib/billing.server'
import type { SharedRole, StudyNote } from '../../../../lib/note-pages'

const headers = { 'Cache-Control': 'private, no-store' }
const json = (body: object, status = 200) => Response.json(body, { status, headers })
const uuid = (value: unknown): value is string =>
  typeof value === 'string' && /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(value)
const emailAddress = (value: unknown) => typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
const db = privateDb

function validNote(note: StudyNote, id: string): boolean {
  return note?.id === id && typeof note.title === 'string' && note.title.length <= 180 &&
    Number.isSafeInteger(note.updated) && (!note.parent || uuid(note.parent) && note.parent !== id) &&
    (!note.trashed || uuid(note.trashed)) && Array.isArray(note.blocks) && note.blocks.length > 0 &&
    note.blocks.every(block => block && typeof block.id === 'string' && typeof block.text === 'string' &&
      ['p','h1','h2','h3'].includes(block.kind))
}

async function verifiedEmail(user: string) {
  const result = await db().auth.admin.getUserById(user)
  const account = result.data.user
  return account?.email_confirmed_at ? account.email?.toLowerCase() : undefined
}

async function allowed(user: string, owner: string, id: string): Promise<'owner' | SharedRole | undefined> {
  if (user === owner) return 'owner'
  const email = await verifiedEmail(user)
  if (!email) return undefined
  const { data } = await db().from('note_access').select('permission')
    .eq('owner_id', owner).eq('page_id', id).eq('email', email).maybeSingle()
  return data?.permission
}

const pages = () => db().from('note_pages')
const grants = () => db().from('note_access')

export async function GET(request: Request) {
  const user = await currentAccount()
  if (!user) return json({}, 401)
  const query = new URL(request.url).searchParams
  const id = query.get('page')
  const owner = query.get('owner')
  const manage = query.get('manage')
  if ((id !== null || owner !== null) && (!uuid(id) || !uuid(owner))) return json({}, 400)
  if (manage !== null && !uuid(manage)) return json({}, 400)
  if (uuid(manage)) {
    const { data, error } = await grants().select('email, permission').eq('owner_id', user).eq('page_id', manage).order('email')
    return error ? json({}, 503) : json({ grants: data })
  }
  if (query.has('shared')) {
    const email = await verifiedEmail(user)
    if (!email) return json({ shared: [] })
    const shared = []
    for (let offset = 0; ; offset += 200) {
      const { data, error } = await grants().select('owner_id,page_id,permission,note_pages!inner(title:data->>title,trashed:data->>trashed)')
        .eq('email', email).order('owner_id').order('page_id').range(offset, offset + 199)
      if (error) return json({}, 503)
      for (const row of data) {
        const page = row.note_pages as unknown as Pick<StudyNote, 'title' | 'trashed'>
        if (!page.trashed) shared.push({ owner: row.owner_id, id: row.page_id, title: page.title, role: row.permission })
      }
      if (data.length < 200) return json({ shared })
    }
  }
  if (uuid(id) && uuid(owner)) {
    const role = await allowed(user, owner, id)
    if (!role) return json({}, 404)
    const { data: row, error } = await pages().select('data').eq('owner_id', owner).eq('id', id).maybeSingle()
    if (error) return json({}, 503)
    if (!row || row.data.trashed) return json({}, 404)
    const { data: activity, error: commentError } = await db().from('note_comments')
      .select('id,author_id,text,quote,created_at').eq('owner_id', owner).eq('page_id', id).order('created_at').limit(400)
    if (commentError) return json({}, 503)
    // Revoked guests cannot get a fresh copy even if access changed while content was loading.
    if (role !== 'owner' && !await allowed(user, owner, id)) return json({}, 404)
    const note = row.data as StudyNote
    return json({ role, note: {
      id: note.id, title: note.title, blocks: note.blocks, template: note.template,
      strokes: note.strokes, icon: note.icon, cover: note.cover, anchor: note.anchor,
      sources: note.sources, explanation: note.explanation, updated: note.updated,
    }, comments: activity.map(({ author_id, ...comment }) => ({
      ...comment, author: author_id === user ? 'Você' : author_id === owner ? 'Dono da página' : 'Convidado',
    })) })
  }
  // Revision polling stays small even for notebooks containing large drawings.
  if (query.has('index')) {
    const after = query.get('after')
    if (after !== null && !uuid(after)) return json({}, 400)
    const lookup = pages().select('id,revision').eq('owner_id', user).order('id').limit(200)
    const { data, error } = await (after ? lookup.gt('id', after) : lookup)
    return error ? json({}, 503) : json({ index: data, next: data.length === 200 ? data[199].id : null })
  }
  const ids = query.get('ids')?.split(',')
  if (ids && (!ids.every(uuid) || ids.length > 20)) return json({}, 400)
  const lookup = pages().select('id,revision,data').eq('owner_id', user).order('id')
  // Support existing open tabs until they reload the updated client.
  if (!ids) {
    const { data, error } = await lookup.limit(501)
    if (error) return json({}, 503)
    return data.length > 500 ? json({ reload: true }, 409) : json({ pages: data })
  }
  const { data, error } = await lookup.in('id', ids)
  if (error) return json({}, 503)
  // The client requests any remaining IDs again. Keep responses below the host limit.
  const batch = []
  let bytes = 0
  for (const row of data) {
    bytes += Buffer.byteLength(JSON.stringify(row))
    if (batch.length && bytes > 3_600_000) break
    batch.push(row)
  }
  return json({ pages: batch })
}

async function canChange(user: string) {
  return (await membership(user)).active
}

export async function POST(request: Request) {
  const user = await currentAccount()
  if (!user) return json({}, 401)
  if (request.headers.get('sec-fetch-site') === 'cross-site' || !request.headers.get('content-type')?.startsWith('application/json')) return json({}, 403)
  const limit = 3_000_000
  if (Number(request.headers.get('content-length')) > limit) return json({}, 413)
  const raw = await request.arrayBuffer()
  if (raw.byteLength > limit) return json({}, 413)
  let input
  try { input = JSON.parse(new TextDecoder().decode(raw)) } catch { return json({}, 400) }

  if (input?.action === 'save') {
    const { id, revision, note } = input
    if (!uuid(id) || !Number.isSafeInteger(revision) || revision < 0 || !validNote(note, id)) return json({}, 400)
    if (!await canChange(user)) return json({}, 402)
    const cache = { data: note, revision: revision + 1 }
    const result = revision === 0
      ? await pages().insert({ id, owner_id: user, ...cache }).select('revision').maybeSingle()
      : await pages().update(cache).eq('owner_id', user).eq('id', id).eq('revision', revision).select('revision').maybeSingle()
    if (result.error && result.error.code !== '23505') return json({}, 503)
    if (result.data) return json(result.data)
    const remote = await pages().select('id,revision,data').eq('owner_id', user).eq('id', id).maybeSingle()
    return remote.error ? json({}, 503) : json({ remote: remote.data }, 409)
  }
  if (input?.action === 'grant' || input?.action === 'revoke') {
    const { ids, email, permission } = input
    if (!Array.isArray(ids) || !ids.length || ids.length > 100 || !ids.every(uuid) || !emailAddress(email)) return json({}, 400)
    const recipient = email.toLowerCase()
    const unique = [...new Set<string>(ids)]
    if (input.action === 'revoke') {
      const { error } = await grants().delete().eq('owner_id', user).eq('email', recipient).in('page_id', unique)
      return json({}, error ? 503 : 200)
    }
    if (!await canChange(user)) return json({}, 402)
    if (permission !== 'view' && permission !== 'comment') return json({}, 400)
    const { data: found, error: lookupError } = await pages().select('id,data').eq('owner_id', user).in('id', unique)
    if (lookupError) return json({}, 503)
    if (!found || found.length !== unique.length || found.some(page => page.data.trashed)) return json({}, 404)
    const { error } = await grants().upsert(unique.map(page_id => ({ owner_id: user, page_id, email: recipient, permission })))
    return json({}, error ? 503 : 200)
  }
  if (input?.action === 'comment') {
    const { id, owner, text, quote } = input
    if (!uuid(id) || !uuid(owner) || typeof text !== 'string' || !text.trim() || text.length > 2000 ||
      (quote !== undefined && (typeof quote !== 'string' || quote.length > 500))) return json({}, 400)
    const email = user === owner ? null : await verifiedEmail(user)
    if (!email && user !== owner) return json({}, 404)
    const { data, error } = await db().rpc('add_study_note_comment', {
      p_owner: owner, p_page: id, p_author: user, p_email: email, p_text: text.trim(), p_quote: quote || null,
    })
    return error ? json({}, 503) : json({}, data ? 201 : 404)
  }
  return json({}, 400)
}
