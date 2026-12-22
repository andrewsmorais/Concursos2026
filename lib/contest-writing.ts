export type ContestAssessment = {
  source: 'self' | 'reviewer'
  score: number
  nextDraft: string
}

export function parseContestAssessment(data: FormData): ContestAssessment | undefined {
  const source = data.get('source')
  const raw = data.get('score')
  const nextDraft = data.get('next-draft')
  if ((source !== 'self' && source !== 'reviewer') ||
    typeof raw !== 'string' || !/^\d{1,2}([.,]\d{1,2})?$/.test(raw.trim()) ||
    typeof nextDraft !== 'string' || nextDraft.length > 600) return
  const score = Number(raw.trim().replace(',','.'))
  if (score > 40) return
  return {source,score,nextDraft:nextDraft.trim()}
}

export function compareContestEssays(versions: {id:number; contestAssessment?:ContestAssessment}[]) {
  const ordered = versions.flatMap(({id,contestAssessment}) =>
    contestAssessment ? [{id,assessment:contestAssessment}] : []).sort((a,b) => b.id-a.id)
  const current = ordered[0]
  if (!current) return
  const previous = ordered.find(item => item.id < current.id && item.assessment.source === current.assessment.source)
  return { current, previous }
}
