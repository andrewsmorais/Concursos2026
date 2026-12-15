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
  return `https://download.inep.gov.br/enem/provas_e_gabaritos/${year}_${kind}_impresso_D${day}_CD${day === 1 ? 1 : 7}.pdf`
}

export const catalogChecked = '14/12/2026'
export type Contest = {
  id: string
  organization: string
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

export const contests: Contest[] = [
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
    title: 'Concurso municipal para 34 cargos',
    notice: '545/2026',
    state: 'PR',
    city: 'São José dos Pinhais',
    roles: ['Agente administrativo', 'Auxiliar de enfermagem', 'Agente educacional', 'Enfermeiro', 'Professor de educação infantil'],
    registration: ['2026-12-14', '2027-02-11'],
    exam: '2027-04-04',
    board: 'Instituto AOCP',
    positions: 'Vagas imediatas e cadastro de reserva. Níveis fundamental, médio, técnico e superior.',
    pay: 'De R$ 3.091,15 a R$ 11.666,28, conforme o cargo',
    vacancySummary: 'Vagas e cadastro de reserva',
    paySummary: 'R$ 3.091,15 a R$ 11.666,28',
    fee: 'De R$ 100,00 a R$ 200,00, conforme o cargo',
    details: 'Agente administrativo: R$ 3.563,92 · Professor de educação infantil: R$ 6.149,32 · Enfermeiro: R$ 7.259,94.',
    official: 'https://editaisconcursos.sjp.pr.gov.br/servicos/editaisconcursos/concurso_detalhes.php?cod=165&tipo=P',
    apply: 'https://www.institutoaocp.org.br/concursos/725',
  },
  {
    id: 'seduc-sp-01-2026',
    organization: 'Secretaria da Educação de São Paulo',
    title: 'Professor de Ensino Fundamental e Médio',
    notice: '01/2026',
    state: 'SP',
    roles: ['Professor de Ensino Fundamental e Médio', 'Professor de Matemática', 'Professor de Língua Portuguesa', 'Professor de Educação Física'],
    registration: ['2026-11-26', '2027-02-15'],
    exam: '2027-04-25',
    board: 'FGV',
    positions: '5.000 cargos efetivos. São 2.000 vagas para jornada de 25 h e 3.000 para 40 h.',
    pay: 'Licenciatura plena: R$ 3.478,13 para 25 h ou R$ 5.565,00 para 40 h semanais.',
    vacancySummary: '5.000 cargos efetivos',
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
