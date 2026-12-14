const expectedToken = process.env.ASAAS_WEBHOOK_TOKEN

export async function POST(request: Request) {
  if (!expectedToken) {
    return Response.json({ error: 'Webhook is not configured' }, { status: 500 })
  }

  const receivedToken = request.headers.get('asaas-access-token')
  if (!receivedToken || receivedToken !== expectedToken) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const payload = await request.json()

    // Persistence and idempotent payment processing will be added with Supabase.
    // Keep this endpoint fast so Asaas receives HTTP 200 before its timeout.
    console.info('[asaas webhook]', {
      id: payload?.id,
      event: payload?.event,
      paymentId: payload?.payment?.id,
    })

    return Response.json({ received: true })
  } catch {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }
}
