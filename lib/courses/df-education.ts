import type { Unit } from './course-builder'

export const education = {
  escola: {
    subject: 'legislacao', discipline: 'Carreira e SEI', title: 'Atuação na SEEDF e processo eletrônico',
    intro: 'Diferencie a lei da carreira, o código de ética, a transparência distrital e a ferramenta usada para documentar os atos.',
    items: [
      ['Carreira', 'A Lei distrital 5.106/2013 integra as normas da carreira de gestão educacional.', 'O edital de Apoio Administrativo limita a legislação da carreira às regras do magistério.', 'O item 22.2.2.4 delimita os capítulos I a VII e IX da Lei 5.106. Consulte o recorte da carreira de gestão.',['atribuições','limites']],
      ['Conduta ética', 'Preservar o sigilo funcional é compatível com o atendimento transparente.', 'Favor pessoal justifica adiantar o protocolo de um conhecido.', 'O Decreto distrital 37.297/2016 orienta a conduta do servidor. Observe impessoalidade e critérios objetivos.',['imparcialidade','sigilo']],
      ['SEI', 'Um documento recebido de fora pode ser incluído no processo eletrônico.', 'Um arquivo anexado equivale a um despacho assinado pela autoridade.', 'Separe documento externo, produção interna e assinatura da manifestação administrativa.',['processo','registro']],
      ['Tramitação', 'Encaminhar o processo à unidade competente estabelece um percurso verificável.', 'Enviar apenas a captura da tela por mensagem pessoal substitui o trâmite oficial.', 'Confirme o número, o destino, a unidade de origem e o histórico no sistema.',['destino','rastreio']],
      ['Acesso', 'O nível de acesso deve ter fundamento na natureza da informação.', 'Todos os processos de uma escola devem permanecer sigilosos por padrão.', 'Aplique a Lei distrital 4.990/2012 e a LGPD. Restrinja o que exige proteção com justificativa.',['usuário','restrição']],
    ],
  },
  poderes: {
    subject: 'direito', discipline: 'Direito administrativo', title: 'Poderes, limites e responsabilização',
    intro: 'Pergunte sobre quem recai o ato e qual relação existe entre a pessoa atingida e o Estado.',
    items: [
      ['Hierarquia', 'Distribuir tarefas dentro da mesma unidade exemplifica direção hierárquica.', 'A fiscalização estadual de um estabelecimento privado decorre de subordinação hierárquica.', 'Hierarquia coordena competências internas. A limitação de atividade privada decorre do poder de polícia.',['direção','supervisão']],
      ['Disciplina', 'A apuração de falta funcional envolve poder disciplinar.', 'Uma sanção funcional pode ignorar o contraditório por ser interna.', 'A relação especial com o agente permite apurar infrações, com garantias processuais.',['infração','defesa']],
      ['Regulamentação', 'O regulamento executivo detalha a aplicação da lei.', 'Um regulamento executivo pode revogar a lei que deveria executar.', 'A norma subordinada deve respeitar os limites e a finalidade da lei.',['execução','norma']],
      ['Excesso de poder', 'Praticar ato além da competência atribuída pode configurar excesso de poder.', 'Invadir atribuição legal de outra autoridade é exercício regular de discricionariedade.', 'A margem de escolha existe dentro da competência conferida.',['competência','limite']],
      ['Desvio de finalidade', 'Usar remoção para retaliar servidor pode caracterizar desvio de finalidade.', 'A competência formal do agente afasta toda possibilidade de abuso.', 'Confronte o fim legal com a finalidade real perseguida pelo agente.',['fim legal','desvio']],
    ],
  },
  controle: {
    subject: 'direito', discipline: 'Direito administrativo', title: 'Controle e responsabilidade do Estado',
    intro: 'Localize o controlador, a falha e a relação entre a conduta e o dano alegado.',
    items: [
      ['Controle interno', 'Um órgão pode controlar os próprios procedimentos.', 'A auditoria dentro do mesmo Poder é sempre controle externo.', 'O vínculo entre controlador e controlado permite distinguir os sistemas de controle.',['órgão','verificação']],
      ['Controle externo', 'O Legislativo exerce controle externo com auxílio do tribunal de contas.', 'O tribunal de contas integra o Poder Judiciário por emitir julgamentos de contas.', 'A fiscalização financeira não transforma a corte de contas em órgão jurisdicional do Judiciário.',['Legislativo','tribunal de contas']],
      ['Controle judicial', 'A legalidade de um ato discricionário pode ser examinada pelo Judiciário.', 'Um juiz pode em regra substituir uma escolha administrativa lícita por simples preferência.', 'Controle de juridicidade alcança limites e finalidade. A escolha legítima cabe à administração.',['legalidade','Judiciário']],
      ['Nexo causal', 'Um dano sem ligação com a atuação estatal não basta para responsabilização objetiva por ato comissivo.', 'Responsabilidade objetiva torna dispensável demonstrar dano.', 'No caso típico, conecte atuação do agente nessa qualidade, dano e nexo causal.',['dano','ligação']],
      ['Regresso', 'A ação regressiva contra o agente pressupõe dolo ou culpa.', 'O servidor responde regressivamente de modo automático sempre que o Estado indeniza.', 'O art. 37, § 6º, distingue a responsabilidade perante terceiros da responsabilidade subjetiva do agente.',['culpa','dolo']],
    ],
  },
  processo: {
    subject: 'direito', discipline: 'Direito administrativo', title: 'Competência e instrução no Distrito Federal',
    intro: 'A Lei distrital 2.834/2001 recebe a Lei 9.784/1999. Observe os arts. 11 a 21 antes de escolher o responsável.',
    items: [
      ['Delegação', 'Uma parte da competência pode ser delegada a órgão sem subordinação hierárquica nas condições legais.', 'A decisão de recurso administrativo pode ser livremente delegada.', 'Atos normativos, decisão de recursos e matérias de competência exclusiva integram as vedações do art. 13.',['exercício','transferência']],
      ['Avocação', 'A avocação é excepcional, temporária e exige justificativa relevante.', 'Uma chefia pode avocar em definitivo competência de órgão que não lhe é subordinado.', 'Na avocação o superior atrai temporariamente a atribuição de órgão inferior.',['superior','exceção']],
      ['Impedimento', 'Interesse direto na matéria é causa de impedimento.', 'O agente impedido pode continuar decidindo até que alguém reclame.', 'Comunique a situação à autoridade e abstenha-se de atuar.',['objetividade','interesse']],
      ['Suspeição', 'Amizade íntima com interessado pode fundamentar suspeição.', 'O simples fato de conhecer de vista um interessado equivale necessariamente a amizade íntima.', 'Observe a intensidade e a natureza do vínculo antes de classificar a hipótese.',['vínculo','imparcialidade']],
      ['Prova', 'O interessado pode juntar documentos antes da decisão.', 'A autoridade pode recusar prova pertinente sem apresentar razão.', 'A instrução esclarece fatos. A recusa de provas nas hipóteses legais exige decisão fundamentada.',['instrução','evidência']],
    ],
  },
  decisao: {
    subject: 'direito', discipline: 'Direito administrativo', title: 'Decisão, revisão e extinção de atos',
    intro: 'Diferencie corrigir um vício, rever sanção e discordar de uma decisão.',
    items: [
      ['Dever de decidir', 'Concluída a instrução, a regra geral da Lei 9.784 prevê até 30 dias para decidir.', 'O prazo geral de decisão é improrrogável até diante de motivação expressa.', 'O art. 49 admite prorrogação por igual período expressamente motivada.',['resposta','fundamento']],
      ['Recurso', 'Questões de legalidade e de mérito podem motivar recurso administrativo.', 'Todo recurso administrativo possui efeito suspensivo automático.', 'A regra do art. 61 é ausência de efeito suspensivo, ressalvadas previsão legal e concessão cabível.',['impugnação','reexame']],
      ['Revisão', 'Fatos novos relevantes podem justificar revisão de processo sancionador.', 'Da revisão prevista no art. 65 pode resultar agravamento da sanção.', 'A revisão por fatos novos se distingue do recurso ordinário e não agrava a sanção.',['fato novo','sanção']],
      ['Convalidação', 'Defeito sanável pode admitir convalidação sem lesão ao interesse público ou a terceiros.', 'A convalidação permite sanar qualquer desvio de finalidade.', 'O art. 55 exige defeito sanável e proteção tanto do interesse público quanto dos terceiros.',['vício sanável','correção']],
      ['Cassação', 'Descumprir condição exigida para manter licença pode levar à cassação.', 'A cassação equivale ao mero juízo posterior de conveniência.', 'O beneficiário descumpre requisito de manutenção. Na revogação a administração reavalia o mérito.',['condição','descumprimento']],
    ],
  },
  valores: {
    subject: 'administracao', discipline: 'Administração pública', title: 'Integridade e valor público na SEEDF',
    intro: 'A Resolução CIG/SEEDF 2/2023 é a referência da política de integridade. Aplique liderança, estratégia e controle ao ambiente escolar.',
    items: [
      ['Liderança', 'A conduta das chefias influencia a disposição de comunicar irregularidades.', 'Divulgar um código torna irrelevante a conduta dos gestores.', 'A coerência entre orientações e decisões dá credibilidade às regras.',['orientação','exemplo']],
      ['Risco', 'Identificar onde pode surgir favorecimento permite desenhar controles preventivos.', 'Para identificar riscos é necessário aguardar uma fraude comprovada.', 'O risco é uma incerteza sobre objetivos. A ocorrência comprovada já demanda tratamento do evento.',['evento','impacto']],
      ['Segregação', 'Separar autorização e conferência reduz a chance de ocultar erros.', 'Concentrar solicitação, aprovação e conferência no solicitante representa segregação de funções.', 'Distribua pontos críticos entre agentes distintos e registre as verificações.',['funções','controle']],
      ['Participação', 'A consulta à comunidade pode revelar obstáculos de acesso a serviços escolares.', 'Uma consulta à comunidade transfere toda responsabilidade decisória aos participantes.', 'O órgão incorpora contribuições, explica suas decisões e mantém suas competências.',['escuta','comunidade']],
      ['Valor público', 'Diminuir o tempo de espera por matrícula pode gerar benefício coletivo.', 'Mais formulários preenchidos provam por si melhor acesso à escola.', 'Compare o resultado percebido pela população com a atividade interna que o produziu.',['resultado','sociedade']],
    ],
  },
  principios: {
    subject: 'direito', discipline: 'Direito administrativo', title: 'Princípios constitucionais na escola',
    intro: 'Use o art. 37 para revisar cada decisão da secretaria. Um mesmo ato pode contrariar mais de um princípio.',
    items: [
      ['Legalidade', 'A administração precisa de amparo jurídico para impor exigência.', 'A vontade pessoal da direção basta para criar uma taxa obrigatória.', 'Localize a norma autorizadora antes de exigir conduta de terceiro.',['norma','atribuição']],
      ['Impessoalidade', 'Organizar fila por critérios objetivos favorece tratamento impessoal.', 'O comunicado institucional pode ser usado para promoção pessoal da autoridade.', 'A finalidade pública limita o uso da publicidade oficial e exige tratamento objetivo.',['critério','isonomia']],
      ['Moralidade', 'Boa-fé e lealdade institucional integram a análise da conduta administrativa.', 'O atendimento formal de uma regra torna irrelevante qualquer fraude à finalidade.', 'A probidade exige examinar a substância da atuação e a honestidade do procedimento.',['ética','boa-fé']],
      ['Publicidade', 'Dar acesso aos critérios de atendimento facilita o controle social.', 'O princípio da publicidade exige divulgar diagnósticos de estudantes.', 'Divulgue critérios e resultados sem expor indevidamente dados protegidos.',['divulgação','ressalvas']],
      ['Eficiência', 'Simplificar uma rotina preservando a segurança pode melhorar o serviço.', 'O ganho de velocidade autoriza dispensar garantia legal obrigatória.', 'Compare prazo, custo e qualidade respeitando os demais princípios.',['qualidade','recursos']],
    ],
  },
  educacao: {
    subject: 'legislacao', discipline: 'Políticas educacionais', title: 'Direito à educação e LDB',
    intro: 'Leia os arts. 205 a 214 da Constituição junto à LDB. Relacione a responsabilidade institucional à etapa de ensino.',
    items: [
      ['Finalidades', 'A qualificação para o trabalho é uma das finalidades constitucionais da educação.', 'A educação é dever exclusivo da escola pública.', 'O art. 205 envolve Estado e família, colaboração da sociedade, pleno desenvolvimento, cidadania e trabalho.',['pessoa','cidadania']],
      ['Obrigatoriedade', 'A faixa dos 4 aos 17 anos está abrangida pela educação básica obrigatória e gratuita.', 'A matrícula obrigatória começa apenas no ensino fundamental.', 'A obrigatoriedade já alcança a pré-escola. O atendimento em creche também é direito.',['idade','matrícula']],
      ['Etapas', 'A educação infantil integra a educação básica.', 'O ensino superior é a etapa final da educação básica.', 'A educação básica abrange educação infantil, ensino fundamental e médio. Distinga níveis de modalidades.',['educação básica','sequência']],
      ['Gestão democrática', 'Conselhos escolares podem apoiar a participação da comunidade.', 'A LDB exclui os profissionais da educação da elaboração do projeto pedagógico.', 'O art. 14 contempla participação dos profissionais e das comunidades escolar e local.',['participação','conselho']],
      ['Inclusão', 'A oferta de atendimento educacional especializado ocorre preferencialmente na rede regular.', 'Uma deficiência autoriza recusa automática de matrícula em escola regular.', 'A instituição deve identificar barreiras e organizar os apoios adequados.',['acesso','permanência']],
    ],
  },
  protecao: {
    subject: 'legislacao', discipline: 'Políticas educacionais', title: 'ECA, proteção integral e organização escolar',
    intro: 'Distinga a proteção individual do estudante da organização do sistema de ensino do DF.',
    items: [
      ['Prioridade absoluta', 'A proteção de crianças e adolescentes envolve poder público, família e sociedade.', 'O dever de prevenção de violações cabe só ao Conselho Tutelar.', 'O ECA distribui deveres de proteção e assegura prioridade absoluta.',['proteção','preferência']],
      ['Respeito', 'O estudante tem direito a ser respeitado pelos educadores.', 'O ECA proíbe o estudante de contestar critério de avaliação.', 'O art. 53 assegura respeito e possibilidade de recurso às instâncias escolares superiores.',['dignidade','aluno']],
      ['Conselho Tutelar', 'O Conselho Tutelar é órgão permanente e não jurisdicional.', 'O Conselho Tutelar condena criminalmente o agressor.', 'O conselho atua na proteção de direitos e encaminha situações aos órgãos competentes.',['garantia','direitos']],
      ['Lei Henry Borel', 'A Lei 14.344/2022 trata do enfrentamento da violência doméstica e familiar contra crianças e adolescentes.', 'A escola deve guardar silêncio sobre suspeita de maus-tratos até decisão judicial definitiva.', 'Registre o necessário e acione a rede de proteção. A comunicação não equivale a declarar culpa.',['violência','proteção']],
      ['Sistema distrital', 'A Resolução CEDF 2/2023 integra a referência de organização das instituições educacionais do DF.', 'A Resolução CIG/SEEDF 2/2023 e a Resolução CEDF 2/2023 são o mesmo ato.', 'Confira o órgão emissor. O CEDF trata da organização educacional e a resolução do CIG trata de integridade.',['CEDF','organização']],
    ],
  },
  expediente: {
    subject: 'oficio', discipline: 'Rotinas administrativas', title: 'Organização, comunicação oficial e atendimento',
    intro: 'Pelo manual distrital aprovado pelo Decreto 44.610/2023, escolha o documento segundo finalidade, interlocutor e providência.',
    items: [
      ['Ata', 'Registrar decisões, participantes e ocorrências de reunião é finalidade da ata.', 'A ata deve inventar opiniões ausentes para tornar o relato equilibrado.', 'Registre fielmente a reunião, os encaminhamentos e quem ficou responsável.',['reunião','deliberação']],
      ['Despacho', 'Um despacho pode encaminhar os autos à unidade responsável para diligência.', 'Um despacho de simples encaminhamento comprova o deferimento do pedido.', 'Leia o verbo que define a providência. Distinguir instrução de decisão evita promessas ao usuário.',['processo','encaminhamento']],
      ['Ofício', 'Uma comunicação oficial deve identificar o assunto e o destinatário.', 'Um elogio pessoal extenso torna um ofício necessariamente mais impessoal.', 'Use linguagem clara, tratamento adequado e pedido preciso. Verifique também o padrão de memorando do GDF.',['comunicação','formalidade']],
      ['Relatório', 'Uma tabela com período, unidade e fonte torna a análise verificável.', 'Somar percentuais de turmas com tamanhos diferentes sempre dá o percentual da escola.', 'Reúna numeradores e denominadores antes de calcular o índice global. Explique achados e pendências.',['fatos','análise']],
      ['Atendimento', 'Orientar em linguagem acessível e registrar o encaminhamento facilita acompanhar a demanda.', 'Expor dados de outro aluno ajuda a justificar qualquer atraso na fila.', 'Informe canal, prazo e protocolo. Ao organizar prioridades, preserve a privacidade da comunidade escolar.',['escuta','orientação']],
    ],
  },
  arquivo: {
    subject: 'administracao', discipline: 'Documentos e informações', title: 'Protocolo, arquivo e destinação',
    intro: 'Reconstrua o caminho de um requerimento no SEI. A Lei distrital 2.545/2000 orienta a política de arquivos.',
    items: [
      ['Protocolo', 'Registrar a entrada facilita localizar e distribuir o expediente.', 'A expedição é o primeiro ato de recebimento de um documento externo.', 'Entrada, registro, distribuição, tramitação e saída deixam evidências diferentes.',['registro','tramitação']],
      ['Arquivo corrente', 'Um documento frequentemente consultado pelo setor produtor costuma integrar a fase corrente.', 'Todo documento recente tem automaticamente valor histórico permanente.', 'A frequência de uso administrativo orienta a fase corrente. O valor permanente depende de avaliação.',['consulta frequente','uso']],
      ['Arquivo intermediário', 'Documentos de uso eventual podem aguardar destinação em arquivo intermediário.', 'Transferir documentos ao intermediário equivale a eliminá-los.', 'Transferência altera a fase de guarda. O recolhimento destina documentos à guarda permanente.',['guarda','prazo']],
      ['Temporalidade', 'A tabela indica períodos de guarda e destinação por classe documental.', 'Falta de espaço basta para eliminar qualquer processo antigo.', 'Consulte classificação e tabela, observe avaliação, autorização e procedimentos formais.',['avaliação','destino']],
      ['Digitalização', 'Integridade e rastreabilidade importam na digitalização com efeitos legais.', 'Fotografar um documento sempre autoriza descartar o original.', 'O Decreto 10.278/2020 disciplina requisitos. Verifique restrições e valor histórico antes de qualquer descarte.',['cópia','preservação']],
    ],
  },
  digital: {
    subject: 'informatica', discipline: 'Informática', title: 'Windows 11, Microsoft 365 e Google Workspace',
    intro: 'Antes de copiar uma fórmula, determine quais referências devem permanecer fixas. Antes de compartilhar um arquivo, verifique o perfil do destinatário.',
    items: [
      ['Atalho', 'Apagar só um atalho do Windows normalmente preserva o arquivo de destino.', 'Alterar a extensão de um documento transforma necessariamente seu formato interno.', 'O atalho é um apontador. O formato depende da codificação e requer conversão compatível.',['referência','arquivo']],
      ['Planilhas', 'Ao copiar =A2*$B$1 uma linha abaixo, a referência B1 fica fixa.', 'Aplicar filtro de linhas apaga definitivamente os registros ocultos.', 'O cifrão fixa coordenadas. Filtros afetam a exibição, e gráficos devem representar o conjunto pretendido.',['fórmula','célula']],
      ['Permissões', 'O acesso de leitura pode ser suficiente para consultar um documento na nuvem.', 'Todo destinatário de um link do Drive recebe edição automaticamente.', 'No Drive ou OneDrive, confira público e permissão. Restrinja edição e revise links antigos.',['leitura','edição']],
      ['Segurança', 'Uma cópia separada e testada favorece recuperação após perda de dados.', 'Usar dois segredos memorizados constitui necessariamente autenticação em dois fatores.', 'Combine fatores diferentes. Confira remetente e domínio por canal confiável e mantenha cópias recuperáveis.',['fraude','prevenção']],
      ['IA generativa', 'Uma minuta produzida por IA exige checagem humana de referências e informações.', 'Uma resposta fluente comprova a autenticidade das normas citadas.', 'Delimite tarefa e formato da minuta. Confira fontes primárias, direitos autorais e proteção de dados antes de usar o texto.',['minuta','validação']],
    ],
  },
  execucao: {
    subject: 'administracao', discipline: 'Rotinas administrativas', title: 'Conferência de processos e prestação de contas',
    intro: 'Acompanhe uma aquisição escolar do pedido ao encerramento. Confira as regras do Decreto distrital 44.330/2023.',
    items: [
      ['Pendência', 'Registrar qual comprovante falta facilita a instrução do pedido.', 'Uma pasta com arquivos numerosos garante que todos os requisitos foram satisfeitos.', 'Compare a documentação com uma lista de requisitos. Identifique responsável e prazo de saneamento.',['requisito','regularização']],
      ['Cronograma', 'Uma etapa que depende de vistoria deve considerar o prazo dessa vistoria.', 'Ordenar atividades apenas pela chegada elimina dependências entre tarefas.', 'Mapeie entradas, responsáveis, dependências, saídas e datas. Controle o avanço de cada entrega.',['prazo','dependência']],
      ['Suprimento de fundos', 'O regime de adiantamento exige prestação de contas.', 'A entrega antecipada de numerário elimina a necessidade de empenho.', 'O art. 68 da Lei 4.320 vincula o adiantamento a despesas excepcionais previstas em lei e a empenho prévio.',['adiantamento','prestação de contas']],
      ['Conciliação', 'Comparar extrato e comprovantes pode revelar um pagamento em duplicidade.', 'Saldos finais iguais garantem que cada lançamento corresponde à transação correta.', 'Confira datas, valores, favorecidos e documentação de cada operação, inclusive diferenças que se compensam.',['extrato','comprovante']],
      ['Improbidade', 'O enquadramento por improbidade exige conduta dolosa tipificada.', 'Qualquer erro material, mesmo involuntário, configura automaticamente improbidade.', 'A Lei 8.429 exige verificar tipo e dolo. Outras responsabilidades podem existir mesmo sem improbidade.',['dolo','tipificação']],
    ],
  },
} satisfies Record<string, Unit>
