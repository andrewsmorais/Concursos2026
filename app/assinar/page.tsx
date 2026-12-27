import type { Metadata } from 'next'
import { currentAccount } from '../../lib/auth-session'
import { membership, productionBilling } from '../../lib/billing.server'
import { labels } from '../../lib/subscription'
import { manageSubscription } from './actions'
import Link from 'next/link'
import { plan } from '../../lib/public-site'
import { subscriptionPlan, subscriptionPlans } from '../../lib/subscription-plans'
import PublicSite from '../public-site'
import styles from '../public.module.css'

export const metadata: Metadata = {
  title: 'Assinatura',
  description: 'Conheça os planos mensal e anual da Trilha da Prova.',
  robots: { index: false, follow: true },
}

export default async function SubscribePage({ searchParams }: { searchParams: Promise<{status?: string; plano?: string}> }) {
  const user = await currentAccount()
  const access = user ? await membership(user, true) : undefined
  const { status, plano } = await searchParams
  const currentOrder = access && ['paid', 'pending', 'overdue'].includes(access.status)
  const code = currentOrder && access.plan ? access.plan : subscriptionPlan(plano)
  const selected = subscriptionPlans[code]
  const cancel = access?.status === 'paid' || access?.status === 'overdue'
  return <PublicSite>
    <main className={styles.readingPage}>
      <section className={styles.offer} aria-labelledby="assinatura">
        <h1 id="assinatura">Assinatura Trilha da Prova</h1>
        <p className={styles.lead}><strong>{selected.name} · {selected.price} por {selected.period}</strong></p>
        {!access?.active && access?.status !== 'pending' && <p>
          <Link href={`/assinar?plano=${code === 'anual' ? 'mensal' : 'anual'}`}>Ver {code === 'anual' ? 'plano mensal' : 'plano anual'}</Link>
        </p>}
        <p>{plan.trialDays} dias grátis sem cartão a partir do primeiro acesso com sua conta. Ao final, você decide se quer assinar.</p>
        {productionBilling ? <p>Pagamento com cartão no checkout do Asaas. A assinatura se renova automaticamente até o cancelamento.</p> :
          <p><strong>Ambiente de testes do Asaas.</strong> Use dados fictícios e cartões de teste.</p>}
        {!user && <Link className="portal-cta" href="/entrar">Entrar ou criar conta</Link>}
        {user && access && <>
          <h2>{labels[access.status]}</h2>
          {access.trialDays > 0 && <p>Restam {access.trialDays} dia(s) de teste. A contratação será liberada no fim desse período.</p>}
          {access.paidUntil && <p>Fim do período pago em {access.paidUntil.split('-').reverse().join('/')}.</p>}
          {status === 'erro' && <p role="alert">Não foi possível concluir a solicitação. Atualize a situação antes de tentar novamente.</p>}
          {status === 'retorno' && <p>Confirme a situação abaixo. A liberação depende da confirmação do pagamento pelo Asaas.</p>}
          {access.available && (cancel || !access.active) && <form action={manageSubscription}>
            <input type="hidden" name="account" value={user}/>
            <input type="hidden" name="plano" value={code}/>
            <label><input type="checkbox" name="confirm" required/> {cancel ? 'Quero interromper as próximas renovações.' :
              `Concordo em ${productionBilling ? 'contratar' : 'simular'} uma assinatura de ${selected.price} por ${selected.period} no cartão, com renovação automática até o cancelamento.`}</label>
            <p><button name="action" value={cancel ? 'cancel' : 'checkout'}>{cancel ? 'Cancelar renovação' : productionBilling ? 'Ir ao pagamento' : 'Ir ao checkout de teste'}</button></p>
          </form>}
          {access.available && !access.trialDays && <form action={manageSubscription}><button name="action" value="refresh">Atualizar situação no Asaas</button></form>}
        </>}
        <div className={styles.actions}>
          <Link className="portal-cta" href="/portal">Acessar o portal</Link>
          <Link href="/institucional/pagamentos">Meios de pagamento</Link>
          <Link href="/institucional/reembolso">Cancelamento e reembolso</Link>
        </div>
      </section>
    </main>
  </PublicSite>
}
