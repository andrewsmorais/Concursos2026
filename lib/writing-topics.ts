import { pmesp2025, pmesp2026, seresPe2022, tjsp2025 } from './exam-history-sources'
import { enemEditions } from './exam-catalog'
import { essayPaper } from './exam-history'
import { writingThemes } from './study'
import type { Track } from './study'

export type WritingTopic = { id: string; title: string; label: string; year?: number; source?: string; guide?: readonly [string, ...string[]] }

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

const cpnuAdministration = 'https://conhecimento.fgv.br/sites/default/files/concursos/bloco-tematico-5-administracao-bl5-tipo-1.pdf'
const contestTopics: Record<string, WritingTopic[]> = {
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
      label: 'PM-SP · Vunesp 2026 · Tema em síntese', source: pmesp2026.paper + '#page=22',
      guide: ['Leia a proposta e os textos de apoio no caderno da aplicação de setembro de 2026.',
        'Mostre sob quais condições a conveniência pode incentivar compras impulsivas. Use os textos para fundamentar a tese sem copiar a formulação dos autores.',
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
    { id: 'seres-pe-2022', title: 'Desafios da ressocialização e o papel do trabalho prisional', label: 'SERES-PE · Cebraspe 2022 · Síntese do padrão de resposta', source: seresPe2022.writingKey },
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
