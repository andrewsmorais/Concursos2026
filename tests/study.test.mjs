import test from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { Rating } from 'ts-fsrs'

// Run the portal's pure TypeScript modules on Node 22.15+ with native type stripping.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && !specifier.includes('.ts') && context.parentURL?.includes('/lib/') && context.parentURL.endsWith('.ts')) {
      return nextResolve(specifier + '.ts', context)
    }
    return nextResolve(specifier, context)
  },
})
const { attemptItems, attemptLabel, contestPracticeBank, drawPractice, draw, hasAutomaticScore, makeQuestions, matchesAnswer, topics } = await import('../lib/study.ts')
const { registerErrors, performanceBySubject, rate } = await import('../lib/reviews.ts')
const { cycleSubjects, dayBlocks, studyWeek, updateDay } = await import('../lib/study-plan.ts')
const { paidThrough } = await import('../lib/subscription.ts')
const { subscriptionPlans, annualDiscount } = await import('../lib/subscription-plans.ts')
const { addPassage, descendants, duplicatePages, updatePage } = await import('../lib/note-pages.ts')
const { noteInviteDestination } = await import('../lib/note-invite.ts')
const { availableBooks, chapterPlan, chapterReferences } = await import('../lib/study-library.ts')
const { pastQuestions } = await import('../lib/exam-history.ts')
const { chapterQuestions } = await import('../lib/chapter-quiz.ts')
const { lessons } = await import('../lib/visual-lessons.ts')
const { explainFromBook, extract, pageText } = await import('../lib/annotations.ts')
const { writingTopics } = await import('../lib/writing-topics.ts')

test('assinatura anual usa o próprio valor e mantém o último dia de fevereiro', () => {
  const payment = { status: 'RECEIVED', value: 137.90, subscription: 'annual', dueDate: '2028-02-29' }
  assert.equal(paidThrough([payment], 'annual', subscriptionPlans.anual), '2029-02-28')
  assert.equal(paidThrough([{ ...payment, value: 27.90 }], 'annual', subscriptionPlans.anual), null)
  assert.equal(annualDiscount, 58)
})

test('o retorno do convite permanece dentro das Notas', () => {
  const invite = 'ceaef548-2870-4a2e-9bcc-23029c9482d3.d21a5501-e4ca-43bc-9176-266f85ef6cc6'
  assert.equal(noteInviteDestination(invite), '/portal?secao=notas&compartilhadas=1&pagina=' + invite)
  assert.equal(noteInviteDestination('caderno'), '/portal?secao=notas&compartilhadas=1')
  assert.equal(noteInviteDestination('//example.test/login'), '/portal')
})

test('duplicar um caderno conserva o trecho, o desenho e a hierarquia sem reassociar o grifo', () => {
  const anchor = { scope: 'enem', chapter: 'fotossintese', view: 'text', book: 'Enem', quote: 'Trecho de teste', fragments: [] }
  const original = { id: 'one', title: 'Apostila', blocks: [{ id: 'first', kind: 'p', text: 'Anotação' }],
    updated: 1, anchor, strokes: [{ color: '#172449', points: [[2, 5]] }] }
  const child = { ...original, id: 'two', title: 'Revisão', parent: original.id, anchor: undefined }
  let next = 0
  const { copy, id } = duplicatePages([original, child], original, true, () => 'new-' + ++next)
  assert.deepEqual([...descendants(copy, id)], ['new-1', 'new-2'])
  assert.equal(copy[0].anchor, undefined)
  assert.deepEqual(copy[0].sources, [anchor])
  assert.deepEqual(copy[0].strokes, original.strokes)
  const updated = addPassage(original, anchor)
  assert.equal(updated.blocks.at(-1).text, anchor.quote)
  assert.deepEqual(updated.sources, [anchor])
  assert.equal(updatePage(original, { title: 'Matemática' }, 100).history[0].content.title, original.title)
})

test('a resposta local da Corujinha cita o capítulo e sinaliza dúvidas de fora do conteúdo', () => {
  const lesson = lessons.fotossintese
  const branch = lesson.branches[0]
  const selection = [{part:'p0',start:0,text:branch[2]}]
  assert.ok(explainFromBook(lesson, selection, '').includes(branch[2]))
  assert.match(explainFromBook(lesson, [], 'Como funciona um submarino nuclear?'), /Não encontrei/)
})

test('cada capítulo tem seis ramos, exercício, referência e revisão recuperável', () => {
  const books = availableBooks('2026-12-15')
  const found = new Set()
  for (const book of books) {
    const track = book.scope === 'enem' ? 'enem' : 'concursos'
    const { selected, ids } = chapterPlan(track === 'concursos',undefined,undefined,book.preset)
    assert.deepEqual(selected,book.preset)
    assert.deepEqual(ids,book.preset)
    for (const id of ids) {
      found.add(id)
      assert.equal(lessons[id].branches.length,6)
      const refs = chapterReferences(book,id)
      assert.ok(refs.length && refs.every(ref => ref.url.startsWith('https://') || ref.url.startsWith('/editais/')), book.scope+' '+id)
      const quiz = chapterQuestions.filter(q => q.chapter === id)
      assert.equal(quiz.length,1)
      assert.equal(new Set(quiz[0].options).size,4)
      assert.ok(quiz[0].options.includes(quiz[0].result))
      const attempt = {track,topic:'misto',count:1,ids:[quiz[0].id]}
      assert.deepEqual(attemptItems(attempt),quiz)
    }
  }
  for (const id of Object.keys(lessons)) {
    if (found.has(id)) continue
    assert.equal(lessons[id].branches.length,6)
    const quiz = chapterQuestions.filter(question => question.chapter === id)
    assert.equal(quiz.length,1)
    assert.equal(new Set(quiz[0].options).size,4)
    assert.ok(quiz[0].options.includes(quiz[0].result))
  }
})

test('catálogo e apostilas mostram somente as preparações publicadas', async () => {
  const { contests, publishedContests } = await import('../lib/exam-catalog.ts')
  const { publishedPapers } = await import('../lib/study-library.ts')
  assert.deepEqual(publishedContests.map(contest => contest.id).sort(),
    ['pmes2603', 'seduc-sp-01-2026', 'seap-pe-26', 'sjp-545', 'tjsp2607','ses-df-01','seedf-73','trt23-08'].sort())
  assert.deepEqual(publishedContests.find(contest => contest.id === 'seduc-sp-01-2026').roles, ['Professor de Língua Portuguesa'])
  const archived = contests.find(contest => contest.id === 'spaguas26')
  assert.ok(archived)
  assert.deepEqual(availableBooks('2027-12-15').map(book => book.scope).sort(),
    ['enem', 'concurso:tjsp2503', ...publishedContests.map(contest => 'concurso:' + contest.id)].sort())
  assert.ok(publishedPapers.every(paper => paper.contest === 'tjsp2503' ||
    publishedContests.some(contest => contest.id === paper.contest)))
})

test('seleção e capítulos de edital ficam restritos ao objetivo', () => {
  const tjsp = availableBooks('2026-12-15').find(b => b.scope === 'concurso:tjsp2607')
  assert.equal(tjsp.contest.exam,'2027-03-14')
  assert.deepEqual(chapterPlan(true,undefined,['fotossintese','planilhas'],tjsp.preset).selected,['planilhas'])
  const plan = chapterPlan(true,{topics:'Excel\nMatéria ainda não cadastrada'},undefined,tjsp.preset)
  assert.deepEqual(plan.selected,['planilhas'])
  assert.equal(plan.coverage[1].matches.length,0)
  assert.deepEqual(chapterPlan(false,undefined,['fontes','porcentagem']).selected,['porcentagem','fontes'])
})

test('treino personalizado recupera apenas as questões sorteadas para o concurso e tema', async () => {
  const { publishedContests } = await import('../lib/exam-catalog.ts')
  for (const contest of publishedContests) {
    const bank = contestPracticeBank(contest.id)
    assert.ok(bank.length >= 30, contest.id)
    assert.deepEqual(bank.filter(item => !lessons[item.theme]).map(item => item.question.id), [], contest.id)
    if (contest.id === 'pmes2603') assert.equal(bank.length, 125)
    if (contest.id === 'tjsp2607') assert.equal(bank.length, 145)
    assert.ok(new Set(bank.map(item => item.discipline)).size >= 2, contest.id)
    const { theme: chapter, discipline } = bank.find(item => item.theme && lessons[item.theme])
    const pool = bank.filter(item => item.theme === chapter && item.discipline === discipline).map(item => item.question)
    const count = Math.min(pool.length, 3)
    const ids = drawPractice(pool, count)
    const customLabel = contest.organization + ' · ' + lessons[chapter].title
    const attempt = JSON.parse(JSON.stringify({ track: 'concursos', topic: 'misto', count, ids, customLabel }))
    assert.equal(new Set(ids).size, count)
    assert.deepEqual(attemptItems(attempt).map(question => question.id), ids)
    assert.ok(attemptItems(attempt).every(question => question.chapter === chapter))
    assert.equal(attemptLabel(attempt), customLabel)
  }
  const subjects = id => [...new Set(contestPracticeBank(id).map(item => item.discipline))].sort()
  assert.deepEqual(subjects('pmes2603'), ['Administração Pública', 'Atualidades', 'Geografia', 'História', 'Informática', 'Matemática', 'Português'].sort())
  assert.deepEqual(subjects('sjp-545'), ['Conhecimentos específicos', 'Informática', 'Legislação', 'Matemática/Raciocínio Lógico', 'Português'].sort())
  assert.deepEqual(subjects('seduc-sp-01-2026'), ['Gestão de sala de aula', 'Língua Portuguesa'])
})

test('reforço por edital preserva os dois cadernos e o sorteio prioriza as questões ainda sem resposta', async () => {
  const { publishedContests } = await import('../lib/exam-catalog.ts')
  const { objectiveExams } = await import('../lib/study.ts')
  const known = new Set()
  for (const { id } of publishedContests) {
    const exams = objectiveExams(id)
    assert.equal(exams.length,2)
    const full = exams.flatMap(e=>e.questions)
    const bank = contestPracticeBank(id)
    const questions = bank.map(item=>item.question)
    assert.deepEqual(questions.slice(0,full.length), full)
    assert.equal(new Set(questions.map(q=>q.prompt.trim().toLowerCase())).size,bank.length)
    for (const q of questions) {
      assert.ok(!known.has(q.id),q.id)
      known.add(q.id)
    }
    const extra = questions.slice(full.length)
    assert.equal(extra.length,id==='seduc-sp-01-2026'?0:5)
    for (const q of extra) {
      assert.equal(new Set(q.options).size,full[0].options.length)
      assert.ok(q.options.includes(q.result) && q.explanation.length>40)
      assert.ok(full.some(item=>item.chapter===q.chapter && item.subject===q.subject))
    }
    const answered = new Set(questions.slice(0,-3).map(q=>q.id))
    const draw = drawPractice(questions, 10, answered)
    assert.equal(new Set(draw).size,10)
    assert.ok(draw.slice(0,3).every(key=>!answered.has(key)))
    assert.ok(draw.slice(3).every(key=>answered.has(key)))
    assert.ok(drawPractice(questions, 2, answered).every(key=>!answered.has(key)))
    const attempt = {track:'concursos',topic:'misto',ids:draw,count:10,optionSeed:91}
    const items = attemptItems(attempt)
    assert.deepEqual(items.map(q=>q.id),draw)
    assert.deepEqual(attemptItems(JSON.parse(JSON.stringify(attempt))),items)
  }
})

test('a revisão dissertativa preserva o treino sem registrar erro ou nota objetiva', () => {
  const [{question}] = contestPracticeBank('pmes2603')
  const attempt = {track:'concursos',topic:'misto',mode:'written',count:1,ids:[question.id],customLabel:'PM-SP · Português',
    answers:{[question.id]:{result:'',reasoning:'Minha justificativa'}},finished:Date.now()}
  assert.equal(hasAutomaticScore(attempt),false)
  assert.deepEqual(registerErrors({},attempt),{})
  assert.deepEqual(performanceBySubject([attempt]),[])
  assert.deepEqual(attemptItems(attempt),[question])
  assert.equal(hasAutomaticScore({...attempt,customLabel:undefined}),true)
})

test('edições e gabaritos do Enem sobrevivem à retomada e geram revisões por matéria', async () => {
  const ids = pastQuestions.map(q => q.id)
  assert.equal(ids.length,16)
  assert.equal(new Set(ids).size,16)
  const attempt = {track:'enem',topic:'misto',ids,count:ids.length,answers:{},finished:Date.now()}
  assert.deepEqual(attemptItems(JSON.parse(JSON.stringify(attempt))),pastQuestions)
  for (const q of pastQuestions) {
    assert.match(q.exam.url,/^(?:https:\/\/download\.inep\.gov\.br\/.+\/|\/editais\/).+_PV_.+\.pdf#page=\d+$/)
    assert.equal(q.exam.key.split('/').at(-1),q.exam.url.split('/').at(-1).split('#')[0].replace('_PV_','_GB_'))
    assert.equal(q.options.length,5)
    assert.ok(q.options.includes(q.result))
    attempt.answers[q.id] = {result:q.result}
  }
  const bio = pastQuestions.find(q => q.subject === 'biologia')
  assert.equal(bio.result,'C')
  attempt.answers[bio.id].result = 'A'
  assert.deepEqual(Object.keys(registerErrors({},attempt)),[bio.id])
  assert.equal(performanceBySubject([attempt])[0].topic,'biologia')
  assert.equal(attemptItems({...attempt,track:'concursos'}).length,0)
  assert.deepEqual(writingTopics('enem','',[]).filter(t => t.source).map(t => t.year),[2026,2025,2024])
  const { tjsp2025 } = await import('../lib/exam-history-sources.ts')
  assert.equal(writingTopics('concursos','tjsp2607',[])[0].source,tjsp2025.paper + '#page=24')
})

test('Enem inclui propostas guiadas e mantém os temas históricos e personalizados', () => {
  const topics = writingTopics('enem','',['Meu tema'])
  assert.deepEqual(topics.filter(topic => topic.source).map(topic => topic.id),['2','3','4'])
  assert.equal(topics.filter(topic => topic.guide?.length === 3).length,3)
  assert.equal(topics.at(-1).id,'custom:Meu tema')
  const seap = writingTopics('concursos','seap-pe-26',[])
  assert.ok(seap[0].source.startsWith('/editais/'))
  assert.equal(seap.filter(topic => topic.guide?.length && topic.model?.length).length,3)
})

test('pontuação do Enem aceita zero e compara somente versões da mesma origem', async () => {
  const { compareEssayVersions, enemCompetencies, essayAssessmentTotal, parseEssayAssessment } = await import('../lib/enem-writing.ts')
  const form = new FormData()
  form.set('assessment-source','self')
  for (const {code} of enemCompetencies) form.set(code,'160')
  form.set('C5','0')
  const first = parseEssayAssessment(form)
  assert.ok(first)
  assert.equal(first.scores.C5,0)
  assert.equal(essayAssessmentTotal(first),640)
  form.set('C5','120')
  const latest = parseEssayAssessment(form)
  assert.equal(essayAssessmentTotal(latest),760)
  form.set('C5','119')
  assert.equal(parseEssayAssessment(form),undefined)
  form.delete('C5')
  assert.equal(parseEssayAssessment(form),undefined)
  const versions = [
    {id:1,assessment:first},
    {id:4},
    {id:3,assessment:latest},
    {id:2,assessment:{...first,source:'reviewer'}},
  ]
  const restored = JSON.parse(JSON.stringify(versions))
  assert.deepEqual(compareEssayVersions(restored),{current:versions[2],previous:versions[0]})
  assert.equal(compareEssayVersions([versions[1]]),undefined)
})

test('grifo exige correspondência exata e explicação usa o texto editorial', () => {
  const lesson = lessons.fotossintese
  const fragment = {part:'intro', start:0, text:lesson.intro.slice(0,8)}
  assert.equal(extract(lesson,[fragment]),fragment.text)
  assert.equal(extract(lesson,[{...fragment,start:1}]),'')
  assert.equal(extract(lesson,[{...fragment,text:'texto do usuário'}]),'')
  assert.ok(pageText(lesson,'text').includes(lesson.branches[0][2]))
  assert.ok(pageText(lesson,'map').includes(lesson.branches[0][1].join(' · ')))
})

test('banco completo, respostas únicas e ordem persistida', () => {
  for (const track of ['enem', 'concursos']) {
    const bank = makeQuestions(track, 'misto')
    assert.equal(bank.length, 150)
    assert.equal(new Set(bank.map(q => q.id)).size, bank.length)
    for (const q of bank) {
      assert.equal(new Set(q.options).size, 4)
      assert.equal(q.options.filter(option => matchesAnswer(String(option), q.result)).length, 1)
    }
    for (const topic of Object.keys(topics)) for (const count of [10,15,20,30]) {
      const ids = draw(track,topic,count)
      assert.equal(new Set(ids).size, count)
      const actual = attemptItems({track,topic,count,ids})
      assert.deepEqual(actual.map(q => q.id), ids)
      if (topic === 'misto') {
        const counts = ['matematica','portugues','historia','geografia'].map(key => actual.filter(q => q.subject === key).length)
        assert.ok(Math.max(...counts) - Math.min(...counts) <= 1)
      }
    }
  }
})

test('um erro gera uma revisão e a persistência JSON conserva o agendamento', () => {
  const exam = { track:'enem', topic:'misto', ids:draw('enem','misto',10), count:10, finished:Date.now(), answers:{} }
  const items = attemptItems(exam)
  for (const q of items.slice(1)) exam.answers[q.id] = {result:String(q.result)}
  const cards = registerErrors({},exam)
  assert.deepEqual(Object.keys(cards), [items[0].id])
  const card = JSON.parse(JSON.stringify(cards))[items[0].id]
  assert.ok(+new Date(card.due) > exam.finished)
  const next = rate(card, Rating.Good, new Date(card.due))
  assert.ok(+next.due > +new Date(card.due))
  assert.equal(performanceBySubject([exam])[0].topic, items[0].subject)
  assert.equal(Object.keys(registerErrors(cards, exam)).length,1)
})

test('ciclo alterna disciplinas, respeita a prova e registra os blocos', () => {
  const plan = {startsOn:'2026-12-14',days:[1,2,3],minutes:90,completed:{}}
  const groups = cycleSubjects('concursos',{topics:'Direito | Legislação\nPortuguês | Regência\nDireito | Atos\nGestão | Equipes'})
  const sessions = studyWeek(plan,'2026-12-15','2026-12-16')
  assert.equal(sessions.length,2)
  const first = dayBlocks(plan, sessions[0].date,groups)
  assert.equal(first.reduce((sum,b) => sum + b.minutes,0),90)
  assert.equal(dayBlocks(plan,sessions[1].date,groups)[0].title,'Direito · Atos')
  const saved = updateDay(plan,sessions[0].date,first.map(b=>({...b,done:true})))
  assert.equal(saved.completed[plan.startsOn],90)
  assert.equal(updateDay(saved,plan.startsOn,first).completed[plan.startsOn],undefined)
})

test('período pago por assinatura, valor, vencimento e status', () => {
  const paid = { status:'CONFIRMED',subscription:'one',value:37.90,dueDate:'2028-01-31' }
  assert.equal(paidThrough([paid,{...paid,status:'RECEIVED'}],'one'),'2028-02-29')
  assert.equal(paidThrough([paid],'two'),null)
  for(const change of [{value:1},{deleted:true},{status:'PENDING'},{status:'REFUNDED'},{status:'OVERDUE'}]) {
    assert.equal(paidThrough([{...paid,...change}],'one'),null)
  }
})

const { localHelp } = await import('../lib/lumi.ts')
const { contests } = await import('../lib/exam-catalog.ts')
const { goalMet, recordedMinutes } = await import('../lib/study-plan.ts')
const { chargeSnapshot, usageCost, reportDates, summarize } = await import('../lib/metrics.ts')

test('rotina usa o maior tempo entre atividade e bloco, sem somar a mesma sessão',()=>{
  const date='2026-12-15'
  const plan={minutes:60,completed:{},blocks:{[date]:[{minutes:30,done:true}]}}
  const log=[{date,minutes:50},{date,minutes:10},{date:'2026-12-10',minutes:120}]
  assert.equal(recordedMinutes(date,plan,log),60)
  assert.equal(goalMet(date,plan,log),true)
  assert.equal(goalMet(date,plan,[]),false)
})

test('Lumi distingue reserva, total de edital, busca sem resultado e ajuda local',()=>{
  const context={today:'2026-12-15',contest:contests.find(c=>c.id==='tjsp2607')}
  assert.match(localHelp('Quantas vagas nessa área?',context).text,/reserva/)
  assert.match(localHelp('Quais concursos estão abertos?',context).text,/PM-SP/)
  assert.doesNotMatch(localHelp('Quais concursos estão abertos?',context).text,/SP Águas/)
  assert.doesNotMatch(localHelp('Quais concursos estão abertos?',context).text,/TJSP/)
  assert.match(localHelp('Concurso em 2028',context).text,/Não encontrei/)
  assert.match(localHelp('Quais as vagas no INSS?',context).text,/Não encontrei/)
  assert.equal(localHelp('Como mudar minha foto?',context).go,'configuracoes')
  assert.equal(localHelp('Como funciona o simulado?',context).ask,undefined)
  assert.equal(localHelp('Onde reviso o que errei no simulado?',context).go,'progresso')
  assert.equal(localHelp('Onde vejo o progresso em Minha rotina?',context).go,'progresso')
  assert.match(localHelp('Como editar uma nota?',context).text,/Editar/)
  assert.equal(localHelp('Como excluir uma página?',{today:context.today,enem:true}).go,'notas')
  assert.match(localHelp('Onde está a lixeira?',context).text,/Restaurar/)
  assert.equal(localHelp('Por que existe a gravidade?',context).ask,true)
})

test('painel separa cobranças, estornos concluídos e tarifas ausentes',()=>{
  const charge=chargeSnapshot({value:37.90,status:'REFUNDED',id:'a',paymentDate:'2026-12-01',
    refunds:[{date:'2026-12-05 10:45:00',status:'DONE',value:37.9},{date:'2026-12-02',status:'PENDING',value:37.9}]},'1','2026-12-15')
  assert.equal(charge.cents,3790)
  assert.deepEqual(charge.refunds,[{day:'2026-12-05',cents:3790}])
  const s=summarize({sales:[{n:2,day:'2026-12-01',plan:'Mensal',cents:7580}],refunds:charge.refunds,ai:[{missing:1,calls:1}],started:4,converted:1})
  assert.equal(s.balance,3790)
  assert.equal(s.conversion,25)
  assert.equal(s.cost,null)
  assert.equal(usageCost(1000,2000,'2,4'),0.01)
  assert.equal(usageCost(100,200,''),null)
  assert.equal(usageCost(null,null,'0,0'),null)
  assert.equal(reportDates('2026-02-31','2026-12-01','2026-12-15').invalid,true)
  assert.equal(reportDates('2026-01-01','2026-12-10','2026-12-15').invalid,false)
})

test('concursos de 2027 usam dados do edital e separam o treino das edições anteriores', async () => {
  const { papers } = await import('../lib/study-library.ts')
  const { localHelp } = await import('../lib/lumi.ts')
  const ctx = {today: '2026-12-15'}
  const books = availableBooks(ctx.today)
  for (const [id, date, end, count, year, board, historicalBoard, query] of [
    ['pmes2603','2027-02-28','2027-01-07',26,2026,'Vunesp','Vunesp','Quantas vagas para a PM-SP?'],
    ['seap-pe-26','2027-03-21','2027-01-04',30,2022,'Cebraspe','Cebraspe','Quantas vagas na Polícia Penal PE?'],
  ]) {
    const book = books.find(b => b.contest?.id === id)
    assert.equal(book.contest.exam, date)
    assert.equal(book.contest.registration[1], end)
    assert.equal(book.contest.board, board)
    assert.equal(book.preset.length, count)
    assert.equal(chapterQuestions.filter(q => book.preset.includes(q.chapter)).length, count)
    const paper = papers.find(p => p.contest === id && p.year === year)
    assert.equal(paper.year, year)
    assert.equal(paper.board, historicalBoard)
    const topic = writingTopics('concursos',id,[])[0]
    assert.ok(topic.label.includes(String(year)))
    assert.ok(paper.files.some(f => topic.source.startsWith(f.url)))
    assert.ok(chapterReferences(book,'tese').some(ref => ref.url === topic.source))
    assert.equal(localHelp(query,ctx).source, book.source.url.split('#')[0])
  }
  for (const query of ['Vagas da PM-PR soldado?', 'PM-SP Saúde', 'Polícia Penal CE', 'PM-SP 2028']) {
    assert.equal(localHelp(query,ctx).source, undefined)
  }
})

test('simulado objetivo PM-SP mantém 60 questões e o gabarito ao retomar', async () => {
  const { pmesArchivedQuestions, pmesObjective } = await import('../lib/pmes-simulation.ts')
  const ids = pmesObjective.map(item => item.id)
  assert.equal(ids.length, 60)
  assert.equal(new Set(ids).size, 60)
  const distribution = Object.groupBy(pmesObjective, item => item.subject)
  assert.equal(distribution.portugues.length, 20)
  assert.equal(distribution.matematica.length, 15)
  assert.equal(distribution.historia.length + distribution.geografia.length + distribution.atualidades.length, 15)
  assert.equal(distribution.atualidades.length, 3)
  assert.equal(distribution.informatica.length, 5)
  assert.equal(distribution.administracao.length, 5)
  for (const question of pmesObjective) {
    assert.equal(new Set(question.options).size, 5)
    assert.ok(question.options.includes(question.result))
    assert.ok(question.explanation)
  }
  assert.deepEqual(attemptItems({ track:'concursos', topic:'misto', count:60, ids }), pmesObjective)
  const prior = pmesArchivedQuestions[0]
  assert.deepEqual(attemptItems({ track:'concursos', topic:'misto', count:1, ids:[prior.id] }), [prior])
  const book = availableBooks('2026-12-15').find(item => item.contest?.id === 'pmes2603')
  const plan = chapterPlan(true,{topics:book.topics,source:'catalog'},undefined,book.preset)
  assert.ok(plan.coverage.every(row => row.matches.length), plan.coverage.filter(row => !row.matches.length).map(row => row.line).join(' | '))
  assert.deepEqual(new Set(plan.selected),new Set(book.preset))
})

test('redação Vunesp tem propostas guiadas e rubrica vinculadas ao cargo', async () => {
  const { vunespWriting } = await import('../lib/writing-topics.ts')
  for (const id of ['pmes2603','tjsp2607']) {
    const topics = writingTopics('concursos',id,['Tema pessoal'])
    assert.ok(topics[0].source)
    assert.equal(topics.filter(topic => topic.guide).length,3)
    assert.equal(topics.at(-1).id,'custom:Tema pessoal')
    assert.equal(vunespWriting(id).criteria.length,4)
  }
  assert.match(vunespWriting('pmes2603').format,/30 linhas/)
  assert.equal(vunespWriting('seap-pe-26'),undefined)
})

test('cadernos completos do Enem conservam a numeração, a língua e as anulações oficiais', async () => {
  const { enemBookletQuestions } = await import('../lib/enem-booklets.ts')
  const english = enemBookletQuestions(2026,1,'ingles')
  const spanish = enemBookletQuestions(2026,1,'espanhol')
  assert.equal(english.length,90)
  assert.equal(spanish.length,90)
  assert.deepEqual(english.slice(0,5).map(item => item.result),['B','A','E','D','C'])
  assert.deepEqual(spanish.slice(0,5).map(item => item.result),['A','A','C','B','D'])
  assert.deepEqual(spanish.map(item => item.number),Array.from({length:90},(_,i) => i+1))
  assert.deepEqual(spanish.slice(5),english.slice(5))
  const dayTwo = enemBookletQuestions(2025,2,'ingles')
  assert.equal(dayTwo.length,87)
  assert.deepEqual([123,132,174].map(n => dayTwo.some(item => item.number === n)),[false,false,false])
  assert.equal(enemBookletQuestions(2026,2,'ingles').length,89)
  assert.deepEqual(attemptItems({track:'enem',topic:'misto',count:87,ids:dayTwo.map(item => item.id)}),dayTwo)
  assert.deepEqual(enemBookletQuestions(2024,1,'ingles').slice(0,5).map(item => item.result),[...'CAAAE'])
  assert.deepEqual(enemBookletQuestions(2024,1,'espanhol').slice(0,5).map(item => item.result),[...'CDDDA'])
  const second2024 = enemBookletQuestions(2024,2,'ingles')
  assert.equal(second2024.length,89)
  assert.ok(!second2024.some(item => item.number === 129))
  assert.equal(second2024.at(-1).number,180)
})

test('provas anteriores mantêm caderno, gabarito, disciplina e histórico', async () => {
  const { contestBookletForId, contestBookletQuestions, contestBooklets } = await import('../lib/contest-booklets.ts')
  const { attemptLabel } = await import('../lib/study.ts')
  for (const [i, expected] of [[0,60],[1,70],[2,60],[3,40]]) {
    const booklet = contestBooklets[i]
    const questions = contestBookletQuestions.filter(item => contestBookletForId(item.id) === booklet)
    const ids = questions.map(item => item.id)
    assert.equal(questions.length,expected)
    assert.equal(new Set(ids).size,expected)
    assert.deepEqual(questions.map(item => item.number),Array.from({length:expected},(_,n) => n+1))
    assert.ok(questions.every(item => item.exam.url === booklet.paper && item.exam.key === booklet.key && item.options.includes(item.result)))
    const attempt = {track:'concursos',topic:'misto',count:expected,ids}
    assert.equal(attemptLabel(attempt),booklet.label)
    assert.deepEqual(attemptItems(JSON.parse(JSON.stringify(attempt))),questions)
    assert.deepEqual(attemptItems({...attempt,optionSeed:12345}),questions)
    assert.deepEqual(attemptItems({...attempt,track:'enem'}),[])
    assert.equal(questions[0].result,['C','A','C','C'][i])
    assert.equal(questions.at(-1).result,['C','E','D','B'][i])
  }
})

test('PM-SP abre a redação original e preserva as duas bancas. SJP separa o cartão de 2017 do cargo atual', async () => {
  const {contestBooklets,contestBookletQuestions} = await import('../lib/contest-booklets.ts')
  const {papersForContest} = await import('../lib/study-library.ts')
  const pm = contestBooklets.filter(b => b.contestId === 'pmes2603')
  assert.deepEqual(pm.map(b=>b.paper),['/editais/pmes-2026-prova.pdf','/editais/pmes-2025-prova.pdf'])
  assert.equal(writingTopics('concursos','pmes2603',[])[0].source,pm[0].paper+'#page=22')
  assert.deepEqual(papersForContest('pmes2603')[0].files.slice(0,2).map(f=>f.url),[pm[0].paper,pm[0].key])
  const sjp = contestBookletQuestions.filter(q=>q.id.startsWith('fundatec-sjp-2017-'))
  assert.ok(sjp.every(q=>!q.exam.url && q.exam.key==='/editais/sjp-2017-gabarito.pdf'))
  assert.deepEqual(sjp.map(q=>q.result).join(''), 'CBEDACABEA'+'BDBCCADABE'+'DBCEDABECE'+'BEDCCEAEAB')
  assert.deepEqual(Object.values(Object.groupBy(sjp,q=>q.subject)).map(section=>section.length),[8,6,7,7,12])
})

test('SJP 2017 exige nota e dois mínimos de acertos, com decisões só para o cargo 01', async () => {
  const {contestBooklets,questionsForBooklet,sjpHistoricalResult} = await import('../lib/contest-booklets.ts')
  const {fundatecDecisions} = await import('../lib/sjp-history.ts')
  const book = contestBooklets.find(b=>b.prefix==='fundatec-sjp-2017-')
  const items = questionsForBooklet(book)
  const grade = selected => sjpHistoricalResult(book,Object.fromEntries(selected.map(q=>[q.id,{result:q.result}])))
  assert.equal(grade(items).total,100)
  assert.equal(grade([]).total,0)
  assert.equal(grade(items.slice(0,33)).meetsMinimum,false)
  assert.equal(grade(items.slice(15)).meetsMinimum,false)
  const below = grade([...items.slice(0,14), ...items.slice(28,34)])
  assert.deepEqual([below.total,below.specific,below.other,below.meetsMinimum],[47,6,14,false])
  const edge = grade([...items.slice(0,11), ...items.slice(14,17), ...items.slice(28,34)])
  assert.deepEqual([edge.total,edge.specific,edge.other,edge.meetsMinimum],[50,6,14,true])
  assert.equal(Object.keys(fundatecDecisions).length,21)
  assert.equal(fundatecDecisions[24],undefined)
  assert.equal(fundatecDecisions[40].page,5)
  assert.equal(sjpHistoricalResult(contestBooklets[0],{}),undefined)
})

test('Câmara de SJP 2016 preserva numeração, alternativas e crédito da anulação sem exigir resposta', async () => {
  const {contestBooklets,questionsForBooklet,sjpHistoricalResult} = await import('../lib/contest-booklets.ts')
  const book = contestBooklets.find(b=>b.prefix==='fauel-sjp-2016-')
  const items = questionsForBooklet(book)
  assert.equal(book.answers,'ABBDDABABC'+'DBACXDACDA'+'CAADDADCAB'+'DCCACABADA')
  assert.equal(items.length,39)
  assert.ok(items.every(q=>q.options.join('')==='ABCD' && q.result===book.answers[q.number-1] && !q.explanation.startsWith('Gabarito publicado')))
  assert.deepEqual(items.map(q=>q.number),Array.from({length:40},(_,n)=>n+1).filter(n=>n!==15))
  const attempt = {track:'concursos',topic:'misto',ids:items.map(q=>q.id),count:39,optionSeed:43}
  assert.deepEqual(attemptItems(JSON.parse(JSON.stringify(attempt))),items)
  assert.equal(attemptLabel(attempt),book.label)
  const grade = selected => sjpHistoricalResult(book,Object.fromEntries(selected.map(q=>[q.id,{result:q.result}])))
  assert.equal(grade([]).total,1.6)
  assert.equal(grade(items).total,100)
  assert.deepEqual(grade(items).sections.map(s=>s.hits),[7,9,8,15])
  assert.equal(grade(items.slice(-12)).meetsMinimum,false)
  assert.equal(grade(items.slice(-13)).meetsMinimum,true)
})

test('alternativas autorais variam entre tentativas, preservando resposta, retomada e revisão', async () => {
  const { publishedContests } = await import('../lib/exam-catalog.ts')
  const { objectiveExams, localExamResult } = await import('../lib/study.ts')
  for (const {id} of publishedContests) for (const exam of objectiveExams(id)) {
    const ids = exam.questions.map(q => q.id)
    const old = {track:'concursos',topic:'misto',ids,count:ids.length}
    const attempt = {...old,optionSeed:12345}
    const items = attemptItems(attempt)
    assert.deepEqual(attemptItems(old),exam.questions)
    assert.deepEqual(attemptItems(JSON.parse(JSON.stringify(attempt))),items)
    assert.deepEqual(attemptItems({...attempt,ids:ids.slice(-3)}),items.slice(-3))
    if (exam.cutoffs) assert.deepEqual(attemptItems({...attempt,optionSeed:12346}),items)
    else assert.notDeepEqual(attemptItems({...attempt,optionSeed:12346}),items)
    const answers = {}
    items.forEach((q,i) => {
      assert.deepEqual([...q.options].sort(),[...exam.questions[i].options].sort())
      assert.equal(q.result,exam.questions[i].result)
      answers[q.id] = {result:String(q.options[q.options.indexOf(q.result)])}
    })
    assert.equal(localExamResult(exam,answers).score,items.length*exam.points)
    const positions = items.map(q => q.options.indexOf(q.result))
    if (exam.cutoffs) {
      assert.deepEqual([...new Set(positions)].sort(), [0,1])
      assert.ok(items.every(q=>q.options.join('|')==='Certo|Errado|Em branco'))
    } else assert.ok(positions.filter((p,i) => i>=5 && p===positions[i-5]).length < (positions.length-5)/2)
  }
})

test('a Corujinha distingue a escrita no TJSP, Enem e treino geral', async () => {
  const {localHelp} = await import('../lib/lumi.ts')
  const ctx = {today:'2026-12-27',enem:true}
  const reply = localHelp('Como treinar por escrito em Português no TJSP?',ctx)
  assert.equal(reply.go,'simulado')
  assert.match(reply.text,/TJSP.*Dissertativa.*Português.*Iniciar simulado/)
  assert.match(localHelp('Como funciona o simulado?',ctx).text,/Enem.*disciplina/)
  assert.match(localHelp('Como funciona o simulado?',{...ctx,enem:false}).text,/Treino geral.*Matemática/)
})

test('o acervo diferencia versões, reaplicações e documentos de outros órgãos', async () => {
  const {papersForContest,bookReferences} = await import('../lib/study-library.ts')
  const {publishedContests} = await import('../lib/exam-catalog.ts')
  for (const contest of publishedContests) {
    const papers = papersForContest(contest.id)
    assert.ok(papers.length,contest.id)
    assert.equal(Boolean(papers[0].withoutBooklet),contest.id === 'trt23-08',contest.id)
    const refs = bookReferences(true,contest)
    assert.equal(new Set(refs.map(ref=>ref.label)).size,refs.length)
    for (const paper of papers) {
      assert.ok(paper.files.some(f=>/gabarito/i.test(f.label)),paper.title)
      assert.equal(paper.files.some(f=>/prova|caderno/i.test(f.label)),!paper.withoutBooklet,paper.title)
      if (paper.withoutBooklet) assert.match(paper.note,/caderno.*não está disponível/)
      for (const file of paper.files) assert.ok(refs.some(ref=>ref.url===file.url && ref.label.includes(paper.title)))
    }
  }
  const tj = papersForContest('tjsp2607')
  assert.deepEqual(tj.filter(p=>p.year===2024).map(p=>p.files.map(f=>f.url)),[
    ['/editais/tjsp-2024-regioes-prova.pdf','/editais/tjsp-2024-regioes-gabarito.pdf#page=2'],
    ['/editais/tjsp-2024-capital-prova.pdf','/editais/tjsp-2024-capital-gabarito.pdf#page=2'],
  ])
  const grandeSp = tj.find(p=>p.year===2023)
  assert.match(grandeSp.note,/versão 1.*49 passou para E.*56 foi anulada/)
  assert.match(grandeSp.files[1].label,/Gabarito definitivo/)
  assert.match(papersForContest('sjp-545').find(p=>p.year===2016).note,/outro órgão/)
  assert.ok(papersForContest('pmes2603').some(p=>p.board==='Vunesp' && p.year===2025 && !p.withoutBooklet))
})

test('o leitor usa PDFs locais e identifica material complementar ou incompleto',async()=>{
  const {readFileSync} = await import('node:fs')
  const {publishedPapers,enemArchive,enemNotice,bookReferences} = await import('../lib/study-library.ts')
  const {publishedContests} = await import('../lib/exam-catalog.ts')
  const {internalContestNotice} = await import('../lib/contest-documents.ts')
  const files = new Set([enemNotice.url,...bookReferences(true).map(ref=>ref.url)])
  for (const contest of publishedContests) {
    files.add(internalContestNotice(contest.id))
    for (const ref of bookReferences(true,contest)) files.add(ref.url)
  }
  for (const item of pastQuestions) { files.add(item.exam.url); files.add(item.exam.key) }
  for (const edition of enemArchive) for (const day of edition.days) {
    files.add(edition.guide.url); files.add(day.paper); files.add(day.key)
  }
  for (const paper of publishedPapers) {
    assert.ok(paper.files.length && paper.files.every(file=>!file.external))
    for (const file of paper.files) files.add(file.url)
  }
  assert.ok(publishedPapers.some(p=>p.title.includes('Seduc-SP') && p.title.includes('Língua Portuguesa') && p.files.length===2))
  for (const file of files) {
    assert.match(file,/^\/editais\//)
    assert.equal(readFileSync(new URL('../public'+file.split('#')[0],import.meta.url)).subarray(0,5).toString(),'%PDF-',file)
  }
})

test('redação de concurso aceita notas decimais e mantém a mesma origem na comparação', async () => {
  const { compareContestEssays, parseContestAssessment } = await import('../lib/contest-writing.ts')
  const form = new FormData()
  form.set('source','reviewer')
  form.set('score','19,2')
  form.set('next-draft',' Sustentar o segundo argumento ')
  const earlier = parseContestAssessment(form)
  assert.deepEqual(earlier,{source:'reviewer',score:19.2,nextDraft:'Sustentar o segundo argumento'})
  form.set('score','41')
  assert.equal(parseContestAssessment(form),undefined)
  form.set('score','')
  assert.equal(parseContestAssessment(form),undefined)
  form.set('score','0')
  assert.equal(parseContestAssessment(form).score,0)
  const later = {...earlier,score:26}
  const versions = [{id:1,contestAssessment:earlier},{id:3,contestAssessment:later},{id:2,contestAssessment:{...later,source:'self'}}]
  assert.deepEqual(compareContestEssays(versions),{current:{id:3,assessment:later},previous:{id:1,assessment:earlier}})
})

test('o mapa liga capítulos e exercícios da preparação, sem repetir a questão revisada', async () => {
  const { chapterPractice, enemMap, relatedChapters } = await import('../lib/study-map.ts')
  const books = availableBooks('2026-12-24')
  const book = books.find(item=>item.scope==='concurso:tjsp2607')
  const [question] = chapterPractice(['tjPrazosCiveis'])
  const related = relatedChapters(question,book.preset)
  assert.equal(related[0],'tjPrazosCiveis')
  assert.ok(related.includes('tjProcessualCivil'))
  assert.ok(!chapterPractice(related,question.id).some(item=>item.id===question.id))
  assert.deepEqual(relatedChapters(question,books.find(item=>item.scope==='enem').preset),[])
  const groups = enemMap(books.find(item=>item.scope==='enem').preset)
  assert.deepEqual(groups.map(g=>g.area),['Linguagens','Ciências Humanas','Ciências da Natureza','Matemática','Redação'])
  assert.equal(groups.flatMap(g=>g.chapters).length,books.find(item=>item.scope==='enem').preset.length)
})

test('a comparação preserva parágrafos, acentos e pontuação ao destacar a reescrita', async () => {
  const { compareEssayText } = await import('../lib/essay-comparison.ts')
  const previous='O acesso limita o estudo.\n\nÉ preciso ampliar o prazo.'
  const current='O acesso desigual limita o estudo.\n\nÉ preciso ampliar o atendimento.'
  const result=compareEssayText(previous,current)
  assert.equal(result.previous.map(r=>r.text).join(''),previous)
  assert.equal(result.current.map(r=>r.text).join(''),current)
  assert.equal(result.previous.filter(r=>r.changed).map(r=>r.text).join(''),'prazo')
  assert.match(result.current.filter(r=>r.changed).map(r=>r.text).join(''),/desigual.*atendimento/)
  assert.ok(compareEssayText(previous,previous).current.every(item=>!item.changed))
})

test('TJSP aplica a distribuição oficial e confere os três mínimos separadamente', async () => {
  const { tjspObjective, tjspObjectiveThresholds } = await import('../lib/tjsp-simulation.ts')
  const ids = tjspObjective.map(question => question.id)
  assert.equal(ids.length, 70)
  assert.equal(new Set(ids).size, 70)
  const groups = Object.groupBy(tjspObjective, question => question.subject)
  assert.deepEqual(Object.fromEntries(Object.entries(groups).map(([subject, items]) => [subject,items.length])),
    {portugues:16,direito:30,atualidades:4,matematica:4,informatica:9,logica:7})
  for (const question of tjspObjective) {
    assert.equal(new Set(question.options).size, 5)
    assert.ok(question.options.includes(question.result))
    assert.ok(question.explanation)
  }
  assert.deepEqual(attemptItems({track:'concursos',topic:'misto',count:70,ids}),tjspObjective)
  assert.deepEqual(tjspObjectiveThresholds(8,15,35),{portuguese:true,law:true,total:true})
  assert.deepEqual(tjspObjectiveThresholds(7,14,34),{portuguese:false,law:false,total:false})
  assert.deepEqual(tjspObjectiveThresholds(7,25,50),{portuguese:false,law:true,total:true})
  assert.deepEqual(tjspObjectiveThresholds(16,14,50),{portuguese:true,law:false,total:true})
  const book = availableBooks('2026-12-15').find(item => item.contest?.id === 'tjsp2607')
  const plan = chapterPlan(true,{topics:book.topics,source:'catalog'},undefined,book.preset)
  assert.ok(plan.coverage.every(row => row.matches.length), plan.coverage.filter(row => !row.matches.length).map(row => row.line).join(' | '))
  assert.deepEqual(plan.ids,book.preset)
})

test('simulados SEAP-PE e Agente Administrativo reabrem com os blocos e a pontuação do edital', async () => {
  const { localContestExam, localExamResult } = await import('../lib/study.ts')
  for (const [id,counts,min] of [['seap-pe-26',[20,40],30],['sjp-545',[10,10,5,10,15],60]]) {
    const exam = localContestExam(id)
    const book = availableBooks('2026-12-15').find(book => book.contest?.id === id)
    assert.ok(book.source.url.startsWith('/editais/'))
    assert.ok(book.programRows.every(([, , chapters]) => chapters.every(chapter => book.preset.includes(chapter))))
    const ids = exam.questions.map(question => question.id)
    assert.equal(ids.length,counts.reduce((sum,count)=>sum+count,0))
    assert.equal(new Set(ids).size,ids.length)
    assert.ok(exam.questions.every(question => new Set(question.options).size === 5 &&
      question.options.includes(question.result) && book.preset.includes(question.chapter)))
    assert.deepEqual(attemptItems(JSON.parse(JSON.stringify({track:'concursos',topic:'misto',count:ids.length,ids}))),exam.questions)
    const all = Object.fromEntries(exam.questions.map(item => [item.id,{result:String(item.result)}]))
    assert.equal(localExamResult(exam,all).score, ids.length * exam.points)
    assert.equal(localExamResult(exam,all).meetsMinimum,true)
    assert.deepEqual(localExamResult(exam,all).sections.map(section => section.total),counts)
    assert.equal(exam.minimum,min)
    const later = Object.fromEntries(Object.entries(all).slice(counts[0]))
    assert.equal(localExamResult(exam,later).meetsMinimum,id === 'seap-pe-26')
  }
})

test('discursivas de PE e SJP aplicam escalas e validam os campos', async () => {
  const { parseContestAssessment, seapEssayScore } = await import('../lib/contest-writing.ts')
  const { contestWritingRubric } = await import('../lib/writing-topics.ts')
  assert.equal(contestWritingRubric('seap-pe-26').scale,10)
  assert.equal(contestWritingRubric('sjp-545').scale,20)
  assert.equal(seapEssayScore(9,5,20),8.5)
  assert.equal(seapEssayScore(1,15,20),0)
  assert.equal(seapEssayScore(9,5,31),undefined)
  const form = new FormData()
  for(const [key,value] of Object.entries({ source:'self','next-draft':'Rever a estrutura.',topic:'4,5',language:'3,5',cohesion:'4',form:'5' })) form.set(key,value)
  assert.equal(parseContestAssessment(form,20).score,17)
  form.set('cohesion','6')
  assert.equal(parseContestAssessment(form,20),undefined)
  assert.equal(writingTopics('concursos','sjp-545',[]).filter(topic => topic.model?.length).length,3)
})

test('cada segundo caderno preserva a distribuição e não repete as questões do primeiro', async () => {
  const { objectiveExams, localExamForQuestion, localExamResult, attemptLabel } = await import('../lib/study.ts')
  const { programs } = await import('../lib/study-library.ts')
  const expected = {
    pmes2603:[20,15,15,5,5], tjsp2607:[16,30,4,4,9,7],
    'seap-pe-26':[20,40], 'sjp-545':[10,10,5,10,15], 'seduc-sp-01-2026':[10,20],
  }
  for (const [id,counts] of Object.entries(expected)) {
    const [first,second] = objectiveExams(id)
    const firstPrompts = new Set(first.questions.map(question=>question.prompt))
    const ids = second.questions.map(question=>question.id)
    assert.deepEqual(second.sections.map(([,count])=>count),counts)
    assert.equal(ids.length,counts.reduce((a,b)=>a+b,0))
    assert.equal(new Set(ids).size,ids.length)
    assert.ok(second.questions.every(question=>!firstPrompts.has(question.prompt) &&
      question.options.length===5 && new Set(question.options).size===5 &&
      question.options.includes(question.result) && programs[id].preset.includes(question.chapter)))
    const attempt = {track:'concursos',topic:'misto',ids,count:ids.length}
    assert.deepEqual(attemptItems(attempt),second.questions)
    assert.match(attemptLabel(attempt),/Simulado 2/)
    assert.equal(localExamForQuestion(ids[0]),second)
    const answers = Object.fromEntries(second.questions.map(question=>[question.id,{result:String(question.result)}]))
    assert.equal(localExamResult(second,answers).score,ids.length*second.points)
  }
})

test('Seduc-SP usa 10 questões de gestão, 20 do componente e rubrica própria por resposta', async () => {
  const { objectiveExams } = await import('../lib/study.ts')
  const { contestWritingRubric } = await import('../lib/writing-topics.ts')
  const { parseContestAssessment } = await import('../lib/contest-writing.ts')
  const id='seduc-sp-01-2026'
  const [exam]=objectiveExams(id)
  const bank=contestPracticeBank(id)
  assert.equal(new Set(bank.map(({question})=>question.prompt)).size,60)
  assert.equal(bank.filter(item=>item.discipline==='Gestão de sala de aula').length,20)
  assert.equal(bank.filter(item=>item.discipline==='Língua Portuguesa').length,40)
  assert.deepEqual(exam.sections.map(([,count])=>count),[10,20])
  assert.equal(exam.questions.length,30)
  assert.equal(exam.minimum,15)
  assert.equal(writingTopics('concursos',id,[]).filter(topic=>topic.model?.length).length,2)
  const rubric = contestWritingRubric(id)
  assert.equal(rubric.criteria.length,5)
  assert.equal(rubric.scale,10)
  const form = new FormData()
  form.set('source','self')
  form.set('score','8,5')
  form.set('next-draft','Explicitar o objetivo da atividade.')
  assert.equal(parseContestAssessment(form,10,rubric.manualScore).score,8.5)
})

test('os modelos de notas geram páginas editáveis independentes', async () => {
  const {noteTemplates, templateContent} = await import('../lib/note-templates.ts')
  assert.equal(Object.keys(noteTemplates).length,6)
  for (const id of Object.keys(noteTemplates)) {
    const page = templateContent(id)
    const original = templateContent(id)
    assert.ok(page.blocks[0].text.trim())
    assert.equal(page.blocks[0].doc.type,'doc')
    page.blocks[0].doc.content.pop()
    assert.notDeepEqual(page,original)
    assert.deepEqual(templateContent(id),original)
  }
})

test('três editais de maio e junho ligam preparação, programa, capítulos, agenda, redação e simulados', async () => {
  const { publicPreparations } = await import('../lib/public-preparations.ts')
  const { preparationGuides } = await import('../lib/preparation-guides.ts')
  const { objectiveExams } = await import('../lib/study.ts')
  const { contestWritingRubric,writingTopics } = await import('../lib/writing-topics.ts')
  const { readFileSync } = await import('node:fs')
  for (const [id,date,count,sections,scale] of [
    ['ses-df-01','2027-05-02',24,[50,70],30],
    ['trt23-08','2027-05-16',15,[20,40],10],
    ['seedf-73','2027-06-06',24,[30,40,50],40],
  ]) {
    const book = availableBooks('2026-12-30').find(b=>b.contest?.id===id)
    assert.equal(book.contest.exam,date)
    assert.ok(publicPreparations.some(p=>p.contest.id===id) && preparationGuides[id].history)
    assert.equal(readFileSync('public'+book.source.url.split('#')[0]).toString('ascii',0,5),'%PDF-')
    assert.equal(book.preset.length,count)
    for (const key of book.preset) {
      assert.equal(lessons[key].branches.length,6)
      assert.ok(lessons[key].branches.every(([,words])=>words.length>=2 && words.length<=3))
    }
    const { workedExamples } = await import('../lib/worked-examples.ts')
    for (const key of book.preset) assert.ok(workedExamples[key]?.steps.length>=2,key)
    const coverage=chapterPlan(true,{source:'catalog',topics:book.topics},undefined,book.preset).coverage
    assert.equal(coverage.length,count)
    assert.ok(coverage.every(line=>line.matches.length))
    assert.equal(contestWritingRubric(id).scale,scale)
    assert.equal(writingTopics('concursos',id,[]).filter(t=>t.model?.length>=4 && t.guide?.length>=3).length,2)
    const exams=objectiveExams(id)
    assert.equal(exams.length,2)
    const all=exams.flatMap(e=>e.questions)
    assert.equal(new Set(all.map(q=>q.prompt)).size,all.length)
    assert.equal(new Set(all.map(q=>q.id)).size,all.length)
    assert.equal(contestPracticeBank(id).length,all.length+5)
    for (const exam of exams) {
      assert.deepEqual(exam.sections.map(s=>s[1]),sections)
      assert.deepEqual(new Set(exam.questions.map(q=>q.chapter)),new Set(book.preset))
      for (const [i,q] of exam.questions.entries()) {
        assert.equal(q.number,i+1)
        assert.ok(q.explanation.length>15 && q.options.includes(q.result),q.id)
        assert.equal(new Set(q.options).size,q.options.length)
      }
    }
  }
})

test('notas por bloco consideram brancos, erros, cortes independentes e pesos da FCC', async () => {
  const { objectiveExams,localExamResult } = await import('../lib/study.ts')
  for(const [id,limit] of [['seedf-73',[8,12,18]],['ses-df-01',[10,26]]]) {
    for (const exam of objectiveExams(id)) {
      let first=0
      const answers={}
      exam.sections.forEach(([,n],index)=>{
        exam.questions.slice(first,first+n).forEach((q,i)=>{answers[q.id]={result:i<limit[index]?q.result:'Em branco'}})
        first+=n
      })
      assert.equal(localExamResult(exam,answers).meetsMinimum,true)
      const last=exam.questions.at(-1)
      answers[last.id]={result:last.result==='Certo'?'Errado':'Certo'}
      assert.equal(localExamResult(exam,answers).score,exam.minimum-1)
      assert.equal(localExamResult(exam,answers).meetsMinimum,false)
      const drop=exam.questions[0]
      for(const q of exam.questions) answers[q.id]={result:q.number<=exam.sections[0][1]?'Em branco':q.result}
      answers[drop.id]={result:drop.result==='Certo'?'Errado':'Certo'}
      const result=localExamResult(exam,answers)
      assert.equal(result.sections[0].points,-1)
      assert.ok(result.score>exam.minimum && !result.meetsMinimum)
    }
  }
  const fcc=objectiveExams('trt23-08')[0]
  const hits=[...fcc.questions.slice(0,14),...fcc.questions.slice(20,44)]
  assert.equal(localExamResult(fcc,Object.fromEntries(hits.map(q=>[q.id,{result:q.result}]))).score,6.25)
})

test('as três rubricas aplicam critérios distintos e preservam nota recebida', async () => {
  const {parseContestAssessment}=await import('../lib/contest-writing.ts')
  function grade(scale,rubric,data){
    const form=new FormData()
    for(const [name,value] of Object.entries({source:'self','next-draft':'Revisar',...data}))form.set(name,String(value))
    return parseContestAssessment(form,scale,false,rubric)?.score
  }
  assert.equal(grade(30,undefined,{content:28,errors:5,lines:20}),26.5)
  assert.equal(grade(30,undefined,{content:31,errors:0,lines:20}),undefined)
  assert.equal(grade(10,'fcc',{scope:2,analysis:1,flow:3,language:2}),8)
  assert.equal(grade(10,'fcc',{scope:3,analysis:1,flow:3,language:2}),undefined)
  assert.equal(grade(40,'quadrix',{cac:3,ot:3,dlp:3,lines:20}),40)
  assert.equal(grade(40,'quadrix',{cac:3,ot:3,dlp:3,lines:19}),0)
  assert.equal(grade(40,'quadrix',{source:'reviewer',score:'21,5'}),21.5)
})

test('cartões de acervo preservam numeração original e pulam as anulações das bancas', async () => {
  const {contestBooklets,questionsForBooklet}=await import('../lib/contest-booklets.ts')
  const {readFileSync}=await import('node:fs')
  for (const [id,n,excluded] of [['seedf-73',120,[86,99]],['trt23-08',60,[]],['ses-df-01',50,[21,23,35,38]]]) {
    const b=contestBooklets.find(row=>row.contestId===id)
    for(const pdf of [b.paper,b.key].filter(Boolean))assert.equal(readFileSync('public'+pdf).toString('ascii',0,5),'%PDF-')
    const items=questionsForBooklet(b)
    assert.deepEqual(items.map(q=>q.number),Array.from({length:n},(_,i)=>i+1).filter(i=>!excluded.includes(i)))
    assert.ok(items.every(q=>q.options.includes(q.result) && q.options.length===(id==='seedf-73'?2:5)))
    assert.deepEqual(attemptItems({track:'concursos',topic:'misto',count:n,ids:items.map(q=>q.id),optionSeed:83}),items)
  }
})

test('a borracha alcança pontos e o meio de traços rápidos sem apagar linhas vizinhas',async()=>{
  const {hitStroke}=await import('../lib/handwriting.ts')
  assert.ok(hitStroke([2,4],3,5,2))
  assert.ok(hitStroke([100,50,500,50],304,49,2))
  assert.equal(hitStroke([100,50,500,50],413,70,14),false)
  assert.equal(hitStroke([100,50,500,50],530,50,14),false)
})

test('a leitura recebe uma folha PNG de tamanho conhecido e não aceita respostas incompletas',async()=>{
  const {isSheetPng,inkWidth,inkHeight,maxSheetBytes,readTranscript}=await import('../lib/handwriting.ts')
  const {default:sharp}=await import('sharp')
  const raw=await sharp({create:{width:inkWidth,height:inkHeight,channels:3,background:'white'}}).png().toBuffer()
  assert.ok(isSheetPng(raw))
  assert.equal(isSheetPng(raw.subarray(0,-1)),false)
  assert.equal(isSheetPng(Buffer.from('https://example.org/image.png')),false)
  assert.equal(isSheetPng(Buffer.concat([raw,Buffer.alloc(maxSheetBytes)])),false)
  const wrong=Buffer.from(raw)
  wrong.writeUInt32BE(160,16)
  assert.equal(isSheetPng(wrong),false)
  const line='Os aluno estuda.\n\n[ilegível]'
  assert.equal(readTranscript(line),line)
  assert.equal(readTranscript('[ilegível]'),undefined)
  assert.equal(readTranscript('a'.repeat(6001)),undefined)
})
