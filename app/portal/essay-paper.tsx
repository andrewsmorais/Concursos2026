import { useRef } from 'react'
import { Check, PanelsTopLeft, X } from 'lucide-react'
import css from './essay-paper.module.css'

export const paperModels = {
  lined: 'Caderno pautado',
  exam: 'Prova numerada',
  margin: 'Pauta com margem',
  blank: 'Página limpa',
  grid: 'Quadriculada',
  dots: 'Pontilhada',
} as const

export type EssayPaper = keyof typeof paperModels

export default function EssayPaperPicker({ value, change }: {
  value: EssayPaper; change: (paper: EssayPaper) => void
}) {
  const gallery = useRef<HTMLDialogElement>(null)
  return <>
    <button type="button" aria-haspopup="dialog" className={`study-secondary ${css.launch}`}
      onClick={() => {
        gallery.current?.showModal()
        gallery.current?.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus()
      }}>
      <PanelsTopLeft size={18} aria-hidden="true"/>Modelos de folha
    </button>
    <dialog ref={gallery} aria-labelledby="model-heading" className={css.gallery}
      onClick={event => { if (event.target === event.currentTarget) gallery.current?.close() }}>
      <div className={css.inside}>
        <div className={css.title}>
          <h2 id="model-heading">Modelos de folha</h2>
          <button type="button" aria-label="Fechar modelos" onClick={() => gallery.current?.close()}><X size={21}/></button>
        </div>
        <p>Escolha o papel para escrever e imprimir. Seu texto e a formatação ficam como estão.</p>
        <div className={css.choices}>
          {(Object.keys(paperModels) as EssayPaper[]).map(key =>
            <button type="button" key={key} aria-pressed={value === key}
              onClick={() => { change(key); gallery.current?.close() }}>
              <span className={css.preview} data-paper={key} aria-hidden="true">
                {key === 'exam' && <span>{Array.from({length: 8}, (_, i) => <span key={i}>{i + 1}</span>)}</span>}
                {value === key && <Check size={17} strokeWidth={3}/>}
              </span>
              {paperModels[key]}
            </button>)}
        </div>
        <p>A folha de prova tem 30 linhas de referência. A quebra do texto muda com a largura da tela e o zoom.</p>
      </div>
    </dialog>
  </>
}
