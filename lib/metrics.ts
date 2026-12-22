import type { Payment } from './subscription'

export type ProviderPayment = Payment & {
  id?: string; paymentDate?: string; clientPaymentDate?: string; confirmedDate?: string
  refunds?: { date?: string; value?: number; status?: string }[]
}

const day = (value?: string) => value?.match(/^\d{4}-\d{2}-\d{2}/)?.[0]
export function chargeSnapshot(p: ProviderPayment, order: string, today: string, cancelled?: string | null) {
  const paid = ['CONFIRMED','RECEIVED','REFUNDED','REFUND_REQUESTED','REFUND_IN_PROGRESS','PARTIALLY_REFUNDED','CHARGEBACK_REQUESTED','CHARGEBACK_DISPUTE'].includes(p.status)
  const paidOn = paid ? day(p.clientPaymentDate) ?? day(p.paymentDate) ?? day(p.confirmedDate) : null
  const refunds = (p.refunds ?? []).flatMap(r => r.status === 'DONE' && day(r.date) && r.value && r.value > 0
    ? [{ day: day(r.date), cents: Math.round(r.value * 100) }] : [])
  return {
    payment_id: p.id, order_id: order, plan_name: 'Mensal', status: p.status,
    cents: Math.round(p.value * 100), paid_on: paidOn ?? null,
    cancelled_on: p.deleted && !paidOn ? cancelled ?? today : null, refunds,
  }
}

export function usageCost(input: number | null, output: number | null, prices?: string) {
  if (input == null || output == null || !prices?.trim()) return null
  const rates = prices.split(',').map(x => x.trim() ? Number(x) : NaN)
  if (rates.length !== 2 || !rates.every(n => Number.isFinite(n) && n >= 0)) return null
  return (input * rates[0] + output * rates[1]) / 1_000_000
}

export function reportDates(from: string, to: string, today: string) {
  const valid = (s:string) => /^20\d\d-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().startsWith(s)
  if (valid(from) && valid(to) && from <= to && to <= today && Date.parse(to)-Date.parse(from) <= 365*86400000)
    return { from, to, invalid: false }
  return { from: today.slice(0,7)+'-01', to: today, invalid: Boolean(from||to) }
}

export type Breakdown = { label:string; n:number }
export type Report = {
  members:number; started:number; converted:number; neverPaid:number; paid:number
  groups:Breakdown[]; focus:Breakdown[]
  ai:{ agent:string; provider:string; model:string; calls:number; inputs:number|null; outputs:number|null; cost:number|null; missing:number }[]
  sales:{ day:string; plan:string; cents:number; n:number }[]
  refunds:{ day:string; cents:number }[]
  cancelled:number; orders:number; abandoned:number; cancelledSubscriptions:number; synced:number
}
export function summarize(report:Report) {
  const gross = report.sales.reduce((s,r)=>s+r.cents,0)
  const refunds = report.refunds.reduce((s,r)=>s+r.cents,0)
  const plans = new Map<string,number>()
  const days = new Map<string,number>()
  for (const s of report.sales) {
    plans.set(s.plan,(plans.get(s.plan)??0)+s.n)
    days.set(s.day,(days.get(s.day)??0)+s.cents)
  }
  return { gross, refunds, balance:gross-refunds, days, plans:[...plans].map(([label,n])=>({label,n})),
    count: report.sales.reduce((s,r)=>s+r.n,0),
    conversion: report.started ? 100*report.converted/report.started : null,
    calls: report.ai.reduce((s,r)=>s+r.calls,0),
    cost: report.ai.some(a=>a.missing) ? null : report.ai.reduce((s,r)=>s+(r.cost??0),0) }
}
