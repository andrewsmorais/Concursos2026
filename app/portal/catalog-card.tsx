import { useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import catalog from './catalog.module.css'

type Fact = { label: string; value: ReactNode }

export default function CatalogCard({ title, subtitle, status, facts, children, logo, expandDetails = false }: {
  logo?:string
  title: string
  subtitle: string
  status: string
  facts: Fact[]
  children: ReactNode
  expandDetails?: boolean
}) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState(expandDetails)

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
      onClick={() => {
        setExpanded(expandDetails)
        dialog.current?.showModal()
        if (dialog.current) dialog.current.scrollTop = 0
      }}>Ver detalhes</button>
    <dialog ref={dialog} className={catalog.detailPanel} aria-labelledby={`${id}-titulo`}
      data-resizable={expandDetails || undefined} data-expanded={expanded || undefined}
      onClose={() => trigger.current?.focus()}>
      <div className={catalog.detailHeader}>
        <div>
          {mark}<h2 id={`${id}-titulo`}>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className={catalog.detailActions}>
          {expandDetails && <button className="study-secondary" type="button" onClick={() => setExpanded(current => !current)}>
            {expanded ? 'Painel lateral' : 'Tela cheia'}
          </button>}
          <button className="study-secondary" type="button" onClick={() => dialog.current?.close()}>Fechar</button>
        </div>
      </div>
      <div className={catalog.detailContent}>{children}</div>
    </dialog>
  </li>
}
