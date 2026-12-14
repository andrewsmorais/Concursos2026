import type { Metadata } from 'next'
import Link from 'next/link'
import { plan } from '../../lib/public-site'
import SiteFooter from '../institucional/site-footer'
import PublicHeader from '../public-header'
import styles from '../public.module.css'

export const metadata: Metadata = {
  title: 'Assinatura',
  description: 'Conheça o plano mensal da Trilha da Prova.',
  robots: { index: false, follow: true },
}

export default function SubscribePage() {
  return <>
    <PublicHeader />
    <main className={styles.readingPage}>
      <section className={styles.offer} aria-labelledby="assinatura">
        <h1 id="assinatura">Assinatura Trilha da Prova</h1>
        <p className={styles.lead}><strong>{plan.price} por mês</strong></p>
        <p>O plano prevê {plan.trialDays} dias de teste grátis sem cartão. Depois desse período, o aluno decide se quer contratar.</p>
        <p>O checkout do Asaas está em fase de testes. A prévia do portal já pode ser acessada gratuitamente.</p>
        <div className={styles.actions}>
          <Link className="portal-cta" href="/portal">Acessar a prévia do portal</Link>
          <Link href="/institucional/pagamentos">Meios de pagamento</Link>
          <Link href="/institucional/reembolso">Cancelamento e reembolso</Link>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>
}
