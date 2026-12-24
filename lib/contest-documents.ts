export const seapNoticeFile = '/editais/seap-pe-1-2026.pdf'
export const sjpNoticeFile = '/editais/sjp-545-2026.pdf'
export const seresWritingFile = '/editais/seres-pe-2022-discursiva.pdf'
export const seducNoticeFile = '/editais/seduc-sp-01-2026.pdf'

const notices: Record<string, string> = {
  'seap-pe-26': seapNoticeFile,
  'sjp-545': sjpNoticeFile,
  'seduc-sp-01-2026': seducNoticeFile,
}

export function internalContestNotice(id?: string) {
  return id ? notices[id] : undefined
}
