import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, Download, Maximize2, Minimize2, Network, Printer, X } from 'lucide-react'
import type { Topic } from '../../lib/study'
import { subjectGroups, studySubjects, type Syllabus } from '../../lib/study-plan'
import { lessons, iffar } from '../../lib/visual-lessons'
import { chapterPlan, chapterReferences, enemNotice, type Edition } from '../../lib/study-library'
import { ipaIndexedNotice, ipaSpecialties } from '../../lib/ipa-specialties'
import type { Anchor, PageView } from '../../lib/annotations'
import type { StudyNote } from './notes'
import Annotations, { Passage } from './annotations'
import { DocumentLink } from './paper-library'
import ChapterReading from './chapter-reading'
import MindMap from './mind-map'
import { chapterPractice, enemMap } from '../../lib/study-map'
import { objectiveExams } from '../../lib/study'
import { workedExamples } from '../../lib/worked-examples'
import styles from './portal.module.css'
import book from './mind-map.module.css'
import css from './book.module.css'

export type Place = { scope: string; chapter: string; view: PageView; part?: string }
export default function StudyMaterials({ active, onFocus, edition, editions, place, turn, nvidia, syllabus, onSave, onPractice, onQuiz, reads, onRead, ongoing, selection, onSelection, notes, saveNote, sendNote, paperTools, openOnMount, onClose, onSelectBook }: {
  active: string; onFocus?: () => void
  edition: Edition; editions: Edition[]; place?: Place; turn: (value: Place) => void
  selection?: string[]; onSelection: (ids: string[]) => void
  nvidia: boolean; syllabus?: Syllabus; onSave: (syllabus: Syllabus) => void
  onPractice?: (topic: Topic) => void; reads: Record<string,number>; onRead: (id: string) => void; ongoing: boolean
  notes: StudyNote[]; saveNote: (note: StudyNote, open: boolean) => void
  sendNote: (anchor: Anchor, destination: string, open: boolean) => void
  onQuiz?: (ids: string[]) => void
  paperTools: ReactNode
  openOnMount: boolean; onClose: () => void; onSelectBook: (scope: string) => void
}) {
  const {contest,scope} = edition
  const portalEdition = edition.source.url.startsWith('/editais/')
  const isContestTrack = scope !== 'enem'
  const isIffar = contest?.id === 'iffar-406'
  const [role,setRole] = useState(syllabus?.role ?? (edition.topics ? edition.subtitle.split(' · Prova')[0] : ''))
  const [topics,setTopics] = useState(syllabus?.topics ?? edition.topics ?? '')
  const [saved,setSaved] = useState(false)
  const [subject,setSubject] = useState('')
  const [ipaCode,setIpaCode] = useState(0)
  const ipaSpecialty = ipaSpecialties.find(item => item.code === ipaCode)
  const [reader, setReader] = useState<'closed' | 'full' | 'compact'>(openOnMount ? 'full' : 'closed')
  const [layout,setLayout] = useState<'book'|'a4'|'cards'|'caderno'>('book')
  const dialog = useRef<HTMLDialogElement>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const readerTitle = useId()
  useEffect(() => {
    if (reader !== 'closed' && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [reader])
  const [busy,setBusy] = useState(false)
  const [message,setMessage] = useState('')
  const svg = useRef<SVGSVGElement>(null)
  const {ids, suggested, selected, coverage} = chapterPlan(isContestTrack,syllabus,selection,edition.preset)
  const program = syllabus?.topics ? coverage.map(({line,matches}) => line + ' · ' + (matches.filter(id => selected.includes(id)).map(id => lessons[id].title).join(', ') || 'Sem capítulo selecionado')) : studySubjects(edition.topics)
  const chapters = selected
  const bySubject = (keys:string[]) => [...new Set(keys.map(key => lessons[key].subject))]
  const filter = bySubject(chapters).includes(subject) ? subject : ''
  const order = place?.scope === scope && ids.includes(place.chapter) && !chapters.includes(place.chapter)
    ? ids.filter(key => key === place.chapter || chapters.includes(key)) : chapters
  const visible = filter ? order.filter(key => lessons[key].subject === filter) : order
  const id = place?.scope === scope && visible.includes(place.chapter) ? place.chapter : visible[0]
  const references = chapterReferences(edition,id)
  const annotatedChapters = new Set(notes.flatMap(note => note.anchor?.scope === scope ? [note.anchor.chapter] : []))
  const lesson = lessons[id]
  const worked = isContestTrack ? workedExamples[id] : undefined
  const extraExercise = objectiveExams(contest?.id)?.[1]?.questions.find(question => question.chapter === id)
  const view = place?.view === 'map' ? 'map' : 'text'
  const index = visible.indexOf(id)
  const done = chapters.filter(key => reads[key]).length
  const programRows = edition.programRows ?? []
  const officialAreas = [...new Set(programRows.map(([area]) => area))]
  const studyIndex = isContestTrack
    ? bySubject(ids).map(area=>({area,chapters:ids.filter(key=>lessons[key].subject===area)}))
    : enemMap(ids)

  function change(chapter: string, nextView: 'text' | 'map' = view) {
    turn({scope,chapter,view:nextView})
    setMessage('')
    if (dialog.current) dialog.current.scrollTop = 0
  }
  function openChapter(chapter: string) {
    setSubject('')
    change(chapter)
    setReader('full')
  }
  function updateSelection(next: string[]) {
    if (!next.length) return
    setSubject('')
    onSelection(next)
    if (!next.includes(id)) change(next[0])
  }
  async function download() {
    setBusy(true); setMessage('')
    try {
      const { downloadBook } = await import('./lesson-pdf')
      await downloadBook(edition,layout === 'book' ? chapters : [id],layout === 'book' ? 'a4' : layout,program,layout === 'book',syllabus?.role ?? '')
    } catch { setMessage('Não foi possível gerar o PDF. Tente imprimir a folha.') }
    finally { setBusy(false) }
  }
  return <>
    <div className={book.noPrint} data-desk-tools>
      <div className={css.heading}>
        <h2 id="study-heading">Apostila digital</h2>
        <div className={css.export}>
          <select aria-label="Formato do PDF" value={layout} onChange={e => setLayout(e.target.value as typeof layout)}>
            <option value="book">Minha seleção · A4</option>
            <option value="a4">Capítulo atual · A4</option>
            <option value="cards">Cards · 4 por folha A4</option>
            <option value="caderno">Caderno · 4 folhas A4</option>
          </select>
          <button disabled={busy} onClick={download}><Download size={16}/>{busy ? 'Gerando…' : 'Baixar PDF'}</button>
        </div>
      </div>
      <div className={css.catalog}>
        <label>Escolher apostila
          <select value={scope} onChange={e => onSelectBook(e.target.value)}>
            {editions.map(entry => <option key={entry.scope} value={entry.scope}>{entry.title}</option>)}
          </select>
        </label>
        <label>Matéria
          <select id="book-subject" value={filter} onChange={e => {
            const target = e.target.value
            setSubject(target)
            change(target ? chapters.find(key => lessons[key].subject === target)! : id)
          }}>
            <option value="">Todas as matérias</option>
            {bySubject(chapters).map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>Capítulo
          <select id="chapter" value={id} onChange={e => change(e.target.value)}>
            {visible.map(key => <option key={key} value={key}>
              {reads[key] ? '✓ ' : ''}{lessons[key].subject} · {lessons[key].title}{annotatedChapters.has(key) ? ' · Anotações salvas' : ''}
            </option>)}
          </select>
        </label>
      </div>
      <div className={css.readerTools}>
        <label className={css.paperTheme}>Formato de estudo
          <select value={view} onChange={event => change(id,event.target.value === 'map' ? 'map' : 'text')}>
            <option value="text">Modo leitura</option><option value="map">Mapa visual</option>
          </select>
        </label>
        <button ref={openButton} onClick={() => { change(id); setReader('full') }}><BookOpen size={16}/>Abrir apostila</button>
      </div>
      {active !== scope && <div className={css.references}>
        <strong>Consulta de outra apostila</strong>
        {onFocus && <button onClick={onFocus}>Usar como foco</button>}
        {editions.some(e => e.scope === active) && <button className="study-secondary" onClick={() => turn({scope:active,chapter:'',view})}>Voltar ao meu foco</button>}
      </div>}
      <div className={css.description}><span>{syllabus?.role || edition.subtitle}</span>
        <span>{done} de {chapters.length} estudados</span>
      </div>
      <progress value={done} max={chapters.length} aria-label="Progresso na apostila"/>
      <details className={css.configure}>
        <summary>{isContestTrack ? 'Mapa do edital' : 'Mapa de estudo do Enem'}</summary>
        <p><DocumentLink title={edition.title} file={edition.source}/></p>
        {officialAreas.length > 0 && <p>{programRows.length} grupos do edital vinculados a capítulos de estudo.</p>}
        {officialAreas.length > 0 ? officialAreas.map(area => {
          const rows = programRows.filter(([subject]) => subject === area)
          const studied = rows.filter(([, , keys]) => keys.every(key => reads[key])).length
          return <details key={area}>
            <summary>{area} · {studied}/{rows.length} tópicos estudados</summary>
            <ul>{rows.map(([, topic, keys]) => <li key={topic}>
              <p>{topic}</p>
              <div className={styles.actions}>
                {keys.map(key => <button key={key} type="button" className="study-secondary" onClick={() => openChapter(key)}>
                  {lessons[key].title}{reads[key] ? ' · Estudado' : ''}
                </button>)}
              </div>
            </li>)}</ul>
          </details>
        }) : studyIndex.map(group => <details key={group.area}>
          <summary>{group.area} · {group.chapters.filter(key=>reads[key]).length}/{group.chapters.length}</summary>
          <ul className={css.studyIndex}>{group.chapters.map(key => <li key={key}>
            <button type="button" className="study-secondary" onClick={() => openChapter(key)}>{lessons[key].title}</button>
            <small>{reads[key] ? 'Estudado' : 'A estudar'}</small>
          </li>)}</ul>
        </details>)}
      </details>
      {contest?.id === 'ipa-sp-2026' && <div className={styles.sourceBox}>
        <label htmlFor="ipa-specialty">Programa por especialidade</label>
        <select id="ipa-specialty" value={ipaCode} onChange={event => setIpaCode(Number(event.target.value))}>
          <option value={0}>Selecione uma das 45 especialidades</option>
          {ipaSpecialties.map(item => <option key={item.code} value={item.code}>{item.code} · {item.title}</option>)}
        </select>
        {ipaSpecialty && <p>
          <a href={ipaIndexedNotice + '#page=' + ipaSpecialty.page} target="_blank" rel="noreferrer">Abrir programa e bibliografia na cópia do Anexo II · Página {ipaSpecialty.page}</a>
          {' · '}<a href={contest.official} target="_blank" rel="noreferrer">Conferir edital e retificações na Vunesp</a>
        </p>}
        <p>A apostila digital cobre parte do núcleo comum. O Anexo II reúne o conteúdo específico por área.</p>
      </div>}
      <details className={css.configure}>
        <summary>Escolher matérias e capítulos · {chapters.length} de {ids.length} no PDF</summary>
        <p>Marque as matérias para montar sua apostila. A seleção fica salva para esta preparação. O filtro acima serve para navegar.</p>
        <div className={css.choices}>
          {bySubject(ids).map(name => {
            const group = ids.filter(key => lessons[key].subject === name)
            const included = group.filter(key => chapters.includes(key)).length
            return <label key={name}><input type="checkbox" checked={included === group.length}
              ref={node => { if (node) node.indeterminate = included > 0 && included < group.length }}
              disabled={included === group.length && included === chapters.length}
              onChange={e => updateSelection(ids.filter(key => group.includes(key) ? e.target.checked : chapters.includes(key)))}/>
              {name} · {included}/{group.length}</label>
          })}
        </div>
        <h3>Programa de referência</h3>
        <p>{contest?.id === 'tjsp2607'
          ? 'A apostila traz revisão dos blocos do Anexo VIII. Use os links dos capítulos para ler na íntegra os artigos e as normas que o edital enumera.'
          : contest?.id === 'pmes2603'
          ? 'A apostila organiza o Anexo B em capítulos de revisão, com roteiro de redação e links das normas. Confira na fonte o conteúdo de cada disciplina e as retificações.'
          : portalEdition
          ? 'Os capítulos acompanham o conteúdo programático do cargo. Consulte o edital nesta tela para conferir a redação oficial.'
          : 'Seleção de apoio para revisão. A cobertura do programa é parcial.'}</p>
        <DocumentLink title={edition.title} file={edition.source}/>
        {!isContestTrack && <p><a target="_blank" rel="noreferrer" href={enemNotice.url}>{enemNotice.label}</a> · Edital de 2027 ainda não confirmado neste acervo.</p>}
        {edition.topics && !edition.programRows && !syllabus?.topics && <ul>{studySubjects(edition.topics).map(line => <li key={line}>{line}</li>)}</ul>}
        {coverage.length > 0 && !coverage.some(row => row.matches.length) && <p role="status">Ainda não há capítulos associados aos assuntos que você informou. Os capítulos visíveis são uma revisão geral da edição.</p>}
        {contest && <>
          {isIffar && <div className={styles.actions}>
          <a href={iffar.pdf} target="_blank" rel="noreferrer">Baixar edital do IFFar</a>
          <button className="study-secondary" onClick={() => {
            if (topics && topics !== iffar.topics && !confirm('Substituir os tópicos do formulário pelo resumo do IFFar? Salve para aplicar ao plano.')) return
            setRole(iffar.role); setTopics(iffar.topics); setSaved(false)
            document.querySelector<HTMLDetailsElement>('#programa')!.open = true
          }}>Carregar resumo · Assistente em administração</button>
        </div>}
        <details id="programa" className={book.contents}>
          <summary>Conteúdo programático e cargo</summary>
          {isIffar && <p>Resumo de apoio dos anexos IX e X, páginas 62 a 64 e 70, com a nomenclatura do cargo 13 retificada pelo edital 437/2026. Confira os documentos oficiais para ver todos os subitens.</p>}
        <form className={styles.plannerForm} onSubmit={event => {
          event.preventDefault()
          onSave({ role: role.trim(), topics: topics.trim(), source: isIffar && topics.trim() === iffar.topics && role.trim() === iffar.role ? 'iffar' : 'manual' })
          setSaved(true)
        }}>
          <label htmlFor="syllabus-role">Cargo escolhido</label>
          <datalist id="roles">{contest.roles?.map(name => <option key={name}>{name}</option>)}</datalist>
          <input list="roles" id="syllabus-role" value={role} maxLength={100} placeholder="Ex.: Analista administrativo"
            onChange={event => { setRole(event.target.value); setSaved(false) }} />
          <label htmlFor="syllabus-topics">Disciplina e assunto do edital, um por linha</label>
          <p>Transcreva os tópicos do seu cargo. Separe a matéria e o assunto com | para alternar as disciplinas no ciclo. Confira a lista no edital antes de salvar.</p>
          <textarea placeholder={'Português | Concordância\nPortuguês | Crase\nMatemática | Porcentagem'} id="syllabus-topics" rows={5} value={topics} maxLength={4000}
            onChange={event => { setTopics(event.target.value); setSaved(false) }} />
          {subjectGroups(studySubjects(topics)).map(([name, items]) => <details key={name}>
            <summary>{name} · {items.length}</summary>
            <ul>{items.map(item => <li key={item}>{item || 'Disciplina completa'}</li>)}</ul>
          </details>)}
          <button type="submit">Salvar conteúdo no plano</button>
          {saved && <p role="status">Conteúdo guardado para este concurso.</p>}
        </form>
        </details>
        </>}
        {coverage.length > 0 && <ul>{coverage.map(({line,matches}) => <li key={line}>{line} · {matches.length ?
          matches.map(key => <button key={key} className="study-secondary" onClick={() => {setSubject(''); change(key)}}>{lessons[key].title}</button>) : 'Sem capítulo vinculado'}</li>)}</ul>}
        <h3>Capítulos da apostila</h3>
        <div className={css.choices}>
          {ids.map(key => <label key={key}><input type="checkbox" checked={chapters.includes(key)} disabled={chapters.length === 1 && chapters.includes(key)}
            onChange={e => updateSelection(ids.filter(k => k === key ? e.target.checked : chapters.includes(k)))}/>
            {lessons[key].title}</label>)}
        </div>
        <div className={styles.actions}>
          <button className="study-secondary" onClick={() => updateSelection(suggested)}>Usar seleção sugerida</button>
          <button className="study-secondary" onClick={() => updateSelection(ids)}>Incluir todos</button>
        </div>
      </details>
    </div>
    {reader === 'closed' && message && <p role="status">{message}</p>}
    <dialog ref={dialog} className={css.reader} data-book-reader data-size={reader} aria-labelledby={readerTitle}
      onClose={() => { setReader('closed'); onClose(); openButton.current?.focus() }}>
      <header className={css.readerHeader}>
        <div className={css.readerTop}>
          <div><small>{edition.title} · {lesson.subject}</small><h2 id={readerTitle}>{lesson.title}</h2></div>
          <div className={styles.actions}>
            <button type="button" className="study-secondary" onClick={() => setReader(reader === 'full' ? 'compact' : 'full')}>
              {reader === 'full' ? <Minimize2 size={16}/> : <Maximize2 size={16}/>} {reader === 'full' ? 'Minimizar' : 'Tela cheia'}
            </button>
            <button type="button" className="study-secondary" aria-label="Fechar caderno" title="Fechar caderno" onClick={() => dialog.current?.close()}><X size={20}/></button>
          </div>
        </div>
        <div className={css.switcher}>
          <button aria-pressed={view === 'text'} onClick={() => change(id,'text')}><BookOpen size={17}/>Leitura</button>
          <button aria-pressed={view === 'map'} onClick={() => change(id,'map')}><Network size={17}/>Mapa visual</button>
          <div className={css.paging}>
            <button aria-label="Capítulo anterior" disabled={index <= 0} onClick={() => change(visible[index-1])}><ChevronLeft size={19}/></button>
            <span>{index < 0 ? 'Extra' : (index+1)+' / '+visible.length}</span>
            <button aria-label="Próximo capítulo" disabled={index === visible.length-1} onClick={() => change(visible[index+1])}><ChevronRight size={19}/></button>
          </div>
        </div>
      </header>
      <div className={css.readerTools}>
        {paperTools}
        <div className={styles.actions}>
          <button type="button" className="study-secondary" disabled={busy} onClick={download}><Download size={16}/>{busy ? 'Gerando…' : 'Baixar PDF'}</button>
          <button type="button" className="study-secondary" onClick={() => window.print()}><Printer size={16}/>Imprimir</button>
        </div>
      </div>
      {message && <p role="status" className={book.noPrint}>{message}</p>}
        <div className={css.references} data-desk-tools>
          <strong>{!isContestTrack ? 'Como já caiu' : references.length ? 'Base do capítulo' : 'Treino complementar · Confira a relação com o cargo'}</strong>
          {references.map(ref => portalEdition && ref.external
            ? <span key={ref.url}>{ref.label}</span>
            : <DocumentLink key={ref.url} title={lesson.title} file={ref}/>)}
        </div>
        <p className={css.hint}>Selecione um trecho para grifar ou anotar.{nvidia && ' A Lumi também pode explicar a página.'}</p>
        <Annotations key={id+view} edition={edition} chapter={id} view={view} notes={notes} nvidia={nvidia}
          save={(note,open) => {saveNote(note,open); if (!open) setMessage('Salvo em Notas.')}} edit={note => saveNote(note,true)} send={sendNote}>
          <div className={css.tray}>
            <div className={css.frame}>
              <div className={css.page} data-page={view}>
                <div className={css.folio}><span>{edition.title}</span><span>{view === 'map' ? 'Mapa visual' : 'Leitura'} · A4</span></div>
                {view === 'map' ? <>
                  <MindMap id={id} lesson={lesson} svgRef={svg} initialPart={place?.part}/>
                  <p><Passage part="intro" text={lesson.intro}/></p>
                </> : <ChapterReading lesson={lesson}/>}
                <div className={css.quiz}>
                  <strong>Teste de memória · Autoral</strong>
                  <p><Passage part="question" text={lesson.exercise[0]}/></p>
                  <details><summary>Conferir resposta</summary><p><Passage part="solution" text={lesson.exercise[1]}/></p></details>
                </div>
                {worked && <section className={css.quiz} aria-label="Exemplo resolvido">
                  <strong>Exemplo resolvido</strong>
                  <p>{worked.prompt}</p>
                  <ol>{worked.steps.map(step => <li key={step}>{step}</li>)}</ol>
                  <p>{worked.takeaway}</p>
                </section>}
                <div className={css.folio}><span>Trilha da Prova</span><span>{lesson.subject} · {lesson.title}</span></div>
              </div>
            </div>
          </div>
        </Annotations>
        <div className={book.noPrint}>
          {lesson.source && <p>{portalEdition ? lesson.source[0]
            : <a target="_blank" rel="noreferrer" href={lesson.source[1]}>{lesson.source[0]}</a>}</p>}
          <div className={styles.actions}>
            <button aria-pressed={Boolean(reads[id])} onClick={() => onRead(id)}>{reads[id] ? 'Estudado · Desmarcar' : 'Marcar como estudado'}</button>
            {onQuiz && <button className="study-secondary" onClick={() => {
              const practice = chapterPractice([id]).map(item=>item.id)
              onQuiz(extraExercise ? [...practice,extraExercise.id] : practice)
            }}>{ongoing ? 'Retomar simulado' : extraExercise ? 'Resolver 2 exercícios do capítulo' : 'Resolver exercício do capítulo'}</button>}
            {lesson.practice && onPractice && <button className="study-secondary" onClick={() => onPractice(lesson.practice!)}>{ongoing ? 'Retomar simulado' : 'Treinar disciplina'}</button>}
          </div>
        </div>
    </dialog>
  </>
}
