import { pmesp2025, pmesp2026, tjsp2025 } from './exam-history-sources'
import { seresWritingFile } from './contest-documents'
import { enemEditions } from './exam-catalog'
import { essayPaper } from './exam-history'
import { writingThemes } from './study'
import type { Track } from './study'

export type WritingTopic = {
  id: string; title: string; label: string; year?: number; source?: string
  guide?: readonly [string, ...string[]]; model?: readonly string[]
}

const enemPractice: WritingTopic[] = [
  {
    id: 'enem-treino-inclusao-digital',
    title: 'Desafios para garantir o acesso a serviços públicos digitais no Brasil',
    label: 'Enem · Treino autoral · Inclusão digital',
    guide: [
      'Imagine um município que passou a oferecer agendamentos de saúde pela internet. Parte dos moradores ganha tempo, enquanto outros dependem de terceiros para acessar o serviço. Redija um texto dissertativo-argumentativo sobre o tema e apresente uma proposta de intervenção que respeite os direitos humanos.',
      'Delimite o que significa ter acesso. Você pode discutir a conexão à internet, a acessibilidade da plataforma ou a possibilidade de usar o serviço com autonomia.',
      'Explique como cada barreira escolhida produz uma consequência concreta. Retome uma delas ao definir quem pode agir e como.',
    ],
  },
  {
    id: 'enem-treino-calor-urbano',
    title: 'Caminhos para reduzir a exposição desigual ao calor nas cidades brasileiras',
    label: 'Enem · Treino autoral · Calor urbano',
    guide: [
      'Imagine dois trajetos a pé numa mesma cidade em um dia quente. Um tem sombra e locais para descanso. O outro atravessa vias largas e calçadas sem árvores. Redija um texto dissertativo-argumentativo sobre o tema e apresente uma proposta de intervenção que respeite os direitos humanos.',
      'Explique por que as condições de um bairro podem mudar a exposição ao calor. Relacione um fator urbano a um efeito sobre a vida das pessoas.',
      'Ao propor uma ação, diga quais lugares seriam priorizados e como o agente responsável poderia acompanhar o resultado.',
    ],
  },
  {
    id: 'enem-treino-bibliotecas',
    title: 'Desafios para ampliar o acesso de jovens à leitura por meio de bibliotecas públicas',
    label: 'Enem · Treino autoral · Acesso à leitura',
    guide: [
      'Uma biblioteca tem acervo disponível, mas funciona apenas no horário em que muitos jovens estudam ou trabalham. Em outro bairro, o espaço abre mais tarde, porém é difícil chegar até lá. Redija um texto dissertativo-argumentativo sobre o tema e apresente uma proposta de intervenção que respeite os direitos humanos.',
      'Diferencie a existência de um serviço da possibilidade de usá-lo. Escolha obstáculos distintos e mostre por que eles afetam o público do tema.',
      'Vincule a intervenção a um obstáculo discutido, indicando como a medida chegaria aos jovens que têm menos acesso.',
    ],
  },
]

const vunespWritingCriteria = [
  ['Tema e gênero','O texto responde ao recorte exato da proposta e segue o gênero dissertativo-argumentativo em prosa?'],
  ['Coerência e argumentação','A introdução apresenta uma tese, os argumentos a sustentam e a conclusão é coerente com o desenvolvimento?'],
  ['Língua portuguesa','A escrita respeita a norma-padrão, com escolhas lexicais precisas e revisão de pontuação, regência e concordância?'],
  ['Coesão','As retomadas, os conectivos e a progressão entre frases e parágrafos ajudam o leitor a acompanhar o raciocínio?'],
] as const

export function vunespWriting(contestId: string | undefined) {
  if (contestId === 'pmes2603') return {
    name: 'Aluno-Soldado da PM-SP',
    format: 'Texto dissertativo-argumentativo em prosa, em até 30 linhas na folha definitiva.',
    criteria: vunespWritingCriteria,
  }
  if (contestId === 'tjsp2607') return {
    name: 'Escrevente do TJSP',
    format: 'Texto dissertativo-argumentativo em prosa. Defenda um ponto de vista e use os textos de apoio como ponto de partida.',
    criteria: vunespWritingCriteria,
  }
}

export function contestWritingRubric(contestId: string | undefined) {
  if (contestId === 'ses-df-01') return {
    name:'Administrador da SES-DF',scale:30,
    format:'Cebraspe · texto dissertativo sobre atualidades em até 30 linhas. Mínimo de 15 pontos. Da nota de conteúdo, desconte seis vezes o número de erros dividido pelas linhas escritas.',
    criteria:[
      ['Conteúdo','Respondi a cada aspecto pedido com uma ideia e uma evidência concreta?'],
      ['Estrutura','Cada parágrafo desenvolve uma etapa do raciocínio e se conecta à tese?'],
      ['Linguagem','Revisei a grafia, as escolhas de palavras e a construção dos períodos?'],
    ] as const,
  }
  if (contestId === 'trt23-08') return {
    name:'Técnico Judiciário do TRT-23',scale:10,fcc:true,
    format:'FCC · dissertação argumentativa de 20 a 30 linhas. Mínimo de 6 pontos ou 4,80 nas hipóteses do item 13.12.2.1 do edital.',
    criteria:[
      ['Recorte temático · até 2','Defendi uma posição precisa dentro do recorte da proposta?'],
      ['Interpretação crítica · até 2','Analisei o texto de apoio, em vez de copiar suas frases?'],
      ['Progressão textual · até 3','Os exemplos fazem o argumento avançar até a conclusão?'],
      ['Norma-padrão · até 3','Conferi concordância, regência e pontuação na versão final?'],
    ] as const,
  }
  if (contestId === 'seedf-73') return {
    name:'Analista de Apoio Administrativo da SEEDF',scale:40,quadrix:true,
    format:'Quadrix · texto dissertativo de 20 a 30 linhas sobre o conteúdo programático. Mínimo de 20 pontos. Dê de 0 a 3 em cada critério. A soma ponderada é dividida por 0,75.',
    criteria:[
      ['Conteúdo e atendimento ao comando · peso 7,5','Respondi a todos os pontos e justifiquei as decisões com conceitos do programa?'],
      ['Organização textual · peso 1,5','Cada argumento tem uma função, com começo, desenvolvimento e conclusão?'],
      ['Domínio da língua · peso 1','A escrita segue o padrão formal e o vocabulário é preciso?'],
    ] as const,
  }
  if (contestId === 'seduc-sp-01-2026') return {
    name:'Professor de Língua Portuguesa da Seduc-SP',scale:10,manualScore:true,
    format:'FGV · duas questões, com até 20 linhas e 10 pontos por resposta. Na prova completa, é preciso obter ao menos 10 pontos somados e nota acima de zero em cada questão.',
    criteria:[
      ['Adequação ao tema','Responda às tarefas e ao recorte pedagógico da questão. Até 2 pontos.'],
      ['Domínio do conteúdo','Relacione o conteúdo específico ao Currículo Paulista e à situação proposta. Até 4 pontos.'],
      ['Fundamentação didática','Explique e justifique a intervenção, a sequência ou a avaliação escolhida. Até 2 pontos.'],
      ['Coerência e coesão','Organize a resposta de modo que cada argumento prepare o passo seguinte. Até 1 ponto.'],
      ['Norma-padrão','Revise grafia, regência, concordância e pontuação. Até 1 ponto.'],
    ] as const,
  }
  if (contestId === 'seap-pe-26') return {
    name:'Policial Penal de Pernambuco', scale:10,
    format:'Cebraspe · texto de atualidades, com até 30 linhas. Nota de conteúdo até 10. A banca desconta duas vezes o número de erros dividido pelas linhas escritas. Mínimo de 5 pontos.',
    criteria:[
      ['Conteúdo','Respondi aos aspectos pedidos e expliquei as relações de causa e consequência?'],
      ['Organização','A tese está clara e a progressão entre os parágrafos evita repetição?'],
      ['Língua portuguesa','Revisei grafia, morfossintaxe e propriedade vocabular?'],
      ['Limite de linhas','O texto definitivo cabe em 30 linhas e permanece no tema?'],
    ] as const,
  }
  if (contestId === 'sjp-545') return {
    name:'Agente Administrativo de São José dos Pinhais', scale:20,
    format:'Instituto AOCP · dissertação de 15 a 25 linhas, com 20 pontos disponíveis e mínimo de 12.',
    criteria:[
      ['Tema e argumentação','As informações e os argumentos respondem ao recorte proposto? Até 5 pontos.'],
      ['Norma-padrão','Revisei grafia, pontuação, concordância e regência? Até 5 pontos.'],
      ['Coerência e coesão','Há progressão, relações explícitas e ausência de contradição? Até 5 pontos.'],
      ['Tipo textual','O texto é dissertativo-argumentativo, bem organizado e com vocabulário adequado? Até 5 pontos.'],
    ] as const,
  }
  const vunesp = vunespWriting(contestId)
  return vunesp && { ...vunesp, scale:40 }
}

const cpnuAdministration = 'https://conhecimento.fgv.br/sites/default/files/concursos/bloco-tematico-5-administracao-bl5-tipo-1.pdf'
const contestTopics: Record<string, WritingTopic[]> = {
  'ses-df-01': [
    {id:'ses-acesso',title:'Acesso aos serviços públicos digitais',label:'SES-DF · Treino autoral · Inclusão digital',
      guide:['Em até 30 linhas, explique duas causas da exclusão digital, seu efeito sobre o acesso a um serviço e uma forma de avaliar uma solução.',
        'Compare dificuldade de conexão e dificuldade de uso.','Escolha uma medida que revele quantos pedidos chegam ao fim.'],
      model:['Quando o agendamento depende de um aplicativo, ter um telefone não garante atendimento. O custo da conexão pode impedir o envio dos documentos, e uma interface pouco acessível pode fazer o usuário abandonar o pedido.',
        'Uma solução é combinar atendimento assistido nas unidades com um formulário que permita retomar o preenchimento. O primeiro recurso oferece orientação e o segundo evita perder os dados quando a conexão falha.',
        'Para avaliar a mudança, a administração pode comparar a proporção de pedidos concluídos em cada canal antes e depois do ajuste. A diferença entre regiões ajuda a localizar barreiras persistentes.',
        'Comentário. A resposta distingue as causas e liga cada medida ao problema que pretende resolver.']},
    {id:'ses-clima',title:'Calor extremo e desigualdade nas cidades',label:'SES-DF · Treino autoral · Atualidades',
      guide:['Discuta em até 30 linhas como a organização urbana afeta a exposição ao calor. Apresente uma consequência social, uma medida imediata e uma ação de longo prazo.',
        'Parta de uma situação urbana concreta.','Diferencie atendimento emergencial de prevenção.'],
      model:['Uma pessoa que espera o ônibus sob o sol enfrenta um risco que depende, em parte, das escolhas de urbanização. A falta de árvores e de cobertura nos pontos agrava a exposição de quem precisa se deslocar nos horários mais quentes.',
        'Durante um alerta, as autoridades podem abrir pontos de hidratação próximos a terminais e divulgar seus horários. A medida atende ao risco imediato, mas perde efeito quando o serviço é interrompido.',
        'A arborização planejada e a instalação de abrigos permanentes reduzem a exposição recorrente. Dar prioridade às rotas com maior espera e menor sombra aproxima o investimento de quem mais precisa dele.',
        'Comentário. O exemplo do transporte dá unidade aos três aspectos pedidos.']},
  ],
  'trt23-08': [
    {id:'trt-tempo',title:'Disponibilidade digital e tempo de descanso',label:'TRT-23 · Treino autoral · Trabalho',
      guide:['Texto de apoio. Uma equipe pode resolver problemas a qualquer hora, mas cada alerta também interrompe o descanso de quem o recebe. Em uma dissertação de 20 a 30 linhas, defenda uma posição sobre o efeito da disponibilidade permanente na qualidade do trabalho.',
        'Diferencie a possibilidade de contato da expectativa de resposta imediata.','Examine uma situação que pareça contrariar sua tese.'],
      model:['A comunicação instantânea permite coordenar equipes distantes, mas a expectativa de resposta contínua reduz a autonomia que a tecnologia prometia oferecer. Preservar intervalos de descanso favorece a qualidade das decisões.',
        'Uma mensagem sem indicação de prazo pode levar toda a equipe a interromper o descanso por uma tarefa que só será avaliada no dia seguinte. O custo coletivo dessa incerteza supera o pequeno ganho de rapidez.',
        'Há serviços em que uma ocorrência exige ação imediata. Ainda assim, uma escala de plantão permite identificar quem deve responder sem manter todos em alerta.',
        'Comentário. O último parágrafo enfrenta uma objeção sem abandonar a posição inicial.']},
    {id:'trt-linguagem',title:'Clareza e precisão na comunicação pública',label:'TRT-23 · Treino autoral · Cidadania',
      guide:['Texto de apoio. Uma explicação abreviada pode ser mais acessível e, ao omitir uma exceção, induzir o leitor ao erro. Redija de 20 a 30 linhas sobre a possibilidade de simplificar a comunicação de instituições públicas sem comprometer a precisão.',
        'Escolha um ato que exija uma decisão do leitor.','Mostre como conservar ressalvas importantes.'],
      model:['Uma comunicação pública precisa permite ao cidadão entender o que lhe cabe fazer. A presença de termos técnicos é justificável quando protege uma distinção relevante, desde que o leitor consiga identificar suas consequências.',
        'Considere uma convocação que apresenta a base normativa antes de indicar o prazo. Um leitor pode conhecer a razão do ato e ainda assim perder a data de entrega. Abrir o texto com a ação esperada reduz esse risco.',
        'As exceções podem aparecer junto à regra que modificam, com exemplos e referência à norma. Assim, clareza e rigor se reforçam porque a informação permanece íntegra e se torna utilizável.',
        'Comentário. A reorganização da convocação mostra uma solução para a tensão apresentada no tema.']},
  ],
  'seedf-73': [
    {id:'see-dados',title:'Proteção de dados na secretaria escolar',label:'SEEDF · Treino autoral · Gestão de documentos',
      guide:['Uma escola deve informar às famílias a situação das matrículas. Em 20 a 30 linhas, explique o risco de divulgar uma lista nominal aberta, proponha um fluxo de consulta e descreva como fiscalizar o acesso.',
        'Aplique finalidade e necessidade ao caso.','Distinga informação pública do atendimento individual.'],
      model:['A escola precisa comunicar o resultado da matrícula a cada responsável. A publicação de nomes associados a pendências permite que terceiros conheçam a situação de estudantes sem necessidade para esse atendimento.',
        'A secretaria pode divulgar o calendário e as instruções de consulta a todos e reservar o resultado individual a um canal com identificação do responsável. No balcão, a equipe deve verificar o vínculo antes de informar a pendência.',
        'A gestão deve limitar permissões por função, registrar consultas e revisar acessos quando um servidor muda de setor. A conferência periódica desses registros permite investigar usos indevidos.',
        'Comentário. O texto trata de risco, atendimento e controle em parágrafos separados.']},
    {id:'see-material',title:'Controle de materiais na escola',label:'SEEDF · Treino autoral · Administração de materiais',
      guide:['O sistema aponta saldo de papel, mas o almoxarifado está vazio. Em 20 a 30 linhas, explique como investigar a divergência, corrigir os registros e reduzir o risco de nova falta.',
        'Separe a contagem física da apuração documental.','Considere o tempo entre o pedido e a entrega.'],
      model:['Um saldo positivo sem material disponível exige apuração antes de qualquer ajuste. A equipe deve refazer a contagem, conferir a unidade utilizada e registrar a data de corte do inventário.',
        'O confronto das notas de recebimento e das requisições de saída pode revelar que caixas foram lançadas como resmas ou que uma retirada ficou sem registro. A correção deve ser documentada e aprovada segundo a rotina da unidade.',
        'Para prevenir nova falta, a escola pode registrar as saídas no momento da entrega e programar contagens regulares. Um ponto de reposição que considere consumo e prazo de fornecimento permite agir antes de esgotar o saldo.',
        'Comentário. A solução conserva o histórico do problema e separa controle de estoque de planejamento da compra.']},
  ],
  'seduc-sp-01-2026': [
    {id:'seduc-fgv-1',title:'Questão 1 · Inferência e leitura de notícias',label:'Seduc-SP · Língua Portuguesa · FGV · Caderno de treino',
      guide:['Uma turma do 9º ano confunde informação explícita com inferência na leitura de notícias. Em até 20 linhas, proponha uma atividade, explique como ela trata o problema e diga como verificaria a aprendizagem.',
        'Compare respostas a uma mesma notícia e peça que o aluno marque as pistas no texto.',
        'Diga qual evidência permite reconhecer o progresso mesmo quando a interpretação inicial estava errada.'],
      model:['Eu selecionaria uma notícia curta com título, corpo e imagem e proporia duas questões: localizar o fato central e inferir o efeito de uma escolha do título. Em duplas, os estudantes marcariam as passagens usadas para cada resposta.',
        'Na discussão, organizaria no quadro três colunas, com informação explícita, conclusão inferida e pistas. A turma compararia uma inferência defensável com uma leitura sem apoio no texto.',
        'Para verificar a aprendizagem, entregaria um novo texto e pediria uma inferência acompanhada de duas pistas. A resposta seria avaliada pela pertinência da conclusão e pela ligação com as evidências.',
        'Comentário. A proposta especifica a habilidade, descreve uma intervenção de leitura e define uma evidência para a avaliação.'] },
    {id:'seduc-fgv-2',title:'Questão 2 · Artigo de opinião e reescrita',label:'Seduc-SP · Língua Portuguesa · FGV · Caderno de treino',
      guide:['Em uma turma do Ensino Médio, artigos de opinião apresentam exemplos pertinentes que não são ligados à tese. Em até 20 linhas, descreva uma sequência de revisão e o critério que usará para comparar as versões.',
        'Mostre uma diferença concreta entre ter um exemplo e explicar como ele apoia a tese.',
        'Proponha uma reescrita breve, com uma ação explícita para o estudante e uma forma de conferir o efeito.'],
      model:['A turma destacaria a tese e escreveria na margem a função de cada parágrafo. Em seguida, compararíamos dois exemplos parecidos: em um deles, o autor explica como o caso confirma o argumento, e no outro a relação é deixada ao leitor.',
        'Cada estudante escolheria um parágrafo próprio e acrescentaria uma frase que explicite a conexão entre evidência e tese. Em pares, os estudantes verificariam se a frase evita generalizações que o exemplo não sustenta.',
        'Na avaliação, eu compararia as versões pelo vínculo entre tese, exemplo e justificativa. A presença de conectores seria analisada em função dessa relação, considerando a clareza do raciocínio.',
        'Comentário. A sequência explicita a intervenção didática e usa um critério que pode ser observado na produção do estudante.'] },
  ],
  'ipa-sp-2026': [
    {
      id: 'ipa-restauracao-conceitos',
      label: 'Restauração de ecossistemas · Treino autoral 1 · Conceitos',
      title: 'Distinga restauração ecológica, revegetação e reabilitação. Dê um exemplo em que aumentar a cobertura vegetal não basta para atingir a meta de restauração.',
    },
    {
      id: 'ipa-restauracao-indicadores',
      label: 'Restauração de ecossistemas · Treino autoral 2 · Monitoramento',
      title: 'Escolha três indicadores para acompanhar a restauração de uma área degradada. Justifique como cada indicador mede um resultado diferente e explique como usaria uma área de referência.',
    },
    {
      id: 'ipa-restauracao-caso',
      label: 'Restauração de ecossistemas · Treino autoral 3 · Estudo de caso',
      title: 'Uma área em recuperação tem alta cobertura do solo, baixa riqueza de espécies nativas e avanço de uma espécie invasora. Interprete os resultados, proponha ações de manejo e explique como avaliaria a resposta da área.',
    },
  ],
  pmes2603: [
    {
      id: 'pmesp-vunesp-2026', year: 2026,
      title: 'Compras on-line entre a praticidade e o incentivo ao consumo compulsivo',
      label: 'PM-SP · Vunesp 2026 · Proposta original', source: pmesp2026.paper + '#page=22',
      guide: ['Leia os textos de apoio na página 22 do caderno de 20/09/2026. Defina uma tese sobre a relação entre a praticidade das compras e o consumo compulsivo.',
        'Mostre como a conveniência pode incentivar compras impulsivas. Contraste a economia de tempo com o efeito de ofertas relâmpago e pagamentos em um clique.',
        'Revise o encadeamento entre vantagens, limites e posição final na folha de até 30 linhas.'],
    },
    { id: 'pmesp-fgv-2025', title: 'O Brasil deveria proibir as apostas pela internet?', label: 'PM-SP · FGV 2025 · Tema em síntese', source: pmesp2025.paper + '#page=14' },
    {
      id: 'pmesp-transito', title: 'Responsabilidade individual e coletiva na prevenção de acidentes de trânsito',
      label: 'PM-SP · Treino autoral · Segurança no trânsito',
      guide: ['Uma cidade adota sinalização em cruzamentos e promove campanhas de atenção no trânsito. Escreva um texto dissertativo-argumentativo sobre o tema, na norma-padrão da língua portuguesa.',
        'Delimite como escolhas individuais e condições da via influenciam a segurança. Sustente cada ideia com uma consequência explicada.',
        'Conclua retomando a relação entre comportamento, infraestrutura e a tese defendida.'],
    },
    {
      id: 'pmesp-desinformacao', title: 'Os efeitos da desinformação durante emergências coletivas',
      label: 'PM-SP · Treino autoral · Informação em emergências',
      guide: ['Imagine que mensagens contraditórias circulem durante um alagamento, dificultando a identificação de informações confiáveis. Defenda uma posição em texto dissertativo-argumentativo.',
        'Separe a circulação de mensagens do efeito sobre a tomada de decisão das pessoas. Explique pelo menos um mecanismo que liga as duas coisas.',
        'Avalie como canais confiáveis e o hábito de checar informações podem contribuir para a resposta coletiva.'],
    },
  ],
  'seap-pe-26': [
    { id: 'seres-pe-2022', title: 'Desafios da ressocialização e o papel do trabalho prisional', label: 'SERES-PE · Cebraspe 2022 · Síntese do padrão de resposta', source: seresWritingFile },
    { id:'seap-saude', title:'Continuidade do atendimento à saúde no sistema prisional',label:'SEAP-PE · Treino autoral · Saúde prisional',
      guide:['Uma unidade registra interrupções no tratamento de pessoas submetidas a transferências. Em até 30 linhas, explique a relevância da continuidade do cuidado, discuta um obstáculo institucional e indique uma medida de melhoria com um indicador.',
        'Relacione o direito à saúde à articulação entre a equipe local e a rede do SUS.','Escolha um obstáculo concreto e explique como ele provoca a interrupção.'],
      model:['A continuidade do cuidado na prisão depende da articulação entre a unidade e a rede do SUS. A transferência de uma pessoa não encerra a necessidade de acompanhamento nem suspende o seu direito à saúde.',
        'Quando o histórico do atendimento chega incompleto ao destino, a equipe precisa refazer avaliações ou aguardar informações. Esse intervalo pode atrasar intervenções e torna mais difícil identificar quem ficou sem acompanhamento.',
        'Um registro de encaminhamento com acesso restrito, equipe responsável e confirmação de recebimento ajuda a manter o seguimento. A gestão pode acompanhar o percentual de encaminhamentos confirmados no prazo definido.',
        'Comentário. O texto cobre os três aspectos do comando. O obstáculo tem causa e efeito claros. A medida responde ao obstáculo e o indicador tem denominador identificável.'] },
    { id:'seap-educacao',title:'Educação, trabalho e reintegração após o cumprimento da pena',label:'SEAP-PE · Treino autoral · Reintegração',
      guide:['Em até 30 linhas, explique de que modo educação e trabalho podem apoiar a reintegração, aponte duas barreiras e descreva uma resposta institucional.',
        'Relacione oportunidades na unidade a acesso a serviços depois da saída.','Diferencie formação, experiência de trabalho e continuidade de apoio.'],
      model:['A reintegração depende tanto do acesso à educação e à formação quanto da continuidade das oportunidades após a saída. Aprender e obter certificação ampliam as possibilidades de procurar trabalho formal.',
        'A falta de documentos e a discriminação no acesso ao emprego podem impedir a utilização da formação recebida. Assim, oferecer vagas em cursos cobre apenas parte do caminho.',
        'A administração pode articular escolas, assistência social e iniciativas de trabalho para encaminhar a pessoa egressa antes da saída. A confirmação do atendimento ajuda a verificar se o encaminhamento produziu acesso.',
        'Comentário. O exemplo distingue duas barreiras e relaciona as duas ao resultado. A conclusão identifica agentes e uma ação. Evite afirmar que uma única medida garante a reintegração.'] },
    { id:'seap-direitos',title:'Segurança prisional e respeito aos direitos humanos',label:'SEAP-PE · Treino autoral · Segurança e direitos',
      guide:['Em até 30 linhas, explique a relação entre legalidade e segurança prisional, discuta um efeito de registros pouco confiáveis e proponha uma forma de controle.',
        'Use um exemplo institucional e vincule a solução ao problema.','Conclua retomando como o controle favorece decisões verificáveis.'],
      model:['A segurança prisional depende da aplicação previsível das regras e da proteção da integridade das pessoas. Quando atos e decisões têm fundamento identificável, fica mais fácil corrigir falhas e prevenir arbitrariedades.',
        'Registros incompletos dificultam distinguir versões de um incidente e podem atrasar a apuração. A falta de informação também impede identificar ocorrências repetidas que exigem uma resposta institucional.',
        'Padronizar registros e acompanhar reclamações com prazo, responsável e resposta fundamentada fortalece o controle. Relatórios agregados, sem expor dados pessoais, permitem verificar padrões.',
        'Comentário. A tese liga segurança e legalidade. O desenvolvimento mostra dois efeitos do mesmo problema. A solução é verificável e preserva dados pessoais.'] },
  ],
  'sjp-545': [
    { id:'sjp-acesso',title:'Como oferecer serviços públicos digitais sem excluir parte da população',label:'Agente Administrativo · Treino autoral · Atendimento',
      guide:['Uma prefeitura disponibilizou requerimentos pela internet. O volume de atendimentos aumentou, mas parte do público passou a depender de familiares. Defenda uma tese em 15 a 25 linhas.',
        'Use o cenário para distinguir disponibilidade de acesso efetivo.','Explique como o atendimento assistido pode coexistir com o canal digital.'],
      model:['A digitalização pode simplificar o acesso aos serviços municipais, desde que preserve alternativas de atendimento para quem não consegue usar o canal sozinho. Oferecer um formulário on-line é diferente de torná-lo utilizável por todos.',
        'Linguagem técnica e falta de familiaridade com a plataforma podem tornar o pedido dependente de terceiros. Um ponto de atendimento assistido e mensagens claras sobre o andamento ajudam a preservar a autonomia.',
        'Ao comparar conclusão de pedidos por canal, o município consegue identificar obstáculos e corrigir etapas. O ganho de eficiência passa a ser acompanhado também pela capacidade de incluir.',
        'Comentário. A tese estabelece uma condição. O segundo parágrafo demonstra a barreira, e o último retoma a tese com um modo de verificação.'] },
    { id:'sjp-protocolo',title:'A relação entre transparência e gestão de documentos',label:'Agente Administrativo · Treino autoral · Gestão documental',
      guide:['Em um órgão público, dois setores registram o mesmo pedido com números diferentes. Escreva uma dissertação de 15 a 25 linhas sobre como gestão documental e atendimento podem reduzir o problema.',
        'Diferencie rastreabilidade interna e informação ao cidadão.','Justifique a medida com uma consequência concreta.'],
      model:['A transparência depende de registros internos que permitam localizar a demanda e informar seu andamento. Quando os setores duplicam o protocolo, o cidadão pode receber orientações incompatíveis sobre o mesmo pedido.',
        'Registrar a entrada uma única vez e anotar cada movimentação no processo reduz a perda de contexto. A indicação de responsável e prazo também permite identificar gargalos e orientar o atendimento.',
        'Informar um número de consulta e preservar dados pessoais permite ao órgão dar visibilidade ao andamento com segurança. A qualidade do registro aparece, assim, na qualidade da resposta ao cidadão.',
        'Comentário. O texto relaciona o erro de registro com uma consequência, descreve a melhoria interna e explica o que pode ser mostrado ao público.'] },
    { id:'sjp-qualidade',title:'O papel dos indicadores para melhorar o atendimento municipal',label:'Agente Administrativo · Treino autoral · Qualidade',
      guide:['Um setor passou a contar atendimentos concluídos. O volume subiu, mas aumentaram os pedidos que precisaram ser refeitos. Escreva de 15 a 25 linhas defendendo critérios para avaliar a qualidade.',
        'Separe volume, tempo e resolução.','Explique como avaliar se uma mudança trouxe melhora.'],
      model:['A qualidade do atendimento público não pode ser avaliada apenas pelo volume de solicitações encerradas. Um setor pode produzir mais registros e ainda deixar sem solução uma parcela relevante das demandas.',
        'Quando o procedimento induz o usuário a apresentar o mesmo pedido mais de uma vez, o total de atendimentos cresce sem representar melhora. A taxa de resolução no primeiro contato e o tempo até a conclusão esclarecem partes diferentes do problema.',
        'Ao testar orientações mais claras, o setor pode comparar indicadores antes e depois e ouvir os usuários. Assim, a gestão acompanha tanto a capacidade de atender quanto a efetividade da resposta.',
        'Comentário. A tese é específica, o exemplo explica uma distorção do indicador e a proposta fecha a lógica do argumento.'] },
  ],
  tjsp2607: [
    {id:'tjsp-2025',title:'Envelhecimento da população, trabalho na terceira idade e desafios do cuidado',label:'TJSP · Escrevente 2025 · Tema em síntese', source:tjsp2025.paper + '#page=24'},
    {id:'tjsp-acesso-digital',title:'Como ampliar o acesso a serviços públicos digitais sem excluir quem tem pouca familiaridade com tecnologia?',label:'TJSP · Treino autoral 1 · Inclusão digital',
      guide:['Uma unidade pública passou a receber pedidos pela internet. A mudança encurtou filas, mas parte do público ainda precisa de apoio. Defenda uma posição em um texto dissertativo-argumentativo.',
        'Explique como o mesmo serviço pode melhorar para um grupo e criar barreiras para outro.',
        'Compare ao menos duas formas de atendimento e conclua com base nos critérios que usou para avaliá-las.']},
    {id:'tjsp-desinformacao',title:'Quais responsabilidades cidadãos e instituições devem assumir para reduzir a circulação de informações falsas no dia a dia?',label:'TJSP · Treino autoral 2 · Informação e cidadania',
      guide:['Uma mensagem sem fonte é compartilhada como se fosse um comunicado oficial. Discuta o papel de cidadãos e instituições em um texto dissertativo-argumentativo.',
        'Mostre como a atribuição de autoria ou a confirmação da data altera a avaliação de uma mensagem.',
        'Dê a cada parágrafo uma função e reveja se a conclusão responde às duas responsabilidades pedidas no tema.']},
    {id:'tjsp-linguagem-clara',title:'O papel da linguagem clara no acesso aos serviços da Justiça',label:'TJSP · Treino autoral 3 · Linguagem e cidadania',
      guide:['Uma pessoa recebe uma comunicação judicial e tem dificuldade para descobrir o prazo e o próximo passo. Discuta o papel da clareza da comunicação em um texto dissertativo-argumentativo.',
        'Diferencie precisão técnica de complexidade desnecessária. Use um exemplo que evidencie a diferença.',
        'Sustente sua tese e revise a coesão entre o exemplo e a conclusão.']},
  ],
  cpnu2: [
    { id: 'cpnu2-adm-1', title: 'Emendas parlamentares e parcerias com organizações da sociedade civil', label: 'CPNU 2 · Administração · Questão 1', source: `${cpnuAdministration}#page=2` },
    { id: 'cpnu2-adm-2', title: 'Comunicação pública digital, ética e participação social', label: 'CPNU 2 · Administração · Questão 2', source: `${cpnuAdministration}#page=4` },
  ],
}

export function writingTopics(track: Track, contestId: string, custom: string[]): WritingTopic[] {
  const practice = writingThemes[track].slice(0, 2).map((title, index) => ({
    id: String(index), title, label: `Treino autoral · ${title}`,
  }))
  const official = track === 'enem'
    ? enemEditions.map(({ year, theme }, index) => ({
      id: String(index + 2), title: theme, label: `Enem ${year} · ${theme}`, year, source: essayPaper(year),
    }))
    : contestTopics[contestId] ?? []
  return [...official, ...(track === 'enem' ? enemPractice : []), ...practice, ...custom.map(title => ({ id: `custom:${title}`, title, label: `Personalizado · ${title}` }))]
}
