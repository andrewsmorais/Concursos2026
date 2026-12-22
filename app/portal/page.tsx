import { isOwner } from '../../lib/admin.server'
import { membership } from '../../lib/billing.server'
import Portal from './portal'
import { availableFeedback } from '../../lib/feedback.server'
import { currentAccount } from '../../lib/auth-session'

export const metadata = { title: 'Portal do aluno', robots: { index: false, follow: true } }

export default async function PortalPage() {
  const account = await currentAccount()
  const access = account ? await membership(account, true) : undefined
  return <Portal owner={Boolean(account && await isOwner())} access={access} key={account ?? 'preview'} account={account} providers={availableFeedback()} />
}
