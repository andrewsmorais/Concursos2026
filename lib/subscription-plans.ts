export const subscriptionPlans = {
  mensal: { name: 'Plano mensal', price: 'R$ 27,90', value: 27.90, cycle: 'MONTHLY', months: 1, period: 'mês' },
  anual: { name: 'Plano anual', price: 'R$ 137,90', value: 137.90, cycle: 'YEARLY', months: 12, period: 'ano' },
} as const

export type SubscriptionPlan = keyof typeof subscriptionPlans
export const legacySubscription = { value: 37.90, cycle: 'MONTHLY', months: 1 } as const
export const trialDays = 7

export function subscriptionPlan(value: unknown): SubscriptionPlan {
  return value === 'anual' ? 'anual' : 'mensal'
}

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const yearOfMonthlyPayments = Math.round(subscriptionPlans.mensal.value * 100) * 12
const annualCost = Math.round(subscriptionPlans.anual.value * 100)
export const annualReference = currency.format(yearOfMonthlyPayments / 100)
export const annualSavings = currency.format((yearOfMonthlyPayments - annualCost) / 100)
export const annualDiscount = Math.floor(100 * (yearOfMonthlyPayments - annualCost) / yearOfMonthlyPayments)
