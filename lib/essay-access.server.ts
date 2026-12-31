import 'server-only'
import { currentAccount } from './auth-session'
import { isOwner } from './admin.server'
import { membership } from './billing.server'
import { privateDb } from './data.server'

// The same cost ceiling protects both image recognition and text feedback.
export async function reserveEssayRequest(ownerOnly: boolean) {
  const account = await currentAccount()
  if (!account) return Response.json({ error: 'Entre para pedir uma revisão.' }, { status: 401 })
  if ((ownerOnly || !(await membership(account)).active) && !await isOwner()) {
    return Response.json({ error: 'A revisão não está habilitada para esta conta.' }, { status: 403 })
  }
  try {
    const { data } = await privateDb().rpc('reserve_study_essay', { account })
      .abortSignal(AbortSignal.timeout(4000)).throwOnError()
    if (data !== true) return Response.json({ error: 'Limite diário de solicitações atingido. Tente novamente amanhã.' }, { status: 429 })
  } catch {
    return Response.json({ error: 'A revisão está temporariamente indisponível. Tente novamente mais tarde.' }, { status: 503 })
  }
}
