export const inepArchive = 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos'
export const enemCalendar = 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/orientacoes/cronograma'
export const enemParticipant = 'https://enem.inep.gov.br/participante/'
export const essayGuide = 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/enem-2026-cartilha-da-redacao-esta-disponivel'

export const enemEditions = [
  { year: 2026, theme: 'A valorização do Sistema Único de Saúde (SUS) como direito universal' },
  { year: 2025, theme: 'Perspectivas acerca do envelhecimento na sociedade brasileira' },
  { year: 2024, theme: 'Desafios para a valorização da herança africana no Brasil' },
]

export function enemPdf(year: number, day: 1 | 2, kind: 'PV' | 'GB') {
  const file = `${year}_${kind}_impresso_D${day}_CD${day === 1 ? 1 : 7}.pdf`
  const local = year >= 2024 && year <= 2026
  return (local ? '/editais/' : 'https://download.inep.gov.br/enem/provas_e_gabaritos/') + file
}

export const catalogChecked = '30/12/2026'
export type Contest = {
  id: string
  organization: string
  logo?: string
  title: string
  notice: string
  state: string
  city?: string
  roles?: string[]
  registration: [string, string]
  exam: string
  board: string
  positions: string
  pay: string
  vacancySummary: string
  paySummary: string
  fee: string
  details?: string
  official: string
  apply?: string
  archive?: string
}

export const examFormats: Record<string, { objective: string; writing: string; source: string }> = {
  'trt23-08': {
    objective:'60 questões. Básicos têm 20 questões e peso 1. Específicos têm 40 e peso 3. Cada bloco vale até 10 antes da média ponderada. Mínimo de 6 na ampla e 4,8 nas hipóteses do item 11.4.',
    writing:'Redação dissertativo-argumentativa de 20 a 30 linhas. Objetiva e redação em 4h30. A correção depende da classificação.',
    source:'/editais/trt23-01-2026.pdf#page=7',
  },
  'seedf-73': {
    objective:'120 itens de certo ou errado. Acerto vale 1, erro desconta 1 e branco vale zero. Mínimos de 8 em básicos (30), 12 em complementares (40), 16 em específicos (50) e 38 no total.',
    writing:'Redação de 20 a 30 linhas, até 40 pontos e mínimo de 20. Quatro horas para as duas provas. Há limite de classificação para correção.',
    source:'/editais/seedf-50-2026.pdf#page=39',
  },
  'ses-df-01': {
    objective:'120 itens de certo ou errado. Acerto vale 1, erro desconta 1 e branco vale zero. Mínimos de 10 em gerais (50), 21 em específicos (70) e 36 no total.',
    writing:'Texto dissertativo de atualidades com até 30 linhas. Mínimo de 15 em 30 pontos. Há limite de classificação para correção. Duração conjunta de 4h30.',
    source:'/editais/ses-df-1-2026.pdf#page=33',
  },
  'seduc-sp-01-2026': {
    objective:'30 questões de cinco alternativas. Gestão de sala de aula (10) e conhecimentos específicos do componente (20). O simulado do portal usa Língua Portuguesa. Mínimo de 15 pontos.',
    writing:'Duas respostas de até 20 linhas, com 10 pontos por questão. O mínimo total é 10 pontos e cada questão deve ter nota acima de zero. O tempo conjunto da objetiva e da discursiva é de quatro horas.',
    source:'https://conhecimento.fgv.br/concursos/concursoseducsp27',
  },
  tjsp2607: {
    objective: '70 questões de cinco alternativas. Português (16), Direito (30), Atualidades (4), Matemática (4), Informática (9) e Raciocínio Lógico (7).',
    writing: 'A objetiva e a redação dissertativo-argumentativa são aplicadas juntas, em até 5 horas. Na objetiva, o edital exige ao menos 8 acertos em Português, 15 em Direito e 35 no total. A redação é eliminatória e vale até 40 pontos. Confira os mínimos e as condições da sua modalidade no edital.',
    source: 'https://www.vunesp.com.br/TJSP2607',
  },
  pmes2603: {
    objective: '60 questões de cinco alternativas. Português (20), Matemática (15), Conhecimentos Gerais (15), Informática (5) e Administração Pública (5).',
    writing: 'A redação dissertativo-argumentativa tem até 30 linhas e vale até 40 pontos. O tempo total para a objetiva e a redação é de 5 horas. Os mínimos de referência são 30 pontos na objetiva e 20 na redação, observadas as regras do edital.',
    source: 'https://www.vunesp.com.br/pmes2603',
  },
  'seap-pe-26': {
    objective: '60 questões de cinco alternativas. Conhecimentos gerais (20) e específicos (40). Cada acerto vale 1 ponto. Questões incorretas ou em branco valem zero.',
    writing: 'A referência mínima da objetiva é 30 de 60 pontos. A discursiva de atualidades vale 10 pontos, com mínimo de 5 e até 30 linhas. Tempo total de 4 horas e 30 minutos.',
    source: 'https://www.cebraspe.org.br/concursos/SEAP_PE_26',
  },
  'sjp-545': {
    objective: 'Cargo 201, Agente Administrativo: 50 itens de cinco alternativas, com dois pontos por acerto. Português (10), Matemática/Raciocínio Lógico (10), Informática (5), Legislação (10) e Específicos (15).',
    writing: 'Na objetiva, o mínimo é 60 de 100 e nenhuma disciplina pode ficar zerada. A redação tem de 15 a 25 linhas e vale 20 pontos, com mínimo de 12, observada a classificação no edital.',
    source: 'https://www.institutoaocp.org.br/concursos/725',
  },
  'ipa-sp-2026': {
    objective: '60 questões de cinco alternativas. São 5 de Interpretação de Texto, 5 de Administração Pública, 5 de Informática e 45 de Conhecimentos Específicos da especialidade.',
    writing: 'A dissertativa tem três questões técnicas da especialidade. As duas provas são aplicadas simultaneamente, com duração de até 5 horas.',
    source: 'https://www.vunesp.com.br/SEAB2601',
  },
}

export const contests: Contest[] = [
  {
    id:'ses-df-01', logo:'/instituicoes/gdf.png', organization:'SES-DF', title:'Especialista em Saúde · Administrador · Cargo 1',
    state:'DF', city:'Brasília', board:'Cebraspe', notice:'1/2026', roles:['Administrador','Secretaria de Estado de Saúde do Distrito Federal'],
    registration:['2027-02-17','2027-03-09'], exam:'2027-05-02', fee:'R$ 108,00',
    positions:'10 vagas e 120 em cadastro de reserva. Graduação em Administração Pública ou de Empresas e registro no conselho de classe.',
    pay:'R$ 4.191,37 para 20 horas semanais.', vacancySummary:'10 + 120 em cadastro', paySummary:'R$ 4.191,37',
    details:'Especialidade de Administrador. Provas à tarde em Brasília. O edital reúne outras especialidades, com programas próprios.',
    official:'https://www.cebraspe.org.br/concursos/SES_DF_26_ESPECIALISTA',
  },
  {
    id:'trt23-08', organization:'TRT-23 · MT', title:'Técnico Judiciário · Área Administrativa · 08',
    state:'MT', city:'Cuiabá', board:'FCC', notice:'01/2026', roles:['Técnico Judiciário','TRT MT','Tribunal Regional do Trabalho da 23ª Região','Fundação Carlos Chagas'],
    registration:['2027-01-11','2027-02-12'], exam:'2027-05-16', fee:'R$ 100,00',
    positions:'Cadastro de reserva. Curso superior completo em qualquer área de formação.',
    pay:'R$ 9.776,71 de vencimento básico e GAJ, além dos benefícios previstos no edital.', vacancySummary:'Cadastro de reserva', paySummary:'R$ 9.776,71',
    details:'Provas de Técnico pela manhã, no horário local de Cuiabá. A nomeação pode ocorrer em qualquer unidade do tribunal.',
    official:'https://www.concursosfcc.com.br/',
  },
  {
    id:'seedf-73', logo:'/instituicoes/gdf.png', organization:'SEEDF', title:'Analista · Apoio Administrativo · Cargo 73',
    state:'DF', city:'Brasília', board:'Quadrix', notice:'50/2026', roles:['Analista em Políticas Públicas e Gestão Educacional','Secretaria de Estado de Educação do Distrito Federal','SEDF'],
    registration:['2027-01-26','2027-03-08'], exam:'2027-06-06', fee:'R$ 100,00',
    positions:'300 vagas imediatas e 900 em cadastro de reserva para Apoio Administrativo. Curso superior em qualquer área.',
    pay:'Vencimento básico de R$ 3.166,42 e gratificação de incentivo de R$ 2.216,49 para 40 h semanais. Alimentação à parte.',
    vacancySummary:'300 + 900 em cadastro', paySummary:'R$ 5.382,91 com incentivo',
    details:'Provas à tarde. Consulte o cronograma de Analista, que é diferente do magistério.',
    official:'https://quadrix.org.br/informacoes/3081',
  },
  {
    id: 'ipa-sp-2026', organization: 'IPA-SP', title: 'Pesquisador Científico I A',
    logo: '/instituicoes/seduc-sp-01-2026.png', notice: 'CPRTI/CECP 01/2026 e retificações',
    state: 'SP', board: 'Vunesp', roles: ['Pesquisador Científico I A'],
    registration: ['2026-11-18', '2026-12-22'], exam: '2027-02-14',
    positions: '98 vagas distribuídas entre as especialidades. Consulte no edital a formação exigida para sua área.',
    vacancySummary: '98 vagas', pay: 'Subsídio inicial de R$ 9.052,47. Jornada de 40 horas em dedicação exclusiva.',
    paySummary: 'R$ 9.052,47', fee: 'R$ 150,00',
    details: 'A prova objetiva tem 60 questões, sendo 15 de conhecimentos gerais e 45 de conhecimentos específicos. A dissertativa tem três questões técnicas da especialidade. Consulte o Anexo II para o programa da sua área.',
    official: 'https://www.vunesp.com.br/SEAB2601', apply: 'https://www.vunesp.com.br/SEAB2601',
  },
  {
    id: 'pmes2603', organization: 'PM-SP', title: 'Aluno-Soldado · Polícia Militar de São Paulo',
    logo: '/instituicoes/pmes2603.png',
    notice: 'DP-4/321/26 · Comunicado DP-34/321/26', state: 'SP', board: 'Vunesp',
    roles: ['Aluno-Soldado PM', 'Soldado PMESP'],
    registration: ['2026-11-09', '2027-01-07'], exam: '2027-02-28',
    positions: '2.000 vagas. Ensino médio completo e CNH de B a E. Confira idade, altura e demais requisitos no edital.',
    vacancySummary: '2.000 vagas', pay: 'R$ 5.482,51 de remuneração básica inicial', paySummary: 'R$ 5.482,51',
    fee: 'R$ 110,00',
    details: 'Prazo prorrogado. A prova tem 60 questões objetivas e uma redação dissertativo-argumentativa de até 30 linhas. O tempo total é de 5 horas.',
    official: 'https://www.vunesp.com.br/pmes2603', apply: 'https://www.vunesp.com.br/pmes2603',
    archive: 'https://www.vunesp.com.br/PMES2601',
  },
  {
    id: 'seap-pe-26', organization: 'SEAP-PE', title: 'Policial Penal · Polícia Penal de Pernambuco',
    logo: '/instituicoes/seap-pe-26.jpg', notice: '1 · SAD-SEAP/PE · 2026', state: 'PE', board: 'Cebraspe',
    roles: ['Policial Penal'], registration: ['2026-11-12', '2027-01-04'], exam: '2027-03-21',
    positions: '700 vagas. Exige curso superior em qualquer área e CNH de categoria B ou superior.',
    vacancySummary: '700 vagas', pay: 'R$ 5.667,92, incluindo a gratificação de risco', paySummary: 'R$ 5.667,92',
    fee: 'R$ 250,00',
    details: 'Provas objetivas e texto dissertativo de atualidades com até 30 linhas. Aplicação em Arcoverde, Caruaru, Petrolina e Recife.',
    official: 'https://www.cebraspe.org.br/concursos/SEAP_PE_26', apply: 'https://www.cebraspe.org.br/concursos/SEAP_PE_26',
    archive: 'https://www.cebraspe.org.br/concursos/SERES_PE_21',
  },
  {
    id: 'tjsp2607', organization: 'TJSP', title: 'Escrevente Técnico Judiciário · Interior',
    notice: '02/2026', state: 'SP', roles: ['Escrevente Técnico Judiciário'],
    registration: ['2026-10-28','2026-12-10'], exam: '2027-03-14', board: 'Vunesp',
    positions: 'Cadastro de reserva em nove regiões administrativas do interior de São Paulo.',
    vacancySummary: 'Cadastro de reserva', pay: 'R$ 6.782,54 mais auxílios', paySummary: 'R$ 6.782,54', fee: 'R$ 81,00',
    official: 'https://www.vunesp.com.br/TJSP2607', archive: 'https://www.vunesp.com.br/TJSP2503',
  },
  {
    id:'spaguas26', organization:'SP Águas', title:'Regulação e fiscalização de recursos hídricos',
    notice:'01/2026', state:'SP', board:'FGV',
    roles:['Especialista em Regulação e Fiscalização de Recursos Hídricos I','Analista de Suporte à Regulação de Recursos Hídricos I'],
    registration:['2026-11-17','2026-12-21'], exam:'2027-01-31',
    positions:'190 vagas de nível superior. São 170 para especialista e 20 para analista.',
    vacancySummary:'190 vagas', paySummary:'R$ 10.366,00 a R$ 12.070,00',
    pay:'Analista · R$ 10.366,00. Especialista · R$ 12.070,00. Jornada de 40 horas semanais.',
    fee:'R$ 110,00', details:'Prazo de inscrição prorrogado até as 18h de 21/12. Provas objetiva e discursiva na cidade de São Paulo.',
    official:'https://conhecimento.fgv.br/concursos/spaguas26', apply:'https://conhecimento.fgv.br/concursos/spaguas26',
  },
  {
    id: 'iffar-406',
    organization: 'Instituto Federal Farroupilha',
    title: 'Técnicos administrativos em educação',
    notice: '406/2026',
    state: 'RS',
    roles: ['Assistente em administração', 'Enfermeiro', 'Analista de TI', 'Técnico em assuntos educacionais', 'Médico'],
    registration: ['2026-11-19', '2026-12-21'],
    exam: '2027-01-31',
    board: 'Fundatec',
    positions: '30 vagas. Níveis médio, técnico e superior.',
    pay: 'Nível D: R$ 3.181,39 · Nível E: R$ 5.215,39 · Médico (20 h): R$ 4.976,27',
    vacancySummary: '30 vagas',
    paySummary: 'R$ 3.181,39 a R$ 5.215,39',
    fee: 'D: R$ 100,00 · E: R$ 120,00',
    official: 'https://www.iffar.edu.br/concursos-vigentes/item/49043-concurso-para-taes-2026-edital-n%C2%BA-406-2026',
    apply: 'https://www.fundatec.org.br/',
  },
  {
    id: 'ifsudeste-10',
    organization: 'IF Sudeste MG',
    title: 'Técnicos administrativos em educação',
    notice: '10/2026',
    state: 'MG',
    registration: ['2026-12-21', '2027-02-04'],
    exam: '2027-03-21',
    board: 'Instituto ACCESS',
    positions: '28 vagas em 12 cargos dos níveis D e E.',
    pay: 'D-1: R$ 3.181,39 · E-1: R$ 5.215,39',
    vacancySummary: '28 vagas',
    paySummary: 'R$ 3.181,39 a R$ 5.215,39',
    fee: 'Consultar o valor para o cargo no edital',
    details: 'O edital informa auxílio-alimentação de R$ 1.192,00, sujeito aos requisitos aplicáveis.',
    official: 'https://www.ifsudestemg.edu.br/editais/reitoria/concurso-servidor-efetivo/edital-no-10-2026-tecnico-administrativo-em-educacao/',
    apply: 'https://www.access.org.br/',
  },
  {
    id: 'sjp-545',
    organization: 'Prefeitura de São José dos Pinhais',
    title: 'Agente Administrativo · Cargo 201',
    notice: '545/2026',
    state: 'PR',
    city: 'São José dos Pinhais',
    roles: ['Agente Administrativo'],
    registration: ['2026-12-14', '2027-02-11'],
    exam: '2027-04-04',
    board: 'Instituto AOCP',
    positions: '15 vagas. Ensino médio completo. Jornada de 40 horas semanais.',
    pay: 'R$ 3.563,92',
    vacancySummary: '15 vagas',
    paySummary: 'R$ 3.563,92',
    fee: 'R$ 100,00',
    details: 'Prova prevista para o período da manhã. O edital distribui as 15 vagas em 12 de ampla concorrência, 1 para PcD e 2 para pessoas negras e indígenas.',
    official: 'https://editaisconcursos.sjp.pr.gov.br/servicos/editaisconcursos/concurso_detalhes.php?cod=165&tipo=P',
    apply: 'https://www.institutoaocp.org.br/concursos/725',
  },
  {
    id: 'seduc-sp-01-2026',
    organization: 'Secretaria da Educação de São Paulo',
    title: 'Professor de Língua Portuguesa',
    notice: '01/2026',
    state: 'SP',
    roles: ['Professor de Língua Portuguesa'],
    registration: ['2026-11-26', '2027-02-15'],
    exam: '2027-04-25',
    board: 'FGV',
    positions: 'O edital oferece 5.000 cargos efetivos somando todas as disciplinas. Consulte a distribuição de vagas de Língua Portuguesa no edital.',
    pay: 'Licenciatura plena: R$ 3.478,13 para 25 h ou R$ 5.565,00 para 40 h semanais.',
    vacancySummary: 'Vagas por disciplina',
    paySummary: 'R$ 3.478,13 a R$ 5.565,00',
    fee: 'R$ 64,00',
    details: 'As inscrições encerram às 16h de 15/02/2027. As provas objetiva e discursiva estão previstas para 25/04/2027. O edital também prevê classificação para contratações temporárias em 2028.',
    official: 'https://conhecimento.fgv.br/concursos/concursoseducsp27',
    apply: 'https://conhecimento.fgv.br/concursos/concursoseducsp27',
  },
  {
    id: 'dataprev-2026',
    organization: 'Dataprev',
    title: 'Analistas de tecnologia e de processamento',
    notice: 'Concurso Dataprev 2026',
    state: 'Nacional',
    roles: ['Analista de tecnologia da informação', 'Analista de processamento'],
    registration: ['2026-07-06', '2026-08-06'],
    exam: '2026-10-11',
    board: 'FGV',
    positions: '212 vagas e cadastro de reserva. Nível superior.',
    pay: 'Remuneração inicial: R$ 10.685,44 (TI, 40 h) e R$ 8.273,94 (processamento, 30 h), incluindo adicional de atividade.',
    vacancySummary: '212 vagas e cadastro',
    paySummary: 'R$ 8.273,94 a R$ 10.685,44',
    fee: 'Consultar o edital',
    official: 'https://portal3.dataprev.gov.br/conheca-dataprev-faca-parte-da-dataprev/concursos',
    archive: 'https://conhecimento.fgv.br/concursos/dataprev26',
  },
  {
    id: 'cpnu2',
    organization: 'Governo Federal',
    title: 'Concurso Público Nacional Unificado 2',
    notice: '114/2025',
    state: 'Nacional',
    registration: ['2025-07-02', '2025-07-20'],
    exam: '2025-10-05',
    board: 'FGV',
    positions: '3.652 vagas em órgãos federais, com cargos de nível intermediário e superior.',
    pay: 'Varia por cargo e bloco. Consulte os anexos do edital.',
    vacancySummary: '3.652 vagas',
    paySummary: 'Conforme o cargo',
    fee: 'R$ 70,00',
    details: 'A prova discursiva ocorreu em 07/12/2025 para os convocados.',
    official: 'https://www.gov.br/gestao/pt-br/concursonacional/cpnu-2',
    archive: 'https://conhecimento.fgv.br/cpnu2',
  },
]

const publishedContestIds = new Set(['pmes2603', 'tjsp2607', 'seap-pe-26', 'sjp-545', 'seduc-sp-01-2026','trt23-08','seedf-73','ses-df-01'])

export const publishedContests = contests.filter(contest => publishedContestIds.has(contest.id))

export function isPublishedContest(id: string | undefined) {
  return id !== undefined && publishedContestIds.has(id)
}
