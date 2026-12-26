'use client'

import { useId, useRef, useState } from 'react'
import { BookOpen, CalendarDays, ClipboardList, NotebookPen, Play } from 'lucide-react'
import styles from './landing.module.css'

const chapters = [
  { title: 'Plano de estudo', detail: 'Escolha os dias e o tempo disponível.', icon: CalendarDays },
  { title: 'Apostila digital', detail: 'Abra um capítulo e selecione um trecho.', icon: BookOpen },
  { title: 'Notas', detail: 'Guarde o trecho com a referência da apostila.', icon: NotebookPen },
  { title: 'Simulado', detail: 'Monte o treino por disciplina.', icon: ClipboardList },
]

export default function PortalTour({ starts }: { starts: [number, number, number, number] }) {
  const id = useId()
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [error, setError] = useState(false)
  const [active, setActive] = useState(-1)

  async function play(at: number) {
    const player = video.current
    if (!player) return
    setError(false)
    try {
      player.currentTime = at
      await player.play()
    } catch {
      setError(true)
    }
  }

  return <div className={styles.showcase}>
    <figure className={styles.demo}>
      <div className={styles.tourPlayer}>
        <video id={id} ref={video} controls={started} playsInline preload="none" poster="/portal-tour.webp"
          aria-label="Demonstração do portal de estudos" onPlay={() => setStarted(true)} onError={() => setError(true)}
          onTimeUpdate={event => {
            const time = event.currentTarget.currentTime
            setActive(starts.findLastIndex(start => time >= start))
          }}>
          <source src="/portal-tour.webm" type="video/webm"/>
          <track kind="captions" src="/portal-tour.vtt" srcLang="pt-BR" label="Descrição das ações"/>
        </video>
        {!started && <button type="button" className={styles.tourPlay} aria-controls={id} onClick={() => play(starts[0])}>
          <Play size={19} fill="currentColor" aria-hidden="true"/> Assistir à demonstração
        </button>}
      </div>
      <figcaption>Gravação do portal com um estudo de exemplo.</figcaption>
      {error && <p className={styles.tourError} role="status">O vídeo não abriu. <a href="/portal-tour.webm">Abrir o arquivo de vídeo</a></p>}
    </figure>
    <div className={styles.tourIndex}>
      <h3>Cenas da demonstração</h3>
      <ol className={styles.tourChapters}>
        {chapters.map(({ title, detail, icon: Icon }, index) => <li key={title}>
          <button type="button" aria-controls={id} aria-current={active === index ? 'step' : undefined} onClick={() => play(starts[index])}>
            <Icon size={20} aria-hidden="true"/>
            <span><strong>{title}</strong><small>{detail}</small></span>
          </button>
        </li>)}
      </ol>
    </div>
  </div>
}
