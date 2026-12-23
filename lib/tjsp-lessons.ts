import type { Lesson } from './visual-lessons'

export const tjspLegislation = {
  penal: ['Código Penal','https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
  cpp: ['Código de Processo Penal','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
  cpc: ['Código de Processo Civil','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105compilada.htm'],
  juizados: ['Lei dos Juizados Especiais','https://www.planalto.gov.br/ccivil_03/leis/l9099.htm'],
  fazenda: ['Juizados da Fazenda Pública','https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm'],
  constituicao: ['Constituição Federal','https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm'],
  estatuto: ['Estatuto dos Funcionários Públicos Civis de SP','https://www.al.sp.gov.br/repositorio/legislacao/lei/1968/lei-10261-28.10.1968.html'],
  improbidade: ['Lei de Improbidade Administrativa','https://www.planalto.gov.br/ccivil_03/leis/l8429.htm'],
  teletrabalho: ['Resolução TJSP 850/2021','https://esaj.tjsp.jus.br/gcn-frontend-vue/legislacao/find/196070'],
  eproc: ['Resolução TJSP 963/2025','https://esaj.tjsp.jus.br/gcn-frontend-vue/legislacao/find/229313'],
  carreira: ['Plano de Cargos e Carreiras · LC 1.111/2010','https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2010/lei.complementar-1111-25.05.2010.html'],
  regimento: ['Regimento Interno do TJSP','https://www.tjsp.jus.br/Download/Portal/Biblioteca/Biblioteca/Legislacao/RegimentoInternoTJSP.pdf'],
  corregedoria: ['Corregedoria · Tomo I das Normas Judiciais','https://www.tjsp.jus.br/Corregedoria/Comunicados/NSCGJTomoICompilada'],
  inclusao: ['Lei Brasileira de Inclusão','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm'],
} satisfies Record<string,[string,string]>

type LessonData = {
  subject: string
  title: string
  focus: string
  intro: string
  branches: Lesson['branches']
  exercise: Lesson['exercise']
  source?: Lesson['source']
}

function lesson(data: LessonData): Lesson {
  return { ...data, tip: 'Leia o trecho de referência, explique a regra com um exemplo e faça o exercício sem consultar a resposta.' }
}

export const tjspLessons = {
  tjPrazosCiveis: lesson({
    subject:'Direito', title:'Prazos no processo civil', focus:'CPC · arts. 218 a 232',
    intro:'Para prazos processuais em dias, conte os dias úteis. Identifique o início, exclua esse dia e inclua o vencimento.',
    branches:[
      ['Prazo da parte',['Cinco dias','Art. 218'],'Na falta de prazo legal e de prazo fixado pelo juiz, a parte tem cinco dias para praticar o ato. Um ato praticado antes do início do prazo é tempestivo.'],
      ['Contagem',['Dias úteis','Arts. 219 e 224'],'A regra de dias úteis vale para prazos processuais fixados em dias. Como regra de contagem, exclua o dia do começo e inclua o dia do vencimento.'],
      ['Dia do começo',['Citação','Intimação','Art. 231'],'O dia do começo varia conforme a forma de comunicação. Confira o fato indicado no art. 231 antes de aplicar a regra de contagem do art. 224.'],
      ['Suspensão',['20 de dezembro a 20 de janeiro','Art. 220'],'O prazo processual fica suspenso nesse intervalo, inclusive nas duas datas. Nesse período, o CPC estabelece que não se realizam audiências nem sessões de julgamento.'],
      ['Prazo em dobro',['Litisconsortes','Autos eletrônicos','Art. 229'],'O benefício para litisconsortes com advogados de escritórios distintos tem condições próprias. O art. 229 exclui sua aplicação aos autos eletrônicos. Confira separadamente as regras institucionais dos arts. 180, 183 e 186.'],
      ['Exemplo curto',['Sexta-feira','Calendário'],'Se a sexta-feira é o dia do começo e o prazo é de cinco dias úteis, conte de segunda a sexta da semana seguinte, desde que sejam dias úteis e não haja suspensão.'],
    ],
    exercise:['Em autos eletrônicos, o art. 229 dá prazo em dobro a litisconsortes representados por advogados de escritórios distintos?', 'Não. O § 2º do art. 229 exclui esse benefício nos processos em autos eletrônicos.'],
    source:tjspLegislation.cpc,
  }),
  tjRecursosCiveis: lesson({
    subject:'Direito', title:'Recursos e impugnações cíveis', focus:'CPC · arts. 994 a 1.026',
    intro:'Comece pela espécie de decisão. Em seguida verifique a finalidade do recurso, o prazo e os efeitos.',
    branches:[
      ['Mapa dos recursos',['Art. 994','Tipos'],'Leia o rol do art. 994 para identificar recursos como apelação, agravos e embargos de declaração. A existência de um recurso na lista não significa que ele caiba em qualquer hipótese.'],
      ['Apelação',['Sentença','Devolução'],'A apelação é o recurso ordinariamente cabível contra sentença. Confira a extensão devolvida ao tribunal e as hipóteses legais que excepcionam o efeito suspensivo.'],
      ['Agravo de instrumento',['Interlocutória','Art. 1.015'],'Confira as hipóteses do art. 1.015 e seu parágrafo único. Questões da fase de conhecimento não agraváveis de imediato podem ser retomadas na apelação ou nas contrarrazões conforme o CPC.'],
      ['Agravo interno',['Relator','Colegiado'],'O agravo interno leva ao colegiado a impugnação contra decisão do relator. Leia a exigência de impugnação específica dos fundamentos.'],
      ['Embargos',['Omissão','Contradição','Obscuridade'],'Embargos de declaração visam integrar ou esclarecer a decisão e podem corrigir erro material. No CPC, o prazo é de cinco dias e a oposição interrompe o prazo para interposição de recurso.'],
      ['Checklist',['Prazo','Efeito','Preparo'],'Organize uma ficha para cada meio de impugnação com ato recorrido, órgão julgador, prazo, efeitos e preparo. Confira as exceções no dispositivo ao resolver um caso.'],
    ],
    exercise:['Que recurso do CPC cabe para suprir uma omissão em decisão judicial?','Embargos de declaração. A omissão é hipótese prevista no art. 1.022 do CPC.'],
    source:tjspLegislation.cpc,
  }),
  tjRitosPenais: lesson({
    subject:'Direito', title:'Ritos, sentença e recursos penais', focus:'CPP · procedimento e recursos do Anexo VIII',
    intro:'Separe os atos que iniciam o procedimento, os atos de instrução e os meios de impugnação.',
    branches:[
      ['Resposta à acusação',['Citação','Defesa'],'No procedimento comum, distinga rejeição da acusação, recebimento e citação para resposta escrita. Revise os arts. 395 a 397 e as hipóteses de absolvição sumária.'],
      ['Instrução',['Audiência','Interrogatório'],'No rito ordinário, estude a ordem dos atos do art. 400. Separe produção de prova, interrogatório e alegações finais, e compare com o procedimento sumário.'],
      ['Júri',['Pronúncia','Mérito'],'A pronúncia é decisão da primeira fase que admite a acusação para julgamento pelo Júri nos termos legais. Compare-a com impronúncia, absolvição sumária e desclassificação.'],
      ['Recurso em sentido estrito',['Art. 581','Hipóteses'],'Localize no rol do CPP as decisões recorríveis, entre elas a pronúncia. Confirme prazo e processamento no texto legal para a hipótese concreta.'],
      ['Apelação',['Sentença','Júri'],'Estude as hipóteses do art. 593. Nos recursos contra decisões do Júri, identifique o fundamento trazido no inciso III e o resultado que o tribunal pode determinar.'],
      ['Revisão criminal',['Condenação','Art. 621'],'Revise as hipóteses de revisão de processos findos, como descoberta posterior de novas provas de inocência. Mantenha a revisão distinta dos recursos ordinários.'],
    ],
    exercise:['Qual recurso é indicado pelo art. 581 do CPP contra a decisão de pronúncia?','Recurso em sentido estrito, conforme o inciso IV.'],
    source:tjspLegislation.cpp,
  }),
  tjFluxoCartorio: lesson({
    subject:'Direito', title:'Rotina judicial e Normas da Corregedoria', focus:'Tomo I · capítulos II, III e XI',
    intro:'Estude o texto compilado para ligar a norma à tarefa do ofício judicial e ao responsável por cada registro.',
    branches:[
      ['Função correcional',['Fiscalização','Responsável'],'Separe fiscalização da unidade, correção de falhas e registro das providências. Consulte o Capítulo II e anote quem exerce a função e a forma de documentar a atividade.'],
      ['Ofícios de Justiça',['Atendimento','Registros'],'Use o Capítulo III para relacionar tarefas da unidade a livros, controles e registros. Questões de prova podem trocar o responsável ou o documento exigido.'],
      ['Atos no processo',['Juntada','Conclusão','Certidão'],'Associe cada ato a seu efeito no fluxo. A certidão documenta um fato, a juntada integra documento aos autos e a conclusão disponibiliza o processo para apreciação judicial.'],
      ['Controle da unidade',['Prazos','Rastreabilidade'],'Distinga receber, registrar, cumprir e certificar uma providência. No treino, associe cada etapa ao registro que permite comprovar sua execução.'],
      ['Autos eletrônicos',['Capítulo XI','Consulta'],'Releia no capítulo de processo eletrônico os assuntos do edital e compare o registro eletrônico ao ato praticado no processo. Confira autenticidade, acesso e registro de eventos.'],
      ['Consulta por caso',['Norma','Artigo','Exceção'],'Faça fichas com procedimento, responsável, condição e exceção. Use o índice oficial compilado para conferir a redação vigente dos capítulos exigidos.'],
    ],
    exercise:['Qual ato documenta nos autos um fato constatado pela unidade judicial?','A certidão. Ela registra a ocorrência ou o cumprimento do ato nos autos.'],
    source:tjspLegislation.corregedoria,
  }),
  tjTrabalhoDigital: lesson({
    subject:'Direito', title:'Teletrabalho e governança do eproc', focus:'Resoluções TJSP 850/2021 e 963/2025',
    intro:'Use as duas resoluções para distinguir regras de trabalho da unidade e regras do sistema de processo judicial.',
    branches:[
      ['Teletrabalho',['850/2021','Atividades'],'Leia a definição, os requisitos para adesão e as hipóteses de cessação. Separe o conceito do regime de autorização e das tarefas atribuídas ao servidor.'],
      ['Plano de trabalho',['Metas','Acompanhamento'],'Compare deveres do gestor e do participante. Associe metas, acompanhamento de resultados e disponibilidade funcional às condições definidas na resolução.'],
      ['Serviço presencial',['Atendimento','Continuidade'],'Confira os limites por unidade e as hipóteses excepcionais na versão consolidada. A organização do teletrabalho deve preservar o atendimento e as atividades que exigem presença.'],
      ['eproc',['963/2025','Governança'],'Identifique a norma específica para governança e utilização do eproc. Estude como a aderência à versão nacional orienta a manutenção do módulo base.'],
      ['Tramitação',['Perfis','Registro de eventos'],'Compare procedimentos de consulta, registro e encaminhamento em meio eletrônico. Diferencie acesso ao conteúdo do processo de permissão para movimentá-lo.'],
      ['Fontes',['Normas','Vigência'],'Ao revisar uma regra, localize a resolução, o artigo e suas alterações. Distinga a norma interna de uma instrução operacional que descreve telas.'],
    ],
    exercise:['Qual resolução disciplina a governança e a utilização do eproc no TJSP?','A Resolução 963/2025. A Resolução 850/2021 trata do teletrabalho.'],
    source:tjspLegislation.eproc,
  }),
  tjGramatica: lesson({
    subject:'Português', title:'Gramática e vocabulário em contexto', focus:'Anexo VIII · Bloco I',
    intro:'Use frases completas para testar sentido, concordância e regência. A reescrita precisa preservar a mensagem e a correção.',
    branches:[
      ['Classe e função',['Verbo','Pronome','Advérbio'],'Identifique a classe pelo papel no trecho. Em “o aviso saiu cedo”, cedo expressa tempo e modifica o verbo. Em “o aviso foi claro”, claro caracteriza aviso.'],
      ['Vocabulário',['Contexto','Sinônimos','Sentido figurado'],'Troque o termo por um equivalente na frase inteira. “Abrir um precedente” é figurado. “Abrir uma pasta” pode ser literal ou designar uma ação da interface.'],
      ['Concordância',['Sujeito','Predicativo','Impersonalidade'],'“As guias seguem anexas” tem concordância nominal. “Havia dois pedidos” usa o verbo haver impessoal. “Existiam dois pedidos” tem sujeito plural.'],
      ['Regência e crase',['Preposição','Artigo','Teste masculino'],'“Referiu-se à norma” reúne preposição e artigo. O teste “referiu-se ao regulamento” evidencia a preposição. Em “a partir”, não se usa crase.'],
      ['Colocação',['Próclise','Negação','Pronome relativo'],'Em “ninguém se atrasou”, a palavra negativa atrai o pronome. Em “o prazo que se encerra hoje”, o relativo também favorece a próclise.'],
      ['Pontuação',['Vocativo','Aposto','Restrição'],'“Ana, revise a guia” isola o vocativo. Em “os documentos que foram assinados”, a relativa sem vírgulas restringe o conjunto. Evite separar sujeito e verbo.'],
    ],
    exercise:['Em “referiu-se à certidão”, por que se usa o acento grave?', 'Porque a preposição a de “referir-se a” se une ao artigo feminino de “a certidão”.'],
  }),
  tjPenal: lesson({
    subject:'Direito', title:'Fé pública e crimes contra a Administração', focus:'Código Penal · recorte integral do edital',
    intro:'Leia os artigos pelo núcleo da conduta, pelo sujeito ativo e pelo elemento subjetivo. Não misture crimes de nome semelhante.',
    branches:[
      ['Fé pública',['Arts. 293 a 305','Documento','Verdade'],'Compare falsificação material, falsidade ideológica, uso e supressão. O art. 299 trata de falsidade no conteúdo. O art. 304 trata do uso de papéis falsificados ou alterados nos dispositivos indicados.'],
      ['Identidade e certames',['Arts. 307 e 308','Art. 311-A','Sigilo'],'Separe atribuir-se falsa identidade de usar documento de identidade alheio. Na fraude em certame, confira o alcance da proteção ao conteúdo sigiloso.'],
      ['Agente público',['Arts. 312 a 317','Peculato','Concussão'],'No peculato, procure posse em razão do cargo e apropriação ou desvio. Compare exigir vantagem, núcleo da concussão, com solicitar, receber ou aceitar promessa na corrupção passiva.'],
      ['Dever funcional',['Arts. 319 a 327','Prevaricação','Sigilo'],'Separe a motivação pessoal da prevaricação do favorecimento de subordinado na condescendência criminosa. Confira a equiparação de funcionário público no art. 327.'],
      ['Particular',['Arts. 328 a 333','336 e 337','Corrupção ativa'],'Distinga usurpação, resistência, desobediência, desacato e tráfico de influência. Na corrupção ativa, procure oferecer ou prometer vantagem para interferir no ato de ofício.'],
      ['Administração da Justiça',['Arts. 339 a 347','357 e 359','Elementos do tipo'],'Compare imputação a pessoa sabidamente inocente, comunicação de ocorrência inexistente, falso testemunho, coação e fraude processual. Leia separadamente exploração de prestígio e desobediência a decisão sobre perda ou suspensão de direito.'],
    ],
    exercise:['Qual palavra distingue a concussão de uma mera solicitação de vantagem?', 'Exigir. A concussão está no art. 316. Solicitar é uma das condutas do art. 317.'],
    source:tjspLegislation.penal,
  }),
  tjProcessualPenal: lesson({
    subject:'Direito', title:'Processo penal do recebimento da acusação aos recursos', focus:'CPP e Lei 9.099 no Anexo VIII',
    intro:'Organize os artigos pelo fluxo processual. Os artigos de inquérito dos primeiros capítulos do CPP não fazem parte deste recorte.',
    branches:[
      ['Sujeitos processuais',['Arts. 251–258','261–267','274'],'Juiz, Ministério Público, acusado, defensor e auxiliares têm regras próprias. O art. 261 exige defensor até para acusado ausente. Separe impedimento de suspeição.'],
      ['Comunicação',['Arts. 351–372','Citação','Intimação'],'Citação chama o acusado ao processo. Intimação comunica atos processuais. Leia os modos de citação previstos, as hipóteses de hora certa e edital e seus efeitos.'],
      ['Procedimento comum',['Arts. 394–405','Resposta','Audiência'],'Depois da citação, a resposta escrita tem prazo de dez dias no art. 396. Distinga a absolvição sumária das fases seguintes de instrução e julgamento.'],
      ['Júri',['Arts. 406–497','Pronúncia','Plenário'],'Pronúncia pressupõe prova da materialidade e indícios suficientes de autoria ou participação. Compare pronúncia, impronúncia, absolvição sumária e desclassificação.'],
      ['Procedimentos especiais',['Arts. 531–538','541–548','Lei 9.099'],'Leia a sequência do procedimento sumário e o procedimento para restauração de autos. Nos Juizados, compare composição dos danos, transação penal e suspensão condicional do processo.'],
      ['Recursos',['Arts. 574–667','Apelação','Habeas corpus'],'Identifique decisão, meio de impugnação e prazo. Compare apelação e recurso em sentido estrito. Estude revisão criminal e habeas corpus em suas hipóteses próprias.'],
    ],
    exercise:['O juiz pode julgar acusado ausente sem defensor?', 'Não. O art. 261 do CPP exige defesa técnica, ainda que o acusado esteja ausente.'],
    source:tjspLegislation.cpp,
  }),
  tjProcessualCivil: lesson({
    subject:'Direito', title:'Atos, tutela e procedimento civil', focus:'CPC · artigos do edital',
    intro:'Ordene o estudo da entrada da petição ao cumprimento da sentença. Compare prazo, efeito e destinatário de cada ato.',
    branches:[
      ['Juiz e auxiliares',['Arts. 144–155','Impedimento','Suspeição'],'Compare impedimento e suspeição e leia as hipóteses. Separe funções e deveres de escrivão, chefe de secretaria e oficial de justiça.'],
      ['Atos e comunicações',['Arts. 188–275','Prazos','Citação'],'Ato processual em dias segue dias úteis quando se trata de prazo processual. Estude atos eletrônicos, termo inicial, suspensão, cartas, citação, intimação e nulidades.'],
      ['Tutela provisória',['Arts. 294–311','Urgência','Evidência'],'Urgência exige probabilidade do direito e perigo de dano ou risco ao resultado útil. A tutela da evidência tem hipóteses próprias. Diferencie natureza cautelar e antecipada.'],
      ['Conhecimento',['Arts. 318–512','Petição inicial','Sentença'],'Leia requisitos da inicial, emenda, conciliação, contestação, reconvenção, provas, julgamento e coisa julgada. Distinguir extinção com e sem exame do mérito evita erros de consequência.'],
      ['Cumprimento',['Arts. 513–538','Pagamento','Obrigação de fazer'],'Separe execução provisória e definitiva e os regimes de quantia, alimentos, Fazenda Pública e entrega de coisa. Identifique intimação e prazos em cada hipótese.'],
      ['Recursos',['Arts. 994–1.026','Apelação','Embargos de declaração'],'Leia cabimento, legitimidade, prazo e efeitos. A omissão pode ser enfrentada com embargos de declaração, normalmente no prazo de cinco dias.'],
    ],
    exercise:['Quais são os requisitos da tutela de urgência no art. 300 do CPC?', 'Probabilidade do direito e perigo de dano ou risco ao resultado útil do processo.'],
    source:tjspLegislation.cpc,
  }),
  tjJuizados: lesson({
    subject:'Direito', title:'Juizados cíveis, criminais e da Fazenda Pública', focus:'Lei 9.099/1995 e Lei 12.153/2009',
    intro:'Antes de avaliar a competência, identifique a natureza da matéria, as partes e o valor envolvido.',
    branches:[
      ['Cível',['Arts. 3º–19','Valor','Exclusões'],'A Lei 9.099 prevê causas de menor complexidade, entre elas o critério de até quarenta salários mínimos. Confira exclusões e legitimidade das partes.'],
      ['Advogado',['20 salários mínimos','Comparecimento','Recurso'],'Até vinte salários mínimos, a assistência por advogado é facultativa na primeira instância. Acima desse limite, é obrigatória. Na fase recursal, vale regra própria.'],
      ['Atos',['Comunicações','Citação','Intimação'],'Revise as formas de citação e intimação nos Juizados, com atenção à vedação de citação por edital no regime cível da Lei 9.099.'],
      ['Criminal',['Arts. 60–83','Dois anos','Conciliação'],'As infrações de menor potencial abrangem contravenções e crimes com pena máxima de até dois anos, cumulada ou não com multa. Examine audiência preliminar e procedimento.'],
      ['Institutos penais',['Arts. 88–89','Representação','Suspensão'],'Lesões leves e culposas dependem de representação nas condições do art. 88. Distinga suspensão condicional do processo de transação penal e composição civil.'],
      ['Fazenda Pública',['Lei 12.153','60 salários mínimos','Exclusões'],'O teto é de sessenta salários mínimos. Confira partes admitidas, causas excluídas, tutela, representação e pagamento por requisição ou precatório.'],
    ],
    exercise:['Qual o teto em valor para o Juizado Especial da Fazenda Pública, ressalvadas as exclusões legais?', 'Sessenta salários mínimos, conforme o art. 2º da Lei 12.153/2009.'],
    source:tjspLegislation.juizados,
  }),
  tjConstitucional: lesson({
    subject:'Direito', title:'Direitos fundamentais e estrutura constitucional', focus:'Constituição · Títulos II e III e art. 92',
    intro:'Compare o direito protegido com a garantia usada para defendê-lo. Leia os limites e exceções no texto constitucional.',
    branches:[
      ['Direitos individuais',['Art. 5º','Igualdade','Liberdades'],'Revise liberdade de expressão, reunião, associação e inviolabilidades. Compare garantias processuais, devido processo, contraditório e ampla defesa.'],
      ['Remédios',['Habeas corpus','Habeas data','Mandados'],'Relacione habeas corpus à locomoção e habeas data ao conhecimento ou retificação de dados nas hipóteses constitucionais. Compare mandado de segurança e mandado de injunção.'],
      ['Direitos sociais',['Arts. 6º–11','Trabalho','Participação'],'Leia o rol do art. 6º e as regras sociais e trabalhistas dos arts. 7º a 11. Separe lista de direitos de mecanismos de exercício.'],
      ['Nacionalidade',['Arts. 12–13','Natos','Naturalizados'],'Compare aquisição originária e naturalização e identifique os cargos privativos de brasileiros natos. Use o texto consolidado para perda e reaquisição.'],
      ['Administração e servidores',['Arts. 37–41','Concurso','Estabilidade'],'Revise princípios, ingresso, acumulação, responsabilidades, remuneração e regime constitucional dos servidores. A investidura em cargo efetivo exige aprovação em concurso, conforme art. 37, II.'],
      ['Poder Judiciário',['Art. 92','CNJ','Órgãos'],'Estude a lista dos órgãos do Poder Judiciário, incluindo o CNJ. Não confunda Tribunais de Contas ou Ministério Público com órgãos do art. 92.'],
    ],
    exercise:['Qual garantia constitucional protege a liberdade de locomoção?', 'Habeas corpus, nos termos do art. 5º, LXVIII.'],
    source:tjspLegislation.constituicao,
  }),
  tjAdministrativo: lesson({
    subject:'Direito', title:'Estatuto paulista e improbidade', focus:'Lei 10.261/1968 e Lei 8.429/1992',
    intro:'Separe o regime funcional estadual das sanções da Lei de Improbidade. Leia as hipóteses e os procedimentos no texto consolidado.',
    branches:[
      ['Provimento',['Arts. 1º–86','Nomeação','Exercício'],'Estude classificação, provimento, vacância e etapas do ingresso. Nomeação, posse e exercício são acontecimentos distintos, com requisitos próprios.'],
      ['Acumulação',['Arts. 171–175','Compatibilidade','Regime constitucional'],'Leia a vedação estatutária à acumulação remunerada e confronte as exceções do art. 37, XVI, da Constituição vigente. A compatibilidade de horários é um ponto de conferência distinto da hipótese que permite a acumulação.'],
      ['Deveres e proibições',['Arts. 239–250','Conduta','Responsabilidade'],'Compare dever funcional com proibição e responsabilidade. Uma mesma conduta pode ter consequências em esferas diferentes conforme a hipótese legal.'],
      ['Penalidades e apuração',['Arts. 251–323','Sanções','Procedimento'],'Relacione penalidades às condutas, competências e prazos de apuração. Compare sindicância e processo administrativo disciplinar. Revise impedimentos e garantias da defesa.'],
      ['Tipos de improbidade',['Arts. 9º–11 da LIA','Dolo','Tipicidade'],'Compare enriquecimento ilícito, lesão ao erário e atos tipificados contra princípios. O texto atual exige conduta dolosa. Ilegalidade isolada não basta para caracterizar improbidade.'],
      ['Sanções e processo',['Art. 12 da LIA','Ação','Prescrição'],'Estude sanções por espécie de ato, procedimento, acordo de não persecução civil e prescrição. Distinguir sanção judicial de penalidade disciplinar é indispensável.'],
    ],
    exercise:['Qual elemento subjetivo é exigido para os atos de improbidade tipificados?', 'Dolo, conforme o art. 1º da Lei 8.429/1992 em sua redação atual.'],
    source:tjspLegislation.estatuto,
  }),
  tjCorregedoria: lesson({
    subject:'Direito', title:'Normas da Corregedoria e legislação interna do TJSP', focus:'Tomo I, resoluções, carreira e regimento',
    intro:'Estude o texto vigente dos recortes do Anexo VIII. Para cada rotina, registre o responsável, o sistema ou livro utilizado e o que deve ficar documentado.',
    branches:[
      ['Função correcional',['Cap. II, Seção I','Inspeção','Apuração'],'Compare correição ordinária, extraordinária e visita correcional. A subseção II trata de apurações preliminares, sindicâncias e processos administrativos. Não confunda fiscalização de rotina com apuração de possível irregularidade.'],
      ['Ofícios de Justiça',['Cap. III, Seções I, II, V–VII','Sistema oficial','Escrituração'],'Separe atribuições do ofício, segurança e cadastro no sistema, livros e classificadores obrigatórios e regras de escrituração. Ao revisar, distinga onde a informação deve ser lançada de quem tem responsabilidade pelo lançamento.'],
      ['Ordem dos serviços',['Cap. III, Seção VIII, I–III','Autuação','Juntada e movimentação'],'Autuação diz respeito à formação e identificação dos autos. Juntada incorpora a petição ou documento. Movimentação registra a mudança de situação ou localização processual. Compare os procedimentos de cada subseção.'],
      ['Expedientes e arquivo',['Cap. III, Seções IX–XIX','Certidões, mandados e cartas','Audiências e arquivo'],'Estude papéis em andamento ou findos, certidões, mandados, ofícios, comunicações, cartas, intimações e audiências. Diferencie consulta, carga, desentranhamento, arquivamento, rearquivamento e desarquivamento.'],
      ['Processo eletrônico',['Cap. XI, Seções I–VII','Protocolo e tramitação','Precatórios e RPV'],'Siga a sequência: sistema, peticionamento e indisponibilidade, distribuição, petições intermediárias, consulta, tramitação e requisições. Protocolo de petição intermediária e distribuição inicial são momentos diferentes.'],
      ['Legislação interna',['850/2021 e 963/2025','LC 1.111/2010','Regimento'],'A Resolução 850 trata do teletrabalho. A 963 disciplina a governança do eproc. A LC 1.111 é a fonte do plano de cargos e carreiras. Use o Regimento para estudar órgãos, competências e funcionamento do Tribunal.'],
    ],
    exercise:['Quais capítulos do Tomo I aparecem no recorte do edital?', 'Capítulos II, III e XI, limitados às seções e subseções enumeradas no Anexo VIII.'],
    source:tjspLegislation.corregedoria,
  }),
  tjMatematica: lesson({
    subject:'Matemática', title:'Números, juros, equações e medidas', focus:'Matemática · quatro questões no edital',
    intro:'Traduza cada problema para grandezas comparáveis. Confira a unidade e a plausibilidade antes de marcar.',
    branches:[
      ['Números e divisibilidade',['Reais','MMC','MDC'],'MMC resolve coincidências periódicas. MDC ajuda a dividir em grupos máximos iguais. Em uma expressão com frações e decimais, faça as conversões antes de operar.'],
      ['Proporcionalidade',['Razão','Regra de três','Porcentagem'],'Identifique se a relação é direta ou inversa. Na regra composta, faça isso para cada grandeza. Use 1 + taxa em aumentos e 1 − taxa em descontos.'],
      ['Médias e juros',['Ponderação','Capital','Juros simples'],'A média ponderada é a soma dos produtos dividida pela soma dos pesos. Em juros simples use J = C × i × t, alinhando a unidade da taxa com o tempo.'],
      ['Modelagem algébrica',['1º grau','2º grau','Sistemas'],'Transforme condições em equações. Em um sistema, elimine uma incógnita. Para uma equação quadrática, verifique quais raízes atendem ao contexto do problema.'],
      ['Tabelas e gráficos',['Unidade','Escala','Variação'],'Leia eixos, período e unidade. Para variação percentual use o valor inicial como base. Verifique se o enunciado pede diferença absoluta, razão ou percentual.'],
      ['Medidas e geometria',['Área','Volume','Pitágoras'],'Converta medidas antes de calcular. Em ampliação, área varia com o quadrado da escala linear. Distinguir perímetro, área, volume e tipos de ângulo evita trocar unidades.'],
    ],
    exercise:['Quanto rende R$ 1.200 em cinco meses a juros simples de 2% ao mês?', 'R$ 120, pois 1.200 × 0,02 × 5 = 120.'],
  }),
  tjInformatica: lesson({
    subject:'Informática', title:'Windows, Microsoft 365 e trabalho colaborativo', focus:'Informática · nove questões no edital',
    intro:'Reproduza cada ação em um arquivo de teste. Os nomes de menus variam com idioma, versão e plataforma.',
    branches:[
      ['Windows',['Atalho','Pastas','Área de transferência'],'Um atalho referencia o destino. Copiar preserva o original. Recortar e colar geralmente move o arquivo. Pratique navegação, seleção, pesquisas e organização de pastas.'],
      ['Word',['Estilos','Quebras','Sumário'],'Use estilos para títulos, quebras para paginar e seções para mudar cabeçalhos. Teste tabelas, listas, colunas, campos, legendas, índices, objetos e impressão.'],
      ['Excel',['Referência','Fórmulas','Gráficos'],'Use A1 para referência relativa e $A$1 para absoluta. Pratique SOMA, MÉDIA, classificação, filtros, gráficos, dados externos, impressão e o conceito de macro.'],
      ['E-mail',['Para','Cc e Cco','Anexos'],'Cco esconde endereços dos outros destinatários. Verifique destinatários, formato e tamanho do anexo. Diferencie responder, responder a todos e encaminhar.'],
      ['Internet',['URL','Links','Navegação'],'Uma URL identifica um recurso. Separe esquema, domínio, caminho, parâmetros e fragmento. Pratique pesquisa e impressão de uma página.'],
      ['Teams e OneDrive',['Chats','Reuniões','Permissões'],'Use o Teams para colaboração e agendamento. Entenda quando um arquivo fica no OneDrive ou num espaço colaborativo e verifique se o link permite edição ou visualização.'],
    ],
    exercise:['O que acontece com $A$1 se a fórmula for copiada?', 'As coordenadas da coluna A e da linha 1 permanecem fixas.'],
    source:['Ajuda do Microsoft 365','https://support.microsoft.com/pt-br/microsoft-365'],
  }),
  tjAtualidades: lesson({
    subject:'Atualidades', title:'Atualidades 2026 e direitos da pessoa com deficiência', focus:'Notícias desde o primeiro semestre de 2026 e Lei 13.146',
    intro:'Use uma fonte primária e uma notícia de referência para cada evento. Registre data, país ou região, contexto e impacto.',
    branches:[
      ['Política',['Data','Instituição','Impacto'],'Registre decisões, suas instituições e quando produziram efeito. Diferencie projeto, anúncio, ato publicado e resultado.'],
      ['Economia',['Indicador','Período','Instituição'],'Para inflação, emprego ou crescimento, guarde mês ou trimestre e a instituição responsável. Não confunda variação percentual com pontos percentuais.'],
      ['Cultura e sociedade',['Ocorrência','Local','Tema'],'A Copa masculina de 2026 reuniu sedes no Canadá, no México e nos Estados Unidos. Use eventos datados para praticar identificação de local, participantes e contexto.'],
      ['Internacional',['ONU','Temas','Fontes'],'A ONU designou 2026 como Ano Internacional da Mulher Agricultora. Confira o ato e contextualize a participação de mulheres nos sistemas agroalimentares.'],
      ['Lei Brasileira de Inclusão',['Arts. 1º–13','Direitos','Acessibilidade'],'Estude definição, não discriminação, prioridade, direito à vida e à habilitação ou reabilitação. Compare a extensão de prioridades a acompanhantes e as exceções legais.'],
      ['Direito ao trabalho',['Arts. 34–38','Igualdade','Ambiente inclusivo'],'Leia a garantia de livre escolha e condições justas, acessibilidade no trabalho, habilitação profissional e inclusão. O processo seletivo também está protegido contra discriminação.'],
    ],
    exercise:['O direito a trabalho acessível e inclusivo exclui a seleção e a contratação?', 'Não. O art. 34 da Lei Brasileira de Inclusão protege também etapas como recrutamento, seleção e contratação.'],
    source:tjspLegislation.inclusao,
  }),
} satisfies Record<string, Lesson>
