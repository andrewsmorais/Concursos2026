import { isOwner } from '../../lib/admin.server'
import { membership } from '../../lib/billing.server'
import Portal from './portal'
import { availableFeedback, ownerEssayTrial } from '../../lib/feedback.server'
import { currentAccount } from '../../lib/auth-session'

export const metadata = { title: 'Portal do aluno', robots: { index: false, follow: true } }

export default async function PortalPage() {
  const account = await currentAccount()
  const access = account ? await membership(account, true) : undefined
  const owner = Boolean(account && await isOwner())
  const providers = { ...availableFeedback(), ownerEssay: owner && ownerEssayTrial() }
  return <Portal owner={owner} access={access} key={account ?? 'preview'} account={account} providers={providers} />
}
