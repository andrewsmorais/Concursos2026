import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Users, Bot, Wallet, ChartNoAxesCombined, ShieldCheck } from 'lucide-react'
import { contests } from '../../lib/exam-catalog'
import { summarize, type Breakdown, type Report } from '../../lib/metrics'
import css from './admin.module.css'

const colors = ['#4854e9','#119e84','#f4a73a','#a6afcb']
const brl = (n:number, digits=2) => n.toLocaleString('pt-BR',{ style:'currency',currency:'BRL',maximumFractionDigits:digits })
const percent = (n:number|null) => n == null ? '—' : n.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%'
const agents:Record<string,string> = { essay:'Redação',question:'Correção de questão',plan:'Plano de estudo',lesson:'Apostila',help:'Lumi' }

function Pie({data}:{data:Breakdown[]}) {
  const total=data.reduce((n,r)=>n+r.n,0)
  let end=0
  const stops=data.map((r,i)=>{
    const start=end
    end+=100*r.n/total
    return colors[i]+' '+start+'% '+end+'%'
  })
  return <div className={css.pie}>
    <div aria-hidden="true" style={{background:total?'conic-gradient('+stops.join(',')+')':'#e8ecf6'}}><strong>{total}<small>alunos</small></strong></div>
    <div>{data.map((r,i)=><p key={r.label}><i style={{background:colors[i]}}/>{r.label} <b>{r.n} · {percent(100*r.n/total)}</b></p>)}
      {!total && <small>Aguardando o primeiro acesso.</small>}</div>
  </div>
}

function BreakdownBars({data}:{data:Breakdown[]}) {
  const sum=data.reduce((n,r)=>n+r.n,0)
  return sum ? data.map(({label,n})=><div className={css.bar} key={label}>
    <div>{label}<b>{n} · {percent(100*n/sum)}</b></div>
    <div><i style={{width:(100*n/sum)+'%'}} /></div>
  </div>) : <p>Sem registros para exibir.</p>
}

function Sales({from,to,days}:{from:string;to:string;days:Map<string,number>}) {
  const len=(Date.parse(to)-Date.parse(from))/86400000+1
  const amounts = new Map<string,number>()
  for (let i=0;i<len;i++){
    const iso = new Date(Date.parse(from)+86400000*i).toISOString().slice(0,10)
    const label = len>31 ? iso.slice(5,7)+'/'+iso.slice(2,4) : iso.slice(8)+'/'+iso.slice(5,7)
    amounts.set(label,(amounts.get(label)??0)+(days.get(iso)??0))
  }
  const max=Math.max(1,...amounts.values())
  return <><small>Vendas brutas por {len>31?'mês':'dia'} de pagamento</small>
    <div className={css.sales}>{[...amounts].map(([day,n],i)=>
      <div key={day} title={day+' · '+brl(n/100)} tabIndex={0} aria-label={day+' · '+brl(n/100)}>
        <i style={{height:(n*100/max)+'%'}}/><span>{i % Math.ceil(amounts.size/6)===0 ? day:''}</span>
      </div>)}</div>
    <details><summary>Ver valores por data</summary>{[...days].map(([d,n])=><p key={d}>{d.split('-').reverse().join('/')} · {brl(n/100)}</p>)}
    {!days.size && <p>Sem pagamentos no período.</p>}</details></>
}

export default function Dashboard({report:r,dates,today,registered}:{report?:Report;registered?:number;dates:{from:string;to:string;invalid:boolean};today:string}) {
  const m=r && summarize(r)
  const labels = new Map(contests.map(c=>[c.id,c.organization]))
  labels.set('enem','Enem')
  labels.set('concursos','Concursos sem foco escolhido')
  const focus=new Map<string,number>()
  for(const row of r?.focus??[]) {
    const name=labels.get(row.label)??'Outras edições'
    focus.set(name,(focus.get(name)??0)+row.n)
  }
  return <main className={css.page}>
    <div className={css.wrap}>
      <div className={css.top}><Link href="/portal"><ArrowLeft size={17}/> Portal do aluno</Link><span><ShieldCheck size={17}/> Super Admin</span></div>
      <header><div><h1>Visão do negócio</h1><small>Trilha da Prova · Horário de Brasília</small></div>
        <form><label>De<input type="date" name="de" max={today} required defaultValue={dates.from}/></label>
        <label>Até<input type="date" name="ate" max={today} required defaultValue={dates.to}/></label>
        <button>Aplicar</button><Link href="/super-admin">Este mês</Link></form>
      </header>
      {dates.invalid && <p role="alert">Escolha até 366 dias, sem datas futuras. Mostrando o mês atual.</p>}
      <p className={css.flag}>Asaas Sandbox · Pagamentos de teste. Os custos de IA podem ser reais.</p>
      {!r || !m ? <p role="alert">Não foi possível consultar as métricas. Tente novamente em instantes.</p> : <>
        <div className={css.kpis}>
          <article><Wallet/> Vendas brutas<strong>{brl(m.gross/100)}</strong><small>{m.count} pagamentos no período</small></article>
          <article><Users/> Assinaturas ativas<strong>{r.paid}</strong><small>Hoje, com pagamento em dia</small></article>
          <article><ChartNoAxesCombined/> Conversão<strong>{percent(m.conversion)}</strong><small>{r.converted} de {r.started} novos alunos pagaram até hoje</small></article>
          <article><Bot/> Custo estimado de IA<strong>{m.cost==null?'Incompleto':brl(m.cost,5)}</strong><small>{m.calls} chamadas registradas</small></article>
        </div>
        <div className={css.grid}>
          <article><h2>Vendas no período</h2><Sales days={m.days} from={dates.from} to={dates.to}/></article>
          <article><h2>Assinaturas hoje</h2><Pie data={r.groups}/><small>Outras inclui testes encerrados e renovações canceladas. Sem cobertura inclui cobranças sem vigência.</small></article>
          <article><h2>Do cadastro à compra</h2>
            <dl>{[
              ['Contas cadastradas',registered??'—'],
              ['Contas sem acesso ao portal',registered==null?'—':registered-r.members],
              ['Cadastros sem pagamento',registered==null?'—':registered-r.members+r.neverPaid],
              ['Primeiros acessos no período',r.started],['Abriram checkout no período',r.orders],
              ['Abriram checkout e nunca pagaram',r.abandoned],
              ['Total de alunos que iniciaram o teste',r.members],['Última sincronização dentro do período',r.synced]
            ].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <small>Cadastros incluem contas de teste e contas que ainda não entraram. A conversão considera quem iniciou o teste no período.</small>
          </article>
          <article><h2>Objetivo dos alunos</h2><small>Foco atual por perfil sincronizado</small>
            <BreakdownBars data={[...focus].map(([label,n])=>({label,n}))}/>
          </article>
          <article><h2>Movimentações</h2><dl>
            <div><dt>Estornos concluídos ({r.refunds.length})</dt><dd>{brl(m.refunds/100)}</dd></div>
            <div><dt>Vendas menos estornos</dt><dd>{brl(m.balance/100)}</dd></div>
            <div><dt>Cobranças excluídas sem pagamento</dt><dd>{r.cancelled}</dd></div>
            <div><dt>Assinaturas canceladas desde o início</dt><dd>{r.cancelledSubscriptions}</dd></div>
          </dl><small>Sem deduzir taxas e impostos. Exclusões contam na primeira conciliação que identificou o cancelamento.</small></article>
          <article><h2>Planos mais vendidos</h2><small>Pagamentos, incluindo renovações</small><BreakdownBars data={m.plans.sort((a,b)=>b.n-a.n)}/></article>
        </div>
        <article><h2>Consumo por agente <ArrowUpRight size={18}/></h2>
          <small>Apenas chamadas com resposta do provedor. Valores estimados pelas tarifas configuradas na data de uso, sem descontos por cache.</small>
          <div className={css.table}><table><thead><tr><th>Atividade</th><th>Provedor e modelo</th><th>Chamadas</th><th>Tokens de entrada</th><th>De saída</th><th>Estimativa</th></tr></thead>
          <tbody>{r.ai.map(a=><tr key={a.provider+a.agent+a.model}><td>{agents[a.agent]??a.agent}</td><td>{a.provider}<small>{a.model}</small></td><td>{a.calls}</td>
          <td>{a.inputs??'—'}</td><td>{a.outputs??'—'}</td><td>{a.missing?a.missing+' sem tarifa ou consumo':brl(a.cost??0,6)}</td></tr>)}</tbody></table></div>
          {!r.ai.length && <p>Nenhuma chamada registrada neste intervalo.</p>}
        </article>
      </>}
    </div>
  </main>
}
