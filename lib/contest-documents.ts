export const seapNoticeFile = '/editais/seap-pe-1-2026.pdf'
export const sjpNoticeFile = '/editais/sjp-545-2026.pdf'
export const seresWritingFile = '/editais/seres-pe-2022-discursiva.pdf'
export const seducNoticeFile = '/editais/seduc-sp-01-2026.pdf'
export const pmNoticeFile = '/editais/pmes-2603-edital.pdf'
export const pmAmendment = '/editais/pmes-2603-comunicado-34.pdf'
export const tjPreviousNotice = '/editais/tjsp-2025-edital.pdf'
export const tjNoticeFile = '/editais/tjsp-2607-edital.pdf'
export const tjAmendment = '/editais/tjsp-2607-retificacao.pdf'
export const enemNoticeFile = '/editais/enem-2026-edital.pdf'

const notices: Record<string, string> = {
  pmes2603: pmNoticeFile,
  tjsp2607: tjNoticeFile,
  'seap-pe-26': seapNoticeFile,
  'sjp-545': sjpNoticeFile,
  'seduc-sp-01-2026': seducNoticeFile,
}

export function internalContestNotice(id?: string) {
  return id ? notices[id] : undefined
}
