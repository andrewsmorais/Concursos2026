type StudyNotice = {
  id: string
  published: string
  title: string
  summary: string
  source: string
  contestId?: string
}

export const studyNotices: StudyNotice[] = [
  {
    id: 'pmes2603-prazo-pcd',
    published: '2026-11-27',
    contestId: 'pmes2603',
    title: 'PM-SP · Prazo prorrogado e reserva para PcD',
    summary: 'O Comunicado DP-34/321/26 estende as inscrições até 7 de janeiro de 2027 e prevê reserva de 5% para pessoas com deficiência. Confira o comunicado e as orientações na Vunesp.',
    source: 'https://doe.sp.gov.br/executivo/secretaria-da-seguranca-publica/comunicado-n-dp-34-321-26-20261126133616191662315606',
  },
  {
    id: 'tjsp2607-retificacao',
    published: '2026-11-23',
    contestId: 'tjsp2607',
    title: 'TJSP · Retificação do edital de Escrevente',
    summary: 'A retificação altera regras de reserva e distribuição de vagas. Confira as condições da sua modalidade no documento da Vunesp.',
    source: 'https://documento.vunesp.com.br/documento/stream/ODA4OTMzOQ==',
  },
  {
    id: 'iffar-440-2026',
    published: '2026-11-26',
    contestId: 'iffar-406',
    title: 'IFFar · 2ª retificação do edital de técnicos administrativos',
    summary: 'O edital 440/2026 revisa a tabela de vencimento básico e os requisitos de formação do cargo de Técnico de Laboratório na área de Biologia. Confira o item 3 se você pretende concorrer a esse cargo.',
    source: 'https://www.iffar.edu.br/component/k2/attachments/download/61115/209a02edc81a79becc6da1b2ddbe4d7c',
  },
  {
    id: 'enem-2026-acervo',
    published: '2026-11-18',
    title: 'Enem 2026 · Provas e gabaritos no acervo do Inep',
    summary: 'Os cadernos e gabaritos da edição estão disponíveis para consulta e treino.',
    source: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2026',
  },
]
