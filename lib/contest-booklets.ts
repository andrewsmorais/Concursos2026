import { pmesp2025, pmesp2026, sjp2017, sjpCamara2016, tjsp2025 } from './exam-history-sources'
import { camaraComments, fundatecDecisions } from './sjp-history'
import type { ExamSubject } from './exam-history'
import type { Question } from './study'

type Booklet = {
  contestId: string
  prefix?: string
  label: string
  paper: string
  key: string
  answers: string
  optionCount?: 4 | 5
  binary?: boolean
  note?: string
  sections: readonly [ExamSubject, number][]
}

export const contestBooklets: Booklet[] = [
  {
    contestId: 'pmes2603', label: 'PM-SP 2026 · Vunesp · Caderno 001 · Versão 1',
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
  {
    // Prefeitura, edital 322/2017, p. 1. The student keeps their own question booklet.
    contestId:'sjp-545', prefix:'fundatec-sjp-2017-', label:'Fundatec 2017 · Cargo 01 · 40 questões com sua cópia',
    paper:'', key:sjp2017.key,
    answers:'CBEDACABEABDBCCADABEDBCEDABECEBEDCCEAEAB',
    sections:[['portugues',8],['legislacao',14],['informatica',21],['gerais',28],['especificos',40]],
  },
  {
    // Câmara, edital 001/2016, gabarito definitivo p. 4. X keeps the printed numbering.
    contestId:'sjp-545', prefix:'fauel-sjp-2016-', label:'Câmara · FAUEL 2016 · 39 questões válidas',
    paper:sjpCamara2016.paper, key:sjpCamara2016.key, optionCount:4,
    answers:'ABBDDABABCDBACXDACDACAADDADCABDCCACABADA',
    sections:[['gerais',7],['matematica',17],['portugues',25],['especificos',40]],
    note:'A questão 15 foi anulada. O cartão passa da 14 para a 16 e a correção acrescenta 1,6 ponto à nota.',
  },
  {
    contestId:'trt23-08', prefix:'trt23-fcc-2022-', label:'TRT-23 · FCC 2022 · T17 · Tipo 001 · Com sua cópia',
    paper:'', key:'/editais/trt23-2022-gab.pdf',
    answers:'AADBEECDBAACCEBADEBDBADCEBBDACEEBADACECDAEBCDABEDEBCCADBDCAE',
    sections:[['gerais',20],['especificos',60]],
    note:'Use o caderno T17, tipo 001, de 2022. A correção mostra acertos pelo gabarito dessa edição.',
  },
  {
    contestId:'ses-df-01', prefix:'ses-iades-2018-', label:'SES-DF · Iades 2018 · Administrador · Tipo A · 46 válidas',
    paper:'/editais/ses-df-2018.pdf', key:'/editais/ses-df-2018-gab.pdf',
    answers:'AECBDBDAEBDCBAECADBCXCXEDDCDEBDECAXBEXDCABBACEBCAD',
    sections:[['gerais',20],['especificos',50]],
    note:'Cargo 101, tipo A. As questões 21, 23, 35 e 38 foram anuladas e ficam fora do treino. Nesta edição a prova era de múltipla escolha.',
  },
  {
    contestId:'seedf-73', prefix:'seedf-cespe-2017-', label:'SEEDF · Cebraspe 2017 · Técnico em Apoio Administrativo · 118 válidas',
    paper:'/editais/seedf-2017.pdf', key:'/editais/seedf-2017-gab.pdf', binary:true,
    answers:'ECCEECECCEECCECECCCEEECCCECECEECCCEECECECECCEECEECCECEECECCECCEEECCECCEECCEEECCECECEEXCCECCCCCEEECXCEECECEECCCCECCEECEEC',
    sections:[['gerais',50],['especificos',120]],
    note:'Cargo 36 na nomenclatura de 2017, anterior à Lei distrital 7.142/2022. O treino do cargo 73 segue o edital atual da Quadrix. Marque C para certo e E para errado. Os itens anulados 86 e 99 ficam fora da contagem de acertos.',
  },
]

const prefix = (booklet: Booklet) => booklet.prefix ?? `vunesp-caderno-${booklet.contestId}-`

export function contestBookletForId(questionId?: string) {
  return questionId && contestBooklets.find(booklet => questionId.startsWith(prefix(booklet))) || undefined
}

export const contestBookletQuestions = contestBooklets.flatMap(booklet =>
  [...booklet.answers].flatMap((answer,index): Question[] => {
    if (answer === 'X') return []
    const number = index + 1
    const comment = booklet.key === sjpCamara2016.key ? camaraComments[number]
      : booklet.key === sjp2017.key ? fundatecDecisions[number]?.comment : undefined
    return [{
      id: prefix(booklet) + number,
      number, subject: booklet.sections.find(([,last]) => number <= last)![0],
      prompt: `Marque sua resposta à questão ${number} do caderno.`,
      options: booklet.binary ? ['C','E'] : ['A','B','C','D','E'].slice(0,booklet.optionCount), result: answer,
      explanation: comment ?? `Gabarito publicado para a questão ${number}: alternativa ${answer}.`,
      tip: 'Releia o enunciado e anote por que a alternativa do gabarito responde à pergunta.',
      exam: { label: booklet.label, url: booklet.paper, key: booklet.key },
    }]
  }))

export function questionsForBooklet(booklet: Booklet) {
  return contestBookletQuestions.filter(item => contestBookletForId(item.id) === booklet)
}

// Prefeitura 275/2017, items 8.5 and 8.6.1. Câmara 001/2016, items 7.4, 7.5 and 12.13.
export function sjpHistoricalResult(booklet: Booklet, answers: Record<string, {result:string}>) {
  const city = booklet.key === sjp2017.key
  if (!city && booklet.key !== sjpCamara2016.key) return
  const questions = questionsForBooklet(booklet)
  const sections = booklet.sections.map(([subject]) => {
    const items = questions.filter(q => q.subject === subject)
    const hits = items.filter(q => answers[q.id]?.result === q.result).length
    const weight = city ? (subject === 'especificos' ? 30 : subject === 'legislacao' ? 15 : 25)
      : subject === 'especificos' ? 40 : 16
    return { subject, hits, count:items.length, points:hits * weight / 10, tenths:hits * weight }
  })
  const total = (sections.reduce((sum, s) => sum + s.tenths, 0) + (city ? 0 : 16)) / 10
  const specific = sections.find(s => s.subject === 'especificos')!.hits
  const other = sections.reduce((sum, s) => sum + s.hits, 0) - specific
  return { sections, total, specific, other, city, meetsMinimum: total >= 50 && (!city || (specific >= 6 && other >= 14)),
    notice: (city ? sjp2017 : sjpCamara2016).notice + '#page=10' }
}
