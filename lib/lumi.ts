import { publishedContests as contests, catalogChecked, type Contest } from './exam-catalog'
import { formatPlanDate } from './study-plan'
import { lessons } from './visual-lessons'
import { enemNoticeFile, internalContestNotice } from './contest-documents'
import { subscriptionPlans, trialDays } from './subscription-plans'

export type Destination = 'agenda'|'plano'|'materiais'|'configuracoes'|'notas'|'simulado'|'progresso'|'redacao'|'pesquisar'|'calendario'
export type Context = { today:string; contest?:Contest; enem?:boolean; routine?:string; weakness?:string }
export type Reply = { text:string; go?:Destination; button?:string; source?:string; lesson?:string; ask?:boolean }
const normalize = (s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()

const guide:[RegExp,Destination,string,string][]=[
  [/foto|meu perfil|telefone|meu nome|meu email/,'configuracoes','Meu perfil','Clique no seu avatar ou em Configurações → Meu perfil. Escolha uma foto, preencha os campos e salve. O e-mail de contato é independente do login.'],
  [/senha|entrar|login|criar conta/,'configuracoes','Configurações','Na tela Entrar, escolha Google ou e-mail. Use a mesma conta nos dispositivos para recuperar os estudos sincronizados. A prévia sem login fica neste navegador.'],
  [/assinatura|pagamento|cobran|cartao|cancel|estorno|reembolso|mensalidade|quanto custa|plano pago/,'configuracoes','Assinatura',`Abra Configurações e consulte a assinatura. São ${trialDays} dias de teste. O plano mensal é de ${subscriptionPlans.mensal.price} e o anual, de ${subscriptionPlans.anual.price}.`],
  [/idioma|tema escuro|tema claro|privacidade|manual|configura|historico|instalar|celular|tablet/,'configuracoes','Configurações','Em Configurações você encontra preferências, histórico, privacidade, manual e o guia para instalar no celular ou tablet.'],
  [/prova.*anterior|gabarito|provas antigas/,'pesquisar','Pesquisar concursos','Em Pesquisar concursos, abra os detalhes do concurso e escolha Provas e gabaritos anteriores. Para o Enem, consulte o Calendário do Enem.'],
  [/noticia|aviso|retific/,'pesquisar','Pesquisar concursos','Abra os detalhes do concurso para consultar os comunicados do edital. Para o Enem, veja o calendário da sua trilha.'],
  [/lixeira|(?:editar|apagar|excluir|renomear|recuperar|restaurar).*(?:nota|pagina)|(?:nota|pagina).*(?:editar|apagar|excluir|renomear|recuperar|restaurar)/,'notas','Notas','Em Notas, escolha Editar para continuar escrevendo ou toque no título para renomear. Excluir pede confirmação. Para recuperar, abra a Lixeira e toque em Restaurar. Se a página estiver bloqueada, abra a nota e toque em Desbloquear para editar.'],
  [/anota|grifar|marcar trecho|caderno de notas|minhas notas/,'notas','Notas','Selecione o trecho na apostila e abra Anotar. Escolha Grifar e salvar ou Anotar. Em Notas você pode editar o texto e voltar à origem.'],
  [/apostila|pdf|imprimir|mapa visual|baixar|capitulo/,'materiais','Apostila','Na Apostila, escolha a edição e as matérias. Alterne entre leitura e mapa visual. Use os controles no topo para baixar ou imprimir em A4. Consulte a referência de cada capítulo.'],
  [/caderno de erros|revisar|revisao|errei/,'progresso','Progresso','Em Minha rotina, abra Progresso e escolha um simulado concluído para rever suas respostas, ver a resolução e filtrar as questões que você errou.'],
  [/redacao|escrever|dissertacao/,'redacao','Redação','Escolha a prova e o tema, escreva e clique em Terminei. A versão fica guardada. A correção é uma etapa separada e o histórico fica em Configurações.'],
  [/temporizador|cronometro|questoes/,'simulado','Simulado','Escolha a prova, a disciplina e a quantidade de questões. O cronômetro é opcional.'],
  [/plano|disponibilidade|horas por dia|dias da semana/,'plano','Configurar plano','Em Minha rotina, abra Plano de estudo e defina o objetivo, os dias e a duração. Depois de salvar, confira os blocos na Agenda.'],
  [/progresso|desempenho|evolucao|resultado/,'progresso','Progresso','Em Minha rotina, abra Progresso para conferir a meta da semana e os resultados por matéria. Para trocar o foco, selecione a prova no plano.'],
  [/agenda|rotina|registrar|marcar estudo/,'agenda','Agenda','Em Minha rotina, abra a Agenda e marque os blocos concluídos. As redações e os simulados finalizados entram automaticamente. Registre outros estudos na agenda.'],
  [/pesquisar concurso|buscar concurso|por cidade|escolher concurso/,'pesquisar','Pesquisar concursos','Escolha a trilha Concursos e abra Pesquisar concursos. Use os filtros e confira os detalhes. Selecionar uma prova como objetivo direciona a rotina e a apostila.'],
]
const aliases:Record<string,string[]> = {
  'seedf-73':['seedf','sedf','educacao do distrito federal'], 'trt23-08':['trt23','trt 23','trt mt','trt de mato grosso'], 'ses-df-01':['ses df','sesdf','saude do distrito federal'],
  pmes2603: ['pmesp','pmsp','policia militar de sao paulo'],
  'seap-pe-26': ['seap pe','policia penal pe','policia penal de pernambuco','policial penal pe'],
  tjsp2607:['tj sp','escrevente'], 'spaguas26':['sp aguas','recursos hidricos'], 'iffar-406':['iffar','farroupilha'],
  'ifsudeste-10':['if sudeste','ifsudeste'], 'sjp-545':['sjp','pinhais'], 'seduc-sp-01-2026':['seduc','seduc sp'],cpnu2:['cpnu','cnu 2']}

export function localHelp(question:string,ctx:Context):Reply {
  const q=normalize(question)
  const go:Destination='pesquisar'
  if(/\b(enem|inep)\b/.test(q) && /data|inscr|edital|quando|202[78]/.test(q)) return {
    text:'A referência disponível é a edição de 2026. Não tenho cronograma confirmado do Enem 2027 ou 2028. Confira a publicação do Inep.',
    go:'calendario',button:'Calendário do Enem',source:enemNoticeFile}
  if(/estudar hoje|fazer hoje|estudo hoje|minha dificuldade|melhorar|mais dificuldade|focar/.test(q)) return {
    text:[ctx.routine||'Configure os dias da sua rotina para receber os blocos de hoje.',ctx.weakness].filter(Boolean).join(' '),
    go:ctx.routine?'agenda':'plano',button:ctx.routine?'Ver meu dia':'Plano de estudo'}
  const mentions=(text:string)=>(' '+q+' ').includes(' '+normalize(text)+' ')
  const named=contests.filter(c=>[c.organization,...(aliases[c.id]??[])].some(mentions))
  if (/simulado|trein(ar|o).*escrit|por escrito|quest(ao|oes) dissertativ|tipo de resposta/.test(q) &&
      !/revisar|errei|resultado|gabarito|redacao|agendar/.test(q)) {
    const enem = mentions('enem') || (!named.length && ctx.enem)
    const contest = named[0] ?? ctx.contest
    if (contest || enem) {
      const prova = enem ? 'Enem' : contest!.organization
      const discipline = mentions('portugues') && contest?.id === 'tjsp2607' && !enem ? 'Português em Disciplina' : 'a disciplina'
      return { go:'simulado', button:'Simulado', text:
        'Em Simulado, selecione ' + prova + '. Em Montar simulado, escolha Objetiva para marcar alternativas ou Dissertativa para escrever a resposta. Selecione ' + discipline +
        (enem ? '. Os temas vêm de questões já aplicadas e só aparecem no modo objetivo. No dissertativo, filtre pela disciplina.' : ' e, se quiser, um tema.') +
        ' Defina a quantidade e toque em Iniciar simulado. Ao entregar o treino escrito, compare seu texto com a resolução.' }
    }
    return { go:'simulado', button:'Simulado', text:'Em Concursos · Treino geral, escolha Matemática, Porcentagem ou Razão e proporção para escrever a justificativa. Para treinar por escrito em outras disciplinas, selecione um concurso ou o Enem e escolha Dissertativa.' }
  }
  const year=q.match(/\b20\d{2}\b/)?.[0]
  if(named.length || /vagas?|salario|quant[ao]s? concurso|inscri|remuneracao|quando.*prova|edital|concursos? estao|concursos? (abertos?|em |para |202)/.test(q)){
    // A shared job title cannot establish the state, specialty or edition.
    if (/\b(pm|policia militar|pmesp|pmsp|policia penal|policial penal|seap)\b/.test(q) &&
        (!named.length || /\b(saude|oficial|segundo edital|2 edital)\b/.test(q))) {
      return {text:'Preciso identificar a seleção exata. Tenho Aluno-Soldado da PM-SP (DP-4/321/26) e Policial Penal da SEAP-PE (1/2026). Confira o cargo e a UF.',go,button:'Conferir concursos'}
    }
    const matchRole=contests.filter(c=>[c.title,...(c.roles??[])].some(title=>
      normalize(title).split(' ').some(word=>word.length>=5 && !['concurso','publico','administrativos','analise','fundamental','medio','ensino','tecnico'].includes(word) && new RegExp('\\b'+word+'(?:a|es|s)?\\b').test(q))))
    const active=/abert/.test(q)
    const generic = /^(?:liste |mostrar |ver |tem |quais (?:sao os )?)?(?:todos os )?concursos?(?: estao| abertos?| proximos?| em| de| para| 20\d\d| hoje| no catalogo)*$/.test(q)
    const useFocus=ctx.contest && /essa area|minha area|meu concurso|ness[ea]|meu edital|minha prova|meu foco|desse|dessa/.test(q)
    const base=named.length ? named : generic ? contests : matchRole.length ? matchRole : useFocus ? [ctx.contest!] : []
    const matches=base.filter(c=>(!year||c.exam.startsWith(year)) && (!active||c.registration[0]<=ctx.today && c.registration[1]>=ctx.today))
    if(!matches.length) return {text:'Não encontrei esse recorte no catálogo conferido em '+catalogChecked+'. Isso não confirma ausência de vagas. Informe o órgão ou o cargo, por exemplo TJSP ou professor. Para anos futuros, só exibo provas com data publicada.',go,button:'Consultar catálogo'}
    return {text:'Totais do edital, sem estimar vagas por cargo. Consulta de '+catalogChecked+'.\n'+matches.map(c=>{
      const status=ctx.today<c.registration[0]?'Inscrições a partir de '+formatPlanDate(c.registration[0]):ctx.today>c.registration[1]?'Inscrições encerradas':'Prazo até '+formatPlanDate(c.registration[1])+'. Confira o horário'
      return c.organization+' · '+c.positions+' '+c.paySummary+'. '+status+'. Prova de '+formatPlanDate(c.exam)+'.'
    }).join('\n'),source:matches.length===1?(internalContestNotice(matches[0].id) ?? matches[0].official):undefined,go,button:'Conferir concursos'}
  }
  for(const [re,destination,button,text] of guide) if(re.test(q)) return {text,go:destination,button}
  const lesson=Object.entries(lessons).find(([id,l])=>mentions(l.title)||mentions(id))
  if(lesson) return {text:lesson[1].intro+' '+lesson[1].tip,lesson:lesson[0],go:'materiais',button:'Ver apostila',ask:true}
  return {text:'Posso explicar uma dúvida de estudo com a IA. Para localizar uma função, informe o nome da tela. Para vagas, informe o órgão ou cargo.',ask:true}
}
