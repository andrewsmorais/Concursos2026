import type { Unit } from './course-builder'

export const health = {
  sus: {
    subject: 'legislacao', discipline: 'Sistema Único de Saúde', title: 'Reforma sanitária e princípios do SUS',
    intro: 'A Constituição de 1988 trata a saúde como direito de todos. As Leis 8.080 e 8.142 detalham organização e participação.',
    items: [
      ['Universalidade', 'O acesso ao SUS independe de contribuição previdenciária prévia.', 'Somente trabalhadores com carteira assinada podem receber atendimento no SUS.', 'A Constituição rompe com a lógica restrita aos segurados. O art. 196 afirma o direito universal.',['todos','acesso']],
      ['Integralidade', 'Articular promoção, prevenção e tratamento expressa integralidade.', 'Limitar o atendimento à doença já instalada esgota o dever de atenção integral.', 'Observe o conjunto articulado de ações preventivas e assistenciais ao longo das necessidades do usuário.',['cuidado','continuidade']],
      ['Equidade', 'Destinar apoio adicional a territórios mais vulneráveis pode reduzir desigualdades.', 'Equidade obriga a distribuir recursos idênticos a populações com necessidades distintas.', 'Compare necessidades e barreiras de acesso para dimensionar o suporte adequado.',['barreiras','necessidade']],
      ['Descentralização', 'A direção única em cada esfera é compatível com a descentralização do SUS.', 'A gestão do SUS é função exclusiva da União.', 'A direção é exercida pelas instâncias de saúde de cada esfera. O financiamento envolve diferentes entes.',['entes','gestão']],
      ['Regionalização', 'Pactuar referências entre municípios permite organizar serviços especializados em rede.', 'Cada município precisa instalar todos os serviços de alta complexidade em seu território.', 'O Decreto 7.508 organiza a articulação por regiões para integrar serviços de diferentes capacidades.',['rede','território']],
    ],
  },
  aps: {
    subject: 'especificos', discipline: 'Atenção e políticas de saúde', title: 'Atenção primária e redes de cuidado',
    intro: 'Reconstrua o percurso de uma pessoa com condição crônica. Observe primeiro contato, vínculo, referência e retorno.',
    items: [
      ['Primeiro contato', 'A atenção básica é porta de entrada preferencial na rede.', 'Uma urgência só pode entrar no SUS mediante encaminhamento de unidade básica.', 'Preferência é diferente de exclusividade. O Decreto 7.508 também reconhece a atenção de urgência e emergência.',['entrada','acolhimento']],
      ['Longitudinalidade', 'Manter o acompanhamento ao longo do tempo favorece vínculo e continuidade.', 'Somar atendimentos sem identificar usuários comprova vínculo longitudinal.', 'A continuidade envolve uma fonte regular de cuidado e uma relação construída ao longo do tempo.',['vínculo','tempo']],
      ['Coordenação', 'O retorno de informações da atenção especializada facilita coordenar o cuidado.', 'Encaminhar a um especialista encerra necessariamente toda responsabilidade da atenção primária.', 'Integre referência, contrarreferência e seguimento. Verifique se o plano de cuidado chega à equipe de origem.',['referência','retorno']],
      ['Territorialização', 'Conhecer a população adscrita ajuda a planejar a atuação das equipes de Saúde da Família.', 'A adscrição territorial extingue o princípio da universalidade.', 'A equipe conhece necessidades locais e pode articular ações com equipes multiprofissionais e atenção domiciliar.',['população','área']],
      ['Promoção', 'Qualificar espaços comunitários para atividade física é ação intersetorial de promoção.', 'A política de promoção da saúde se limita à prescrição individual.', 'Condições de vida e trabalho também influenciam a saúde. Relacione território, educação e ambientes saudáveis.',['autonomia','condições de vida']],
    ],
  },
  vigilancia: {
    subject: 'especificos', discipline: 'Vigilância em saúde', title: 'Sistemas de informação e indicadores',
    intro: 'Escolha a base conforme a unidade de registro. Compare nascimentos, óbitos, agravos e capacidade instalada.',
    items: [
      ['SINAN', 'O sistema de agravos de notificação apoia o acompanhamento epidemiológico.', 'A lista de notificação compulsória é imutável desde 1975.', 'Consulte o anexo vigente indicado no edital e as atualizações do Ministério da Saúde antes de decidir prazos.',['agravo','notificação']],
      ['SIM', 'Os registros de óbitos alimentam o Sistema de Informações sobre Mortalidade.', 'O SIM é o cadastro nacional de estabelecimentos de saúde.', 'Para estudar causas de morte, busque as declarações de óbito. Para identificar serviços use o CNES.',['óbito','mortalidade']],
      ['SINASC', 'O número de nascidos vivos integra o denominador da mortalidade infantil.', 'O SINASC registra primariamente as autorizações de internação hospitalar.', 'A declaração de nascido vivo é a fonte da série de nascimentos. Internações têm fluxo próprio.',['nascidos vivos','registro']],
      ['CNES', 'O cadastro de estabelecimentos ajuda a mapear a oferta instalada.', 'O número de unidades cadastradas comprova por si o volume de consultas realizadas.', 'Capacidade é diferente de produção. Consulte o SIA para produção ambulatorial e o SIH para hospitalar.',['estabelecimento','estrutura']],
      ['Incidência', 'Casos novos em uma população sob risco interessam à medida de incidência.', 'A prevalência pontual inclui apenas os casos surgidos no próprio dia.', 'Incidência acompanha novos eventos em um período. Prevalência observa casos existentes na população.',['casos novos','população']],
    ],
  },
  seguranca: {
    subject: 'especificos', discipline: 'Segurança do paciente', title: 'Riscos assistenciais e cultura de segurança',
    intro: 'Relacione o Programa Nacional de Segurança do Paciente, a RDC 36 e a NR 32 às barreiras que evitam danos.',
    items: [
      ['Identificação', 'Verificar identificadores distintos reduz o risco de troca de pacientes.', 'O número do quarto é identificador suficiente e estável.', 'Use pelo menos dois identificadores segundo protocolo. A localização muda e não individualiza a pessoa.',['paciente','conferência']],
      ['Evento adverso', 'Um incidente que causa dano ao paciente é evento adverso.', 'Todo incidente interceptado antes de alcançar o paciente produz dano.', 'Considere se a falha alcançou a pessoa e se houve dano. Registre também oportunidades de prevenção.',['incidente','dano']],
      ['Núcleo de segurança', 'O plano de segurança ajuda a identificar e monitorar riscos nos serviços abrangidos pela RDC 36.', 'O núcleo de segurança substitui todos os profissionais na responsabilidade pelo cuidado.', 'A coordenação das ações não retira o papel das equipes na prevenção e na comunicação de riscos.',['prevenção','plano']],
      ['Higiene das mãos', 'A utilização de luvas não elimina os momentos indicados de higiene das mãos.', 'Usar luvas permite ignorar o risco de transmissão entre atendimentos.', 'As barreiras se complementam. Acompanhe adesão ao protocolo e disponibilidade de insumos.',['barreira','infecção']],
      ['Saúde ocupacional', 'A NR 32 orienta a segurança de trabalhadores dos serviços de saúde.', 'A NR 32 cuida exclusivamente do faturamento hospitalar.', 'Distinga a proteção de quem trabalha das regras de financiamento e dos protocolos assistenciais.',['trabalhador','proteção']],
    ],
  },
  politicas: {
    subject: 'legislacao', discipline: 'Atenção e políticas de saúde', title: 'Participação, direitos e legislação distrital',
    intro: 'Compare as responsabilidades de gestão, controle social e formação profissional no SUS.',
    items: [
      ['Conselho de Saúde', 'O conselho atua permanentemente na formulação de estratégias e no controle da execução.', 'O conselho tem natureza exclusivamente consultiva.', 'A Lei 8.142 prevê instância colegiada permanente e deliberativa, com participação da comunidade.',['permanente','deliberação']],
      ['Conferência', 'A conferência avalia a situação de saúde e propõe diretrizes.', 'Conferências de saúde têm periodicidade ordinária anual pela Lei 8.142.', 'A regra ordinária é de quatro anos. A convocação extraordinária é possível.',['diretrizes','participação']],
      ['Humanização', 'Escuta qualificada e participação do usuário são compatíveis com a humanização.', 'Acolhimento se reduz à entrega de senhas na recepção.', 'A relação com o usuário envolve responsabilização e resposta. Examine também condições de trabalho e gestão.',['escuta','vínculo']],
      ['Educação permanente', 'Analisar falhas reais do serviço em equipe pode orientar o aprendizado no trabalho.', 'A educação permanente exige afastar todo debate dos problemas cotidianos.', 'Parta de problemas do processo de trabalho e avalie mudanças na prática.',['prática','aprendizado']],
      ['Carreira distrital', 'A Lei distrital 6.903/2021 integra o estudo da denominação da carreira de especialista.', 'A Lei federal 8.112 substitui a LC 840 como regime geral dos servidores distritais.', 'Associe a evolução da carreira às Leis 87, 3.320, 6.903 e 7.216 indicadas no item 17.2.2.',['regime','atribuições']],
    ],
  },
  pessoas: {
    subject: 'administracao', discipline: 'Gestão organizacional', title: 'Estrutura, liderança e competências',
    intro: 'Diante de um problema de equipe, determine se a causa está na estrutura, na capacitação ou no ambiente.',
    items: [
      ['Departamentalização', 'Dividir uma secretaria em finanças e recursos humanos exemplifica estrutura funcional.', 'Organizar unidades por região é departamentalização por função.', 'Identifique o critério de agrupamento. Especialidade e território geram estruturas diferentes.',['estrutura','agrupamento']],
      ['Recrutamento', 'Atrair pessoas com o perfil desejado antecede a seleção.', 'Recrutamento e decisão final de escolha são necessariamente a mesma etapa.', 'Recrutar forma o conjunto de candidatos. Selecionar compara o perfil com os requisitos.',['atração','candidatos']],
      ['Competências', 'Comparar capacidades necessárias e disponíveis permite planejar capacitação.', 'A quantidade de cursos frequentados comprova domínio de toda competência.', 'Identifique conhecimentos, habilidades e atitudes e observe a aplicação no trabalho.',['lacunas','formação']],
      ['Clima', 'Uma pesquisa de percepção pode localizar problemas de comunicação na equipe.', 'Uma pesquisa transversal demonstra definitivamente a causa da rotatividade.', 'O clima reflete percepções. Investigue hipóteses com indicadores de saída, entrevistas e contexto.',['percepção','equipe']],
      ['Liderança', 'Dar retorno específico pode orientar melhoria de desempenho.', 'Delegar uma tarefa elimina toda necessidade de acompanhamento.', 'Combine entregas e critérios, dê autonomia proporcional e acompanhe resultados sem suprimir o diálogo.',['influência','direção']],
    ],
  },
  qualidade: {
    subject: 'administracao', discipline: 'Gestão organizacional', title: 'Processos, projetos e qualidade',
    intro: 'Escolha uma ferramenta pelo tipo de problema. Um processo recorrente é diferente de um projeto de transformação.',
    items: [
      ['PDCA', 'Confrontar o desempenho obtido com a meta faz parte da verificação.', 'A fase de planejamento consiste em padronizar uma solução ainda não testada.', 'Planeje, execute, verifique e aja sobre os desvios. O ciclo alimenta melhoria contínua.',['ciclo','melhoria']],
      ['BPM', 'Mapear filas e transferências permite identificar gargalos entre setores.', 'A descrição isolada de cargos substitui o mapeamento do fluxo ponta a ponta.', 'Registre entradas, atividades, decisões, responsáveis e saídas de cada processo.',['processo','fluxo']],
      ['Projeto', 'Implantar um novo sistema com prazo definido pode constituir projeto.', 'A operação diária e indefinida do mesmo balcão é um projeto temporário.', 'A entrega singular tem início e fim. Gerenciar o portfólio ajuda a selecionar iniciativas alinhadas ao valor esperado.',['entrega','prazo']],
      ['Scrum', 'A retrospectiva oferece à equipe oportunidade de melhorar sua forma de trabalhar.', 'A reunião diária tem por finalidade principal aprovar o orçamento anual.', 'O Scrum Guide 2020 distingue inspeção do progresso em direção à meta da Sprint de melhoria do próprio processo.',['sprint','inspeção']],
      ['Qualidade', 'Registrar não conformidades e investigar causas favorece a melhoria.', 'Uma certificação de sistema de gestão garante ausência de defeitos para sempre.', 'A ISO 9001 orienta processos e melhoria. Diferencie corrigir um defeito e eliminar sua causa.',['usuário','requisito']],
    ],
  },
  financas: {
    subject: 'administracao', discipline: 'Orçamento público', title: 'Demonstrações, receitas e responsabilidade fiscal',
    intro: 'Separe estoques patrimoniais, fluxos financeiros e estágios orçamentários antes de calcular indicadores.',
    items: [
      ['Liquidez corrente', 'Ativo circulante de 300 e passivo circulante de 200 dão índice 1,5.', 'Liquidez corrente maior que um garante caixa disponível hoje para cada vencimento.', 'Divida ativo circulante pelo passivo circulante. Prazos de recebimento e conversão dos estoques importam.',['ativo circulante','passivo circulante']],
      ['Receita', 'Arrecadação e recolhimento são fases distintas da receita pública.', 'Todas as receitas passam obrigatoriamente pelo lançamento tributário.', 'O agente arrecada e depois recolhe ao Tesouro. O lançamento só se aplica às receitas pertinentes.',['entrada','classificação']],
      ['Restos a pagar', 'Despesa empenhada e não paga até 31 de dezembro pode ser inscrita em restos a pagar.', 'Restos a pagar processados ainda aguardam liquidação.', 'Os processados passaram pela liquidação. Separe-os das despesas de exercícios anteriores previstas no art. 37 da Lei 4.320.',['empenho','saldo']],
      ['Unidade', 'Consolidar o orçamento de cada ente em uma lei é compatível com a unidade orçamentária.', 'O princípio do orçamento bruto autoriza apresentar receitas apenas líquidas de despesas.', 'Unidade trata da consolidação. Orçamento bruto exige valores integrais, sem deduções indevidas.',['orçamento','integração']],
      ['Responsabilidade fiscal', 'Prevenir riscos e corrigir desvios integra a gestão fiscal responsável.', 'O acompanhamento fiscal só começa depois de encerrado o exercício.', 'A LC 101 articula planejamento, transparência e controle ao longo da execução. Distinga o regime federal da LC 200/2023.',['limites','controle']],
    ],
  },
  saudeGestao: {
    subject: 'administracao', discipline: 'Gestão pública em saúde', title: 'Planejamento, financiamento e ouvidoria',
    intro: 'Acompanhe uma meta de acesso desde o plano até o relatório de gestão. Cruze execução física e financeira.',
    items: [
      ['Plano de Saúde', 'O diagnóstico das necessidades orienta diretrizes e metas plurianuais.', 'O plano de saúde serve apenas para registrar pagamentos passados.', 'O planejamento parte da situação de saúde e define resultados pretendidos para quatro anos.',['diretrizes','objetivos']],
      ['Programação anual', 'A PAS operacionaliza em cada ano as intenções do plano de saúde.', 'A PAS substitui o plano plurianual de saúde por um balanço contábil.', 'A programação detalha ações, recursos previstos e metas anuais.',['ações','metas']],
      ['Relatório de gestão', 'O RAG permite comparar os resultados anuais com a programação.', 'Um relatório de gestão deve omitir metas não atingidas.', 'O exame das diferenças orienta ajustes. Relacione execução e transparência às exigências da LC 141.',['resultado','execução']],
      ['Ouvidoria', 'Uma sugestão de novo horário pode subsidiar melhoria do serviço.', 'A ouvidoria deve tratar elogio, denúncia e reclamação como manifestações idênticas.', 'Classifique a manifestação, encaminhe ao setor adequado e acompanhe a resposta preservando dados pessoais.',['manifestação','retorno']],
      ['Carta de serviços', 'Informar requisitos, canais e prazos facilita o exercício dos direitos do usuário.', 'A carta de serviços da Lei 13.460 é um relatório interno reservado à direção.', 'O compromisso divulgado permite ao cidadão conhecer e avaliar o padrão do atendimento.',['acesso','compromissos']],
    ],
  },
  ferramentas: {
    subject: 'administracao', discipline: 'Administração pública', title: 'Diagnóstico, priorização e decisão',
    intro: 'Use os dados da fila de espera para selecionar problemas, identificar causas e acompanhar o plano de ação.',
    items: [
      ['GUT', 'Avaliar gravidade, urgência e tendência ajuda a ordenar problemas.', 'A matriz GUT mede exclusivamente o custo de aquisição.', 'Compare impacto, pressão de tempo e evolução sem intervenção. Com notas 4, 3 e 2, o produto é 24.',['urgência','tendência']],
      ['5W2H', 'Indicar o responsável e o prazo ajuda a transformar a decisão em plano de ação.', 'O 5W2H exclui do planejamento a estimativa de custo.', 'Descreva o que, por que, onde, quando, quem, como e quanto custará.',['responsável','custo']],
      ['Balanced Scorecard', 'Um mapa de objetivos pode relacionar aprendizado, processos e resultados.', 'O BSC exige reduzir todo desempenho a um único indicador financeiro.', 'Traduza estratégia em objetivos, indicadores, metas e iniciativas por perspectiva.',['perspectivas','estratégia']],
      ['Pareto', 'Ordenar as causas mais frequentes ajuda a escolher onde investigar primeiro.', 'O gráfico de Pareto prova a causalidade de todo evento observado.', 'A concentração de ocorrências orienta prioridades. Causas de baixa frequência também podem ter alta gravidade.',['frequência','prioridade']],
      ['Controle', 'Uma conferência antes da autorização pode evitar um pagamento indevido.', 'Só há controle se a falha já tiver produzido prejuízo.', 'Separe prevenção, acompanhamento durante a execução e controle posterior.',['medida','correção']],
    ],
  },
  riscos: {
    subject: 'administracao', discipline: 'Integridade e governança', title: 'Risco, conformidade e proteção de dados em saúde',
    intro: 'Aplique a estrutura de liderança, estratégia e controle do Decreto 9.203/2017 a uma situação de acesso indevido.',
    items: [
      ['Risco residual', 'Mesmo após um controle eficaz pode restar exposição a risco.', 'O risco inerente é calculado apenas depois de aplicadas todas as salvaguardas.', 'O risco inerente antecede a resposta. O residual permanece depois das medidas adotadas.',['controle','exposição']],
      ['Conformidade', 'Treinamento e canais de comunicação ajudam a aplicar o código de conduta.', 'A mera publicação de um código garante a conformidade de todas as operações.', 'Defina procedimentos, comunique-os, monitore sua aplicação e responda aos desvios.',['normas','integridade']],
      ['Base legal', 'O tratamento de dados sensíveis precisa se enquadrar em hipótese legal adequada.', 'O consentimento é a única hipótese legal para tratamento de dados de saúde.', 'O art. 11 da LGPD prevê hipóteses específicas, inclusive tutela da saúde nas condições legais.',['finalidade','tratamento']],
      ['Direito do titular', 'O titular pode pedir correção de dado inexato.', 'O titular pode exigir a destruição imediata de todo registro sujeito a guarda legal.', 'O pedido deve ser avaliado considerando direitos do titular e as obrigações de conservação.',['acesso','correção']],
      ['ANPD', 'A autoridade nacional tem atribuições de fiscalização da proteção de dados.', 'A ANPD substitui o gestor da unidade nas decisões diárias de atendimento.', 'Diferencie a autoridade reguladora, o controlador que decide sobre o tratamento e o operador que o realiza.',['regulação','fiscalização']],
    ],
  },
} satisfies Record<string, Unit>
