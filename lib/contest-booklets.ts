import { pmesp2025, pmesp2026, tjsp2025 } from './exam-history-sources'
import type { ExamSubject } from './exam-history'
import type { Question } from './study'

type Booklet = {
  contestId: string
  prefix?: string
  label: string
  paper: string
  key: string
  answers: string
  sections: readonly [ExamSubject, number][]
}

export const contestBooklets: Booklet[] = [
  {
    contestId: 'pmes2603', label: 'PM-SP 2026 · Prova anterior · Caderno 001',
    paper: pmesp2026.paper, key: pmesp2026.key,
    answers: 'CDCABDEACBBCADEDBDCEAEACBDAECBDBADEBCACEDEABEDCACBEAADECBDAC',
    sections: [['portugues',20],['matematica',35],['historia',41],['geografia',47],['atualidades',50],['informatica',55],['administracao',60]],
  },
  {
    contestId: 'tjsp2607', label: 'TJSP 2025 · Capital e 1ª RAJ · Caderno 001',
    paper: tjsp2025.paper, key: tjsp2025.key,
    answers: 'ABACDABCECAADEEBDACEAEBBDCADBCEADBECCADBAECEABDEACBEBADCCBDEBDACABDEDE',
    sections: [['portugues',16],['direito',46],['atualidades',50],['matematica',54],['informatica',63],['logica',70]],
  },
  {
    contestId:'pmes2603', prefix:'fgv-caderno-pmes-2025-', label:'PM-SP 2025 · FGV · Tipo 1 branca',
    paper:pmesp2025.paper, key:pmesp2025.key,
    answers:'CABCDEBCECCAADBDDEEBECDDBBDDCCADEEAADCEADCABBCADBEBDAECAABCD',
    sections:[['portugues',20],['matematica',35],['historia',40],['geografia',45],['atualidades',50],['informatica',55],['administracao',60]],
  },
]

const prefix = (booklet: Booklet) => booklet.prefix ?? `vunesp-caderno-${booklet.contestId}-`

export function contestBookletForId(questionId?: string) {
  return questionId && contestBooklets.find(booklet => questionId.startsWith(prefix(booklet))) || undefined
}

export const contestBookletQuestions = contestBooklets.flatMap(booklet =>
  [...booklet.answers].map((answer,index): Question => {
    const number = index + 1
    return {
      id: prefix(booklet) + number,
      number, subject: booklet.sections.find(([,last]) => number <= last)![0],
      prompt: `Marque sua resposta à questão ${number} do caderno.`,
      options: ['A','B','C','D','E'], result: answer,
      explanation: `Gabarito publicado para a questão ${number}: alternativa ${answer}.`,
      tip: 'Releia o enunciado e anote por que a alternativa do gabarito responde à pergunta.',
      exam: { label: booklet.label, url: booklet.paper, key: booklet.key },
    }
  }))
