import { pmesp2025, pmesp2026, seresPe2022, tjsp2025 } from './exam-history-sources'
import { pastQuestions, essayPaper } from './exam-history'
import { contests, enemEditions, enemPdf, type Contest } from './exam-catalog'
import { studySubjects, type Syllabus } from './study-plan'
import { iffar, lessons } from './visual-lessons'
import { tjspLegislation, tjspLessons } from './tjsp-lessons'
import { enemExtraChapters } from './enem-lessons-extra'
import { pmesLessons, pmesNoticeUrl } from './pmes-lessons'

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
  ...Object.keys(tjspLessons),...Object.keys(pmesLessons)]

export type Edition = {
  scope: string; title: string; subtitle: string; preset: string[]
  source: Reference; topics?: string; contest?: Contest
}
const enem: Edition = {
  scope: 'enem', title: 'Enem', subtitle: 'Quatro áreas e redação · Seleção para revisão', preset: enemChapters,
  source: { label: 'Matriz de referência do Inep', url: 'https://download.inep.gov.br/enem/outros_documentos/enem_matriz_referencia.pdf' },
}
const tjsp: Edition = {
  scope: 'concurso:tjsp2503', title: 'TJSP · Escrevente · Acervo 2025',
  subtitle: 'Edição anterior · Capital e 1ª região',
  preset: ['inferencia','conectivos','artigo37','proporcao','porcentagem','planilhas','logica','tese','processoCivil','processoPenal','inclusao'],
  source: { label: 'TJSP · Edital de 2025, págs. 21 a 23', url: 'https://api.tjsp.jus.br/Handlers/Handler/FileFetch.ashx?codigo=170153#page=21' },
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
export const programs: Record<string, Pick<Edition,'subtitle'|'preset'|'topics'>> = {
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
  pmes2603: {
    subtitle: 'Aluno-Soldado · Vunesp',
    preset: ['inferencia','conectivos','tjGramatica','pmesNumeros','proporcao','porcentagem','pmesGeometria','logica',
      'pmesHistoriaGeral','pmesHistoriaBrasil','pmesGeografia','pmesAtualidades','pmesInformatica','planilhas',
      'pmesConstituicao','artigo37','pmesPaulista','pmesLai','tese'],
    topics: [
      'Português | Interpretação, vocabulário, conjunções e relações de sentido',
      'Português | Classes de palavras, concordância, regência, pontuação, pronomes e crase',
      'Matemática | Razão, proporção, porcentagem, regra de três e raciocínio lógico',
      'Matemática | Números inteiros e racionais, MMC e média aritmética',
      'Matemática | Equações e sistemas de primeiro grau, sistema métrico, gráficos, geometria e Pitágoras',
      'História | Primeira Guerra Mundial, nazifascismo, Segunda Guerra, Guerra Fria e globalização',
      'História | Revolução de 1930, Era Vargas, constituições republicanas, regime militar e redemocratização',
      'Geografia | Geografia Geral e do Brasil, população, natureza, economia e meio ambiente',
      'Atualidades | Política, economia, sociedade e cultura a partir de maio de 2026',
      'Informática | Windows 10, Office 2016, planilhas, e-mail, Internet, Google Workspace e Teams',
      'Administração Pública | Constituição Federal, direitos políticos e individuais, administração, militares estaduais e segurança pública',
      'Administração Pública | Constituição paulista, Executivo, Justiça Militar, administração e servidores estaduais, segurança pública',
      'Administração Pública | Lei de Acesso à Informação e Decreto estadual 68.155/2023',
      'Redação | Dissertação, tese, argumentação, norma-padrão e coesão em até 30 linhas',
    ].join('\n'),
  },
  'seap-pe-26': {
    subtitle: 'Policial Penal · Cebraspe',
    preset: ['inferencia','conectivos','planilhas','artigo37','tese','execucaoPenal','processoPenal'],
    topics: [
      'Português | Interpretação, coesão e reescrita',
      'Conhecimentos gerais | Ética no serviço público e legislação do estado de Pernambuco',
      'Informática | Windows, planilhas no Office 365, internet e proteção de dados',
      'Direito | Princípios da administração pública e direito constitucional',
      'Direito | Direito penal, processo penal, legislação especial e execução penal',
      'Direitos humanos | Direitos humanos e participação social',
      'Discursiva | Atualidades, tese e desenvolvimento em até 30 linhas',
    ].join('\n'),
  },
  spaguas26: {
    subtitle:'Conhecimentos gerais · Dados e raciocínio crítico', preset:['evidencias','logica','porcentagem','proporcao'],
    topics:['Dados | Decisões baseadas em evidências','Raciocínio lógico-crítico | Dedução, indução e validade de argumentos','Dados | Treino de leitura quantitativa com porcentagem e proporção'].join('\n'),
  },
  tjsp2607: {
    subtitle: 'Escrevente Técnico Judiciário do Interior',
    preset: ['inferencia','conectivos','tjGramatica','tjPenal','tjProcessualPenal','tjRitosPenais','tjProcessualCivil','tjPrazosCiveis','tjRecursosCiveis',
      'tjJuizados','tjConstitucional','tjAdministrativo','tjCorregedoria','tjFluxoCartorio','tjTrabalhoDigital','tjAtualidades','tjMatematica','planilhas','tjInformatica','logica','tese'],
    topics: [
      'Português | Interpretação de textos verbais e não verbais, inferência, ponto de vista, conectivos, coesão e vocabulário',
      'Português | Emprego das classes de palavras, concordância, regência, colocação pronominal, crase e pontuação',
      'Direito Penal | Código Penal · arts. 293 a 305, 307, 308, 311-A, 312 a 317, 319 a 333, 336 e 337, 339 a 347, 357 e 359',
      'Processo Penal | Código de Processo Penal · arts. 251 a 258, 261 a 267, 274, 351 a 372, 394 a 497, 531 a 538, 541 a 548 e 574 a 667',
      'Processo Civil | Código de Processo Civil · arts. 144 a 155, 188 a 275, 294 a 311, 318 a 538 e 994 a 1.026',
      'Juizados | Lei 9.099/1995 · arts. 3º a 19, 60 a 83, 88 e 89 · Lei 12.153/2009',
      'Constitucional | Título II, capítulos I a III · Título III, capítulo VII, seções I e II · art. 92',
      'Administrativo | Lei 10.261/1968, arts. 1º a 86, 171 a 175 e 239 a 323 · Lei 8.429/1992',
      'Legislação interna | Tomo I, capítulos II, III e XI · Resoluções 850/2021 e 963/2025, LC 1.111/2010 e Regimento Interno',
      'Atualidades | Fatos desde o primeiro semestre de 2026 · Lei 13.146/2015, arts. 1º a 13 e 34 a 38',
      'Matemática | Números reais, MMC e MDC, razão e proporção, regra de três, médias, juros simples, equações, gráficos e geometria',
      'Informática | Windows 10 ou superior, Word, Excel e planilhas, e-mail, Internet, Teams, SharePoint, OneNote e OneDrive',
      'Raciocínio Lógico | Estruturas e argumentos, raciocínio lógico, diagramas lógicos e sequências',
      'Redação | Tese, coerência, argumentação e articulação do texto',
    ].join('\n'),
  },
  'iffar-406': {
    subtitle: iffar.role, preset: ['inferencia','conectivos','artigo37','oficio','estoque'], topics: iffar.topics,
  },
  'ifsudeste-10': {
    subtitle: 'Assistente em Administração', preset: ['inferencia','artigo37','conectivos'],
    topics: ['Português | Interpretação de texto e sintaxe','Conhecimentos específicos | Administração pública e princípios','Conhecimentos específicos | Orçamento público e legislação federal'].join('\n'),
  },
  'sjp-545': {
    subtitle: 'Agente administrativo', preset: ['oficio','inferencia','conectivos'],
    topics: ['Administração | Planejamento, organização, direção e controle','Comunicação | Redação oficial, atendimento e comunicação escrita','Arquivos | Protocolo e gestão documental'].join('\n'),
  },
  'seduc-sp-01-2026': {
    subtitle: 'Professor · Língua Portuguesa', preset: ['inferencia','conectivos','tese'],
    topics: ['Português | Inferência, gêneros discursivos e leitura','Português | Coesão e organização do texto','Escrita | Argumentação'].join('\n'),
  },
}
export const notices: Record<string,Reference> = {
  'ipa-sp-2026': {
    label: 'IPA-SP · Edital da Vunesp · Anexo II',
    url: 'https://documento.vunesp.com.br/documento/stream/ODA2MTMyNw%3d%3d#page=68',
    external: true,
  },
  pmes2603: { label: 'PM-SP · Edital DP-4/321/26 no DOESP', url: pmesNoticeUrl, external: true },
  'seap-pe-26': { label: 'SEAP-PE · Edital 1/2026 · Item 20.2', url: 'https://cdn.cebraspe.org.br/concursos/seap_pe_26/arquivos/2327822CE642EE75B289D1FEF1BD0A9FCD699F971AC65A85CA07D3786DCF7AC4.pdf#page=70', external: true },
  spaguas26: {label:'SP Águas · Edital 01/2026, pág. 45',url:'https://conhecimento.fgv.br/sites/default/files/concursos/edital_sp_aguas_versao-final-revisao-comissao-versao-aprovada-1.pdf#page=45',external:true},
  tjsp2607: { label: 'TJSP · Programa do edital 02/2026, págs. 61 a 63', url: 'https://documento.vunesp.com.br/documento/stream/NzkyMDQ1Nw==#page=61', external: true },
  'iffar-406': {label:'IFFar · Edital 406/2026, págs. 62 a 64 e 70',url:iffar.pdf+'#page=62'},
  'ifsudeste-10': {label:'IF Sudeste MG · Edital 10/2026, págs. 63 e 64',url:'https://www.ifsudestemg.edu.br/editais/reitoria/concurso-servidor-efetivo/edital-no-10-2026-tecnico-administrativo-em-educacao/edital-de-aberturatae-if-sudeste-mg.pdf#page=63'},
  'sjp-545': {label:'São José dos Pinhais · Programa, pág. 64',url:'https://editaisconcursos.sjp.pr.gov.br/servicos/editaisconcursos/anexos/4157.pdf#page=64'},
  'seduc-sp-01-2026': {label:'Seduc SP · Programa de Português, pág. 90',url:'https://conhecimento.fgv.br/sites/default/files/concursos/edital_pefm_2027_retificado_02-25.11.2026.pdf#page=90',external:true},
}
export const enemNotice: Reference = {label:'Inep · Edital 64/2026 e retificações',url:'https://www.gov.br/inep/pt-br/centrais-de-conteudo/legislacao/enem/',external:true}
export function availableBooks(today: string, active?: Contest, includeScope?: string) {
  const lastYear = Number(today.slice(0,4)) + 2
  return [enem, ...contests.filter(c => (c.exam >= today && Number(c.exam.slice(0,4)) <= lastYear)
    || c.id === active?.id || 'concurso:' + c.id === includeScope)
    .sort((a,b) => a.exam.localeCompare(b.exam))
    .map(c => {
      const program = programs[c.id]
      return {
        scope: 'concurso:' + c.id, title: c.organization, contest: c,
        subtitle: (program?.subtitle ?? 'Revisão geral') + ' · ' + (c.exam < today ? 'Prova anterior' : 'Prova prevista') + ' em ' + c.exam.split('-').reverse().join('/'),
        source: notices[c.id] ?? { label: 'Edital ' + c.notice + ' e retificações', url: c.official },
        preset: program?.preset ?? contestChapters.slice(0,8), topics: program?.topics,
      }
    }), tjsp] as Edition[]
}
export function chapterPlan(contestTrack: boolean, syllabus?: Syllabus, selection?: string[], preset?: string[]) {
  const catalog = contestTrack ? contestChapters : enemChapters
  const lines = studySubjects(syllabus?.topics)
  const supplemental = syllabus?.source === 'catalog' ? [] : catalog.filter(id => lines.some(line => rules[id]?.test(line)))
  const ids = preset?.length ? [...new Set([...preset, ...supplemental])] : catalog
  const coverage = lines.map(line => ({
    line, matches: ids.filter(id => rules[id]?.test(line)),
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
    sources[0] = { label: edition.contest.organization + ' · Edital · pág. ' + page, url: edition.source.url.split('#')[0] + '#page=' + page, external: true }
  }
  if (chapter === 'tese' && edition.contest?.id === 'pmes2603') {
    sources.push({ label: 'Redação anterior · Vunesp 2026 · pág. 22', url: pmesp2026.paper + '#page=22', external: true })
  }
  if (chapter === 'tese' && edition.contest?.id === 'seap-pe-26') {
    sources.push({ label: 'Padrão de resposta anterior · Cebraspe 2022', url: seresPe2022.writingKey, external: true })
  }
  if (edition.scope === 'concurso:pmes2603' && chapter.startsWith('pmes')) {
    const reference = lessons[chapter].source
    if (reference && reference[1] !== pmesNoticeUrl) sources.push({label:reference[0],url:reference[1],external:true})
    if (chapter === 'pmesLai') sources.push({label:'Lei de Acesso à Informação · Lei 12.527/2011',url:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',external:true})
  }
  if (edition.scope === 'concurso:tjsp2607') {
    if (chapter.startsWith('tj')) {
      const more: Record<string, [string,string][]> = {
        tjProcessualPenal: [tjspLegislation.juizados],
        tjJuizados: [tjspLegislation.fazenda],
        tjAdministrativo: [tjspLegislation.improbidade],
        tjCorregedoria: [tjspLegislation.teletrabalho,tjspLegislation.eproc,tjspLegislation.carreira,tjspLegislation.regimento],
        tjTrabalhoDigital: [tjspLegislation.teletrabalho],
      }
      const official = lessons[chapter].source
      const references = [...(official ? [official] : []), ...(more[chapter] ?? [])]
      return [...sources,...references.map(([label,url]) => ({label,url,external:true}))]
    }
    const page = ['inferencia','conectivos'].includes(chapter) ? 61 : chapter === 'tese' ? 36 : chapter === 'artigo37' ? 62 : 63
    sources[0] = {label: 'TJSP · Edital 02/2026 · pág. '+page, url:edition.source.url.split('#')[0]+'#page='+page, external:true}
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
}
const fgv = 'https://conhecimento.fgv.br/sites/default/files/concursos/'
const inep = 'https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/'
const cpnuKey = { label: 'Gabarito definitivo', url: fgv + 'cpnu_gabarito_oficial_definitivo_retificado_21.11.2025.pdf', external: true }

export const papers: Paper[] = [
  {
    title: 'PM-SP · Aluno-Soldado · PMES2601', year: 2026, state: 'SP', board: 'Vunesp',
    contest: 'pmes2603', archive: pmesp2026.archive,
    files: [
      { label: 'Caderno 001 com redação · Cópia', url: pmesp2026.paper },
      { label: 'Gabarito definitivo · Diário Oficial', url: pmesp2026.key, external: true },
    ],
  },
  {
    title: 'PM-SP · Soldado PM de 2ª Classe', year: 2025, state: 'SP', board: 'FGV',
    contest: 'pmes2603', archive: pmesp2025.archive,
    files: [
      { label: 'Prova tipo 1 e redação', url: pmesp2025.paper, external: true },
      { label: 'Gabarito definitivo', url: pmesp2025.key, external: true },
    ],
  },
  {
    title: 'SERES-PE · Policial Penal', year: 2022, state: 'PE', board: 'Cebraspe',
    contest: 'seap-pe-26', archive: seresPe2022.archive,
    files: [
      { label: 'Prova objetiva · Gabarito definitivo · Caderno 671', url: 'https://cdn.cebraspe.org.br/concursos/seres_pe_21/arquivos/gab_definitivo_671_serespe_001_01.pdf', external: true },
      { label: 'Discursiva · Padrão definitivo de resposta', url: seresPe2022.writingKey, external: true },
    ],
  },
  {
    title: 'TJSP · Escrevente · Capital e Grande São Paulo', year: 2025, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', archive: tjsp2025.archive,
    files: [
      {label:'Caderno com objetiva e redação · Cópia',url:tjsp2025.paper,external:true},
      {label:'Gabarito publicado pela Vunesp',url:tjsp2025.key,external:true},
      {label:'Resultado dos recursos · TJSP',url:tjsp2025.appeals,external:true},
    ],
  },
  {
    title: 'TJSP · Escrevente Técnico Judiciário', year: 2024, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', files: [], archive: 'https://www.vunesp.com.br/TJSP2401',
  },
  {
    title: 'TJSP · Escrevente · Comarcas da Grande São Paulo', year: 2023, state: 'SP', board: 'Vunesp',
    contest: 'tjsp2503', files: [], archive: 'https://www.vunesp.com.br/TJSP2301',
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
    title: 'Seduc SP · Seleção de professores · Gestão e Negócios', year: 2023, state: 'SP', board: 'FGV',
    contest: 'seduc-sp-01-2026', archive: 'https://conhecimento.fgv.br/concursos/seducsp23',
    files: [
      { label: 'Prova tipo 1', url: fgv + 'cns101-pefm-educacao-profissional-eixo-1-gestao-e-negocioscns101-tipo-1.pdf' },
      { label: 'Gabarito definitivo', url: fgv + 'seduc-sp-2023-gabaritos-definitivo-para-publicacao.pdf' },
    ],
  },
]

export const enemArchive = enemEditions.map(({year}) => ({
  year, guide: { label: 'Cartilha de redação ' + year, url: inep + (year === 2026 ? 'cartilha_enem_2026.pdf' : 'a_redacao_no_enem_' + year + '_cartilha_do_participante.pdf') },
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
  const list: Reference[] = [manual]
  if (contest) list.unshift({ label: 'Edital e retificações · ' + contest.notice, url: contest.official })
  if (contest?.id === 'tjsp2607') list.push({label:'TJSP · Retificação de novembro de 2026',url:'https://www.tjsp.jus.br/atc/dejesp/consultaSimples.do?cdCaderno=10&cdVolume=4566&nuDiario=4566&nuSeqpagina=81',external:true})
  if (contest?.id === 'pmes2603') list.push({label:'PM-SP · Comunicado DP-34/321/26',url:'https://doe.sp.gov.br/executivo/secretaria-da-seguranca-publica/comunicado-n-dp-34-321-26-20261126133616191662315606',external:true})
  for (const paper of papers) {
    if (!paper.files.length) list.push({ label: paper.year + ' · ' + paper.title + ' · Provas e gabaritos', url: paper.archive })
    for (const file of paper.files) list.push({ ...file, label: paper.year + ' · ' + paper.title + ' · ' + file.label })
  }
  return list
}
