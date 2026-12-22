import { timingSafeEqual } from 'node:crypto'
import { billingEvent } from '../../../../lib/billing.server'

export async function POST(request: Request) {
  const expected = Buffer.from(process.env.ASAAS_WEBHOOK_TOKEN ?? '')
  const received = Buffer.from(request.headers.get('asaas-access-token') ?? '')
  if (!expected.length || received.length !== expected.length || !timingSafeEqual(expected, received)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const body = await request.json().catch(() => null)
  if (typeof body?.id !== 'string' || !body.id || typeof body?.event !== 'string' || !body.event) {
    return Response.json({ error: 'Invalid event' }, { status: 400 })
  }
  try {
    await billingEvent(body)
    return Response.json({ received: true })
  } catch {
    return Response.json({ received: false }, { status: 503 })
  }
}
