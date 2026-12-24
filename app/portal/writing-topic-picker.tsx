import { useState } from 'react'
import { publishedContests, enemEditions } from '../../lib/exam-catalog'
import type { Track } from '../../lib/study'
import { writingTopics, type WritingTopic } from '../../lib/writing-topics'
import styles from './portal.module.css'

export type WritingChoice = { track: Track; contestId: string; year: string; topicId: string }

export default function WritingTopicPicker({ choice, topics, selected, onChange, onCustom }: {
  choice: WritingChoice
  topics: WritingTopic[]
  selected?: WritingTopic
  onChange: (choice: WritingChoice) => void
  onCustom: (title: string) => void
}) {
  const [custom, setCustom] = useState('')
  const contest = choice.track === 'concursos'
  const visible = choice.year ? topics.filter(topic => String(topic.year) === choice.year) : topics
  return <>
    <div className={styles.fields}>
      <div><label htmlFor="essay-track">Tipo de prova</label>
        <select id="essay-track" value={choice.track} onChange={event => onChange({
          track: event.target.value as Track, contestId: '', year: '', topicId: event.target.value === 'enem' ? '2' : '0',
        })}><option value="enem">Enem</option><option value="concursos">Concurso</option></select>
      </div>
      {contest ? <div><label htmlFor="essay-contest">Concurso</label>
        <select id="essay-contest" value={choice.contestId} onChange={event => {
          const contestId = event.target.value
          onChange({ ...choice, contestId, topicId: writingTopics('concursos',contestId,[])[0].id })
        }}>
          <option value="">Treino geral</option>
          {publishedContests.map(item => <option key={item.id} value={item.id}>{item.organization} · {item.title}</option>)}
        </select>
      </div> : <div><label htmlFor="essay-year">Edição</label>
        <select id="essay-year" value={choice.year} onChange={event => {
          const year = event.target.value
          const first = year ? topics.find(topic => String(topic.year) === year)?.id ?? '' : topics[0].id
          onChange({ ...choice, year, topicId: first })
        }}>
          <option value="">Todas as edições e temas de treino</option>
          <option value="2027">2027</option>
          {enemEditions.map(item => <option key={item.year}>{item.year}</option>)}
        </select>
      </div>}
    </div>
    <label htmlFor="essay-topic">Tema</label>
    <select id="essay-topic" value={choice.topicId} disabled={visible.length === 0}
      onChange={event => onChange({ ...choice, topicId: event.target.value })}>
      {visible.length === 0 && <option value="">Proposta oficial ainda indisponível</option>}
      {contest && !choice.year && visible.some(item => item.source)
        ? <><optgroup label="Propostas de provas anteriores">{visible.filter(item => item.source).map(item =>
          <option key={item.id} value={item.id}>{item.label} · {item.title}</option>)}</optgroup>
        <optgroup label="Temas de treino">{visible.filter(item => !item.source).map(item =>
          <option key={item.id} value={item.id}>{item.label}</option>)}</optgroup></>
        : visible.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
    </select>
    {!visible.length && <p className="study-note">O tema oficial do Enem {choice.year} ainda não está disponível no acervo. Escolha uma edição anterior ou use um tema personalizado.</p>}
    {contest && choice.contestId && choice.contestId !== 'ipa-sp-2026' && !topics.some(item => item.source) &&
      <p className="study-note">Ainda não cadastramos propostas oficiais deste concurso. Você pode treinar com os temas gerais ou escrever sobre um tema seu.</p>}
    {contest && choice.contestId === 'pmes2603' && <p className="study-note">
      A Vunesp pede um texto dissertativo-argumentativo de até 30 linhas. Treine com a proposta Vunesp de 2026 ou com os temas autorais. A proposta de 2025 é de uma seleção anterior da FGV.
    </p>}
    {contest && choice.contestId === 'seap-pe-26' && <p className="study-note">
      O edital pede uma dissertação de atualidades de até 30 linhas. O exemplo de 2022 resume os critérios da banca naquela edição.
    </p>}
    {contest && choice.contestId === 'ipa-sp-2026' && <p className="study-note">
      A prova escrita do IPA-SP tem três questões técnicas da especialidade. As três propostas autorais disponíveis são de Restauração de Ecossistemas. Para outra especialidade, use um tema personalizado com base no Anexo II.
    </p>}
    {contest && choice.contestId === 'tjsp2607' && <div className="study-note">
      <p>Treine um texto dissertativo-argumentativo em prosa. Revise o tema, o desenvolvimento da tese, a coesão e o uso da norma-padrão conforme os critérios da Vunesp.</p>
      <p>No edital, a redação vale até 40 pontos. O mínimo é de 24, ou 19,2 para as modalidades de reserva especificadas. Provas com até sete linhas, sem contar o título, recebem zero. O edital também exige ao menos oito linhas autorais.</p>
    </div>}
    {selected?.source && <p className="study-note">A referência da proposta fica junto ao tema, acima da folha.</p>}
    <details className={styles.exitNotice}>
      <summary>Tema personalizado</summary>
      <form className={styles.customWriting} onSubmit={event => {
        event.preventDefault()
        if (!custom.trim()) return
        onCustom(custom.trim())
        setCustom('')
        event.currentTarget.closest('details')?.removeAttribute('open')
      }}>
        <label htmlFor="essay-custom">Assunto da redação</label>
        <input id="essay-custom" value={custom} onChange={event => setCustom(event.target.value)} maxLength={180} required />
        <button type="submit" disabled={!custom.trim()}>Usar tema personalizado</button>
      </form>
    </details>
  </>
}
