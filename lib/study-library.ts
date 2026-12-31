import { pmesp2025, pmesp2026, seresPe2022, sjp2017, sjpCamara2016, tjsp2025 } from './exam-history-sources'
import { pastQuestions, essayPaper } from './exam-history'
import { isPublishedContest, publishedContests, enemEditions, enemPdf, type Contest } from './exam-catalog'
import { studySubjects, type Syllabus } from './study-plan'
import { iffar, lessons } from './visual-lessons'
import { tjspLegislation, tjspLessons } from './tjsp-lessons'
import { enemExtraChapters } from './enem-lessons-extra'
import { pmesLessons, pmesNoticeUrl } from './pmes-lessons'
import { contestProgramRows, mappedProgram, officialTopicChapters } from './contest-programs'
import { seapLessons, seapNotice } from './seap-lessons'
import { sjpLessons } from './sjp-lessons'
import { courseLessons } from './courses/editions'
import { seeFile, sesFile, trtFile } from './contest-documents'
import { seducLessons } from './seduc-study'
import { enemNoticeFile, internalContestNotice, pmNoticeFile, pmAmendment, seapNoticeFile, seducNoticeFile, seresWritingFile, sjpNoticeFile, tjNoticeFile, tjAmendment, tjPreviousNotice } from './contest-documents'

const rules: Record<string, RegExp> = {
  tjGramatica: /concord[âa]ncia.*reg[êe]ncia/i,
  tjPenal: /c[oó]digo penal.*293/i,
  tjProcessualPenal: /c[oó]digo de processo penal.*251/i,
  tjProcessualCivil: /c[oó]digo de processo civil.*144/i,
  tjJuizados: /juizados.*9\.099|juizados.*12\.153/i,
  tjConstitucional: /t[ií]tulo ii.*art\. 92/i,
  tjAdministrativo: /10\.261.*8\.429/i,
  tjCorregedoria: /tomo i.*cap[ií]tulos ii, iii e xi|resolu[cç][oõ]es 850/i,
  tjMatematica: /mmc.*juros simples/i,
  tjInformatica: /microsoft 365.*onenote|windows.*onedrive/i,
  tjAtualidades: /atualidades.*primeiro semestre de 2026|13\.146.*34.*38/i,
  tjRecursosCiveis: /c[oó]digo de processo civil.*994/i,
  tjPrazosCiveis: /c[oó]digo de processo civil.*188|prazos.*218/i,
  tjRitosPenais: /c[oó]digo de processo penal.*394/i,
  tjFluxoCartorio: /tomo i.*cap[ií]tulos ii, iii e xi/i,
  tjTrabalhoDigital: /resolu[cç][oõ]es 850/i,
  pmesNumeros: /n[uú]meros inteiros|m[eé]dia aritm[eé]tica/i,
  pmesGeometria: /pit[aá]goras|sistema m[eé]trico/i,
  pmesHistoriaGeral: /primeira guerra mundial|guerra fria/i,
  pmesHistoriaBrasil: /revolu[cç][aã]o de 1930|era vargas/i,
  pmesGeografia: /geografia geral e do brasil|ordem mundial/i,
  pmesAtualidades: /atualidades.*maio de 2026/i,
  pmesInformatica: /office 2016|workspace/i,
  pmesConstituicao: /constitui[cç][aã]o federal.*direitos pol[ií]ticos/i,
  pmesPaulista: /constitui[cç][aã]o paulista/i,
  pmesLai: /68\.155/i,
  inclusao: /pessoa com defici[eê]ncia|lei brasileira de inclus[aã]o/i,
  processoCivil: /processo civil|processual civil/i,
  processoPenal: /processo penal|processual penal/i,
  execucaoPenal: /execu[cç][aã]o penal/i,
  acessoInformacao: /acesso [àa] informa[cç][aã]o/i,
  evidencias: /evid[eê]ncias|indicadores|alfabetiza[cç][aã]o de dados/i,
  planilhas: /planilha|excel/i,
  logica: /diagrama.*l[oó]gic|conjuntos|racioc[ií]nio l[oó]gico/i,
  solucoes: /solu[cç][oõ]es|concentra[cç][aã]o/i,
  energia: /energia el[eé]trica|consumo de energia/i,
  conectivos: /conjun[cç]|conectivo|coes[aã]o|rela[cç][oõ]es entre ora/i,
  inferencia: /interpreta[cç]|compreens[aã]o (de )?texto|infer[eê]ncia/i,
  artigo37: /art\w*\.?\s*37\b|37 a 41|administra[cç][aã]o p[uú]blica|princ[ií]pios da administra/i,
  proporcao: /propor[cç]|regra de tr[eê]s|raz[aã]o e /i,
  porcentagem: /porcentagem|percentua/i,
  estoque: /estoque|invent[aá]rio|suprimento|almoxarifado/i,
  oficio: /reda[cç][aã]o oficial|of[ií]cio|correspond[eê]ncia oficial/i,
  tese: /disserta[cç]|argumenta[cç]|\btese\b/i,
  escala: /escala cartogr|cartografia|escalas? de mapa/i,
  fontes: /fontes? hist[oó]rica|documentos? hist[oó]ricos?/i,
  fotossintese: /fotoss[ií]ntese/i,
}
export const enemChapters = ['fotossintese','inferencia','conectivos','tese','porcentagem','proporcao','escala','fontes','energia','solucoes','persuadir','mobilidade','retrato','esporte','ingles','espanhol',...enemExtraChapters]
export const contestChapters = ['artigo37','oficio','estoque','inferencia','conectivos','porcentagem','proporcao','tese','escala','fontes','fotossintese','energia','solucoes','logica','planilhas','evidencias','processoCivil','processoPenal','execucaoPenal','acessoInformacao','inclusao',
  ...Object.keys(tjspLessons),...Object.keys(pmesLessons),...Object.keys(seapLessons),...Object.keys(sjpLessons),...Object.keys(seducLessons),...Object.keys(courseLessons)]

export type Edition = {
  scope: string; title: string; subtitle: string; preset: string[]
  source: Reference; topics?: string; contest?: Contest
  programRows?: ReturnType<typeof mappedProgram>['programRows']
}
const enem: Edition = {
  scope: 'enem', title: 'Enem', subtitle: 'Quatro áreas e redação · Seleção para revisão', preset: enemChapters,
  source: { label: 'Matriz de referência do Inep', url: '/editais/enem_matriz_referencia.pdf' },
}
const tjsp: Edition = {
  scope: 'concurso:tjsp2503', title: 'TJSP · Escrevente · Acervo 2025',
  subtitle: 'Edição anterior · Capital e 1ª região',
  preset: ['inferencia','conectivos','artigo37','proporcao','porcentagem','planilhas','logica','tese','processoCivil','processoPenal','inclusao'],
  source: { label: 'TJSP · Edital de 2025, págs. 21 a 23', url: tjPreviousNotice + '#page=21' },
  topics: [
    'Português | Interpretação, coesão e sentido das palavras',
    'Português | Concordância, regência, colocação pronominal, crase e pontuação',
    'Direito | Direito constitucional, incluindo o art. 37',
    'Direito | Direito penal, processo penal e processo civil',
    'Direito | Direito administrativo e normas da Corregedoria',
    'Conhecimentos gerais | Atualidades e Estatuto da Pessoa com Deficiência',
    'Matemática | Porcentagem, razão e proporção, médias e gráficos',
    'Informática | Planilhas e ferramentas de escritório',
    'Raciocínio lógico | Diagramas lógicos, argumentação e sequências',
    'Redação | Tese e organização dos argumentos',
  ].join('\n'),
}
export const programs: Record<string, Pick<Edition,'subtitle'|'preset'|'topics'|'programRows'>> = {
  'trt23-08':mappedProgram('Técnico Judiciário · Área Administrativa · FCC',contestProgramRows['trt23-08']),
  'seedf-73':mappedProgram('Analista · Apoio Administrativo · Quadrix',contestProgramRows['seedf-73']),
  'ses-df-01':mappedProgram('Especialista · Administrador · Cebraspe',contestProgramRows['ses-df-01']),
  'ipa-sp-2026': {
    subtitle: 'Pesquisador Científico I A · Núcleo comum',
    preset: ['inferencia','conectivos','artigo37','planilhas','acessoInformacao'],
    topics: [
      'Interpretação de texto | Informações explícitas e implícitas, inferência, conectivos e coesão',
      'Interpretação de texto | Sentido literal e figurado, intertextualidade e coerência',
      'Administração pública | Princípios constitucionais da administração pública',
      'Administração pública | Direitos políticos, estatuto estadual, acesso à informação e código de ética',
      'Informática | Planilhas do Excel 2016, células, fórmulas e gráficos',
      'Informática | Windows 11, Word, PowerPoint e demais tópicos do Anexo II',
      'Conhecimentos específicos | Programa e bibliografia da especialidade no Anexo II',
    ].join('\n'),
  },
  pmes2603: mappedProgram('Aluno-Soldado · Vunesp', contestProgramRows.pmes2603),
  'seap-pe-26': mappedProgram('Policial Penal · Cebraspe',contestProgramRows['seap-pe-26']),
  spaguas26: {
    subtitle:'Conhecimentos gerais · Dados e raciocínio crítico', preset:['evidencias','logica','porcentagem','proporcao'],
    topics:['Dados | Decisões baseadas em evidências','Raciocínio lógico-crítico | Dedução, indução e validade de argumentos','Dados | Treino de leitura quantitativa com porcentagem e proporção'].join('\n'),
  },
  tjsp2607: mappedProgram('Escrevente Técnico Judiciário do Interior', contestProgramRows.tjsp2607),
  'iffar-406': {
    subtitle: iffar.role, preset: ['inferencia','conectivos','artigo37','oficio','estoque'], topics: iffar.topics,
  },
  'ifsudeste-10': {
    subtitle: 'Assistente em Administração', preset: ['inferencia','artigo37','conectivos'],
    topics: ['Português | Interpretação de texto e sintaxe','Conhecimentos específicos | Administração pública e princípios','Conhecimentos específicos | Orçamento público e legislação federal'].join('\n'),
  },
  'sjp-545': mappedProgram('Agente Administrativo · Cargo 201 · Instituto AOCP',contestProgramRows['sjp-545']),
  'seduc-sp-01-2026': mappedProgram('Professor · Língua Portuguesa · FGV',contestProgramRows['seduc-sp-01-2026']),
}
export const notices: Record<string,Reference> = {
  'trt23-08':{label:'TRT-23 · Programa do cargo 08',url:trtFile+'#page=14'},
  'seedf-73':{label:'SEEDF · Programa do cargo 73',url:seeFile+'#page=69'},
  'ses-df-01':{label:'SES-DF · Programa do cargo 1',url:sesFile+'#page=49'},
  'ipa-sp-2026': {
    label: 'IPA-SP · Edital da Vunesp · Anexo II',
    url: 'https://documento.vunesp.com.br/documento/stream/ODA2MTMyNw%3d%3d#page=68',
    external: true,
  },
  pmes2603: { label: 'PM-SP · Edital inicial DP-4/321/26 · Anexo B', url: pmNoticeFile + '#page=48' },
  'seap-pe-26': { label: 'SEAP-PE · Edital 1/2026 · Item 20.2', url: seapNoticeFile+'#page=70' },
  spaguas26: {label:'SP Águas · Edital 01/2026, pág. 45',url:'https://conhecimento.fgv.br/sites/default/files/concursos/edital_sp_aguas_versao-final-revisao-comissao-versao-aprovada-1.pdf#page=45',external:true},
  tjsp2607: { label: 'TJSP · Programa do edital 02/2026, págs. 61 a 63', url: tjNoticeFile + '#page=61' },
  'iffar-406': {label:'IFFar · Edital 406/2026, págs. 62 a 64 e 70',url:iffar.pdf+'#page=62'},
  'ifsudeste-10': {label:'IF Sudeste MG · Edital 10/2026, págs. 63 e 64',url:'https://www.ifsudestemg.edu.br/editais/reitoria/concurso-servidor-efetivo/edital-no-10-2026-tecnico-administrativo-em-educacao/edital-de-aberturatae-if-sudeste-mg.pdf#page=63'},
  'sjp-545': {label:'São José dos Pinhais · Edital 545/2026, Anexo III',url:sjpNoticeFile+'#page=63'},
  'seduc-sp-01-2026': {label:'Seduc-SP · Edital retificado · Anexo VI',url:seducNoticeFile+'#page=82'},
}
export const enemNotice: Reference = {label:'Inep · Edital 64/2026 · Publicação original',url:enemNoticeFile}
export function availableBooks(today: string) {
  return [enem, ...[...publishedContests]
    .sort((a,b) => a.exam.localeCompare(b.exam))
    .map(c => {
      const program = programs[c.id]
      return {
        scope: 'concurso:' + c.id, title: c.organization, contest: c,
        subtitle: (program?.subtitle ?? 'Revisão geral') + ' · ' + (c.exam < today ? 'Prova anterior' : 'Prova prevista') + ' em ' + c.exam.split('-').reverse().join('/'),
        source: notices[c.id] ?? { label: 'Edital ' + c.notice + ' e retificações', url: c.official },
        preset: program?.preset ?? contestChapters.slice(0,8), topics: program?.topics, programRows: program?.programRows,
      }
    }), tjsp] as Edition[]
}
export function chapterPlan(contestTrack: boolean, syllabus?: Syllabus, selection?: string[], preset?: string[]) {
  const catalog = contestTrack ? contestChapters : enemChapters
  const lines = studySubjects(syllabus?.topics)
  const supplemental = syllabus?.source === 'catalog' ? [] : catalog.filter(id => lines.some(line => rules[id]?.test(line)))
  const ids = preset?.length ? [...new Set([...preset, ...supplemental])] : catalog
  const coverage = lines.map(line => ({
    line, matches: officialTopicChapters(line)?.filter(id => ids.includes(id)) ?? ids.filter(id => rules[id]?.test(line)),
  }))
  const recommended = [...new Set(coverage.flatMap(item => item.matches))]
  const manual = Array.isArray(selection) ? ids.filter(id => selection.includes(id)) : []
  const suggested = recommended.length ? recommended : preset ?? (contestTrack ? ids.slice(0,8) : ids)
  return { ids, suggested, coverage, selected: manual.length ? manual : suggested }
}

export type Reference = { label: string; url: string; external?: boolean }
export function chapterReferences(edition: Edition, chapter: string): Reference[] {
  if (edition.scope === 'enem') {
    if (chapter === 'tese') return [{ label: 'Enem 2025 · Proposta de redação · pág. 20', url: essayPaper(2025) }]
    const historical = pastQuestions.filter(q => q.exam.chapter === chapter).map(q => q.exam)
    if (historical.length) return historical
    const reference = lessons[chapter]?.source
    return reference ? [{ label:reference[0], url:reference[1], external:true }] : [edition.source]
  }
  if (!edition.preset.includes(chapter) || !edition.topics) return []
  const sources = [edition.source]
  const lesson = edition.contest?.id === 'seap-pe-26' ? seapLessons[chapter]
    : edition.contest?.id === 'sjp-545' ? sjpLessons[chapter]
    : edition.contest?.id === 'seduc-sp-01-2026' ? seducLessons[chapter] : courseLessons[chapter]
  if (lesson?.source) {
    const [label,url] = lesson.source
    if (url !== edition.source.url && !url.startsWith(seapNotice)) {
      sources.push({label,url,external:!url.startsWith('/editais/')})
    }
  }
  if (chapter === 'atualidadesPanorama2026') {
    const [label,url] = lessons[chapter].source!
    return [...sources,{label,url,external:true},
      {label:'TSE · Eleições 2026',url:'https://www.tse.jus.br/eleicoes/cde-2026',external:true},
      {label:'ONU · COP31',url:'https://unfccc.int/cop31',external:true},
      {label:'FIFA · Copa do Mundo de 2026',url:'https://www.fifa.com/en/articles/world-cup-2026-who-has-qualified',external:true}]
  }
  if (['processoCivil','processoPenal','execucaoPenal','acessoInformacao','inclusao'].includes(chapter)) {
    const reference = lessons[chapter].source
    if (reference) sources.push({ label: reference[0], url: reference[1], external: true })
    return sources
  }
  const pages: Record<string, Record<string, number>> = {
    'ipa-sp-2026': { planilhas: 69 },
    'seap-pe-26': { tese: 30, artigo37: 71 },
  }
  const page = edition.contest && pages[edition.contest.id]?.[chapter]
  if (page && edition.contest) {
    sources[0] = { ...edition.source, label: edition.contest.organization + ' · Edital · pág. ' + page, url: edition.source.url.split('#')[0] + '#page=' + page }
  }
  if (chapter === 'tese' && edition.contest?.id === 'pmes2603') {
    sources.push({ label: 'Proposta original · Vunesp 2026 · pág. 22', url: pmesp2026.paper + '#page=22' })
    sources.push({ label: 'Roteiro autoral de redação · Tema de 2026', url: pmesp2026.writing })
    sources.push({ label: 'Redação anterior · FGV 2025 · pág. 14', url: pmesp2025.paper + '#page=14' })
  }
  if (chapter === 'tese' && edition.contest?.id === 'seap-pe-26') {
    sources.push({ label: 'Padrão de resposta anterior · Cebraspe 2022', url: seresWritingFile })
  }
  if (edition.scope === 'concurso:pmes2603' && chapter.startsWith('pmes')) {
    const reference = lessons[chapter].source
    if (reference && reference[1] !== pmesNoticeUrl) sources.push({label:reference[0],url:reference[1],external:true})
    if (chapter === 'pmesLai' || chapter === 'pmesSic') sources.push({label:'Lei de Acesso à Informação · Lei 12.527/2011',url:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',external:true})
  }
  if (edition.scope === 'concurso:tjsp2607') {
    if (chapter.startsWith('tj')) {
      const more: Record<string, [string,string][]> = {
        tjProcessualPenal: [tjspLegislation.juizados],
        tjJuizados: [tjspLegislation.fazenda],
        tjAdministrativo: [tjspLegislation.improbidade],
        tjCorregedoria: [tjspLegislation.teletrabalho,tjspLegislation.eproc,tjspLegislation.carreira,tjspLegislation.regimento],
        tjCarreiraRegimento: [tjspLegislation.regimento],
        tjTrabalhoDigital: [tjspLegislation.teletrabalho],
      }
      const official = lessons[chapter].source
      const references = [...(official ? [official] : []), ...(more[chapter] ?? [])]
      return [...sources,...references.map(([label,url]) => ({label,url,external:true}))]
    }
    const page = ['inferencia','conectivos'].includes(chapter) ? 61 : chapter === 'tese' ? 36 : chapter === 'artigo37' ? 62 : 63
    sources[0] = {label: 'TJSP · Edital 02/2026 · pág. '+page, url:edition.source.url.split('#')[0]+'#page='+page}
  }
  if (['concurso:iffar-406','concurso:ifsudeste-10'].includes(edition.scope)) {
    const historical: Record<string,[number,number]> = {inferencia:[6,4],conectivos:[3,3],oficio:[35,9]}
    const related = historical[chapter]
    if (related) sources.push({
      label:'Mesmo cargo em outro órgão · IFPR 2023 · Questão ' + related[0] + ' com gabarito',
      url:'https://servicos.nc.ufpr.br/documentos/ifpr2023cp/provas/definitivo/102.pdf#page=' + related[1],
    })
  }
  return sources
}
export type Paper = {
  title: string; year: number; state: string; board: string; files: Reference[]; archive: string
  contest?: string
  note?: string
  withoutBooklet?: boolean
}
const fgv = 'https://conhecimento.fgv.br/sites/default/files/concursos/'
const cpnuKey = { label: 'Gabarito definitivo', url: fgv + 'cpnu_gabarito_oficial_definitivo_retificado_21.11.2025.pdf', external: true }

export const papers: Paper[] = [
  {
    title:'SES-DF · Administrador · 101', year:2018, state:'DF', board:'Iades', contest:'ses-df-01',
    archive:'https://arquivos.qconcursos.com/prova/arquivo_prova/58149/iades-2018-ses-df-administrador-prova.pdf',
    note:'Tipo A. Pratique os conteúdos da especialidade. A banca e o formato mudaram para o edital atual.',
    files:[{label:'Prova · Tipo A',url:'/editais/ses-df-2018.pdf'},{label:'Gabarito · 101 · Tipo A',url:'/editais/ses-df-2018-gab.pdf'}],
  },
  {
    title:'SEEDF · Técnico de Gestão Educacional · Apoio Administrativo', year:2017, state:'DF', board:'Cebraspe', contest:'seedf-73',
    archive:'https://www.cebraspe.org.br/concursos/SEE_16_DF',
    note:'Em 2017 o cargo 36 de Apoio Administrativo era de nível médio. A Lei distrital 7.142/2022, art. 2º, mudou o nome de Técnico para Analista em Políticas Públicas e Gestão Educacional. O cargo 73 agora exige nível superior. Use este caderno para revisar assuntos em comum e os simulados da Quadrix para treinar o formato atual.',
    files:[{label:'Prova · Básicos e específicos',url:'/editais/seedf-2017.pdf'},{label:'Gabarito definitivo · Dois blocos',url:'/editais/seedf-2017-gab.pdf'}],
  },
  {
    title:'TRT-23 · Técnico Judiciário · Área Administrativa',year:2022,state:'MT',board:'FCC',contest:'trt23-08',
    archive:'https://arquivos.qconcursos.com/prova/arquivo_gabarito/89071/fcc-2022-trt-23-regiao-mt-tecnico-judiciario-area-administrativa-gabarito.pdf', withoutBooklet:true,
    note:'O caderno T17, tipo 001, não está disponível para reprodução por restrição da FCC. Use sua cópia para corrigir as 60 questões. Você pode guardar o PDF no próprio aparelho.',
    files:[{label:'Gabarito · T17 · Tipo 001',url:'/editais/trt23-2022-gab.pdf'}],
  },
  {
    title: 'PM-SP · Aluno-Soldado · PMES2601', year: 2026, state: 'SP', board: 'Vunesp',
    contest: 'pmes2603', archive: pmesp2026.archive,
    note: '20/09/2026 · Caderno 001, versão 1. São 60 questões e uma proposta de redação na página 22.',
    files: [
      { label: 'Prova e redação · Versão 1', url: pmesp2026.paper },
      { label: 'Gabarito definitivo · Versão 1 · Transcrição do Diário Oficial', url: pmesp2026.key },
      { label: 'Redação · Roteiro autoral sobre o tema de 2026', url: pmesp2026.writing },
      { label: 'Edital anterior · DP-3/321/26', url: '/editais/pmes-2601-edital.pdf' },
    ],
  },
  {
    title: 'PM-SP · Soldado PM de 2ª Classe · Novembro', year: 2025, state: 'SP', board: 'Vunesp',
    contest: 'pmes2603', archive: 'https://www.vunesp.com.br/PMES2502',
    note: '30/11/2025 · 60 questões e redação. A banca anulou as questões 53 e 57.',
    files: [
      { label: 'Prova e redação · Tipo 1', url: '/editais/pmes-2025-vunesp-prova.pdf' },
      { label: 'Gabarito definitivo · Tipo 1 · Transcrição do Diário Oficial', url: '/editais/pmes-2025-vunesp-gabarito.pdf' },
    ],
  },
  {
    title: 'PM-SP · Soldado PM de 2ª Classe', year: 2025, state: 'SP', board: 'FGV',
    contest: 'pmes2603', archive: pmesp2025.archive,
    files: [
      { label: 'Prova tipo 1 e redação', url: pmesp2025.paper },
      { label: 'Gabarito definitivo', url: pmesp2025.key },
    ],
  },
  {
    title: 'SERES-PE · Policial Penal', year: 2022, state: 'PE', board: 'Cebraspe',
    contest: 'seap-pe-26', archive: seresPe2022.archive,
    files: [
      { label: 'Caderno da prova objetiva e discursiva', url: '/editais/seres-pe-2022-prova.pdf' },
      { label: 'Gabarito definitivo · Conhecimentos gerais · Caderno 671', url: '/editais/seres-pe-2022-gabarito-gerais.pdf' },
      { label: 'Gabarito definitivo · Conhecimentos específicos · Caderno 671', url: '/editais/seres-pe-2022-gabarito-especificos.pdf' },
      { label: 'Discursiva · Padrão definitivo de resposta', url: seresWritingFile },
    ],
  },
  {
    title: 'TJSP · Escrevente · Capital e Grande São Paulo', year: 2025, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', archive: tjsp2025.archive,
    files: [
      {label:'Caderno com objetiva e redação · Cópia',url:tjsp2025.paper},
      {label:'Gabarito da Vunesp · Confira a versão do caderno',url:tjsp2025.key},
      {label:'Edital anterior · 02/2025',url:tjPreviousNotice},
    ],
  },
  {
    title: 'TJSP · Escrevente Técnico Judiciário · 2ª a 10ª regiões', year: 2024, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', archive: 'https://www.vunesp.com.br/TJSP2401',
    note: '08/09/2024 · Caderno 001. Consulte a versão 3 na página 2. Questões anuladas: 26, 30, 64 e 98.',
    files: [
      { label: 'Prova · 100 questões', url: '/editais/tjsp-2024-regioes-prova.pdf' },
      { label: 'Gabarito definitivo · Versão 3', url: '/editais/tjsp-2024-regioes-gabarito.pdf#page=2' },
    ],
  },
  {
    title: 'TJSP · Escrevente Técnico Judiciário · Reaplicação na capital', year: 2024, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', archive: 'https://www.vunesp.com.br/TJSP2401',
    note: '24/11/2024 · Caderno 004. Consulte a versão 3 na página 2. Questões anuladas: 21 e 80.',
    files: [
      { label: 'Prova · 100 questões', url: '/editais/tjsp-2024-capital-prova.pdf' },
      { label: 'Gabarito definitivo · Versão 3', url: '/editais/tjsp-2024-capital-gabarito.pdf#page=2' },
    ],
  },
  {
    title: 'TJSP · Escrevente · Comarcas da Grande São Paulo', year: 2023, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', archive: 'https://www.vunesp.com.br/TJSP2301',
    note: '02/07/2023 · Caderno 001, versão 1. Após os recursos, a resposta da questão 49 passou para E e a questão 56 foi anulada.',
    files: [
      { label: 'Prova · 100 questões', url: '/editais/tjsp-2023-grande-sp-prova.pdf' },
      { label: 'Gabarito definitivo · Versão 1 · Transcrição do TJSP', url: '/editais/tjsp-2023-grande-sp-gabarito.pdf' },
    ],
  },
  {
    title: 'Dataprev · Analista de TI · Administração e Governança', year: 2026, state: 'Nacional', board: 'FGV',
    contest: 'dataprev-2026', archive: 'https://conhecimento.fgv.br/concursos/dataprev26',
    files: [
      { label: 'Prova tipo 1', url: fgv + 'analista-de-tecnologia-da-informacao-administracao-e-governanca-cns011-tipo-1.pdf', external: true },
      { label: 'Gabarito definitivo', url: fgv + '18.11-gabarito-definitivo_ajustado.pdf', external: true },
    ],
  },
  ...[8,9].map(block => ({
    title: 'CPNU 2 · Bloco ' + block + (block === 8 ? ' · Saúde' : ' · Regulação'),
    year: 2025, state: 'Nacional', board: 'FGV', contest: 'cpnu2', archive: 'https://conhecimento.fgv.br/cpnu2',
    files: [{ label: 'Prova tipo 1', url: fgv + (block === 8 ? 'b8801.pdf' : 'b9901.pdf') }, cpnuKey],
  })),
  {
    title: 'IFPR · Assistente em Administração', year: 2023, state: 'PR', board: 'NC/UFPR',
    archive: 'https://servicos.nc.ufpr.br/documentos/ifpr2023cp/provas/definitivo/ifpr2023cp_provas_definitivo.html',
    files: [{ label: 'Prova com gabarito', url: 'https://servicos.nc.ufpr.br/documentos/ifpr2023cp/provas/definitivo/102.pdf' }],
  },
  {
    title: 'Prefeitura de São José dos Pinhais · Agente Administrativo · Cargo 01', year:2017, state:'PR', board:'Fundatec',
    contest:'sjp-545', archive:sjp2017.archive,
    withoutBooklet: true,
    note: 'O caderno de 2017 não está disponível para download no portal. Use sua cópia para responder às 40 questões e conferir a nota por disciplina. O cargo atual é o 201.',
    files: [
      { label: 'Gabarito definitivo · Cargo 01', url: sjp2017.key },
      { label: 'Justificativas da banca · Edital 323/2017', url: sjp2017.reasons },
      { label: 'Edital anterior · 275/2017', url: sjp2017.notice },
      { label: 'Retificação · 278/2017', url: sjp2017.change },
    ],
  },
  {
    title: 'Câmara de São José dos Pinhais · Agente Administrativo', year: 2016, state: 'PR', board: 'FAUEL',
    contest: 'sjp-545', archive: sjpCamara2016.paper,
    note: 'Treino complementar de outro órgão. Responda às 39 questões válidas da Câmara. A questão 15 foi anulada e vale 1,6 ponto para todos.',
    files: [
      { label: 'Prova da Câmara · 40 questões', url: sjpCamara2016.paper },
      { label: 'Gabarito definitivo · Página 4', url: sjpCamara2016.key },
      { label: 'Edital da Câmara · 001/2016', url: sjpCamara2016.notice },
    ],
  },
  {
    title: 'Seduc-SP · Professor de Língua Portuguesa · Opção 011', year: 2025, state: 'SP', board: 'Vunesp',
    contest: 'seduc-sp-01-2026', archive: 'https://www.vunesp.com.br/SEED2501',
    note: 'Aplicação de 24/08/2025 para contratação temporária em 2026. A banca e o formato diferem da seleção atual.',
    files: [
      { label: 'Prova de Língua Portuguesa · 40 questões', url: '/editais/seduc-sp-2025-portugues-prova.pdf' },
      { label: 'Gabarito · Opção 011 · Versão 1', url: '/editais/seduc-sp-2025-portugues-gabarito.pdf' },
    ],
  },
  {
    title: 'Seduc SP · Seleção de professores · Gestão e Negócios', year: 2023, state: 'SP', board: 'FGV',
    note: 'Material complementar de outra disciplina. Para Língua Portuguesa, use a prova de 2025.',
    contest: 'seduc-sp-01-2026', archive: 'https://conhecimento.fgv.br/concursos/seducsp23',
    files: [
      { label: 'Prova tipo 1 · Gestão e Negócios', url: '/editais/seduc-2023-prova.pdf' },
      { label: 'Gabarito definitivo', url: '/editais/seduc-2023-gabarito.pdf' },
    ],
  },
]

export const publishedPapers = papers.filter(paper => paper.contest === 'tjsp2503' || isPublishedContest(paper.contest))

export function papersForContest(contestId: string) {
  const archiveId = contestId === 'tjsp2607' ? 'tjsp2503' : contestId
  return publishedPapers.filter(paper => paper.contest === archiveId)
    .sort((a, b) => Number(!!a.withoutBooklet) - Number(!!b.withoutBooklet) || b.year - a.year)
}

export const enemArchive = enemEditions.map(({year}) => ({
  year, guide: { label: 'Cartilha de redação ' + year, url: '/editais/' + (year === 2026 ? 'cartilha_enem_2026.pdf' : 'a_redacao_no_enem_' + year + '_cartilha_do_participante.pdf') },
  days: ([1,2] as const).map(day => ({
    day, paper: enemPdf(year, day, 'PV'), key: enemPdf(year, day, 'GB'),
  })),
}))

export const matrix = enem.source
export const manual: Reference = { label: 'Manual de Redação da Presidência da República', url: lessons.oficio.source![1], external: true }

export function bookReferences(contestTrack: boolean, contest?: Contest): Reference[] {
  if (!contestTrack) return [matrix, enemNotice, ...enemArchive.flatMap(({year, guide, days}) => [
    guide, ...days.flatMap(({day, paper, key}) => [
      { label: 'Enem ' + year + ' · Dia ' + day + ' · Caderno azul', url: paper },
      { label: 'Enem ' + year + ' · Dia ' + day + ' · Gabarito azul', url: key },
    ]),
  ])]
  const notice = internalContestNotice(contest?.id)
  const editions = contest ? papersForContest(contest.id) : publishedPapers
  return [
    ...(notice && contest ? [{ label: 'Edital · ' + contest.notice, url: notice }] : []),
    ...(contest?.id === 'tjsp2607' ? [{label:'TJSP · Retificação de novembro de 2026',url:tjAmendment}] : []),
    ...(contest?.id === 'pmes2603' ? [{label:'PM-SP · Comunicado DP-34/321/26',url:pmAmendment}] : []),
    ...editions.flatMap(paper => paper.files.map(file => ({
      ...file, label: [paper.year, paper.title, paper.board, file.label].join(' · '),
    }))),
  ]
}
