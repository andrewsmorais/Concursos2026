import {useRef,useState} from 'react'
import { ArrowRight, Send, X } from 'lucide-react'
import { localHelp, type Destination, type Reply } from '../../lib/lumi'
import { dayBlocks, studyDate, studyWeek, cycleSubjects, type StudyPlan, type TopicPerformance } from '../../lib/study-plan'
import { topicLabels } from '../../lib/study'
import type { Contest } from '../../lib/exam-catalog'
import { Lumi } from './study-today'
import { StudyPdf } from './study-pdf'
import css from './lumi.module.css'

type Message={question:string; reply:Reply; ai?:boolean}

export default function Helper({contest,enem,plan,groups,stats,enabled,navigate}:{
  enem:boolean
  contest?:Contest; plan?:StudyPlan; groups:ReturnType<typeof cycleSubjects>; stats:TopicPerformance[]
  enabled:boolean; navigate:(target:Destination,button?:string)=>void
}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [input,setInput]=useState('')
  const [messages,setMessages]=useState<Message[]>([])
  const [busy,setBusy]=useState(false)
  const last=messages.at(-1)
  const tail=useRef<HTMLDivElement>(null)
  function add(message:Message){
    setMessages(old=>[...old.slice(-5),message])
    requestAnimationFrame(()=>tail.current?.scrollIntoView({block:'end'}))
  }
  function ask(question:string){
    if(!question.trim()||busy)return
    const today=studyDate()
    const scheduled=plan && studyWeek(plan,today,contest?.exam).some(s=>s.date===today)
    const tasks=scheduled ? dayBlocks(plan,today,groups).filter(b=>!b.done) : []
    const routine=plan ? !scheduled?'Hoje não há blocos previstos.':tasks.length?
      'Na agenda de hoje, faltam estes blocos: '+tasks.map(b=>b.title+' ('+b.minutes+' min)').join(', ')+'.':'Você completou os blocos de hoje.' : undefined
    const weak=stats.find(s=>s.answered>=3 && s.correct<s.answered)
    const weakness=weak ? 'Vale revisar '+topicLabels[weak.topic]+'. Você acertou '+weak.correct+' de '+weak.answered+' questões recentes.':undefined
    const reply=localHelp(question,{today,contest,enem,routine,weakness})
    if(reply.ask && !enabled && !reply.lesson) reply.text='A IA está desativada neste ambiente. Posso orientar sobre o portal, conferir vagas ou localizar uma matéria na apostila.'
    add({question,reply})
    setInput('')
  }
  async function ai(message:Message){
    setBusy(true)
    try{
      const response=await fetch('/api/study/help',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:message.question})})
      const data=await response.json()
      add({question:'',reply:{text:data.answer},ai:response.ok})
    }catch{add({question:'',reply:{text:'A conexão falhou. Tente novamente mais tarde.'}})}
    finally{setBusy(false)}
  }
  return <div className={css.help}>
    <button type="button" className={css.launch} aria-label="Como posso te ajudar?" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>
      <Lumi/><span>Como posso te ajudar?</span>
    </button>
    <dialog ref={dialog} className={css.window} aria-labelledby="lumi-heading">
      <div className={css.head}><Lumi/><div><strong id="lumi-heading">Lumi</strong><small>Assistente da Trilha da Prova</small></div>
        <button type="button" className="study-secondary" aria-label="Fechar ajuda" onClick={()=>dialog.current?.close()}><X size={18}/></button>
      </div>
      <div className={css.conversation} aria-live="polite">
        <p>Como posso te ajudar? Posso consultar seu plano, explicar uma função ou conferir o catálogo.</p>
        {!last && ['O que estudar hoje?',contest?'Quantas vagas no meu concurso?':'Quais concursos estão abertos?', 'Como usar o simulado?', 'Como trocar a foto?'].map(q=>
          <button key={q} type="button" className="study-secondary" onClick={()=>ask(q)}>{q}</button>)}
        {messages.map(({question,reply,ai},i)=><div key={i}>
          {question && <p className={css.user}>{question}</p>}
          <p>{ai && <small>Resposta da NVIDIA · Confira com a referência de estudo</small>}{reply.text}</p>
          {reply.go && <button className="study-secondary" onClick={()=>{dialog.current?.close();navigate(reply.go!,reply.button)}}>{reply.button} <ArrowRight size={14}/></button>}
          {reply.source && (reply.source.startsWith('/editais/')
            ? <StudyPdf title="Edital do concurso" source={reply.source}>Ler edital</StudyPdf>
            : <a target="_blank" rel="noopener noreferrer" href={reply.source}>Fonte oficial ↗</a>)}
        </div>)}
        {enabled && last?.reply.ask && !busy && <>
          <small>Somente esta pergunta será enviada à NVIDIA. Evite dados pessoais e informações sigilosas.</small>
          <button onClick={()=>ai(last)}>Explicar com IA</button>
        </>}
        {busy && <p role="status">A Lumi está preparando a explicação…</p>}
        <div ref={tail}/>
      </div>
      <form onSubmit={event=>{event.preventDefault();ask(input)}}>
        <input aria-label="Pergunte à Lumi" value={input} maxLength={500} onChange={e=>setInput(e.target.value)} placeholder="Escreva sua dúvida…"/>
        <button disabled={busy||!input.trim()} aria-label="Enviar pergunta"><Send size={17}/></button>
      </form>
    </dialog>
  </div>
}
