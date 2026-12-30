export type ContestAssessment = {
  source: 'self' | 'reviewer'
  score: number
  nextDraft: string
  breakdown?: number[]
}

export function seapEssayScore(content:number, errors:number, lines:number, scale:10|30 = 10) {
  if (!Number.isFinite(content) || content < 0 || content > scale || !Number.isInteger(errors) || errors < 0 ||
    !Number.isInteger(lines) || lines < 1 || lines > 30) return
  return Math.max(0,Math.round((content - (scale === 30 ? 6 : 2) * errors / lines) * 100) / 100)
}

export function parseContestAssessment(data: FormData, scale = 40, manualScore = false, rubric?: "quadrix" | "fcc"): ContestAssessment | undefined {
  const source = data.get('source')
  const raw = data.get('score')
  const nextDraft = data.get('next-draft')
  if ((source !== 'self' && source !== 'reviewer') || typeof nextDraft !== 'string' || nextDraft.length > 600) return
  const read = (value: FormDataEntryValue | null) => typeof value === 'string' && /^\d{1,4}([.,]\d{1,2})?$/.test(value.trim())
    ? Number(value.trim().replace(',','.')) : NaN
  let score = read(raw)
  let breakdown: number[] | undefined
  if (rubric === 'fcc' && source === 'self' && scale === 10) {
    breakdown = ['scope','analysis','flow','language'].map(name => read(data.get(name)))
    if (breakdown.some((v,i)=>!Number.isFinite(v) || v > (i<2 ? 2 : 3))) return
    score = Math.round(breakdown.reduce((sum,v)=>sum+v,0)*100)/100
  } else if (rubric === 'quadrix' && source === 'self' && scale === 40) {
    breakdown = ['cac','ot','dlp','lines'].map(name => read(data.get(name)))
    const [cac,ot,dlp,lines] = breakdown
    if (breakdown.slice(0,3).some(v=>!Number.isFinite(v) || v>3) || !Number.isInteger(lines) || lines<1 || lines>30) return
    score = lines < 20 ? 0 : Math.round((cac*7.5+ot*1.5+dlp)*100/0.75)/100
  } else if (!manualScore && source === 'self' && (scale === 10 || scale === 30)) {
    breakdown = ['content','errors','lines'].map(name => read(data.get(name)))
    score = seapEssayScore(breakdown[0],breakdown[1],breakdown[2],scale) ?? NaN
  } else if (!manualScore && source === 'self' && scale === 20) {
    breakdown = ['topic','language','cohesion','form'].map(name => read(data.get(name)))
    if (breakdown.some(value => !Number.isFinite(value) || value > 5)) return
    score = Math.round(breakdown.reduce((sum,value)=>sum+value,0)*100)/100
  }
  if (!Number.isFinite(score) || score > scale) return
  return {source,score,nextDraft:nextDraft.trim(),...(breakdown ? {breakdown} : {})}
}

export function compareContestEssays(versions: {id:number; contestAssessment?:ContestAssessment}[]) {
  const ordered = versions.flatMap(({id,contestAssessment}) =>
    contestAssessment ? [{id,assessment:contestAssessment}] : []).sort((a,b) => b.id-a.id)
  const current = ordered[0]
  if (!current) return
  const previous = ordered.find(item => item.id < current.id && item.assessment.source === current.assessment.source)
  return { current, previous }
}
