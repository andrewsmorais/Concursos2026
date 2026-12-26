import { legacySubscription } from './subscription-plans'
import type { SubscriptionPlan } from './subscription-plans'

export type Membership = {
  status: 'trial' | 'expired' | 'pending' | 'paid' | 'overdue' | 'cancelled' | 'unavailable'
  trialDays: number
  trialEnd?: string
  paidUntil?: string
  active: boolean
  available: boolean
  plan?: SubscriptionPlan
}

export const labels = {
  trial: 'Teste gratuito', expired: 'Teste encerrado', pending: 'Aguardando pagamento',
  paid: 'Assinatura ativa', overdue: 'Pagamento pendente', cancelled: 'Renovação cancelada',
  unavailable: 'Assinatura indisponível no momento',
}

export type Payment = { value: number; status: string; subscription?: string; dueDate: string; deleted?: boolean }

export function paidThrough(payments: Payment[], subscriptionId: string, plan: { value: number; months: number } = legacySubscription) {
  // Use the charge's month, never the webhook arrival date. Clamp end-of-month dates.
  const dates = payments.filter(p => !p.deleted && p.subscription === subscriptionId &&
    p.value === plan.value && ['CONFIRMED', 'RECEIVED'].includes(p.status))
    .map(p => p.dueDate).filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date)).sort()
  const last = dates.at(-1)
  if (!last) return null
  const [y, m, d] = last.split('-').map(Number)
  const month = m - 1 + plan.months
  const days = new Date(Date.UTC(y, month + 1, 0)).getUTCDate()
  return new Date(Date.UTC(y, month, Math.min(d, days))).toISOString().slice(0, 10)
}
