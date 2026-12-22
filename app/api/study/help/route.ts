import { availableFeedback } from '../../../../lib/feedback.server'
import { recordUsage } from '../../../../lib/usage.server'
import { localHelp } from '../../../../lib/lumi'
import { studyDate } from '../../../../lib/study-plan'
import { lessons } from '../../../../lib/visual-lessons'

let recent:number[]=[]
export async function POST(request:Request) {
  const json=(answer:string,status=200)=>Response.json({answer},{status,headers:{'Cache-Control':'no-store'}})
  const origin = request.headers.get('origin')
  if(!availableFeedback().lumi) return json('A IA está indisponível. A ajuda do portal continua disponível.',503)
  if(!origin || !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) || new URL(origin).host!==request.headers.get('host')
    || !request.headers.get('content-type')?.startsWith('application/json')) return json('Origem inválida.',403)
  if(Number(request.headers.get('content-length'))>4096) return json('Resuma sua pergunta.',413)
  const body=await request.json().catch(()=>null)
  const q=typeof body?.question==='string'?body.question.trim():''
  if(!q || q.length>500 || /@|\d{9}|\b(?:sk-|nvapi-|senha|cpf|telefone)/i.test(q)) return json('Use até 500 caracteres, sem dados pessoais ou chaves.',400)
  const local=localHelp(q,{today:studyDate(),due:0})
  if(!local.ask) return json(local.text)
  recent=recent.filter(at=>Date.now()-at<60000)
  if(recent.length>=6) return json('Limite de perguntas por minuto atingido. Tente novamente em instantes.',429)
  recent.push(Date.now())
  const model=process.env.NVIDIA_MODEL!
  const lesson=local.lesson ? lessons[local.lesson] : undefined
  const source=lesson ? lesson.intro+' '+lesson.tip : ''
  try {
    const result=await fetch('https://integrate.api.nvidia.com/v1/chat/completions',{
      method:'POST',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(25000),
      headers:{Authorization:'Bearer '+(process.env.NVIDIA_LUMI_API_KEY||process.env.NVIDIA_API_KEY),'Content-Type':'application/json'},
      body:JSON.stringify({model,max_tokens:440,
        ...(/^nvidia\/nemotron-3[.-]/i.test(model)?{chat_template_kwargs:{enable_thinking:false}}:{}),
        messages:[{role:'system',content:'Você é Lumi, tutora de Enem e concursos da Trilha da Prova. Responda só a dúvidas de estudo em português, em até 120 palavras. Use um exemplo e proponha um passo de treino. Não crie cursos, redações prontas ou apostilas. Não invente interfaces, dados pessoais, pagamentos, editais, vagas ou prazos. Para esses assuntos indique a função correspondente do portal ou informe que não tem a informação. Você não altera contas nem consulta sites.'+source},
          {role:'user',content:q}]})
    })
    if(result.ok){
      const data=await result.json()
      await recordUsage('help','NVIDIA',model,data.usage)
      const answer=data.choices?.[0]?.message?.content
      if(typeof answer==='string' && answer.trim())return json(answer.trim().slice(0,2800))
    }
  } catch { /* No automatic paid provider fallback. */ }
  return json('A Lumi não conseguiu consultar a NVIDIA. Tente novamente em instantes.',502)
}
