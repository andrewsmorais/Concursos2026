import Portal from './portal'
import { availableFeedback } from '../../lib/feedback.server'

export const metadata = { title: 'Portal do aluno', robots: { index: false, follow: true } }

export default function PortalPage() {
  return <Portal providers={availableFeedback()} />
}
