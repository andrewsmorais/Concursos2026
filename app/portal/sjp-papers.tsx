import { useState } from 'react'
import { sjpHistoricalResult } from '../../lib/contest-booklets'
import { sjp2017, sjpCamara2016 } from '../../lib/exam-history-sources'
import { fundatecDecisions } from '../../lib/sjp-history'
import { formatNumber, topicLabels, type Question } from '../../lib/study'
import { StudyPdf } from './study-pdf'
import styles from './portal.module.css'

type Score = NonNullable<ReturnType<typeof sjpHistoricalResult>>

export function HistoricalScore({ result }: { result:Score }) {
  return <>
    <h3>{result.city ? 'Prefeitura · Fundatec 2017' : 'Câmara · FAUEL 2016'}</h3>
    <p><strong>{formatNumber(result.total)} de 100 pontos</strong> · {result.meetsMinimum
      ? 'Você atingiu os mínimos desta edição.' : 'Você ainda não atingiu todos os mínimos desta edição.'}</p>
    <ul>{result.sections.map(section =>
      <li key={section.subject}>{topicLabels[section.subject]} · {section.hits} de {section.count} · {formatNumber(section.points)} pontos</li>
    )}</ul>
    {result.city ? <p>São necessários 50 pontos e pelo menos 50% de acertos em cada grupo.
      Você acertou {result.specific} de 12 em Conhecimentos Específicos (mínimo 6) e {result.other} de 28 nas demais disciplinas (mínimo 14).</p>
      : <p>O mínimo é de 50 pontos. A nota inclui mais 1,6 ponto pela questão 15 anulada, fora dos 39 itens respondidos.</p>}
    <div className={styles.actions}>
      <StudyPdf source={result.notice} title="Edital · Critérios da prova objetiva">Conferir critérios do edital</StudyPdf>
      {result.city
        ? <StudyPdf source={sjp2017.reasons} title="Fundatec · Edital 323/2017">Ver decisões da banca</StudyPdf>
        : <StudyPdf source={sjpCamara2016.notice+'#page=19'} title="FAUEL · Item 12.13">Conferir regra da anulação</StudyPdf>}
    </div>
  </>
}

export function QuestionSource({ question }: { question:Question }) {
  const number = question.number
  if (!number) return null
  if (question.exam?.key === sjpCamara2016.key) {
    const page = number <= 12 ? 2 : number <= 18 ? 3 : number <= 26 ? 4 : number <= 36 ? 5 : 6
    return <StudyPdf source={sjpCamara2016.paper+'#page='+page} title={'Câmara · Questão '+number}>Rever no caderno</StudyPdf>
  }
  const decision = fundatecDecisions[number]
  if (question.exam?.key === sjp2017.key && decision)
    return <StudyPdf source={sjp2017.reasons+'#page='+decision.page} title={'Fundatec · Questão '+number}>Ler decisão da banca</StudyPdf>
  return null
}

export function SjpDownload({ questions, title, sections, finished, note, review }: {
  questions: Question[]; title:string; sections?:[string,number][]; finished:boolean; note?:string
  review?: { score:Score; answers:Record<string,{result:string}> }
}) {
  const [status, setStatus] = useState<'idle'|'loading'|'error'>('idle')
  const label = review ? 'Baixar correção em PDF' : !sections ? 'Baixar cartão de respostas' : finished ? 'Baixar prova comentada' : 'Baixar prova em PDF'
  return <>
    <button type="button" className="study-secondary" disabled={status==='loading'} onClick={async () => {
      setStatus('loading')
      try {
        const { makeQuestionPaper, makeAnswerCard, makeHistoricalReview } = await import('./study-sheet-pdf')
        const pdf = review ? makeHistoricalReview(title, questions, review.answers, review.score)
          : sections ? makeQuestionPaper(title, questions, sections, finished) : makeAnswerCard(title, questions, note)
        const id = questions[0].id.replace(/-\d+$/, '')
        const suffix = review ? 'correcao' : !sections ? 'cartao' : finished ? 'comentado' : 'prova'
        pdf.save(id + '-' + suffix + '.pdf')
        setStatus('idle')
      } catch { setStatus('error') }
    }}>{status==='loading' ? 'Gerando PDF…' : label}</button>
    {status==='error' && <p role="alert">Não foi possível gerar o PDF. Tente novamente.</p>}
  </>
}
