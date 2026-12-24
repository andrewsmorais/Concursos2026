import { isDeepStrictEqual } from 'node:util'
import { currentAccount } from '../../../../lib/auth-session'
import { membership } from '../../../../lib/billing.server'
import { privateDb } from '../../../../lib/data.server'
import { topics } from '../../../../lib/study'

const json = (value: object, status = 200) => Response.json(value, {
  status, headers: { 'Cache-Control': 'private, no-store' },
})
const object = (data: unknown) => !!data && typeof data === 'object' && !Array.isArray(data)
function valid(data: Record<string, unknown>) {
  if (!object(data) || (data.track !== undefined && data.track !== 'enem' && data.track !== 'concursos')) return false
  if (!['drafts','customEssayThemes','studyLog','attempts','plans','profiles','syllabi'].every(k => object(data[k]))) return false
  if (!Array.isArray(data.history) || !Array.isArray(data.essays) || !Array.isArray(data.followedContests)) return false
  return [...data.history, ...Object.values(data.attempts as object)].every(item => item &&
    ['enem','concursos'].includes(item.track) && Object.hasOwn(topics, item.topic) && object(item.answers) &&
    Number.isInteger(item.count) && item.count > 0 && item.count <= 180 &&
    (item.count <= 30 || Array.isArray(item.ids) && item.ids.length === item.count &&
      item.ids.every((id: unknown) => typeof id === 'string' && id.length <= 100) &&
      new Set(item.ids).size === item.count))
}

export async function GET(request: Request) {
  const userId = await currentAccount()
  if (!userId || userId !== request.headers.get('x-study-account')) return json({}, 401)
  const { data, error } = await privateDb().from('study_state').select('revision,data').eq('user_id', userId).maybeSingle()
  if (error) return json({}, 503)
  return json(data ?? { revision: 0 })
}

export async function PUT(request: Request) {
  const userId = await currentAccount()
  if (!userId || userId !== request.headers.get('x-study-account')) return json({}, 401)
  if (request.headers.get('sec-fetch-site') === 'cross-site' || !request.headers.get('content-type')?.startsWith('application/json')) return json({}, 403)
  const limit = 3_500_000
  if (Number(request.headers.get('content-length')) > limit) return json({}, 413)
  const body = await request.arrayBuffer()
  if (body.byteLength > limit) return json({}, 413)
  let value
  try { value = JSON.parse(new TextDecoder().decode(body)) } catch { return json({}, 400) }
  if (!Number.isSafeInteger(value?.revision) || value.revision < 0 || !valid(value.data)) return json({}, 400)
  const access = await membership(userId)
  if (access.status === 'unavailable') return json({}, 503)
  const db = privateDb()
  if (!access.active) {
    // Retain account privacy controls after the trial without enabling study edits.
    const { data: existing, error } = await db.from('study_state').select('revision,data').eq('user_id', userId).maybeSingle()
    if (error) return json({}, 503)
    if (existing && existing.revision !== value.revision) return json({}, 409)
    const baseline = existing?.data ?? { drafts: {}, customEssayThemes: {}, studyLog: {}, history: [], essays: [],
      attempts: {}, plans: {}, profiles: {}, syllabi: {}, followedContests: [] }
    const permitted = { ...baseline, track: value.data.track, personalProfile: value.data.personalProfile }
    if (!isDeepStrictEqual(JSON.parse(JSON.stringify(permitted)), value.data)) return json({}, 402)
  }
  const change = { data: value.data, revision: value.revision + 1, updated_at: new Date().toISOString() }
  const result = value.revision === 0
    ? await db.from('study_state').insert({ ...change, user_id: userId }).select('revision').maybeSingle()
    : await db.from('study_state').update(change).eq('user_id', userId).eq('revision', value.revision).select('revision').maybeSingle()
  if (result.error && result.error.code !== '23505') return json({}, 503)
  if (!result.data) return json({}, 409)
  return json(result.data)
}
