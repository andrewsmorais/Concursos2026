import { useId, useState } from 'react'
import { compareContestEssays, parseContestAssessment, type ContestAssessment } from '../../lib/contest-writing'
import { formatStudyDate } from './progress'
import styles from './portal.module.css'

const sourceLabels = {self:'Autoavaliação',reviewer:'Correção recebida'}
const number = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2})
const variation = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2,signDisplay:'exceptZero'})

export function ContestAssessmentForm({assessment,onSave}:{assessment?:ContestAssessment;onSave:(value:ContestAssessment)=>void}) {
  const id = useId()
  const [message,setMessage] = useState('')
  return <details className={styles.exitNotice}>
    <summary>{assessment ? `Editar avaliação · ${number.format(assessment.score)} de 40` : 'Registrar avaliação da redação'}</summary>
    <p>Registre uma nota de treino ou uma correção recebida e anote o que vai mudar na próxima versão.</p>
    <form className={styles.plannerForm} onSubmit={event => {
      event.preventDefault()
      const result = parseContestAssessment(new FormData(event.currentTarget))
      if (!result) { setMessage('Informe uma pontuação entre 0 e 40, com até duas casas decimais.'); return }
      onSave(result)
      setMessage('Avaliação salva nesta versão.')
    }}>
      <label htmlFor={id+'source'}>Origem da pontuação</label>
      <select id={id+'source'} name="source" defaultValue={assessment?.source ?? 'self'}>
        {Object.entries(sourceLabels).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      <label htmlFor={id+'score'}>Pontuação de 0 a 40</label>
      <input id={id+'score'} name="score" inputMode="decimal" required maxLength={5}
        defaultValue={assessment ? number.format(assessment.score) : undefined} />
      <label htmlFor={id+'next'}>O que melhorar na próxima versão</label>
      <textarea id={id+'next'} name="next-draft" rows={3} maxLength={600} defaultValue={assessment?.nextDraft}
        placeholder="Ex. explicar como o exemplo do segundo parágrafo sustenta a minha tese" />
      <button type="submit">Salvar avaliação</button>
      {message && <p role="status">{message}</p>}
    </form>
  </details>
}

export function ContestAssessmentHistory({versions}:{versions:{id:number;contestAssessment?:ContestAssessment}[]}) {
  const comparison = compareContestEssays(versions)
  if (!comparison) return null
  const {current,previous} = comparison
  return <div className={styles.sourceBox}>
    <h3>Evolução neste tema</h3>
    <p>{sourceLabels[current.assessment.source]} · {formatStudyDate(current.id)} · <strong>{number.format(current.assessment.score)} de 40</strong></p>
    {previous ? <p>Versão anterior de {formatStudyDate(previous.id)} · {number.format(previous.assessment.score)} de 40 · {variation.format(current.assessment.score-previous.assessment.score)} pontos</p>
      : <p>Registre outra versão com o mesmo tipo de avaliação para comparar.</p>}
    {current.assessment.nextDraft && <p><strong>Próxima revisão</strong> · {current.assessment.nextDraft}</p>}
  </div>
}
