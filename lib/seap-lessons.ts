import { linkedLessons } from './linked-lessons'
import { seapObjective } from './seap-simulation'

export const seapNotice = 'https://cdn.cebraspe.org.br/concursos/seap_pe_26/arquivos/2327822CE642EE75B289D1FEF1BD0A9FCD699F971AC65A85CA07D3786DCF7AC4.pdf'
const notice: [string,string] = ['Cebraspe · Edital 1/2026, item 20',seapNotice+'#page=70']
const constitution: [string,string] = ['Constituição Federal','https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm']
const criminal: [string,string] = ['Código Penal','https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm']
const process: [string,string] = ['Código de Processo Penal','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm']
const lep: [string,string] = ['Lei de Execução Penal','https://www.planalto.gov.br/ccivil_03/leis/l7210compilado.htm']

export const seapLessons = linkedLessons(seapObjective, {
  pePortugues: {
    subject:'Português', title:'Gramática, coesão e reescrita', focus:'Língua Portuguesa · SEAP-PE', source:notice,
    intro:'Compare as versões da frase para ver o que muda no sentido e o que continua gramaticalmente correto.',
    sections:[
      ['Tipos e gêneros','Reconheça a finalidade do gênero e o modo de organizar o texto. Um relatório pode descrever um fato e também explicar suas causas.'],
      ['Grafia e acentos','Proparoxítonas são acentuadas. Nas paroxítonas e oxítonas, verifique a terminação. Compare “pôde”, no passado, com “pode”, no presente.'],
      ['Coesão','Pronomes e expressões nominais retomam referentes. Em reescrita, confira a concordância do pronome e se o leitor identifica claramente o termo retomado.'],
      ['Tempos e orações','Distinga coordenação de subordinação pelo vínculo sintático. Em hipóteses passadas não realizadas, compare “se tivesse” e “teria”.'],
      ['Regência e pontuação','Use o teste do masculino para verificar a crase. Na colocação pronominal, palavras negativas atraem o pronome. Evite separar sujeito e verbo por vírgula.'],
      ['Sentido na reescrita','Substituir “apesar de” por “porque” troca concessão por causa. Examine também foco, negação, escopo e correlação temporal antes de marcar equivalência.'],
    ],
  },
  peEtica: {
    subject:'Ética',title:'Ética no Executivo de Pernambuco',focus:'Decreto 46.852/2018',intro:'Aplique deveres éticos a decisões do cotidiano da administração.',
    source:['SCGE-PE · Código de Ética','https://www.scge.pe.gov.br/wp-content/uploads/2021/02/Decreto-do-Executivo-n%C2%B0-46.852-2018.pdf'],
    sections:[
      ['Ética e moral','A moral reúne valores e práticas de um grupo. A reflexão ética permite avaliar decisões à luz de princípios e de seus efeitos sobre outras pessoas.'],
      ['Cidadania','Participação e controle social dependem de acesso à informação e atendimento respeitoso. Trate demandas equivalentes com o mesmo critério.'],
      ['Abrangência','O código alcança agentes da administração direta e indireta nos termos de sua definição, que inclui vínculos temporários e prestação sem remuneração, com ressalvas.'],
      ['Interesse público','Escolha a solução que atende à finalidade do serviço. Se houver interesse pessoal, comunique a situação e observe as regras de impedimento.'],
      ['Presentes','Recuse vantagem oferecida para influenciar ato de ofício. Observe as hipóteses próprias de vedação quando o ofertante é fiscalizado ou contrata com o Estado.'],
      ['Recursos do Estado','Use instalações, equipamentos e informações para fins autorizados. Confidencialidade e transparência convivem conforme a natureza da informação.'],
    ],
  },
  pePad: {
    subject:'Ética',title:'Sindicâncias e PAD federal',focus:'Lei 8.112/1990 · procedimentos disciplinares',intro:'Distinga investigação preliminar, processo com defesa e julgamento.',
    source:['Lei 8.112/1990','https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm'],
    sections:[
      ['Apuração','Ao conhecer irregularidade, a autoridade deve promover apuração. A forma adequada depende do que já se sabe e da gravidade em tese da conduta.'],
      ['Sindicâncias','A investigativa apura autoria e materialidade. A patrimonial examina indícios de incompatibilidade patrimonial. A acusatória envolve imputação e exige defesa.'],
      ['Rito ordinário','Separe instauração, inquérito e julgamento. O inquérito abrange instrução, defesa e relatório. O relatório é encaminhado à autoridade julgadora.'],
      ['Rito sumário','Tem hipóteses próprias, incluindo acumulação ilegal, abandono de cargo e inassiduidade habitual. Identifique o fundamento e confira os prazos no estatuto.'],
      ['Comissão','No PAD ordinário, são três servidores estáveis. Confira requisitos do presidente e situações de impedimento ou suspeição antes da prática de atos.'],
      ['Prazos e defesa','No rito ordinário, o prazo para conclusão é de 60 dias a partir da publicação do ato de comissão, prorrogável por igual período. A defesa e a decisão motivada continuam essenciais.'],
    ],
  },
  peCodigo: {
    subject:'Legislação estadual',title:'Código Penitenciário de Pernambuco',focus:'Lei estadual 15.755/2016',intro:'Relacione direitos, deveres e disciplina da pessoa privada de liberdade com a LEP.',
    source:['ALEPE · Código Penitenciário','https://www.alepe.pe.gov.br/Flip/pubs/diario-oficial-15032016/flip.pdf#page=9'],
    sections:[
      ['Relação entre normas','A LEP define bases nacionais. O Código Penitenciário de Pernambuco complementa a organização local nos termos da competência estadual.'],
      ['Direitos','O regime de custódia preserva os direitos não atingidos pela condenação ou pela lei. Separe assistência material, educacional, social, jurídica e de saúde.'],
      ['Deveres','A pessoa custodiada deve respeitar regras legais de convivência e disciplina. Leia o dever exato antes de classificar um fato.'],
      ['Responsabilidade','A responsabilidade disciplinar é individual. A ocorrência deve ser descrita concretamente. Uma notícia de irregularidade não substitui prova ou defesa.'],
      ['Procedimento','Estude portaria de instauração, atuação do conselho disciplinar, manifestação da defesa e decisão fundamentada. Separe apuração de julgamento.'],
      ['Dois regimes','A disciplina da pessoa custodiada decorre do Código e da LEP. A disciplina do agente público é tratada pelas normas funcionais.'],
    ],
  },
  peCarreira: {
    subject:'Legislação estadual',title:'Constituição estadual e carreira da Polícia Penal',focus:'EC 53/2020 e LC 150/2009, 422/2019 e 487/2022',
    intro:'Associe cada norma à mudança institucional ou funcional que ela disciplina.',
    source:['SDS-PE · Emenda Constitucional 53/2020','https://www.sds.pe.gov.br/images/media/1599231679_166%20BGSDS%20DE%2004SET2020.pdf'],
    sections:[
      ['Constituição estadual','A EC 53/2020 alterou os arts. 101, 102 e 104. A Polícia Penal passou a constar da estrutura de segurança pública, vinculada ao órgão administrador do sistema penal.'],
      ['Competência','O art. 104 atribui à Polícia Penal a segurança dos estabelecimentos penais. A organização interna e o funcionamento são matérias de lei.'],
      ['Quadro','A emenda prevê preenchimento por concurso e pela transformação do cargo de agente de segurança penitenciária referido no texto.'],
      ['LC 150/2009','Estrutura o plano da carreira. Separe ingresso, desenvolvimento funcional e disposição para outro órgão e leia suas alterações antes de fixar requisitos.'],
      ['LC 422/2019','Descreve as atribuições do cargo indicadas no edital. Compare a finalidade institucional com o dever individual de cumprir os limites legais.'],
      ['LC 487/2022','Reorganiza a carreira e institui o Departamento de Polícia Penal. Compare o papel do departamento e as funções reservadas à carreira com as regras constitucionais de vinculação.'],
    ],
  },
  peEstatuto: {
    subject:'Legislação estadual',title:'Estatuto civil e disciplina da carreira em Pernambuco',focus:'Lei 6.123/1968 e LC 106/2007',intro:'Separe as regras gerais dos servidores civis das normas disciplinares específicas.',
    source:['ALEPE · LC 106/2007','https://www.alepe.pe.gov.br/Flip/pubs/diario-oficial-21112007/flip.pdf#page=11'],
    sections:[
      ['Lei 6.123','É a referência para regime jurídico dos funcionários públicos civis de Pernambuco. Organize o estudo por provimento, exercício, direitos, deveres e responsabilidade.'],
      ['Ingresso e exercício','Diferencie o ato de provimento da investidura formal e do início do desempenho das atribuições. Verifique competência e prazo em cada fase.'],
      ['Civil e penal','Uma conduta pode produzir consequências em esferas distintas. A responsabilização administrativa exige enquadramento no regime aplicável.'],
      ['Lei complementar','A LC 106/2007 reúne normas disciplinares específicas aplicáveis ao recorte do edital. Estude hipóteses, competência e sanção em conjunto.'],
      ['Graduação','Examine natureza e gravidade da falta, efeitos para o serviço e circunstâncias do caso antes de concluir que duas condutas merecem a mesma resposta.'],
      ['Garantias','Distinguir comunicação do fato, instrução, defesa e decisão evita atribuir ao servidor que comunica a irregularidade a competência para aplicar penalidade.'],
    ],
  },
  peInfo: {
    subject:'Informática',title:'Windows, Office 365 e comunicação digital',focus:'Informática · SEAP-PE',intro:'Associe ações a programas e verifique o efeito antes de marcar a alternativa.',
    source:['Microsoft · Ajuda do Microsoft 365','https://support.microsoft.com/pt-br/microsoft-365'],
    sections:[
      ['Windows','Copiar cria uma segunda entrada com o mesmo conteúdo. Mover transfere o item. Excluir um atalho não exclui automaticamente o destino.'],
      ['Word','Formate com estilos para estruturar capítulos. Uma quebra de seção permite mudar cabeçalho ou orientação de parte do documento.'],
      ['Excel','Diferença entre célula, planilha e pasta de trabalho. Use referências absolutas quando o endereço permanecer fixo ao copiar a fórmula.'],
      ['PowerPoint','A apresentação se organiza por slides. Transições afetam a passagem, e animações atuam sobre elementos. Anotações apoiam a apresentação.'],
      ['Internet e intranet','Internet é uma rede global. Intranet é um ambiente restrito de organização. O navegador exibe páginas, enquanto o serviço de busca indexa e recupera resultados.'],
      ['Comunicação','Cc exibe destinatários em cópia. Cco os oculta dos demais. Confirme o acesso antes de enviar link e distinga e-mail, grupo de discussão e publicação em rede social.'],
    ],
  },
  peDados: {
    subject:'Informática',title:'Segurança da informação e LGPD',focus:'Proteção de dados e procedimentos de segurança',intro:'Compare acesso, integridade e continuidade, e associe cada princípio da LGPD a um exemplo.',
    source:['LGPD · texto compilado','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm'],
    sections:[
      ['Propriedades','Confidencialidade restringe acessos indevidos. Integridade preserva correção e completude. Disponibilidade mantém o serviço acessível quando necessário.'],
      ['Contas','Use autenticação em dois fatores, atualizações e permissões compatíveis com o trabalho. Revogue acessos desnecessários.'],
      ['Mensagens suspeitas','Confirme a solicitação por canal independente. Logotipo e remetente aparente não bastam para confiar em um link ou anexo.'],
      ['Cópias e recuperação','Um backup só é útil quando a restauração foi testada. Armazene cópias protegidas e distintas da fonte.'],
      ['Dados pessoais','Separe dado pessoal, dado sensível e dado anonimizado. Necessidade limita coleta ao mínimo pertinente, e finalidade define para que o dado será utilizado.'],
      ['Papéis e limites','Controlador decide sobre o tratamento. Operador trata dados em nome do controlador. Confira as hipóteses legais, inclusive os limites de aplicação do art. 4º.'],
    ],
  },
  peAdministrativo: {
    subject:'Direito Administrativo',title:'Organização, poderes, atos e responsabilidade',focus:'Direito Administrativo · SEAP-PE',intro:'Resolva o caso identificando competência, efeito do ato e forma de controle.',source:constitution,
    sections:[
      ['Regime administrativo','Interesse público e juridicidade limitam e orientam a Administração. Distinga fonte normativa, jurisprudência, doutrina e costumes.'],
      ['Estrutura','Desconcentração reparte competências na mesma pessoa. Descentralização atribui atividade a outra pessoa. Compare órgãos e entidades da administração indireta.'],
      ['Atos','Competência, finalidade, forma, motivo e objeto estruturam a análise. Compare ato vinculado e discricionário, classificação, validade, eficácia e eventual executoriedade.'],
      ['Retirada','Anulação decorre de ilegalidade. Revogação depende de conveniência e oportunidade em ato válido. Convalidação só alcança vício sanável, atendidos os requisitos.'],
      ['Poderes e agentes','Diferencie poderes hierárquico, disciplinar, regulamentar e de polícia. Agentes públicos têm vínculos variados. Excesso de poder e desvio de finalidade são espécies de abuso.'],
      ['Controle e reparação','Controle administrativo, legislativo e judicial têm objetos distintos. Para responsabilidade estatal, separe dano e nexo da ação regressiva por dolo ou culpa.'],
    ],
  },
  peContratos: {
    subject:'Direito Administrativo',title:'Licitações, contratos e serviços públicos',focus:'Leis 14.133/2021, 8.987/1995 e 11.079/2004',intro:'Identifique o tipo de escolha, o objeto e o vínculo entre Administração e contratado.',
    source:['Lei 14.133/2021','https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm'],
    sections:[
      ['Licitação','Planejamento, seleção da proposta e execução contratual são etapas distintas. Analise modalidade, critério de julgamento e requisitos de habilitação.'],
      ['Contratação direta','Inexigibilidade decorre de competição inviável. Dispensa exige enquadramento previsto na lei. Ambas exigem instrução apropriada.'],
      ['Execução','O gestor coordena a execução. O fiscal acompanha o cumprimento. Compare alteração, reequilíbrio, sanção e extinção contratual.'],
      ['Delegação','Concessão e permissão transferem a execução de serviço nas condições legais. Compare a autorização segundo seu regime e objeto.'],
      ['PPP','Concessão patrocinada soma tarifa e contraprestação pública. Na administrativa, a Administração é usuária direta ou indireta do serviço.'],
      ['Cooperação','Convênios buscam cooperação para objetivos comuns. Consórcios públicos permitem atuação conjunta de entes e têm regime jurídico próprio.'],
    ],
  },
  peConstitucional: {
    subject:'Direito Constitucional',title:'Constituição, garantias e organização dos Poderes',focus:'Direito Constitucional · SEAP-PE',intro:'Escolha o instituto a partir do direito tutelado e da autoridade competente.',source:constitution,
    sections:[
      ['Teoria constitucional','Compare classificação, supremacia e aplicabilidade das normas. Poder constituinte originário e poder de reforma têm fundamentos e limites distintos.'],
      ['Direitos','Separe direitos individuais, sociais e políticos. Vote, elegibilidade e partidos têm requisitos próprios. Entes estatais podem ser titulares de garantias compatíveis.'],
      ['Remédios','Habeas corpus tutela locomoção. Habeas data envolve dados do próprio titular em registros públicos ou de caráter público. Mandado de injunção trata de omissão normativa.'],
      ['Federação','União, estados, DF e municípios têm autonomia nos termos da Constituição. Separe competências administrativas e legislativas e confira as hipóteses de intervenção.'],
      ['Poderes e controle','Estude funções constitucionais dos Poderes, processo legislativo, fiscalização e controle de constitucionalidade. Compare controle incidental e concentrado.'],
      ['Funções essenciais','Ministério Público, advocacia pública, advocacia e Defensoria não são órgãos do Judiciário. Identifique as funções de acusação, defesa e representação.'],
    ],
  },
  peOrdem: {
    subject:'Direito Constitucional',title:'Tributação, orçamento e ordem social',focus:'Constituição Federal · ordem econômica, financeira e social',intro:'Localize recursos, competências e garantias no título constitucional correspondente.',source:constitution,
    sections:[
      ['Tributação','Identifique competência tributária e espécie do tributo. Diferencie limites ao poder de tributar da repartição da arrecadação.'],
      ['Orçamento','PPA planeja em horizonte plurianual. LDO orienta a LOA. A LOA estima receitas e fixa despesas do exercício.'],
      ['Economia','Livre iniciativa e valorização do trabalho convivem com princípios como defesa do consumidor e do meio ambiente. O Sistema Financeiro Nacional tem tratamento próprio.'],
      ['Ordem social','Seguridade reúne saúde, previdência e assistência. Educação, cultura e meio ambiente têm capítulos próprios.'],
      ['Previdência','Use o texto da EC 103/2019 para distinguir regras permanentes e de transição. Observe o regime aplicável e a data de ingresso.'],
      ['Povos e comunidades','A Constituição reconhece direitos originários indígenas. O art. 68 do ADCT trata das terras ocupadas por remanescentes de quilombos. Os fundamentos e instrumentos são distintos.'],
    ],
  },
  pePenal: {
    subject:'Direito Penal',title:'Lei penal, teoria do delito e concurso de pessoas',focus:'Parte Geral do Código Penal',intro:'Resolva em ordem: lei aplicável, fato típico, ilicitude, culpabilidade e consequência.',source:criminal,
    sections:[
      ['Aplicação','Separe lei penal no tempo e no espaço. A lei posterior mais favorável retroage. Estude tempo e lugar do crime e as hipóteses de extraterritorialidade.'],
      ['Tipicidade','Identifique conduta, resultado, nexo e elemento subjetivo. Dolo eventual admite assumir o risco; culpa consciente envolve previsão sem aceitação.'],
      ['Fases','Tentativa exige início de execução e não consumação por circunstância alheia. Diferencie desistência voluntária, arrependimento eficaz e posterior.'],
      ['Ilicitude','Compare estado de necessidade, legítima defesa e dever legal pelas hipóteses normativas. Excesso tem análise própria.'],
      ['Culpabilidade','Examine imputabilidade, possibilidade de conhecer a ilicitude e exigibilidade de conduta diversa. Compare erro de tipo e erro de proibição.'],
      ['Penas e concursos','Diferencie concurso de pessoas e concurso de crimes. Pena, medida de segurança, ação penal e extinção da punibilidade têm fundamentos distintos.'],
    ],
  },
  peCrimes: {
    subject:'Direito Penal',title:'Crimes em espécie e bens jurídicos',focus:'Parte Especial do Código Penal',intro:'Localize o bem protegido e o verbo do tipo antes de comparar crimes parecidos.',source:criminal,
    sections:[
      ['Pessoa','Compare crimes contra a vida, integridade e liberdade pessoal segundo a conduta e o resultado. Separe consumação do perigo ou da tentativa.'],
      ['Patrimônio','Furto, roubo, extorsão, apropriação indevida e estelionato têm condutas distintas. Procure subtração, posse anterior, fraude ou constrangimento no fato descrito.'],
      ['Fé pública','Falsidade material altera o documento ou sua autenticidade. Falsidade ideológica envolve conteúdo falso relevante, nas hipóteses legais.'],
      ['Administração','Compare peculato, concussão, corrupção passiva, prevaricação e corrupção ativa. Identifique a qualidade do agente, a finalidade e o verbo do tipo.'],
      ['Administração da Justiça','Distinga comunicação falsa de crime, denunciação caluniosa, falso testemunho e fraude processual. Identifique se foi imputada infração a alguém.'],
      ['Proteções especiais','Separe dignidade sexual, paz pública e demais bens protegidos em seus capítulos. Leia as leis especiais indicadas quando modificarem ou complementarem o Código.'],
    ],
  },
  peProcesso: {
    subject:'Processo Penal',title:'Inquérito, ação penal e procedimentos',focus:'Processo Penal · fases e garantias',intro:'Diferencie investigação e processo, observando o papel de cada sujeito e os limites da prova.',source:process,
    sections:[
      ['Investigação','Reconheça natureza, finalidade, instauração, titularidade, indiciamento, conclusão e garantias do inquérito. Arquivamento não é decisão unilateral da autoridade policial.'],
      ['Valor probatório','Elementos investigativos podem fundamentar providências nos termos legais. Compare-os com prova judicial e com as ressalvas do art. 155 do CPP.'],
      ['Ações','Diferencie ação pública incondicionada, condicionada e ação privada. Compare legitimidade, denúncia, queixa e representação.'],
      ['Jurisdição','Competência identifica o juízo autorizado. Conexão, continência e prevenção influem conforme a hipótese. Sujeitos do processo têm funções e impedimentos distintos.'],
      ['Procedimentos','Compare procedimentos comum, do Júri e especiais. Reconheça resposta, instrução, alegações e sentença. Recurso é distinto de ação autônoma.'],
      ['Garantias','Contraditório e ampla defesa orientam o processo. O habeas corpus tutela a locomoção. O mandado de segurança e a revisão criminal têm objetos e requisitos diferentes.'],
    ],
  },
  peProvas: {
    subject:'Processo Penal',title:'Prova, atos processuais e medidas cautelares',focus:'CPP · prova e garantias',intro:'Classifique o meio de prova, verifique sua legalidade e identifique a finalidade do ato processual.',source:process,
    sections:[
      ['Prova','Separe ônus, admissibilidade e valoração. A prova ilícita deve ser desentranhada nas hipóteses da lei, com regras próprias para derivação.'],
      ['Meios','Documentos, indícios, perícia, interrogatório, testemunhas e reconhecimento têm regras próprias. Confissão é avaliada com as demais provas.'],
      ['Vestígios','Corpo de delito e cadeia de custódia tratam de materialidade e rastreabilidade. Compare produção da perícia e registro da história do vestígio.'],
      ['Limites','Medidas que restringem direitos, como busca e apreensão, exigem fundamento e controle conforme o caso. Distinga autorização legal, judicial e garantias constitucionais.'],
      ['Cautelares','Prisão cautelar e pena têm finalidades diferentes. Compare flagrante, preventiva, temporária, liberdade provisória, fiança e medidas alternativas.'],
      ['Comunicados','Citação chama o acusado ao processo. Intimação dá ciência de atos. O prazo depende do procedimento e do modo de comunicação previsto.'],
    ],
  },
  peEspeciaisGarantias: {
    subject:'Legislação Especial',title:'Abuso de autoridade, tortura, ECA e proteção à mulher',focus:'Leis 13.869, 9.455, 8.069, 11.340 e 12.830',intro:'Identifique quem é protegido, qual a conduta tipificada e em que esfera se analisa a responsabilidade.',
    source:['Lei 13.869/2019','https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm'],
    sections:[
      ['Abuso','A lei exige finalidade específica nas hipóteses tipificadas. Mera divergência interpretativa não constitui abuso por si só.'],
      ['Tortura','Reconheça a proteção à integridade física e mental e examine finalidade e elementos de cada figura. Diferencie responsabilização de autor e de quem tinha dever legal de evitar ou apurar.'],
      ['ECA','A proteção integral orienta interpretação e atuação institucional. Distinga medidas protetivas de medidas socioeducativas e preservação da intimidade.'],
      ['Maria da Penha','Compare violência física, psicológica, sexual, patrimonial e moral e estude a finalidade protetiva das medidas previstas.'],
      ['Investigação','A Lei 12.830/2013 trata da investigação conduzida pelo delegado de polícia. Diferencie atribuição investigativa e julgamento.'],
      ['Revisão','Uma mesma situação pode gerar análise penal e administrativa. Leia o elemento específico de cada hipótese antes de aplicar uma regra geral.'],
    ],
  },
  peEspeciaisOrganizadas: {
    subject:'Legislação Especial',title:'Leis de drogas, lavagem e organizações criminosas',focus:'Leis 11.343, 9.613, 12.850, 15.358, 8.072 e 9.296',intro:'Compare as leis pelos tipos e pelas garantias processuais, usando a redação vigente.',
    source:['Planalto · Lei 15.358/2026','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15358.htm'],
    sections:[
      ['Drogas','A Lei 11.343/2006 disciplina prevenção, atenção e repressão. Diferencie os tipos pelo conjunto de elementos do caso e observe o texto vigente.'],
      ['Lavagem','A Lei 9.613/1998 trata da ocultação ou dissimulação de bens, direitos e valores provenientes de infração penal. Compare antecedente e conduta de lavagem.'],
      ['Organização','A Lei 12.850/2013 contém conceito legal, tipos e instrumentos processuais. Não confunda concurso eventual de agentes com organização criminosa.'],
      ['Marco de 2026','A Lei 15.358 institui o marco legal indicado no edital e altera vários diplomas. Compare normas novas com textos consolidados anteriores.'],
      ['Hediondos','A classificação legal depende do rol e de suas atualizações. Gravidade descrita genericamente no enunciado não substitui previsão em lei.'],
      ['Interceptação e prova','A Lei 9.296/1996 disciplina a medida e sua autorização. A legalidade da prova depende de requisitos e controle jurisdicional, além das regras de exclusão do CPP.'],
    ],
  },
  peEspeciaisProtecao: {
    subject:'Legislação Especial',title:'Proteção especial, meio ambiente, trânsito e juizados',focus:'Demais leis especiais do item 20.2.2',intro:'Associe cada diploma ao bem protegido e ao objeto da questão.',source:['Edital · Legislação especial',seapNotice+'#page=73'],
    sections:[
      ['Controle de armas','A Lei 10.826/2003 trata de registro, posse, porte e tipos penais. Compare as categorias jurídicas e seus requisitos legais.'],
      ['Ambiente','A Lei 9.605/1998 reúne sanções penais e administrativas ambientais. Identifique dano, conduta e responsabilidade conforme a hipótese.'],
      ['Igualdade','A Lei 7.716/1989 abrange crimes de preconceito previstos no diploma. Estatuto da Pessoa Idosa e Estatuto da Juventude tratam de públicos e garantias distintas.'],
      ['Trânsito','O CTB diferencia infração administrativa e crime de trânsito. A consequência jurídica depende do fato e dos elementos previstos na lei.'],
      ['Eleições','O Código Eleitoral contém tipos ligados à regularidade da votação e do processo eleitoral. Identifique o contexto e o objeto de proteção.'],
      ['Juizados','A Lei 9.099/1995 trata de infrações de menor potencial ofensivo e institutos como composição civil, transação penal e suspensão condicional, conforme os requisitos.'],
    ],
  },
  peExecucao: {
    subject:'Execução Penal',title:'Assistência, órgãos e direitos na execução penal',focus:'Lei 7.210/1984 · LEP',intro:'Vincule cada necessidade à assistência ou ao órgão encarregado pelo ordenamento.',source:lep,
    sections:[
      ['Finalidade','A execução cumpre a decisão judicial e cria condições para integração social. Direitos não atingidos pela sentença ou pela lei continuam protegidos.'],
      ['Assistências','Material, saúde, jurídica, educacional, social e religiosa têm finalidades próprias. A assistência também se estende ao egresso nos termos da lei.'],
      ['Trabalho e estudo','Trabalho tem finalidade educativa e produtiva. Remição pelo trabalho ou estudo segue critérios legais distintos. Estágio, frequência e comprovação dependem da regra aplicável.'],
      ['Órgãos','Juízo da execução, Ministério Público, Conselho Penitenciário, departamentos, Patronato, Conselho da Comunidade e Defensoria exercem papéis diferentes.'],
      ['Regime e incidentes','Progressão, regressão, faltas, sanções e incidentes dependem do caso e da redação atual da lei. Compare decisão judicial e ato de administração.'],
      ['Estabelecimentos','LEP distingue penitenciária, colônia, casa do albergado, centro de observação, hospital e cadeia pública. O sistema penitenciário federal tem regras próprias.'],
    ],
  },
  pePoliticas: {
    subject:'Execução Penal',title:'Saúde, educação e políticas penitenciárias',focus:'Atos federais e resoluções do CNPCP',intro:'Veja como saúde, educação e reinserção se articulam com a execução da pena.',
    source:['SENAPPEN · Saúde no sistema prisional','https://www.gov.br/senappen/pt-br/acesso-a-informacao/politicas-acoes-e-programas/politicas-penais/saude'],
    sections:[
      ['Sistema federal','A Lei 11.671/2008 e o Decreto 6.877/2009 tratam do sistema federal e das transferências nas hipóteses legais. Compare competência e controle judicial.'],
      ['Saúde','A PNAISP articula equipes e redes do SUS para garantir atendimento às pessoas privadas de liberdade. Separe acesso, seguimento e encaminhamento.'],
      ['Educação','O Decreto 7.626/2011 institui o plano de educação prisional. As diretrizes educacionais do CNPCP orientam oferta e articulação com redes de ensino.'],
      ['Saúde mental','O ato de 2014 indicado no edital trata da atenção aos pacientes judiciários e de encaminhamentos da rede de saúde. Estude a finalidade do acompanhamento.'],
      ['Equipe','O edital cita ato sobre dimensionamento de equipes. Distinga parâmetro administrativo, habilitação profissional e obrigação de garantir assistência.'],
      ['Mulheres e egressas','A PNAMPE orienta políticas voltadas a mulheres privadas de liberdade e egressas. Compare ações de saúde, proteção de vínculos e retorno à comunidade.'],
    ],
  },
  peDireitosHumanos: {
    subject:'Direitos Humanos',title:'Direitos humanos, tratados e proteção na custódia',focus:'DUDH, Convenção Americana e Regras de Mandela',intro:'Identifique a fonte e explique qual obrigação do Estado o caso apresenta.',
    source:['Convenção Americana · Decreto 678/1992','https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm'],
    sections:[
      ['Fundamentos','Universalidade, indivisibilidade e interdependência ajudam a interpretar direitos. A afirmação histórica ampliou a proteção constitucional e internacional.'],
      ['Obrigações','Respeitar é evitar violação estatal. Proteger envolve prevenir abusos e responsabilizar. Garantir envolve medidas para tornar direitos exercitáveis.'],
      ['Tratados','A Constituição prevê rito qualificado para equivalência a emenda dos tratados de direitos humanos. Interprete o status de cada tratado à luz do modo de aprovação e da jurisprudência.'],
      ['Convenção Americana','Protege integridade, liberdade, garantias judiciais e outros direitos. O decreto brasileiro de promulgação difere do texto da Declaração Universal.'],
      ['DUDH','A Declaração de 1948 é marco internacional de reconhecimento da dignidade e de direitos. Compare declaração, tratado e regra mínima pela fonte e função.'],
      ['Mandela','As regras da ONU orientam tratamento digno, acesso à saúde, registros, mecanismos de reclamação e limites disciplinares em custódia.'],
    ],
  },
  peParticipacao: {
    subject:'Direitos Humanos',title:'Participação social, conselhos e PNDH-3',focus:'Decreto 7.037/2009 e LEP',intro:'Relacione cada órgão à sua função de acompanhamento, consulta ou atuação junto à comunidade.',
    source:['PNDH-3 · Decreto 7.037/2009','https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/decreto/d7037.htm'],
    sections:[
      ['Programa nacional','O PNDH-3 organiza diretrizes e ações de direitos humanos. Programa de governo e direito previsto em tratado têm funções diferentes.'],
      ['CNPCP','O Conselho Nacional desempenha atribuições de formulação, avaliação e fiscalização nos termos dos arts. 62 a 64 da LEP.'],
      ['Conselho Penitenciário','É órgão consultivo e fiscalizador da execução. Leia a competência prevista nos arts. 69 e 70 e compare com a do juízo da execução.'],
      ['Conselho da Comunidade','Atua no território, visita estabelecimentos e apresenta relatórios. Sua atuação facilita participação social sem transferir a função jurisdicional.'],
      ['Egressos','Ações de assistência podem apoiar acesso a documentos, trabalho e proteção social. Coordenação entre Estado e comunidade ajuda a dar continuidade ao atendimento.'],
      ['Indicadores','Não confunda número de atendimentos com resultado. Use registros, indicadores de acesso e relatos da população para avaliar medidas.'],
    ],
  },
})
