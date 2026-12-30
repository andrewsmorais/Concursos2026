import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, Maximize2, Minimize2, SlidersHorizontal } from 'lucide-react'
import EssayPaperPicker, { type EssayPaper } from './essay-paper'
import css from './book.module.css'

export type PaperPrefs = { tone: 'system' | 'white' | 'cream' | 'night'; zoom: number }

export default function PaperTools({ prefs, change, showFocus = true, followPortal = false, model, changeModel }: {
  prefs: PaperPrefs; change: (p: PaperPrefs) => void; showFocus?: boolean; followPortal?: boolean
  model?: EssayPaper; changeModel?: (model: EssayPaper) => void
}) {
  const [focus,setFocus] = useState(false)
  const [adjusting, setAdjusting] = useState(false)
  const tools = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = tools.current
    const portal = bar?.closest<HTMLElement>('[data-study-portal]')
    if (!focus || !bar || !portal) return
    const observer = new ResizeObserver(() => portal.style.setProperty('--paper-tools-height', bar.offsetHeight + 'px'))
    observer.observe(bar)
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape' && !portal?.querySelector('dialog[open], [data-menu]')) setFocus(false)
    }
    document.addEventListener('keydown',key)
    return () => {
      observer.disconnect()
      portal.style.removeProperty('--paper-tools-height')
      document.removeEventListener('keydown',key)
    }
  },[focus])
  return <div className={css.preferences} ref={tools} data-writing-focus={focus || undefined}
    data-paper-controls={model && (adjusting ? 'open' : 'closed')} aria-label="Opções de leitura" role="group">
    {model && changeModel && <EssayPaperPicker value={model} change={changeModel}/>}
    {showFocus && <button className="study-secondary" aria-pressed={focus} onClick={() => { setFocus(!focus); setAdjusting(false) }}>
      {focus ? <Minimize2 size={16}/> : <Maximize2 size={16}/>} {focus ? 'Sair do foco' : 'Modo foco'}
    </button>}
    {model && <button type="button" className={`study-secondary ${css.adjust}`} aria-expanded={adjusting}
      aria-label="Cor e zoom da folha" title="Cor e zoom da folha" onClick={() => setAdjusting(!adjusting)}>
      <SlidersHorizontal size={18} aria-hidden="true"/>
    </button>}
    {followPortal ? <label className={css.paperTheme}>Tema da apostila
      <select value={prefs.tone} onChange={event => change({...prefs,tone:event.target.value as PaperPrefs['tone']})}>
        <option value="system">Seguir o portal</option><option value="white">Claro</option>
        <option value="night">Escuro</option><option value="cream">Papel creme</option>
      </select>
    </label> : <div role="group" aria-label="Cor da folha" className={css.colors}>
      {([['white','Papel branco'],['cream','Papel creme'],['night','Papel escuro']] as const).map(([tone,label]) =>
        <button key={tone} type="button" data-swatch={tone} title={label} aria-label={label} aria-pressed={tone === prefs.tone} onClick={() => change({...prefs,tone})}/>)}
    </div>}
    <div role="group" aria-label="Zoom da folha" className={css.zoom}>
      <button aria-label="Diminuir zoom" disabled={prefs.zoom <= 80} onClick={() => change({...prefs,zoom:prefs.zoom-10})}><Minus size={16}/></button>
      <button aria-label="Restaurar zoom" onClick={() => change({...prefs,zoom:100})}>{prefs.zoom}%</button>
      <button aria-label="Aumentar zoom" disabled={prefs.zoom >= 180} onClick={() => change({...prefs,zoom:prefs.zoom+10})}><Plus size={16}/></button>
    </div>
  </div>
}
