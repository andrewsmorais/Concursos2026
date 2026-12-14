'use client'
import {useState} from 'react'
export default function Home(){
 const [portal,go]=useState(false)
 const [goal,set]=useState('Enem')
 const [answer,choose]=useState('')
 return <><header><button onClick={()=>go(false)}>◒ Trilha da Prova</button><button onClick={()=>go(!portal)}>{portal?'Voltar ao site':'Acessar portal ↗'}</button></header>
 <main><section><small>DEMONSTRAÇÃO LOCAL</small>
 <h1>{portal?'Seu próximo passo':'Do edital ao dia da prova.'}</h1>
 <p>{portal?'Escolha uma trilha para experimentar uma questão.':'Organize as datas do Enem e dos concursos, treine com simulados e revise suas redações em um só lugar.'}</p>
 {portal?['Enem','Concursos'].map(x=><button key={x} aria-pressed={goal===x} onClick={()=>{set(x);choose('')}}>{x}</button>):<><button onClick={()=>go(true)}>Experimentar o portal →</button><p>7 dias grátis sem cartão. Depois, R$ 37,90/mês se você assinar.</p></>}
 </section><article><small>{portal?goal.toUpperCase()+'  /  MATEMÁTICA':'SEU PLANO DE ESTUDO'}</small>
 {portal?<><h2>{goal==='Enem'?'Você acertou 36 de 45 questões. Qual foi o percentual?':'Um edital prevê 120 vagas. Quantas correspondem a 20%?'}</h2>
 {(goal==='Enem'?['70%','80%','90%','95%','100%']:['12','20','24','30']).map(x=><button key={x} aria-pressed={answer===x} onClick={()=>choose(x)}>{x}</button>)}
 <p aria-live="polite">{answer&&((answer===(goal==='Enem'?'80%':'24')?'Acertou! ':'Revise o cálculo. ')+(goal==='Enem'?'36 ÷ 45 = 0,8 ou 80%.':'120 × 0,20 = 24 vagas.'))}</p><button onClick={()=>window.print()}>Imprimir / PDF</button></>:['Calendário e meus concursos','Simulados com correção','Redação e revisão com IA','Cadernos para imprimir'].map((x,i)=><h3 key={x}>0{i+1}　{x}</h3>)}</article></main><footer>Prévia do projeto • Sem cadastro, envio de e-mail ou cobrança. Recursos apresentados em desenvolvimento.</footer></>
}
