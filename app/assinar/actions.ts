'use server'

import { redirect } from 'next/navigation'
import { currentAccount } from '../../lib/auth-session'
import { cancelRenewal, openCheckout, refreshBilling } from '../../lib/billing.server'

export async function manageSubscription(data: FormData) {
  const account = await currentAccount()
  if (!account) redirect('/entrar')
  const action = data.get('action')
  let destination = '/assinar'
  try {
    if (action === 'refresh') await refreshBilling(account)
    if (data.get('confirm') === 'on' && account === data.get('account')) {
      if (action === 'checkout') destination = await openCheckout(account)
      if (action === 'cancel') await cancelRenewal(account)
    }
  } catch { destination = '/assinar?status=erro' }
  redirect(destination)
}
