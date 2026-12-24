import { useEffect, useState } from 'react'
import { Minus, Plus, Maximize2, Minimize2 } from 'lucide-react'
import css from './book.module.css'

export type PaperPrefs = { tone: 'system' | 'white' | 'cream' | 'night'; zoom: number }

export default function PaperTools({ prefs, change, showFocus = true, followPortal = false }: {
  prefs: PaperPrefs; change: (p: PaperPrefs) => void; showFocus?: boolean; followPortal?: boolean
}) {
  const [focus,setFocus] = useState(false)
  useEffect(() => {
    if (!focus) return
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) setFocus(false)
    }
    document.addEventListener('keydown',key)
    return () => document.removeEventListener('keydown',key)
  },[focus])
  return <div className={css.preferences} data-writing-focus={focus || undefined} aria-label="Opções de leitura" role="group">
    {showFocus && <button className="study-secondary" aria-pressed={focus} onClick={() => setFocus(!focus)}>
      {focus ? <Minimize2 size={16}/> : <Maximize2 size={16}/>} {focus ? 'Sair do foco' : 'Modo foco'}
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
