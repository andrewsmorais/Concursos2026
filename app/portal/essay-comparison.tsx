import { useId, useMemo, useState } from 'react'
import { compareEssayText } from '../../lib/essay-comparison'
import { formatStudyDate } from './progress'
import styles from './essay-comparison.module.css'

type Version = {id:number;text:string;contestAssessment?:{nextDraft:string}}

export default function EssayComparison({versions}:{versions:Version[]}) {
  const id = useId()
  const [expanded,setExpanded] = useState(false)
  const [beforeId,setBefore] = useState(versions[1].id)
  const [afterId,setAfter] = useState(versions[0].id)
  const before = versions.find(item=>item.id===beforeId) ?? versions[1]
  const after = versions.find(item=>item.id===afterId) ?? versions[0]
  const [older,newer] = before.id<=after.id ? [before,after] : [after,before]
  const result = useMemo(()=>expanded && older.id!==newer.id ? compareEssayText(older.text,newer.text) : undefined,[expanded,older,newer])
  return <div className={styles.compare}>
    <button className="study-secondary" type="button" aria-expanded={expanded} aria-controls={id} onClick={()=>setExpanded(!expanded)}>
      {expanded ? 'Fechar comparação' : 'Comparar versões'}
    </button>
    {expanded && <div id={id}>
      <div className={styles.controls}>
        <label>Primeira versão
          <select value={before.id} onChange={event=>setBefore(Number(event.target.value))}>
            {versions.map(item=><option key={item.id} value={item.id}>{formatStudyDate(item.id)}</option>)}
          </select>
        </label>
        <label>Segunda versão
          <select value={after.id} onChange={event=>setAfter(Number(event.target.value))}>
            {versions.map(item=><option key={item.id} value={item.id}>{formatStudyDate(item.id)}</option>)}
          </select>
        </label>
      </div>
      {result ? <>
        {older.contestAssessment?.nextDraft && <p><strong>Observação da versão anterior</strong> · {older.contestAssessment.nextDraft}</p>}
        <div className={styles.columns}>
          <section className={styles.before}>
            <h4>Anterior · {formatStudyDate(older.id)}</h4>
            <p>{result.previous.map(({text,changed},index)=>changed ? <del key={index}>{text}</del> : text)}</p>
          </section>
          <section className={styles.after}>
            <h4>Reescrita · {formatStudyDate(newer.id)}</h4>
            <p>{result.current.map(({text,changed},index)=>changed ? <ins key={index}>{text}</ins> : text)}</p>
          </section>
        </div>
      </> : <p>Escolha duas versões diferentes.</p>}
    </div>}
  </div>
}
