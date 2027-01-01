import { trt, see, ses } from './courses/editions'
import { chapterQuestions } from './chapter-quiz'
import { pmesArchivedQuestions, pmesObjective } from './pmes-simulation'
import { tjspObjective } from './tjsp-simulation'
import { seapObjective, seapPrefix } from './seap-simulation'
import { sjpObjective, sjpPrefix } from './sjp-simulation'
import { pmesSecond } from './pmes-second-exam'
import { seapSecond } from './seap-second-exam'
import { sjpSecond } from './sjp-second-exam'
import { tjspSecond } from './tjsp-second-exam'
import { seducObjective } from './seduc-study'
import { seducSecond } from './seduc-second-exam'
import { additional, enemAreas, professional, pastQuestions, sciences, type ExamReference, type ExamSubject } from './exam-history'
import { fullEnemQuestions } from './enem-booklets'
import { contestBookletForId, contestBookletQuestions } from './contest-booklets'
import { disciplines, textQuestions, type Discipline } from './question-bank'
import { enemEditions } from './exam-catalog'
import { contestProgramRows } from './contest-programs'
import { extraQuestions, practiceExtras } from './practice-extras'

export const tracks = { enem: 'Enem', concursos: 'Concursos' } as const
export type Track = keyof typeof tracks
export type Topic = 'percentual' | 'proporcao' | Discipline | 'misto'
export type Question = {
  chapter?: string; number?: number; subject: ExamSubject; exam?: ExamReference; id: string; prompt: string; result: string | number
  options: (string | number)[]; explanation: string; tip: string
}
export const localContestExams = {
  'seap-pe-26': {
    title:'Policial Penal PE', prefix:seapPrefix, questions:seapObjective, points:1, minimum:30, noZero:false,
    sections:[['Conhecimentos gerais',20],['Conhecimentos específicos',40]] as [string,number][],
  },
  'sjp-545': {
    title:'São José dos Pinhais · Agente Administrativo', prefix:sjpPrefix, questions:sjpObjective, points:2, minimum:60, noZero:true,
    sections:[['Português',10],['Matemática/Raciocínio Lógico',10],['Informática',5],['Legislação',10],['Conhecimentos específicos',15]] as [string,number][],
  },
}

export const localContestExam = (id?: string) => id && Object.hasOwn(localContestExams,id)
  ? localContestExams[id as keyof typeof localContestExams] : undefined

type LocalExam = NonNullable<ReturnType<typeof localContestExam>> & {cutoffs?:number[]; weighted?:boolean}
const pmSections: [string, number][] = [['Português',20],['Matemática',15],['Conhecimentos gerais',15],['Informática',5],['Administração pública',5]]
const tjSections: [string, number][] = [['Português',16],['Direito',30],['Atualidades',4],['Matemática',4],['Informática',9],['Raciocínio lógico',7]]
const seducExam: LocalExam = {
  title:'Seduc-SP · Língua Portuguesa',prefix:'seduc-sp-lp-a-',questions:seducObjective,
  sections:[['Gestão de sala de aula',10],['Língua Portuguesa',20]],points:1,minimum:15,noZero:false,
}
const objectiveByContest: Record<string, [LocalExam, ...LocalExam[]]> = {
  'trt23-08':trt.exams,'ses-df-01':ses.exams,'seedf-73':see.exams,
  pmes2603: [
    {title:'PM-SP · Aluno-Soldado',prefix:'pmes2603-',questions:pmesObjective,sections:pmSections,points:1,minimum:30,noZero:false},
    {title:'PM-SP · Aluno-Soldado',prefix:'pmes2603-b-',questions:pmesSecond,sections:pmSections,points:1,minimum:30,noZero:false},
  ],
  tjsp2607: [
    {title:'TJSP · Escrevente',prefix:'tjsp2607-v1-',questions:tjspObjective,sections:tjSections,points:1,minimum:35,noZero:false},
    {title:'TJSP · Escrevente',prefix:'tjsp2607-b-',questions:tjspSecond,sections:tjSections,points:1,minimum:35,noZero:false},
  ],
  'seap-pe-26': [localContestExams['seap-pe-26'],{...localContestExams['seap-pe-26'],prefix:'seap-pe-26-b-',questions:seapSecond}],
  'sjp-545': [localContestExams['sjp-545'],{...localContestExams['sjp-545'],prefix:'sjp-545-201-b-',questions:sjpSecond}],
  'seduc-sp-01-2026': [seducExam,{...seducExam,prefix:'seduc-sp-lp-b-',questions:seducSecond}],
}
export function objectiveExams(id?: string) {
  return id && Object.hasOwn(objectiveByContest,id) ? objectiveByContest[id] : undefined
}

export function contestPracticeQuestions(contestId: string): Question[] {
  const questions = objectiveExams(contestId)?.flatMap(exam => exam.questions) ?? []
  questions.push(...practiceExtras(contestId).map(item => item.question))
  const seen = new Set<string>()
  return questions.filter(question => {
    const key = question.prompt.trim() + '\n' + question.result
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const pmSubjects = { historia: 'História', geografia: 'Geografia', atualidades: 'Atualidades' }
const seapGeneral = new Set(['Português', 'Ética', 'Legislação estadual', 'Informática'])

export function contestPracticeBank(contestId: string) {
  const program = contestProgramRows[contestId as keyof typeof contestProgramRows] ?? []
  const disciplineById = new Map<string, string>()
  for (const { question, discipline } of practiceExtras(contestId)) disciplineById.set(question.id, discipline)
  for (const exam of objectiveExams(contestId) ?? []) {
    let offset = 0
    for (const [section, size] of exam.sections) {
      for (const question of exam.questions.slice(offset, offset + size)) {
        let discipline = section
        if (exam.weighted || exam.cutoffs)
          discipline = program.find(([, , chapters])=>chapters.includes(question.chapter!))?.[0] ?? section
        if (contestId === 'pmes2603' && section === 'Conhecimentos gerais') {
          discipline = pmSubjects[question.subject as keyof typeof pmSubjects] ?? section
        }
        if (contestId === 'pmes2603' && section === 'Administração pública') discipline = 'Administração Pública'
        if (contestId === 'tjsp2607' && section === 'Raciocínio lógico') discipline = 'Raciocínio Lógico'
        if (contestId === 'seap-pe-26' && question.chapter) {
          const general = section === 'Conhecimentos gerais'
          discipline = program.find(([subject, , themes]) => subject !== 'Redação' &&
            seapGeneral.has(subject) === general && themes.includes(question.chapter!))?.[0] ?? section
        }
        disciplineById.set(question.id, discipline)
      }
      offset += size
    }
  }
  return contestPracticeQuestions(contestId).map(question => {
    const discipline = disciplineById.get(question.id)!
    const programSubject = discipline === 'Matemática/Raciocínio Lógico' ? 'Matemática' : discipline
    const theme = question.chapter
    return {
      question, discipline,
      theme: theme && program.some(([subject, , themes]) => subject === programSubject && themes.includes(theme)) ? theme : undefined,
    }
  })
}

const allObjectiveExams = Object.values(objectiveByContest).flat().sort((a,b)=>b.prefix.length-a.prefix.length)
export const localExamForQuestion = (id?: string) => id
  ? allObjectiveExams.find(exam => id.startsWith(exam.prefix)) : undefined

export function localExamResult(exam: NonNullable<ReturnType<typeof localExamForQuestion>>, answers: Record<string,{result:string}>) {
  let from = 0
  const sections = exam.sections.map(([label,total]) => {
    const questions = exam.questions.slice(from, from + total)
    from += total
    const correct = questions.filter(question => matchesAnswer(answers[question.id]?.result ?? '',question.result)).length
    const blank = questions.filter(q=>!answers[q.id]?.result || answers[q.id].result === 'Em branco').length
    const wrong = total - correct - blank
    const points = exam.cutoffs ? correct - wrong : exam.weighted ? 10*correct/total : correct*exam.points
    return { label, total, correct, blank, wrong, points }
  })
  const score = exam.weighted ? (sections[0].points + 3*sections[1].points)/4 : sections.reduce((sum,section) => sum + section.points,0)
  const isTjsp = exam.prefix.startsWith('tjsp2607-')
  return { sections, score, meetsMinimum:score >= exam.minimum &&
    (!exam.cutoffs || exam.cutoffs.every((min,i)=>sections[i].points >= min)) &&
    (!exam.noZero || sections.every(section => section.correct > 0)) &&
    (!isTjsp || sections[0].correct >= 8 && sections[1].correct >= 15) }
}
export const topics: Record<Topic, string> = {
  misto: 'Matérias misturadas', ...disciplines,
  percentual: 'Porcentagem',
  proporcao: 'Razão e proporção',
}

export const topicLabels = { ...topics, ...sciences, ...additional, ...professional, ...enemAreas }
export type PerformanceTopic = keyof typeof topicLabels

const settings = [
  { enem: 'uma feira escolar', concursos: 'uma biblioteca municipal', item: 'livros' },
  { enem: 'um projeto de ciências', concursos: 'um centro comunitário', item: 'kits' },
  { enem: 'uma gincana', concursos: 'um programa municipal', item: 'inscrições' },
  { enem: 'uma campanha estudantil', concursos: 'uma campanha da prefeitura', item: 'doações' },
  { enem: 'um laboratório escolar', concursos: 'um almoxarifado público', item: 'caixas' },
]
const number = new Intl.NumberFormat('pt-BR')

function mathQuestions(track: Track, topic: 'percentual' | 'proporcao'): Question[] {
  return settings.flatMap((setting, index) => {
    const total = 120 + 40 * index
    const part = total * 0.2
    const group = 3 + index
    const rate = 4 + index
    const context = `Em ${setting[track]}`
    const item = setting.item
    const questions: [string, number, string, string][] = topic === 'percentual' ? [
      [`${context}, 20% de ${total} ${item} foram reservados. Quantos foram reservados?`, part, `${total} × 0,20 = ${part}.`, 'Converta 20% em uma fração de 100 antes de multiplicar.'],
      [`${context}, foram atendidos ${part} de ${total} pedidos. Qual porcentagem do total foi atendida?`, 20, `${part} ÷ ${total} × 100 = 20%.`, 'Identifique a parte e o total. Divida a parte pelo total.'],
      [`${context}, a quantidade de ${item} passou de ${total} para ${total + part}. Qual foi o aumento percentual?`, 20, `O aumento foi de ${part}. Dividindo por ${total}, o valor inicial, obtemos 20%.`, 'Use a quantidade inicial como base para calcular a variação.'],
      [`${context}, havia ${total} ${item}. Após uma redução de 25%, quantos restaram?`, total * 0.75, `Restam 75%: ${total} × 0,75 = ${total * 0.75}.`, 'Subtraia a taxa de redução de 100% para encontrar a parcela restante.'],
      [`${context}, uma meta teve aumento de 25% e passou a ${total * 1.25} ${item}. Qual era a meta inicial?`, total, `A meta nova é 125% da antiga. ${total * 1.25} ÷ 1,25 = ${total}.`, 'Para desfazer o aumento, divida pelo fator 1,25.'],
      [`${context}, ${total} ${item} aumentaram 50% e depois diminuíram 20%. Qual é o total final?`, total * 1.2, `${total} × 1,50 × 0,80 = ${total * 1.2}. A segunda taxa usa o total atualizado.`, 'Multiplique os fatores das duas variações sucessivas.'],
    ] : [
      [`${context}, ${group} equipes organizam ${group * rate} ${item} em uma hora. Mantendo o ritmo, quantos itens ${group + 2} equipes organizam?`, (group + 2) * rate, `Cada equipe organiza ${rate}. Logo, ${group + 2} × ${rate} = ${(group + 2) * rate}.`, 'Calcule primeiro a quantidade por equipe.'],
      [`${context}, ${group} equipes concluem uma tarefa em 12 horas. No mesmo ritmo por equipe, em quantas horas ${group * 2} equipes concluem a mesma tarefa?`, 6, 'Dobrar o número de equipes reduz o tempo à metade, de 12 para 6 horas.', 'Quando o trabalho total é fixo, equipes e tempo são inversamente proporcionais.'],
      [`${context}, ${total} ${item} são distribuídos entre dois grupos na razão 2 para 3. Quantos itens recebe o grupo menor?`, total * 0.4, `São 5 partes iguais. O grupo menor recebe 2: ${total} ÷ 5 × 2 = ${total * 0.4}.`, 'Some os termos da razão antes de dividir o total.'],
      [`${context}, 4 turnos de mesma duração produziram ${total} ${item}. Mantida a produtividade, em quantos turnos serão produzidos ${total * 2}?`, 8, 'A produção dobrou. À mesma produtividade, o número de turnos também dobra, de 4 para 8.', 'Verifique se as duas grandezas aumentam juntas à mesma taxa.'],
      [`${context}, cada centímetro no mapa representa ${rate * 10} metros. Que distância, em metros, corresponde a ${group} cm no mapa?`, group * rate * 10, `${group} × ${rate * 10} = ${group * rate * 10} metros.`, 'Multiplique a medida no mapa pela distância real por centímetro.'],
      [`${context}, uma pessoa organiza ${rate} ${item} em 15 minutos. No mesmo ritmo, quantos organiza em 1 hora e 15 minutos?`, rate * 5, `75 minutos correspondem a 5 grupos de 15 minutos. ${rate} × 5 = ${rate * 5}.`, 'Converta a duração total em minutos antes de comparar.'],
    ]
    return questions.map(([prompt, result, explanation, tip], exercise) => ({
      id: `${track}-${topic}-${index}-${exercise}`,
      subject: 'matematica' as const, prompt,
      result,
      explanation,
      tip,
      options: [result, result + 1, result + 5, Math.floor(result / 2)]
        .sort((a, b) => (index + exercise) % 2 ? a - b : b - a),
    }))
  })
}

export function makeQuestions(track: Track, topic: Topic): Question[] {
  if (topic === 'misto') return (Object.keys(disciplines) as Discipline[]).flatMap(key => makeQuestions(track, key))
  if (topic === 'matematica') return [...mathQuestions(track, 'percentual'), ...mathQuestions(track, 'proporcao')]
  if (topic === 'percentual' || topic === 'proporcao') return mathQuestions(track, topic)
  return textQuestions(track, topic)
}

function shuffle<T>(list: T[], random = Math.random) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const item = list[i]
    list[i] = list[j]
    list[j] = item
  }
  return list
}

export function drawPractice(questions: Question[], count: number, answered?: ReadonlySet<string>) {
  const ids = shuffle(questions.map(question => question.id))
  if (!answered?.size) return ids.slice(0, count)
  const fresh = ids.filter(id => !answered.has(id))
  if (fresh.length >= count) return fresh.slice(0, count)
  return [...fresh, ...ids.filter(id => answered.has(id)).slice(0, count - fresh.length)]
}

// Save the draw on the attempt so that reloads and reviews replay the same questions.
export function draw(track: Track, topic: Topic, count: number) {
  const groups = topic === 'misto' ? shuffle(Object.keys(disciplines) as Discipline[]) : [topic]
  const pools = groups.map(key => shuffle(makeQuestions(track, key)))
  return Array.from({ length: count }, (_, i) => pools[i % pools.length][Math.floor(i / pools.length)].id)
}

// Each new attempt keeps its own order across reloads and history. Seed per ID
// so that a review containing only a subset retains the same answer positions.
function orderedOptions(question: Question, seed: number): Question {
  if (question.exam || question.options.includes('Em branco') || (!localExamForQuestion(question.id) && !question.id.startsWith('extra-')) ||
    /(?:todas|nenhuma) (?:as |das )?(?:alternativas |opções )?(?:anteriores|acima)|(?:alternativa|opção) [A-E]\b/i
      .test([question.prompt, ...question.options, question.explanation].join(' '))) return question
  let state = seed
  for (const char of question.id) state = Math.imul(state ^ char.charCodeAt(0), 16777619)
  function random() {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return { ...question, options: shuffle([...question.options], random) }
}

export function attemptItems(attempt: { track: Track; topic: Topic; count: number; ids?: string[]; optionSeed?: number }) {
  const pool = makeQuestions(attempt.track, attempt.topic)
  if (!attempt.ids) return pool.slice(0, attempt.count)
  if (attempt.ids.some(id => id.startsWith('book-'))) pool.push(...chapterQuestions)
  if (attempt.track === 'concursos' && attempt.ids.some(id => id.startsWith('pmes2603-'))) pool.push(...pmesObjective,...pmesArchivedQuestions)
  if (attempt.track === 'concursos' && attempt.ids.some(id => id.startsWith('tjsp2607-v1-'))) pool.push(...tjspObjective)
  if (attempt.track === 'concursos') {
    if (attempt.ids.some(id => id.startsWith('extra-'))) pool.push(...extraQuestions)
    const localExams = new Set(attempt.ids.map(localExamForQuestion))
    for (const exam of localExams) if (exam) pool.push(...exam.questions)
  }
  if (attempt.track === 'concursos' && attempt.ids.some(contestBookletForId)) pool.push(...contestBookletQuestions)
  if (attempt.track === 'enem' && attempt.ids.some(id => id.startsWith('inep-'))) pool.push(...pastQuestions)
  if (attempt.track === 'enem' && attempt.ids.some(id => id.startsWith('inep-caderno-'))) pool.push(...fullEnemQuestions)
  const byId = new Map(pool.map(item => [item.id, item]))
  const selected = attempt.ids.map(id => byId.get(id)).filter((item): item is Question => !!item)
  const seed = attempt.optionSeed
  return seed === undefined ? selected : selected.map(item => orderedOptions(item, seed))
}

export function matchesAnswer(value: string, expected: number | string) {
  if (typeof expected === 'string') return value === expected
  const trimmed = value.trim()
  return /^-?\d+(?:[.,]\d+)?%?$/.test(trimmed)
    && Number(trimmed.replace('%', '').replace(',', '.')) === expected
}

export const formatNumber = (value: number | string) => typeof value === 'number' ? number.format(value) : value

export function hasAutomaticScore(attempt: { mode?: string; customLabel?: string }) {
  return !(attempt.mode === 'written' && attempt.customLabel)
}

export const writingThemes = {
  enem: [
    'Como ampliar o acesso à leitura entre jovens brasileiros?',
    'Desafios para reduzir o desperdício de alimentos no Brasil',
    ...enemEditions.map(edition => edition.theme),
  ],
  concursos: [
    'Como melhorar a acessibilidade dos serviços públicos digitais?',
    'Como conciliar transparência e privacidade no serviço público?',
  ],
}

export const writingGuide = {
  enem: ['Defina uma tese que responda ao tema.', 'Desenvolva dois argumentos com exemplos pertinentes.', 'Proponha uma intervenção com responsável, ação, meio e finalidade.'],
  concursos: ['Responda diretamente ao tema e delimite sua tese.', 'Explique causas, impactos ou alternativas com exemplos.', 'Retome a tese na conclusão e confira a rubrica da banca escolhida.'],
}

export const revisionCriteria = {
  enem: [
    ['Escrita formal', 'Conferi ortografia, pontuação e concordância, inclusive nos períodos mais longos?'],
    ['Tema e repertório', 'Respondi ao recorte da proposta com uma tese e relacionei meus exemplos ao tema?'],
    ['Argumentação', 'Expliquei como os fatos e exemplos de cada parágrafo sustentam minha posição?'],
    ['Coesão', 'As frases e os parágrafos se conectam com clareza, sem saltos de uma ideia para outra?'],
    ['Intervenção', 'Detalhei uma ação, quem a executa, como e com qual finalidade, respeitando os direitos humanos?'],
  ],
  concursos: [
    ['Comando da questão', 'Respondi a todos os itens pedidos no enunciado e segui o gênero solicitado?'],
    ['Conteúdo', 'Conferi os conceitos e fatos usados na resposta com o material de referência?'],
    ['Organização', 'Apresentei o raciocínio em uma sequência clara e justifiquei minhas conclusões?'],
    ['Linguagem', 'Revisei termos técnicos, concordância, ortografia e pontuação?'],
    ['Regras da banca', 'Verifiquei o limite de linhas e os critérios do edital e do caderno de prova?'],
  ],
} as const

export function attemptLabel(attempt: { topic:Topic; ids?:string[]; customLabel?: string }) {
  if (attempt.customLabel) return attempt.customLabel
  const first = attempt.ids?.[0]
  if (first?.startsWith('inep-caderno-')) {
    const [, , year, day] = first.split('-')
    return `Enem ${year} · Caderno azul · Dia ${day}`
  }
  if (first?.startsWith('inep-')) return 'Provas anteriores · Enem'
  const booklet = contestBookletForId(first)
  if (booklet) return booklet.label
  if (first?.startsWith('book-')) return 'Treino da apostila'
  const localExam = localExamForQuestion(first)
  if (localExam?.prefix.endsWith('-b-')) return localExam.title + ' · Simulado 2'
  if (first?.startsWith('pmes2603-')) return 'PM-SP · Simulado objetivo'
  if (first?.startsWith('tjsp2607-v1-')) return 'TJSP · Simulado de Escrevente'
  if (localExam) return localExam.title + ' · Simulado objetivo'
  return topics[attempt.topic]
}
