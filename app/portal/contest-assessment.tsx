import { useId, useState } from 'react'
import { compareContestEssays, parseContestAssessment, type ContestAssessment } from '../../lib/contest-writing'
import { formatStudyDate } from './progress'
import styles from './portal.module.css'

const sourceLabels = {self:'Autoavaliação',reviewer:'Correção recebida'}
const number = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2})
const variation = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2,signDisplay:'exceptZero'})

export function ContestAssessmentForm({assessment,onSave,scale=40,manualScore=false,rubric}:{assessment?:ContestAssessment;onSave:(value:ContestAssessment)=>void;scale?:number;manualScore?:boolean;rubric?:'quadrix'|'fcc'}) {
  const id = useId()
  const [message,setMessage] = useState('')
  const [source,setSource] = useState(assessment?.source ?? 'self')
  const breakdown = rubric === 'fcc' && source === 'self' ? [
    ['scope','Recorte temático',0,2,0.01], ['analysis','Interpretação crítica',0,2,0.01],
    ['flow','Progressão textual',0,3,0.01], ['language','Norma-padrão',0,3,0.01],
  ] as const : rubric === 'quadrix' && source === 'self' ? [
    ['cac','Conteúdo e atendimento ao comando',0,3,0.01], ['ot','Organização textual',0,3,0.01],
    ['dlp','Domínio da língua',0,3,0.01], ['lines','Linhas efetivamente escritas',1,30,1],
  ] as const : !manualScore && source === 'self' && (scale === 10 || scale === 30) ? [
    ['content','Nota de conteúdo',0,scale,0.01], ['errors','Erros de língua portuguesa',0,9999,1], ['lines','Linhas efetivamente escritas',1,30,1],
  ] as const : !manualScore && source === 'self' && scale === 20 ? [
    ['topic','Tema e argumentação',0,5,0.01], ['language','Norma-padrão',0,5,0.01],
    ['cohesion','Coerência e coesão',0,5,0.01], ['form','Tipo textual',0,5,0.01],
  ] as const : []
  return <details className={styles.exitNotice}>
    <summary>{assessment ? `Editar avaliação · ${number.format(assessment.score)} de ${scale}` : 'Registrar avaliação da redação'}</summary>
    <p>Registre uma nota de treino ou uma correção recebida e anote o que vai mudar na próxima versão.</p>
    <form className={styles.plannerForm} onSubmit={event => {
      event.preventDefault()
      const result = parseContestAssessment(new FormData(event.currentTarget),scale,manualScore,rubric)
      if (!result) { setMessage('Confira os valores e os limites indicados no formulário.'); return }
      onSave(result)
      setMessage('Avaliação salva nesta versão.')
    }}>
      <label htmlFor={id+'source'}>Origem da pontuação</label>
      <select id={id+'source'} name="source" value={source} onChange={event=>setSource(event.target.value === 'reviewer' ? 'reviewer' : 'self')}>
        {Object.entries(sourceLabels).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      {breakdown.length ? <>
        <p>{rubric === 'fcc' ? 'Avalie os quatro critérios. Confira separadamente o limite de 20 a 30 linhas e as hipóteses de nota zero do edital.' : rubric === 'quadrix' ? 'Atribua até 3 pontos a cada critério. Abaixo de 20 linhas, a nota é zero. Considere apenas as primeiras 30 linhas.' : scale === 10 || scale === 30 ? 'A fórmula da banca usa conteúdo, erros e linhas. Em caso de fuga ao tema, a nota oficial é zero.' : 'Some quatro critérios de 0 a 5. Confira separadamente se o texto tem de 15 a 25 linhas.'}</p>
        {breakdown.map(([name,label,min,max,step],i) => <div key={name}>
          <label htmlFor={id+name}>{label} ({min} a {max})</label>
          <input id={id+name} name={name} type="number" required min={min} max={max} step={step} defaultValue={assessment?.breakdown?.[i]} />
        </div>)}
      </> : <>
        <label htmlFor={id+'score'}>Pontuação de 0 a {scale}</label>
        <input id={id+'score'} name="score" inputMode="decimal" required maxLength={5}
          defaultValue={assessment ? number.format(assessment.score) : undefined} />
      </>}
      <label htmlFor={id+'next'}>O que melhorar na próxima versão</label>
      <textarea id={id+'next'} name="next-draft" rows={3} maxLength={600} defaultValue={assessment?.nextDraft}
        placeholder="Ex. explicar como o exemplo do segundo parágrafo sustenta a minha tese" />
      <button type="submit">Salvar avaliação</button>
      {message && <p role="status">{message}</p>}
    </form>
  </details>
}

export function ContestAssessmentHistory({versions,scale=40}:{versions:{id:number;contestAssessment?:ContestAssessment}[];scale?:number}) {
  const comparison = compareContestEssays(versions)
  if (!comparison) return null
  const {current,previous} = comparison
  return <div className={styles.sourceBox}>
    <h3>Evolução neste tema</h3>
    <p>{sourceLabels[current.assessment.source]} · {formatStudyDate(current.id)} · <strong>{number.format(current.assessment.score)} de {scale}</strong></p>
    {previous ? <p>Versão anterior de {formatStudyDate(previous.id)} · {number.format(previous.assessment.score)} de {scale} · {variation.format(current.assessment.score-previous.assessment.score)} pontos</p>
      : <p>Registre outra versão com o mesmo tipo de avaliação para comparar.</p>}
    {current.assessment.nextDraft && <p><strong>Próxima revisão</strong> · {current.assessment.nextDraft}</p>}
  </div>
}
