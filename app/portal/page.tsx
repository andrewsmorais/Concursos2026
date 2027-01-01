import { isOwner } from '../../lib/admin.server'
import { membership } from '../../lib/billing.server'
import Portal from './portal'
import { claudeAccess } from '../../lib/claude-essay.server'
import { availableFeedback } from '../../lib/feedback.server'
import { currentAccount } from '../../lib/auth-session'

export const metadata = { title: 'Portal do aluno', robots: { index: false, follow: true } }

export default async function PortalPage() {
  const account = await currentAccount()
  const access = account ? await membership(account, true) : undefined
  const owner = Boolean(account && await isOwner())
  const mode = claudeAccess()
  const claude = mode === 'local' || Boolean(mode && (owner || mode === 'members' && access?.active))
  const providers = { ...availableFeedback(), claude, productionEssay: claude && mode !== 'local' }
  return <Portal owner={owner} access={access} key={account ?? 'preview'} account={account} providers={providers} />
}
