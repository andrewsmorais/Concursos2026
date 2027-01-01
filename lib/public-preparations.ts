import { publishedContests } from './exam-catalog'

const preparationCopy = {
  'ses-df-01': {
    slug:'ses-df-administrador', label:'SES-DF', title:'Especialista em Saúde · Administrador',
    summary:'Estude gestão pública, orçamento e SUS para o cargo 1. Treine o julgamento de itens do Cebraspe e a redação de atualidades.',
    study:'Separe os conhecimentos gerais dos específicos. Em uma contratação hospitalar, por exemplo, identifique a necessidade assistencial, a previsão de recursos, a escolha do fornecedor e os controles sobre a entrega.',
    practice:'Faça dois cadernos de 120 itens. Compare os pontos líquidos de cada bloco, retome as justificativas e pratique a discursiva de até 30 linhas.',
  },
  'trt23-08': {
    slug:'trt-23-mt-tecnico-judiciario-administrativo',label:'TRT-23',title:'Técnico Judiciário · Área Administrativa',
    summary:'Prepare-se para o cargo 08 do TRT de Mato Grosso com Direito do Trabalho, Processo do Trabalho, Administração e redação da FCC.',
    study:'Comece pelo caminho de uma reclamação trabalhista. Para cada etapa, anote quem age, o que precisa demonstrar e qual decisão pode ser tomada. Reserve também blocos para os conhecimentos básicos.',
    practice:'Resolva os dois simulados de 60 questões. Use o resultado ponderado para orientar a revisão e escreva uma dissertação com base nos textos de apoio.',
  },
  'seedf-73': {
    slug:'seedf-analista-apoio-administrativo',label:'SEEDF',title:'Analista · Apoio Administrativo',
    summary:'Estude para o cargo 73 da Secretaria de Educação do Distrito Federal com questões de certo e errado e temas de gestão escolar.',
    study:'Use o atendimento na secretaria de uma escola para ligar os conteúdos. A matrícula envolve identificação do responsável, registro do pedido, proteção dos dados e guarda dos documentos.',
    practice:'Treine os três blocos de 120 itens no total. Na discursiva, use os critérios do Quadrix para revisar o conteúdo, a organização e o domínio da língua.',
  },
  pmes2603: {
    slug: 'pm-sp-aluno-soldado', label: 'PM-SP', title: 'Aluno-Soldado da PM-SP',
    summary: 'Prepare-se para a prova objetiva e a redação dissertativo-argumentativa da Vunesp.',
    study: 'Priorize a interpretação de textos e a matemática básica. Use os simulados para alternar esses blocos e depois exercite História, Geografia, Atualidades, Informática e Administração Pública.',
    practice: 'Treine com dois cadernos de 60 questões e compare os resultados por bloco. Reserve um momento separado para revisar a estrutura e a argumentação da redação.',
  },
  tjsp2607: {
    slug: 'tjsp-escrevente-interior', label: 'TJSP', title: 'Escrevente Técnico Judiciário do Interior',
    summary: 'Revise Direito, Normas da Corregedoria e as demais disciplinas do edital de Escrevente.',
    study: 'Comece por Português e Direito. Alterne prazos processuais, atos de cartório e Normas da Corregedoria com exercícios de interpretação, Informática, Matemática, Raciocínio Lógico e Atualidades.',
    practice: 'Use os dois cadernos de 70 questões para praticar os blocos da Vunesp. No treino escrito, organize uma tese e desenvolva os argumentos antes de revisar a norma-padrão.',
  },
  'seap-pe-26': {
    slug: 'seap-pe-policial-penal', label: 'SEAP-PE', title: 'Policial Penal de Pernambuco',
    summary: 'Estude legislação estadual, Execução Penal e Direitos Humanos e pratique a discursiva.',
    study: 'Separe a legislação de Pernambuco das normas federais. Revise os conhecimentos gerais e faça blocos próprios de Direito, Execução Penal e Direitos Humanos para localizar suas dúvidas.',
    practice: 'Pratique com dois cadernos de 60 questões, organizados em conhecimentos gerais e específicos. Use as propostas de atualidades para preparar respostas discursivas com foco no enunciado.',
  },
  'sjp-545': {
    slug: 'sao-jose-dos-pinhais-agente-administrativo', label: 'São José dos Pinhais', title: 'Agente Administrativo, cargo 201',
    summary: 'Treine os conteúdos de legislação municipal, atendimento e rotinas administrativas do cargo 201.',
    study: 'Alterne Português, Matemática e Raciocínio Lógico, Informática, Legislação e conhecimentos específicos. Na apostila, dê atenção a protocolo, arquivo, patrimônio e atendimento.',
    practice: 'Use os dois cadernos de 50 questões para treinar os cinco blocos. Na redação, pratique a organização das ideias e a revisão dentro do limite de linhas do edital.',
  },
  'seduc-sp-01-2026': {
    slug: 'seduc-sp-professor-lingua-portuguesa', label: 'Seduc-SP', title: 'Professor de Língua Portuguesa',
    summary: 'Prepare-se para gestão de sala de aula, Língua Portuguesa e respostas técnico-didáticas.',
    study: 'Estude planejamento, participação e avaliação pedagógica junto de leitura, literatura, gramática e reescrita. Use o currículo e o programa da disciplina como referência para estruturar as respostas.',
    practice: 'Resolva dois simulados autorais de 30 questões cada, com 10 de gestão de sala de aula e 20 de Língua Portuguesa. Compare as resoluções comentadas e pratique as duas propostas discursivas.',
  },
}

export const publicPreparations = publishedContests.flatMap(contest => {
  const copy = preparationCopy[contest.id as keyof typeof preparationCopy]
  return copy ? [{ ...copy, contest, href: '/concursos/' + copy.slug }] : []
})
