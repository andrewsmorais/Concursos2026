import 'server-only'
import { chargeSnapshot, type ProviderPayment } from './metrics'
import { privateDb } from './data.server'
import { siteOrigin, plan } from './public-site'
import { studyDate } from './study-plan'
import { paidThrough, type Membership } from './subscription'
import { legacySubscription, subscriptionPlans, type SubscriptionPlan } from './subscription-plans'

type Order = {
  id: string; user_id: string; checkout_id?: string; subscription_id?: string
  paid_until?: string; state: 'active' | 'cancelled' | 'expired' | 'pending'; expires_at: string
  plan_code?: SubscriptionPlan
}
type Webhook = {
  id: string; event: string
  payment?: { id?:string; checkoutSession?: string; subscription?: string; externalReference?: string }
  checkout?: { id?: string }
  subscription?: { id?: string; externalReference?: string }
}

const environment = process.env.ASAAS_ENVIRONMENT ?? 'sandbox'
export const productionBilling = environment === 'production'
const configured = () => Boolean(
  (productionBilling && process.env.VERCEL_ENV === 'production' && process.env.ASAAS_API_KEY?.startsWith('$aact_prod_') ||
    environment === 'sandbox' && process.env.ASAAS_API_KEY?.startsWith('$aact_hml')) &&
  process.env.ASAAS_WEBHOOK_TOKEN?.trim(),
)
const apiOrigin = productionBilling ? 'https://api.asaas.com' : 'https://api-sandbox.asaas.com'
const checkoutUrl = (id: string) => (productionBilling ? 'https://asaas.com' : 'https://sandbox.asaas.com') +
  '/checkoutSession/show?id=' + encodeURIComponent(id)
const day = 86400000
async function asaas<T>(path: string, method = 'GET', payload?: object): Promise<T> {
  if (!configured()) throw new Error('Asaas unavailable')
  const response = await fetch(apiOrigin + '/v3/' + path, {
    method, cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(12000),
    headers: { access_token: process.env.ASAAS_API_KEY!, 'Content-Type': 'application/json', 'User-Agent': 'TrilhaDaProva/1.0' },
    body: payload && JSON.stringify(payload),
  })
  if (!response.ok) throw new Error('Asaas ' + response.status)
  return response.json()
}

async function lastOrder(userId: string): Promise<Order | null> {
  const { data } = await privateDb().from('study_checkouts').select('*').eq('user_id', userId).eq('asaas_environment', environment)
    .order('created_at', { ascending: false }).limit(1).maybeSingle().throwOnError()
  return data
}

export async function membership(userId: string, begin = false): Promise<Membership> {
  try {
    const db = privateDb()
    if (begin) {
      await db.from('study_memberships').upsert({ user_id: userId }, { onConflict: 'user_id', ignoreDuplicates: true }).throwOnError()
    }
    const [{ data }, order] = await Promise.all([
      db.from('study_memberships').select('trial_started_at').eq('user_id', userId).single().throwOnError(),
      lastOrder(userId),
    ])
    const end = Date.parse(data!.trial_started_at) + plan.trialDays * day
    const trialDays = Math.max(0, Math.ceil((end - Date.now()) / day))
    const paid = !!order?.paid_until && order.paid_until > studyDate()
    const status = trialDays ? 'trial' : order?.state === 'cancelled' ? 'cancelled'
      : paid ? 'paid' : order?.state === 'active' ? 'overdue'
      : order?.state === 'pending' && Date.parse(order.expires_at) > Date.now() ? 'pending' : 'expired'
    return { status, trialEnd: new Date(end).toISOString(), trialDays, paidUntil: order?.paid_until,
      active: paid || trialDays > 0, available: configured(), plan: order?.plan_code }
  } catch { return { status: 'unavailable', trialDays: 0, active: false, available: false } }
}

async function getPayments(filter: string) {
  const all: ProviderPayment[] = []
  for (;;) {
    const batch = await asaas<{data: ProviderPayment[]; hasMore: boolean}>('payments?' + filter + '&limit=100&offset=' + all.length)
    all.push(...batch.data)
    if (!batch.hasMore || !batch.data.length) return all
  }
}

// Never grant access from a redirect or from the content of a notification.
// Reload the provider's ledger on every event, including refunds and late retries.
async function reconcile(order: Order, event?: Webhook) {
  if (!order.checkout_id) throw new Error('Checkout pending')
  const db = privateDb()
  const selected = order.plan_code ? subscriptionPlans[order.plan_code] : legacySubscription
  const subscription = order.subscription_id ?? (await getPayments('checkoutSession=' + encodeURIComponent(order.checkout_id)))
    .find(payment => payment.subscription && payment.value === selected.value)?.subscription
  if (!subscription) {
    if (order.state === 'pending' && Date.parse(order.expires_at) < Date.now()) {
      await db.from('study_checkouts').update({ state: 'expired' }).eq('id', order.id).eq('state', 'pending').throwOnError()
    }
    return
  }
  const sub = encodeURIComponent(subscription)
  const [payments, details] = await Promise.all([
    getPayments('subscription=' + sub),
    asaas<{ status: string; deleted?: boolean; cycle: string; value: number }>('subscriptions/' + sub),
  ])
  if (details.cycle !== selected.cycle || details.value !== selected.value) throw new Error('Unexpected plan')
  const cancelled = order.state === 'cancelled' || details.deleted || details.status === 'INACTIVE'
  await db.from('study_checkouts').update({
    paid_until: paidThrough(payments, subscription, selected), subscription_id: subscription, state: cancelled ? 'cancelled' : 'active',
  }).eq('id', order.id).eq('state', order.state).throwOnError()
  // Listing by subscription can omit a removed payment. Check its provider record.
  const id = event?.payment?.id
  if (event?.event === 'PAYMENT_DELETED' && id && !payments.some(p=>p.id===id)) {
    const removed = await asaas<ProviderPayment>('payments/'+encodeURIComponent(id))
    if (removed.subscription===subscription && removed.deleted) payments.push(removed)
  }
  for (const payment of payments) {
    if (!payment.id || payment.subscription!==subscription || payment.refunds?.length ||
      !['REFUNDED','PARTIALLY_REFUNDED'].includes(payment.status)) continue
    const history = await asaas<{data:ProviderPayment['refunds']}>('payments/'+encodeURIComponent(payment.id)+'/refunds')
    if (!Array.isArray(history.data)) throw Error('Missing refund details')
    payment.refunds=history.data
  }
  // One row per charge even if Asaas delivers several events for a payment.
  const charges = payments.filter((p): p is ProviderPayment & { id: string } =>
    p.subscription === subscription && typeof p.id === 'string')
  if (charges.length) {
    const { data } = await db.from('study_charges').select('payment_id,cancelled_on').eq('order_id', order.id).throwOnError()
    const previously = new Map(data?.map(p=>[p.payment_id,p.cancelled_on]))
    await db.from('study_charges').upsert(charges.map(p=>
      chargeSnapshot(p, order.id, studyDate(), previously.get(p.id))),{onConflict:'payment_id'}).throwOnError()
  }
}

export async function refreshBilling(userId: string) {
  const order = await lastOrder(userId)
  if (order?.checkout_id && order.state !== 'expired') await reconcile(order)
}

export async function openCheckout(userId: string, code: SubscriptionPlan) {
  await refreshBilling(userId)
  const access = await membership(userId)
  if (!access.available || access.active || access.status === 'overdue') throw new Error('Not eligible')
  const db = privateDb()
  const selected = subscriptionPlans[code]
  const old = await lastOrder(userId)
  if (old?.state === 'pending') {
    if (old.checkout_id && old.plan_code === code && Date.parse(old.expires_at) > Date.now()) return checkoutUrl(old.checkout_id)
    if (Date.parse(old.expires_at) > Date.now()) throw new Error('Checkout in progress')
    await db.from('study_checkouts').update({ state: 'expired' }).eq('id', old.id).eq('state','pending').throwOnError()
  }
  // A partial unique index prevents two simultaneous submissions.
  const id = crypto.randomUUID()
  await db.from('study_checkouts').insert({ id, user_id: userId, plan_code: code, asaas_environment: environment }).throwOnError()
  const home = siteOrigin + '/assinar'
  const checkout = await asaas<{id: string}>('checkouts', 'POST', {
    billingTypes: ['CREDIT_CARD'], chargeTypes: ['RECURRENT'], minutesToExpire: 60, externalReference: id,
    callback: { successUrl: home + '?status=retorno', cancelUrl: home + '?status=cancelado', expiredUrl: home + '?status=expirado' },
    items: [{ name: 'Trilha da Prova', description: selected.name, quantity: 1, value: selected.value }],
    subscription: { cycle: selected.cycle, nextDueDate: studyDate() },
  })
  if (!checkout.id) throw new Error('Invalid checkout')
  await db.from('study_checkouts').update({ checkout_id: checkout.id }).eq('id', id).throwOnError()
  return checkoutUrl(checkout.id)
}

export async function cancelRenewal(userId: string) {
  const order = await lastOrder(userId)
  if (!order?.subscription_id || order.state !== 'active') return
  await asaas('subscriptions/' + encodeURIComponent(order.subscription_id), 'DELETE')
  await privateDb().from('study_checkouts').update({ state: 'cancelled' }).eq('id', order.id).throwOnError()
}

export async function billingEvent(body: Webhook) {
  if (!configured()) throw new Error('Asaas unavailable')
  const db = privateDb()
  const { data: seen } = await db.from('study_payment_events').select('event_id').eq('event_id', body.id).maybeSingle().throwOnError()
  if (seen) return
  const checkout = body.payment?.checkoutSession || body.checkout?.id
  const subscription = body.payment?.subscription || body.subscription?.id
  const reference = body.payment?.externalReference || body.subscription?.externalReference
  let order: Order | undefined
  for (const [key, value] of [['checkout_id', checkout], ['subscription_id', subscription], ['id', reference]] as const) {
    if (typeof value !== 'string' || !value || (key === 'id' && !/^[a-f0-9-]{36}$/i.test(value))) continue
    const { data } = await db.from('study_checkouts').select('*').eq(key, value).eq('asaas_environment', environment).maybeSingle().throwOnError()
    if (data) { order = data; break }
  }
  if (!order) return
  await reconcile(order,body)
  await db.from('study_payment_events').upsert({ order_id: order.id, event_id: body.id, event_name: body.event },
    { onConflict: 'event_id', ignoreDuplicates: true }).throwOnError()
}
