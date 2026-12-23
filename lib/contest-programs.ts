// Editorial summaries of PM-SP's Anexo B and the TJSP Escrevente's Anexo VIII.
// Keep the heading aligned with the subject used in the student's study cycle.
type ProgramRow = [subject: string, topic: string, chapters: string[]]

export const contestProgramRows = {
  pmes2603: [
    ['Português','Textos literários e não literários, leitura literal e inferência',['inferencia']],
    ['Português','Vocabulário, sinônimos, antônimos e sentido figurado',['pmesPortugues','tjGramatica']],
    ['Português','Classes de palavras, conectivos e relações de sentido',['pmesPortugues','conectivos','tjGramatica']],
    ['Português','Pontuação, concordância, regência, colocação pronominal e crase',['pmesPortugues','tjGramatica']],
    ['Matemática','Operações com inteiros, frações e decimais, mínimo múltiplo comum',['pmesNumeros','pmesProblemas']],
    ['Matemática','Razão, proporção, porcentagem, regra de três simples e média simples',['proporcao','porcentagem','pmesNumeros','pmesProblemas']],
    ['Matemática','Equação e sistema de primeiro grau, situações-problema',['pmesGeometria','pmesProblemas']],
    ['Matemática','Medidas de tempo, comprimento, área e capacidade, tabelas e gráficos',['pmesGeometria','pmesProblemas']],
    ['Matemática','Forma, perímetro, área, volume, Pitágoras e raciocínio lógico',['pmesGeometria','logica']],
    ['História','Guerras mundiais, nazifascismo, Guerra Fria, globalização e neoliberalismo',['pmesHistoriaGeral']],
    ['História','Revolução de 1930, Era Vargas e constituições republicanas',['pmesHistoriaBrasil']],
    ['História','Regime militar, movimentos sociais, abertura e redemocratização',['pmesHistoriaBrasil']],
    ['Geografia','Nova ordem mundial, geopolítica, globalização e problemas ambientais',['pmesGeografia','pmesGeografiaTerritorio']],
    ['Geografia','Brasil: relevo, hidrografia, clima, vegetação e dinâmica populacional',['pmesGeografia','pmesGeografiaTerritorio']],
    ['Geografia','Brasil: indústria, urbanização, fontes de energia, agropecuária e impactos ambientais',['pmesGeografiaTerritorio','pmesGeografia']],
    ['Atualidades','Fatos políticos, econômicos, sociais e culturais desde maio de 2026',['pmesAtualidades','atualidadesPanorama2026']],
    ['Informática','Windows 10: interface, arquivos, atalhos e área de transferência',['pmesInformatica','pmesOffice']],
    ['Informática','Word 2016: formatação, tabelas, seções, campos, objetos e impressão',['pmesOffice','pmesInformatica']],
    ['Informática','Excel 2016: células, fórmulas, funções, gráficos, macros, dados externos, classificação e impressão',['pmesOffice','planilhas','pmesInformatica']],
    ['Informática','PowerPoint 2016: slides, ações, animações, transições e anotações',['pmesOffice','pmesInformatica']],
    ['Informática','Internet, URLs, navegação, busca, impressão, correio eletrônico e anexos',['pmesColaboracao','pmesInformatica']],
    ['Informática','Google Workspace e Microsoft Teams, comunicação e edição compartilhada',['pmesColaboracao','pmesInformatica']],
    ['Administração Pública','Constituição Federal: direitos individuais e coletivos e direitos políticos',['pmesConstituicao']],
    ['Administração Pública','Constituição Federal: administração, militares estaduais e segurança pública',['pmesConstituicao','artigo37']],
    ['Administração Pública','Constituição paulista: Executivo, Justiça Militar, administração e servidores civis e militares',['pmesPaulista','artigo37']],
    ['Administração Pública','Constituição paulista: disposições gerais de segurança pública e Polícia Militar',['pmesPaulista']],
    ['Administração Pública','Lei 12.527/2011 e Decreto estadual 68.155/2023',['pmesLai','pmesSic']],
    ['Redação','Dissertação em prosa: tese, argumentação, coesão e norma-padrão',['tese']],
  ],
  tjsp2607: [
    ['Português','Interpretação de textos verbais e não verbais, inferência e ponto de vista',['inferencia','tjGramatica']],
    ['Português','Organização das ideias, coesão, vocabulário, sentido próprio e figurado',['conectivos','tjGramatica']],
    ['Português','Classes de palavras, concordância, regência, pronomes, pontuação e crase',['tjGramatica']],
    ['Direito','Código Penal: fé pública, identidade e certames · arts. 293–305, 307–308 e 311-A',['tjPenal']],
    ['Direito','Código Penal: Administração e Justiça · arts. 312–317, 319–333, 336–337, 339–347, 357 e 359',['tjPenal']],
    ['Direito','Processo Penal: sujeitos e comunicações · CPP arts. 251–258, 261–267, 274 e 351–372',['tjProcessualPenal','tjOficioCriminal']],
    ['Direito','Processo Penal: procedimentos e recursos · CPP arts. 394–497, 531–538, 541–548 e 574–667',['tjRitosPenais','tjProcessualPenal']],
    ['Direito','Juizados criminais · Lei 9.099/1995, arts. 60–83, 88 e 89',['tjProcessualPenal','tjJuizados']],
    ['Direito','Processo Civil: juiz e auxiliares · CPC arts. 144–155',['tjCumprimento','tjProcessualCivil']],
    ['Direito','Processo Civil: atos, prazos e comunicações · CPC arts. 188–275',['tjProcessualCivil','tjPrazosCiveis']],
    ['Direito','Processo Civil: tutela provisória · CPC arts. 294–311',['tjProcessualCivil']],
    ['Direito','Processo Civil: procedimento comum, provas e cumprimento · CPC arts. 318–538',['tjProcessualCivil','tjCumprimento']],
    ['Direito','Processo Civil: recursos · CPC arts. 994–1.026',['tjRecursosCiveis']],
    ['Direito','Juizados cíveis e da Fazenda Pública · Lei 9.099/1995, arts. 3–19 e Lei 12.153/2009',['tjJuizados']],
    ['Direito','Constituição Federal: Título II, capítulos I–III, Título III, capítulo VII, seções I–II, e art. 92',['tjConstitucional']],
    ['Direito','Estatuto dos Funcionários Públicos Civis de SP · Lei 10.261/1968, arts. 1–86, 171–175 e 239–323',['tjAdministrativo','tjEstatutoProcesso']],
    ['Direito','Improbidade administrativa · Lei 8.429/1992',['tjAdministrativo']],
    ['Direito','Resoluções TJSP 850/2021 (teletrabalho) e 963/2025 (eproc)',['tjTrabalhoDigital','tjCorregedoria']],
    ['Direito','Plano de Cargos e Carreiras · LC 1.111/2010 e Regimento Interno',['tjCarreiraRegimento','tjCorregedoria']],
    ['Direito','Normas Judiciais · Tomo I, Capítulo II, Seção I, Subseções I e II',['tjCorrecao','tjCorregedoria']],
    ['Direito','Normas Judiciais · Tomo I, Capítulo III, Seções I, II, V, VI, VII, VIII (Subseções I–III) e IX–XIX',['tjOficioAtos','tjFluxoCartorio']],
    ['Direito','Normas Judiciais · Tomo I, Capítulo XI, Seções I–VII',['tjEletronico','tjFluxoCartorio','tjTrabalhoDigital']],
    ['Atualidades','Fatos políticos, econômicos, sociais e culturais desde o primeiro semestre de 2026',['tjAtualidades','atualidadesPanorama2026']],
    ['Atualidades','Lei Brasileira de Inclusão · Lei 13.146/2015, arts. 1–13 e 34–38',['tjLbiTrabalho','tjAtualidades']],
    ['Matemática','Números reais, MMC, MDC, razão, proporção, porcentagem e regra de três simples e composta',['tjMatematica','tjMatematicaEquacoes']],
    ['Matemática','Médias simples e ponderada, juros simples, equações de primeiro e segundo grau e sistemas lineares',['tjMatematicaEquacoes','tjMatematica']],
    ['Matemática','Tabelas, gráficos, medidas, perímetro, área, volume, ângulos, Pitágoras e situações-problema',['tjMatematica','tjMatematicaEquacoes']],
    ['Informática','Windows 10 ou superior, Word e Excel: arquivos, edição, funções, macros, tabelas, dados e impressão',['tjInformatica','tjFerramentas','planilhas']],
    ['Informática','Internet, e-mail, Teams, SharePoint, OneNote e OneDrive: navegação, colaboração, reuniões e gravação',['tjFerramentas','tjInformatica']],
    ['Raciocínio Lógico','Estruturas lógicas, argumentação, diagramas, relações e sequências',['logica','tjDeducoes']],
    ['Redação','Texto dissertativo-argumentativo: tese, coerência, coesão e norma-padrão',['tese']],
  ],
} satisfies Record<string, ProgramRow[]>

export const programLine = ([subject, topic]: ProgramRow) => subject + ' | ' + topic

export function mappedProgram(subtitle: string, rows: ProgramRow[]) {
  return {
    subtitle,
    preset: [...new Set(rows.flatMap(([, , chapters]) => chapters))],
    topics: rows.map(programLine).join('\n'),
    programRows: rows,
  }
}

const chaptersByLine = new Map(Object.values(contestProgramRows).flat().map(row => [programLine(row), row[2]]))

export const officialTopicChapters = (line: string) => chaptersByLine.get(line)
