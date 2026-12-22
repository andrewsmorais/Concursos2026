import { useId, useRef } from 'react'
import type { ReactNode } from 'react'
import catalog from './catalog.module.css'

type Fact = { label: string; value: ReactNode }

export default function CatalogCard({ title, subtitle, status, facts, children, logo }: {
  logo?:string
  title: string
  subtitle: string
  status: string
  facts: Fact[]
  children: ReactNode
}) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  const mark=logo && <span className={catalog.mark}><img src={logo} alt="" width={86} height={60}/></span>
  return <li className={catalog.card}>
    <div className={catalog.cardHeading}>
      {mark}<h3>{title}</h3>
      <p>{subtitle}</p>
    </div>
    <p className={catalog.state}>{status}</p>
    <dl className={catalog.facts}>
      {facts.map(({ label, value }) => <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>)}
    </dl>
    <button type="button" ref={trigger} className={catalog.detailsButton} aria-haspopup="dialog"
      aria-label={`Ver detalhes de ${title} · ${subtitle}`}
      onClick={() => dialog.current?.showModal()}>Ver detalhes</button>
    <dialog ref={dialog} className={catalog.detailPanel} aria-labelledby={`${id}-titulo`}
      onClose={() => trigger.current?.focus()}>
      <div className={catalog.detailHeader}>
        <div>
          {mark}<h2 id={`${id}-titulo`}>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button className="study-secondary" type="button" onClick={() => dialog.current?.close()}>Fechar</button>
      </div>
      <div className={catalog.detailContent}>{children}</div>
    </dialog>
  </li>
}
