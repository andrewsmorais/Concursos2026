import { publishedContests } from '../../lib/exam-catalog'
import { internalContestNotice } from '../../lib/contest-documents'
import { StudyPdf } from './study-pdf'
import type { Track } from '../../lib/study'
import { formatPlanDate, studyDate } from '../../lib/study-plan'
import type { StudyAvailability, StudyProfile } from '../../lib/study-plan'
import styles from './portal.module.css'

export type ProfileChoice = {
  track: Track
  contestId?: string
  profile: StudyProfile
  availability: StudyAvailability
}

export default function StudySetup({ choice, initialContestId, onChange }: {
  choice: Omit<ProfileChoice, 'availability'>
  initialContestId?: string
  onChange: (choice: Omit<ProfileChoice, 'availability'>) => void
}) {
  const { track, contestId, profile } = choice
  const today = studyDate()
  const selectable = publishedContests.filter(item => item.exam >= today || item.id === initialContestId)
    .sort((a, b) => a.exam.localeCompare(b.exam))
  const contest = selectable.find(item => item.id === contestId)
  const notice = internalContestNotice(contest?.id)

  return <>
      <h3>Objetivo do plano</h3>
      <label htmlFor="plan-track">Qual prova você quer prestar?</label>
      <select id="plan-track" value={track} onChange={event => onChange({
        ...choice, track: event.target.value as Track, contestId: undefined,
      })}>
        <option value="enem">Enem</option>
        <option value="concursos">Concurso público</option>
      </select>
      {track === 'concursos' && <>
        <label htmlFor="plan-contest">Qual concurso você quer prestar?</label>
        <select id="plan-contest" value={contestId ?? ''} onChange={event => onChange({ ...choice, contestId: event.target.value || undefined })}>
          <option value="">Estudo geral · Ainda vou escolher</option>
          {selectable.map(item => <option key={item.id} value={item.id}>{item.organization} · {item.notice}</option>)}
        </select>
        {contest && <div className="study-note">Prova no cronograma em <strong>{formatPlanDate(contest.exam)}</strong>.{' '}
          {notice && <StudyPdf title={contest.notice} source={notice}>Ler edital</StudyPdf>}</div>}
      </>}
      <div className={styles.profileTopics}>
        <div>
          <label htmlFor="plan-priorities">O que você quer melhorar?</label>
          <textarea id="plan-priorities" value={profile.priorities}
            onChange={event => onChange({ ...choice, profile: { ...profile, priorities: event.target.value } })}
            placeholder={'Ex. Porcentagem\nArgumentação na redação'} rows={3} maxLength={400}
            aria-describedby="profile-topic-hint" />
        </div>
        <div>
          <label htmlFor="plan-strengths">Em que você já tem facilidade?</label>
          <textarea id="plan-strengths" value={profile.strengths}
            onChange={event => onChange({ ...choice, profile: { ...profile, strengths: event.target.value } })}
            placeholder={'Ex. Interpretação de texto\nLeitura de gráficos'} rows={3} maxLength={400}
            aria-describedby="profile-topic-hint" />
        </div>
      </div>
      <p className="study-note" id="profile-topic-hint">Informe um assunto por linha. Você pode pular esses campos e preenchê-los mais tarde.</p>
  </>
}
