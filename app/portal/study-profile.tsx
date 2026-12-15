import { useState } from 'react'
import { contests } from '../../lib/exam-catalog'
import type { Track } from '../../lib/study'
import { formatPlanDate, studyDate } from '../../lib/study-plan'
import type { StudyAvailability, StudyProfile } from '../../lib/study-plan'
import StudyAvailabilityFields from './study-availability'
import styles from './portal.module.css'

export type ProfileChoice = {
  track: Track
  contestId?: string
  profile: StudyProfile
  availability: StudyAvailability
}

export default function ProfileForm({ initialTrack, initialContestId, profile, plan, onSave }: {
  initialTrack: Track
  initialContestId?: string
  profile?: StudyProfile
  plan?: StudyAvailability
  onSave: (choice: ProfileChoice) => void
}) {
  const [track, setTrack] = useState(initialTrack)
  const [contestId, setContestId] = useState(initialContestId ?? '')
  const [strengths, setStrengths] = useState(profile?.strengths ?? '')
  const [priorities, setPriorities] = useState(profile?.priorities ?? '')
  const [availability, setAvailability] = useState<StudyAvailability>(plan ?? { days: [], minutes: 120 })
  const today = studyDate()
  const selectable = contests.filter(item => item.exam >= today || item.id === initialContestId)
    .sort((a, b) => a.exam.localeCompare(b.exam))
  const contest = selectable.find(item => item.id === contestId)

  return <>
    <h2 id="study-heading">Meu perfil de estudo</h2>
    <p>Diga onde quer chegar e quanto tempo tem na semana. O portal monta sua rotina com base nas prioridades que você escolher.</p>
    <form className={styles.plannerForm} onSubmit={event => {
      event.preventDefault()
      if (!availability.days.length) return
      onSave({
        track, contestId: track === 'concursos' ? contest?.id : undefined,
        profile: { strengths: strengths.trim(), priorities: priorities.trim() },
        availability,
      })
    }}>
      <label htmlFor="profile-track">Qual é seu objetivo de estudo?</label>
      <select id="profile-track" value={track} onChange={event => setTrack(event.target.value as Track)}>
        <option value="enem">Enem</option>
        <option value="concursos">Concurso público</option>
      </select>
      {track === 'concursos' && <>
        <label htmlFor="profile-contest">Qual concurso você quer prestar?</label>
        <select id="profile-contest" value={contestId} onChange={event => setContestId(event.target.value)}>
          <option value="">Estudo geral · Ainda vou escolher</option>
          {selectable.map(item => <option key={item.id} value={item.id}>{item.organization} · {item.notice}</option>)}
        </select>
        {contest && <p className="study-note">Prova no cronograma em <strong>{formatPlanDate(contest.exam)}</strong>. <a href={contest.official} target="_blank" rel="noreferrer">Conferir edital e retificações</a>.</p>}
      </>}
      <div className={styles.profileTopics}>
        <div>
          <label htmlFor="profile-priorities">O que você quer melhorar?</label>
          <textarea id="profile-priorities" value={priorities} onChange={event => setPriorities(event.target.value)}
            placeholder={'Ex. Porcentagem\nArgumentação na redação'} rows={3} maxLength={400}
            aria-describedby="profile-topic-hint" />
        </div>
        <div>
          <label htmlFor="profile-strengths">Em que você já tem facilidade?</label>
          <textarea id="profile-strengths" value={strengths} onChange={event => setStrengths(event.target.value)}
            placeholder={'Ex. Interpretação de texto\nLeitura de gráficos'} rows={3} maxLength={400}
            aria-describedby="profile-topic-hint" />
        </div>
      </div>
      <p className="study-note" id="profile-topic-hint">Informe um assunto por linha. Você pode pular esses campos e preenchê-los mais tarde.</p>
      <StudyAvailabilityFields availability={availability} onChange={setAvailability} />
      <button type="submit" disabled={availability.days.length === 0}>{plan ? 'Salvar perfil e atualizar plano' : 'Criar meu plano de estudo'}</button>
      <p className="study-note">O perfil e o plano são salvos neste navegador.</p>
    </form>
  </>
}
