export const enemCompetencies = [
  { code:'C1', label:'Norma-padrão', help:'Revise construção dos períodos, concordância, pontuação e escolha de registro.' },
  { code:'C2', label:'Tema, gênero e repertório', help:'Confira o recorte do tema, a estrutura argumentativa e a função das referências.' },
  { code:'C3', label:'Organização dos argumentos', help:'Verifique se cada evidência está explicada e sustenta sua tese.' },
  { code:'C4', label:'Coesão', help:'Revise como os conectivos e as retomadas ligam as ideias.' },
  { code:'C5', label:'Proposta de intervenção', help:'Relacione agente, ação, meio, finalidade e detalhe a um problema discutido, respeitando os direitos humanos.' },
] as const

export type Competency = typeof enemCompetencies[number]['code']
export const essayScoreLevels = [0,40,80,120,160,200] as const
type Level = typeof essayScoreLevels[number]
export type EssayAssessment = {
  source: 'self' | 'reviewer'
  scores: Record<Competency, Level>
}

export function parseEssayAssessment(data: FormData): EssayAssessment | undefined {
  const source = data.get('assessment-source')
  if (source !== 'self' && source !== 'reviewer') return
  const scores = {} as EssayAssessment['scores']
  for (const {code} of enemCompetencies) {
    const raw = data.get(code)
    const level = essayScoreLevels.find(value => String(value) === raw)
    if (level === undefined) return
    scores[code] = level
  }
  return {source,scores}
}

export function essayAssessmentTotal(value: EssayAssessment) {
  return enemCompetencies.reduce((total,{code}) => total + value.scores[code],0)
}

type VersionWithAssessment = { id: number; assessment?: EssayAssessment }
export function compareEssayVersions(versions: VersionWithAssessment[]) {
  const ordered = [...versions].sort((a,b) => b.id - a.id)
  const current = ordered.find(item => item.assessment)
  if (!current?.assessment) return
  const previous = ordered.find(item => item.id < current.id && item.assessment?.source === current.assessment?.source)
  return { current, previous }
}
