import { subscriptionPlans, trialDays } from './subscription-plans'

export const brand = 'Trilha da Prova'
export const siteOrigin = 'https://www.trilhadaprova.com.br'
export const plan = { price: subscriptionPlans.mensal.price, trialDays } as const

export const publicTracks = [
  {
    slug: 'enem',
    name: 'Enem',
    headline: 'Como estudar para o Enem',
    description: 'Organize seu estudo para o Enem com provas e gabaritos do Inep, simulados por tema e um caderno de redação.',
    items: ['Provas anteriores do Inep', 'Simulados por tema', 'Temas e treino de redação'],
    topics: [
      {
        title: 'Para que serve o Enem?',
        body: 'O Exame Nacional do Ensino Médio avalia conhecimentos da educação básica. Sua nota pode ser usada em processos de acesso ao ensino superior, como o Sisu e o Prouni, respeitando as regras de cada seleção.',
      },
      {
        title: 'Como organizar sua preparação',
        body: 'Comece com uma prova anterior para identificar os conteúdos que precisam de revisão. Separe as dúvidas por assunto, faça um simulado curto e volte às questões em que você errou para conferir o raciocínio.',
        steps: [
          { title: 'Pratique com provas oficiais', body: 'No acervo do portal, encontre cadernos e gabaritos da mesma edição, dia e cor. Confira a versão antes de calcular seus acertos.' },
          { title: 'Revise uma redação por vez', body: 'Escolha um tema, formule uma tese e desenvolva seus argumentos. Guarde uma versão antes de reescrever para comparar o que mudou no texto.' },
        ],
      },
      {
        title: 'O que estudar nas quatro áreas do Enem',
        body: 'Use as matrizes do Inep para entender o tipo de habilidade que a prova avalia. Ao estudar por disciplina, também resolva exercícios que peçam interpretação de dados, comparação de fontes e aplicação de conceitos a situações do cotidiano.',
        steps: [
          { title: 'Linguagens e Ciências Humanas', body: 'Em Linguagens, compare o objetivo de notícias, anúncios, tirinhas e textos literários. Em Humanas, leia mapas, gráficos e documentos históricos para explicar uma relação de causa e consequência. Ao errar, descubra qual informação do enunciado você ignorou.' },
          { title: 'Matemática e Ciências da Natureza', body: 'Revise porcentagem, proporções, unidades e leitura de gráficos em problemas contextualizados. Em Natureza, combine Biologia, Física e Química com interpretação de experimentos. Antes de calcular, escreva o que a questão pede e quais dados ajudam a responder.' },
        ],
      },
      {
        title: 'Como treinar redação e aproveitar provas antigas',
        body: 'Use temas já aplicados para praticar a leitura da proposta, a escolha de uma tese e o desenvolvimento de argumentos. Na revisão, observe o encadeamento dos parágrafos e a relação da proposta de intervenção com o problema discutido. Na objetiva, use o caderno e o gabarito da mesma versão para evitar corrigir respostas com a numeração errada.',
        steps: [
          { title: 'Quando fazer o simulado completo?', body: 'Comece com blocos menores para localizar dificuldades. Quando já tiver revisado os erros mais frequentes, faça um caderno completo em condições parecidas com o dia da prova e registre como distribuiu o tempo.' },
          { title: 'Onde conferir as provas e o edital do Enem?', body: 'Consulte o acervo do Inep para as provas e os gabaritos. Use o calendário da edição e as publicações oficiais para confirmar inscrições, regras e datas.' },
        ],
      },
    ],
    source: { url: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/enem/', label: 'Apresentação oficial do Enem no Inep' },
  },
  {
    slug: 'concursos',
    name: 'Concursos públicos',
    headline: 'Como estudar para concursos públicos',
    description: 'Preparação para a etapa escrita de concursos selecionados, com apostilas, simulados corrigidos e treino de questões discursivas.',
    items: ['Agenda de editais', 'Provas anteriores das bancas', 'Treino objetivo e discursivo'],
    topics: [
      {
        title: 'Como escolher um concurso?',
        body: 'Comece pelos cargos que combinam com sua formação e com os lugares onde você pode trabalhar. Compare atribuições, remuneração, jornada e etapas. Consulte o edital da banca ou do órgão e confira se saiu alguma retificação.',
      },
      {
        title: 'Como transformar o edital em estudo',
        body: 'Use o conteúdo programático para montar sua lista de assuntos. Separe o treino de questões objetivas do treino discursivo e confira as regras da banca para cada etapa.',
        steps: [
          { title: 'Treine com dois cadernos', body: 'PM-SP Aluno-Soldado, TJSP Escrevente do Interior, Policial Penal de Pernambuco e Agente Administrativo de São José dos Pinhais têm dois cadernos objetivos com questões diferentes e gabarito comentado.' },
          { title: 'Revise pela apostila', body: 'Consulte o mapa de assuntos, refaça as questões erradas e pratique a discursiva com os critérios da banca. A Seduc-SP tem material para o componente de Língua Portuguesa.' },
        ],
      },
    ],
    source: { url: 'https://www.in.gov.br/consulta', label: 'Consultar editais no Diário Oficial da União' },
  },
] as const

export function publicUrl(path: string) {
  return new URL(path, siteOrigin).href
}

export const publicPaths = ['/', ...publicTracks.map(track => `/trilhas/${track.slug}`)]
