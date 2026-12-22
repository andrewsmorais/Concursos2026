import { useId, useState } from 'react'
import { compareEssayVersions, enemCompetencies, essayAssessmentTotal, essayScoreLevels, parseEssayAssessment, type EssayAssessment } from '../../lib/enem-writing'
import styles from './portal.module.css'

const sourceLabels = {self:'Autoavaliação',reviewer:'Correção recebida'}
const date = new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'})

export function EnemAssessmentForm({assessment,onSave}: {assessment?: EssayAssessment; onSave: (value: EssayAssessment) => void}) {
  const id = useId()
  const [message,setMessage] = useState('')
  return <details className={styles.exitNotice}>
    <summary>{assessment ? `Editar pontuação · ${essayAssessmentTotal(assessment)} de 1.000` : 'Registrar pontuação por competência'}</summary>
    <p>Pode ser sua autoavaliação ou uma correção recebida de outra pessoa. A pontuação serve para acompanhar o treino.</p>
    <form onSubmit={event => {
      event.preventDefault()
      const result = parseEssayAssessment(new FormData(event.currentTarget))
      if (!result) { setMessage('Selecione a origem e as cinco pontuações.'); return }
      onSave(result)
      setMessage('Pontuação salva nesta versão.')
    }}>
      <div className={styles.fields}>
        <div><label htmlFor={id+'-source'}>Origem da pontuação</label>
          <select id={id+'-source'} name="assessment-source" defaultValue={assessment?.source ?? 'self'}>
            {Object.entries(sourceLabels).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </div>
        {enemCompetencies.map(({code,label,help}) => <div key={code}>
          <label htmlFor={id+code}>{code} · {label}</label>
          <select id={id+code} name={code} required defaultValue={assessment?.scores[code] ?? ''} aria-describedby={id+code+'-help'}>
            <option value="">Escolha a pontuação</option>
            {essayScoreLevels.map(level => <option key={level} value={level}>{level}</option>)}
          </select>
          <p className="study-note" id={id+code+'-help'}>{help}</p>
        </div>)}
      </div>
      <button type="submit">Salvar pontuação</button>
      {message && <p role="status">{message}</p>}
    </form>
  </details>
}

export function EnemAssessmentHistory({versions}:{versions:{id:number; assessment?:EssayAssessment}[]}) {
  const review = compareEssayVersions(versions)
  const current = review?.current.assessment
  const previous = review?.previous?.assessment
  if (!review || !current) return null
  return <div className={styles.sourceBox}>
    <h3>Evolução neste tema</h3>
    <p>{sourceLabels[current.source]} · {date.format(review.current.id)} · <strong>{essayAssessmentTotal(current)} de 1.000</strong></p>
    {previous && review.previous
      ? <p>Comparação com {date.format(review.previous.id)} · {essayAssessmentTotal(previous)} de 1.000</p>
      : <p>Registre outra versão com o mesmo tipo de avaliação para comparar a evolução.</p>}
    <ul>{enemCompetencies.map(({code,label}) => {
      const change = previous ? current.scores[code]-previous.scores[code] : undefined
      return <li key={code}><strong>{code} · {label}</strong>
        {' · '}{current.scores[code]} de 200
        {change === undefined ? '' : ` · ${change > 0 ? '+' : ''}${change} pontos`}
        <progress value={current.scores[code]} max={200} aria-label={label} />
      </li>
    })}</ul>
  </div>
}
