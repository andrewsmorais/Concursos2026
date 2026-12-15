import { useId } from 'react'
import { planDurations, studyDuration, weekDays } from '../../lib/study-plan'
import type { StudyAvailability } from '../../lib/study-plan'
import styles from './portal.module.css'

export default function StudyAvailabilityFields({ availability, onChange }: {
  availability: StudyAvailability
  onChange: (availability: StudyAvailability) => void
}) {
  const id = useId()
  const { days, minutes } = availability

  return <>
    <fieldset className={styles.planDays}>
      <legend>Em quais dias você pode estudar?</legend>
      {weekDays.map(([index, label]) => <label key={index}>
        <input type="checkbox" checked={days.includes(index)} onChange={() => onChange({
          minutes, days: days.includes(index) ? days.filter(day => day !== index) : [...days, index],
        })} />
        {label}
      </label>)}
    </fieldset>
    <label htmlFor={id}>Quanto tempo por dia?</label>
    <select id={id} value={minutes} onChange={event => onChange({ days, minutes: Number(event.target.value) })}>
      {planDurations.map(value => <option key={value} value={value}>{studyDuration(value)}</option>)}
    </select>
    <p>{days.length} {days.length === 1 ? 'dia' : 'dias'} por semana · {studyDuration(days.length * minutes)}</p>
  </>
}
