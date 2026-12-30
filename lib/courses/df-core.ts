import type { Unit } from './course-builder'

export const core = {
  leitura: {
    subject: 'portugues', discipline: 'Língua Portuguesa', title: 'Leitura, coesão e relações de sentido',
    intro: 'Sublinhe a pista textual e reescreva a relação antes de substituir o conector.',
    items: [
      ['Concessão', 'Em “Embora chova, a unidade abrirá”, a chuva é obstáculo insuficiente.', '“Apesar da chuva, abrimos” atribui à chuva a causa da abertura.', 'A expectativa era fechar. O fato contrário se realiza mesmo com a dificuldade.',['embora','obstáculo']],
      ['Condição', '“Só entra quem se identifica” exige identificação para entrar.', '“Só entra quem se identifica” garante que todo identificado entrará.', 'Um requisito necessário pode coexistir com outro, como possuir agendamento.',['hipótese','condição necessária']],
      ['Referência', 'Em “A equipe leu a ata e a aprovou”, o último “a” retoma a ata.', 'Em “A equipe redigiu o ofício e o enviou”, ambos os “o” são artigos.', 'Antes do nome há artigo. Como complemento do verbo, o pronome evita repetir o objeto.',['retomada','pronome']],
      ['Inferência', '“Voltou a atender” permite inferir atendimento anterior.', '“Alguns faltaram” permite concluir com certeza que a maioria faltou.', 'Procure o sentido pressuposto pelo verbo e respeite o alcance dos quantificadores.',['pista','conclusão']],
      ['Finalidade', 'Em “Revisou o formulário para evitar erros”, a oração final indica intenção.', '“Estudou para passar” informa que o estudante foi aprovado.', 'A meta orienta a ação. Sua realização precisaria de confirmação no texto.',['intenção','para que']],
    ],
  },
  norma: {
    subject: 'portugues', discipline: 'Língua Portuguesa', title: 'Sintaxe, regência e escrita formal',
    intro: 'Identifique o núcleo do sujeito e a regência antes de julgar uma reescrita.',
    items: [
      ['Concordância', '“Faltam três assinaturas” apresenta sujeito posposto no plural.', '“Houveram dúvidas” está adequado ao padrão formal.', 'Faltar concorda com o sujeito. Haver com sentido de existir fica no singular.',['núcleo','verbo']],
      ['Crase', '“Encaminhei o pedido à diretora” reúne preposição e artigo.', 'Em “a partir de amanhã”, deve-se acentuar o primeiro a.', 'Troque diretora por diretor e observe “ao”. O infinitivo partir dispensa o artigo feminino.',['regência','artigo']],
      ['Pontuação', 'Em “Senhores, aguardem”, a vírgula isola o vocativo.', 'Uma pausa na fala justifica a vírgula em “Os relatórios, chegaram”.', 'O chamamento fica isolado. Evite separar o sujeito de seu predicado por mera pausa.',['sujeito','vírgula']],
      ['Voz passiva', '“Publicam-se editais” equivale a “Editais são publicados”.', '“Precisa-se de técnicos” deve passar a “Precisam-se de técnicos”.', 'Na passiva, editais é sujeito. Com precisar de, o se indetermina o sujeito e o verbo fica no singular.',['paciente','agente']],
      ['Ortografia', '“O servidor mantém” e “os servidores mantêm” distinguem o número verbal.', '“Eles tem acesso” dispensa acento porque tem é monossílabo.', 'Ter e vir usam circunflexo na terceira pessoa do plural. Os derivados distinguem mantém de mantêm.',['grafia','contexto']],
    ],
  },
  ride: {
    subject: 'gerais', discipline: 'Distrito Federal e RIDE', title: 'Território, economia e Lei Orgânica',
    intro: 'Separe as funções do Distrito Federal das iniciativas que dependem de cooperação com municípios vizinhos.',
    items: [
      ['RIDE', 'Planejar o transporte entre o DF e municípios do Entorno é um problema de escala regional.', 'A criação da RIDE incorporou ao DF os municípios participantes.', 'A LC 94/1998 viabiliza articulação administrativa. Os limites políticos dos entes permanecem.',['integração','Entorno']],
      ['Regiões administrativas', 'Uma administração regional integra a organização administrativa do DF.', 'Cada região administrativa elege seu prefeito municipal.', 'O art. 32 da Constituição veda a divisão do DF em municípios. Há descentralização administrativa territorial.',['gestão local','DF']],
      ['Competências', 'O DF reúne competências legislativas reservadas aos estados e aos municípios.', 'A Câmara Legislativa do DF exerce função jurisdicional típica.', 'A Lei Orgânica organiza o DF. À Câmara cabem legislação e fiscalização, e ao Executivo a administração.',['atribuições','entes']],
      ['Mobilidade pendular', 'Morar no Entorno e ir diariamente a Brasília trabalhar exemplifica deslocamento pendular.', 'A circulação cotidiana para estudar pressupõe mudança definitiva de residência.', 'Observe a frequência de ida e volta. Empregos e serviços concentrados em um polo geram fluxos regulares.',['ida','retorno']],
      ['Interiorização', 'A inauguração de Brasília em 1960 alterou a posição da capital no território nacional.', 'Brasília foi erguida antes de se iniciar qualquer ocupação do Planalto Central.', 'A nova capital deslocou funções políticas para o interior de uma região que já possuía comunidades e atividades econômicas.',['capital','ocupação']],
    ],
  },
  mulheres: {
    subject: 'legislacao', discipline: 'Políticas para mulheres', title: 'Proteção, autonomia e políticas distritais',
    intro: 'Relacione cada ação pública a seu objetivo, público e indicador de acompanhamento.',
    items: [
      ['II PDPM', 'O Decreto distrital 42.590/2021 é referência para o planejamento de ações em favor das mulheres.', 'Uma lista de despesas, por si, mede a redução da desigualdade de gênero.', 'O II Plano Distrital articula eixos, metas e ações. Compare resultados e recursos empregados.',['plano','eixos']],
      ['Autonomia econômica', 'Ampliar acesso à qualificação e à renda pode reduzir dependência financeira.', 'Contar matrículas comprova que todas as inscritas conseguiram emprego.', 'Diferencie oferta de formação, conclusão do curso e inserção no mercado.',['renda','trabalho']],
      ['Violência patrimonial', 'Reter documentos pessoais da companheira pode configurar violência patrimonial.', 'A destruição de instrumentos de trabalho da companheira só é relevante se houver agressão física.', 'O art. 7º da Lei Maria da Penha distingue dano patrimonial de lesão corporal.',['bens','retenção']],
      ['Rede de proteção', 'A articulação entre saúde, assistência e segurança evita encaminhamentos sem continuidade.', 'O acolhimento exige publicar os dados pessoais da mulher para toda a comunidade.', 'A rede identifica necessidades e organiza o encaminhamento ao serviço competente com proteção da privacidade.',['acolhimento','serviços']],
      ['Monitoramento', 'Comparar territórios com populações diferentes exige atenção ao denominador do indicador.', 'O aumento de registros prova isoladamente que cresceu a incidência de violência.', 'Mudanças no acesso aos canais de denúncia também alteram os registros. Verifique cobertura e período.',['metas','indicadores']],
    ],
  },
  socorro: {
    subject: 'gerais', discipline: 'Primeiros socorros', title: 'Reconhecimento da emergência e acionamento do socorro',
    intro: 'Em um caso de prova, reconheça a urgência e acione profissionais. Siga a orientação da regulação do SAMU.',
    items: [
      ['Segurança da cena', 'Uma ameaça elétrica ainda ativa exige avaliar a segurança antes da aproximação.', 'O observador deve tocar imediatamente na vítima ainda em contato com fio energizado.', 'Identifique riscos para a vítima e para quem ajuda. Uma segunda vítima dificulta o resgate.',['ameaça','proteção']],
      ['SAMU', 'Ao ligar para 192, indicar o endereço e descrever o estado da vítima ajuda a regulação.', 'Para chamar o SAMU é indispensável conhecer o diagnóstico definitivo.', 'Informe localização, referências e sinais observáveis. O regulador orienta a resposta adequada.',['192','localização']],
      ['Crise convulsiva', 'Durante uma convulsão, afastar objetos próximos reduz o risco de trauma.', 'Para proteger a língua durante convulsão deve-se colocar um objeto entre os dentes.', 'Proteja o entorno e a cabeça sem conter a pessoa nem introduzir objetos na boca.',['espaço livre','orientação']],
      ['Intoxicação', 'Informar ao serviço de emergência qual produto está envolvido ajuda a orientar a assistência.', 'Em toda suspeita de ingestão tóxica cabe induzir vômito por iniciativa própria.', 'A conduta depende do agente. Preserve informações da embalagem e procure orientação especializada imediatamente.',['produto','ajuda especializada']],
      ['Parada cardiorrespiratória', 'Inconsciência com ausência de respiração normal exige resposta imediata.', 'Respiração agônica de pessoa inconsciente é sinal suficiente de estabilidade.', 'Reconheça a emergência, acione o 192 e siga as orientações de suporte básico de vida sem esperar melhora espontânea.',['urgência','192']],
    ],
  },
  modelo: {
    subject: 'administracao', discipline: 'Administração pública', title: 'Modelos, reformas e governança',
    intro: 'Compare o que legitima uma decisão em cada modelo e identifique os mecanismos de controle.',
    items: [
      ['Patrimonialismo', 'Confundir os recursos da repartição com bens da família do gestor é traço patrimonialista.', 'O uso do cargo para favorecer parentes caracteriza impessoalidade burocrática.', 'O patrimônio público atende ao interesse coletivo. Apropriação privada e favoritismo comprometem essa separação.',['confusão de bens','favorecimento']],
      ['Burocracia', 'A seleção por mérito e as rotinas formais integram o modelo burocrático.', 'Para Weber, a autoridade legal deriva exclusivamente do carisma pessoal.', 'Regras gerais e competências definidas tornam decisões previsíveis e reduzem personalismos.',['regras','impessoalidade']],
      ['Gerencialismo', 'Pactuar metas e medir entregas ao cidadão expressa orientação gerencial.', 'A reforma gerencial de 1995 dispensou os gestores do princípio da legalidade.', 'A gestão por resultados amplia o foco no desempenho sem eliminar limites jurídicos.',['resultado','cidadão']],
      ['Governança', 'Avaliar cenários, direcionar e monitorar a gestão são funções de governança.', 'Governabilidade equivale à conferência diária das notas fiscais do almoxarifado.', 'Governabilidade envolve condições políticas para governar. Governança dirige e acompanha a gestão.',['direção','controle']],
      ['Prestação de contas', 'Explicar as causas de uma meta descumprida é parte da accountability.', 'Publicar só o nome do dirigente satisfaz todo o dever de prestar contas.', 'A sociedade precisa conhecer resultados, justificativas e responsabilidades pela condução das políticas.',['evidências','transparência']],
    ],
  },
  estrategia: {
    subject: 'administracao', discipline: 'Administração pública', title: 'Planejamento e análise de desempenho',
    intro: 'Parta da missão da organização, escolha um resultado e defina como observá-lo.',
    items: [
      ['Estratégia', 'Definir uma visão de futuro orienta decisões de longo prazo.', 'O horário individual de uma tarefa substitui o plano estratégico institucional.', 'A estratégia define rumo, o plano tático distribui metas por área e o operacional descreve tarefas.',['objetivo','prioridade']],
      ['SWOT', 'A falta de pessoal qualificado no próprio setor pode ser uma fraqueza interna.', 'Aumento externo de demanda é necessariamente uma força interna.', 'Forças e fraquezas são internas. Oportunidades e ameaças vêm do ambiente externo.',['interno','externo']],
      ['Eficiência', 'Com qualidade constante, produzir os mesmos serviços com menos horas eleva a produtividade.', 'Atingir a meta de atendimentos prova que se usou o mínimo de recursos.', 'Eficiência relaciona produção e recursos. Eficácia compara entrega e meta.',['recursos','produto']],
      ['Efetividade', 'Reduzir o abandono após uma intervenção é um resultado social a investigar.', 'Apenas contar reuniões basta para medir o impacto social de um programa.', 'Verifique a mudança na realidade da população e investigue a contribuição da ação.',['impacto','mudança']],
      ['Indicador', 'Concluir 45 de 60 pedidos no prazo corresponde a 75%.', 'Reduzir a taxa de atraso de 20% para 15% representa queda relativa de 5%.', 'Divida a parte pelo total. A queda é de cinco pontos percentuais ou 25% do valor inicial.',['base','medida']],
    ],
  },
  estado: {
    subject: 'direito', discipline: 'Direito administrativo', title: 'Estrutura administrativa e atos',
    intro: 'Descubra primeiro se há uma nova pessoa jurídica. Depois identifique quem pratica o ato e com qual fundamento.',
    items: [
      ['Desconcentração', 'Criar departamentos na mesma secretaria distribui competências internamente.', 'Criar uma diretoria interna gera automaticamente uma nova autarquia.', 'A desconcentração reorganiza órgãos dentro da mesma pessoa jurídica.',['órgãos','mesma entidade']],
      ['Descentralização', 'Uma autarquia integra a administração indireta e tem personalidade própria.', 'O vínculo entre secretaria e autarquia é de hierarquia interna irrestrita.', 'A entidade possui autonomia nos limites legais e está sujeita a controle finalístico.',['entidades','atribuição']],
      ['Competência', 'O agente deve atuar dentro da atribuição prevista pela norma.', 'O simples interesse do chefe cria competência legal para aplicar qualquer sanção.', 'A competência delimita quem pode decidir. Sua fonte é a ordem jurídica.',['autoridade','limites']],
      ['Motivação', 'Indicar razões de fato e de direito permite controlar a decisão.', 'A motivação consiste apenas em identificar o destinatário do ato.', 'Os fundamentos explicam a relação entre os fatos provados e a norma aplicada.',['fundamentos','decisão']],
      ['Autotutela', 'Vício de legalidade pode levar à anulação de um ato administrativo.', 'A revogação é a forma própria de sanar ilegalidade originária.', 'A revogação reavalia conveniência de ato válido. Diante de ilegalidade avalie anulação ou possibilidade de convalidação.',['revisão','atos próprios']],
    ],
  },
  orcamento: {
    subject: 'administracao', discipline: 'Orçamento público', title: 'Planejamento e execução da despesa',
    intro: 'Siga a compra de material desde a autorização orçamentária até a saída do dinheiro.',
    items: [
      ['PPA', 'O plano plurianual organiza diretrizes, objetivos e metas de médio prazo.', 'A cada nota fiscal recebida é necessário aprovar novo PPA.', 'O plano estrutura programas plurianuais. O detalhamento anual ocorre na lei de orçamento.',['objetivos','programas']],
      ['LDO', 'A lei de diretrizes orçamentárias orienta a elaboração da LOA.', 'Emitir ordens bancárias é função típica da LDO.', 'Diretrizes e prioridades orientam a proposta de orçamento e a política fiscal.',['metas','prioridades']],
      ['LOA', 'A lei orçamentária anual estima receitas e fixa despesas.', 'A simples existência de dotação comprova a entrega do material contratado.', 'A previsão orçamentária autoriza gastos dentro de limites. O recebimento exige verificação própria.',['receita','despesa']],
      ['Empenho', 'O empenho cria obrigação de pagamento pendente ou não de condição.', 'Como regra, o setor pode realizar despesa sem prévio empenho.', 'Os arts. 58 e 60 da Lei 4.320 tratam da reserva do crédito e da exigência de empenho prévio.',['dotação','reserva']],
      ['Liquidação', 'Conferir entrega, valor e credor antecede o pagamento regular.', 'Liquidar uma compra significa necessariamente transferir dinheiro ao fornecedor.', 'O art. 63 da Lei 4.320 trata da verificação do direito do credor. O pagamento ocorre depois.',['entrega','verificação']],
    ],
  },
  compras: {
    subject: 'legislacao', discipline: 'Contratações públicas', title: 'Planejamento e execução contratual',
    intro: 'Antes de escolher a forma de contratação, descreva o problema e as características essenciais da solução.',
    items: [
      ['Planejamento', 'O estudo técnico preliminar examina a necessidade e alternativas para atendê-la.', 'Escolher primeiro a marca preferida e só depois inventar a demanda demonstra planejamento adequado.', 'A necessidade pública orienta a solução. A indicação de marca exige hipótese admissível e justificativa.',['necessidade','estudo técnico']],
      ['Estimativa', 'Preços comparáveis pressupõem escopo, quantidades e condições de entrega compatíveis.', 'O preço de uma caixa com dez unidades equivale ao unitário para comparar propostas.', 'Converta valores para a mesma unidade e documente as fontes e o método da pesquisa.',['mercado','preços']],
      ['Pregão', 'Bens comuns podem ser descritos por padrões usuais de mercado.', 'O caráter comum depende apenas do valor total estimado.', 'A Lei 14.133 define o cabimento do pregão pelas características objetivas do objeto e pelas exceções legais.',['bem comum','disputa']],
      ['Contratação direta', 'A inviabilidade de competição caracteriza a inexigibilidade.', 'A dispensa de licitação dispensa também a formalização da escolha e do preço.', 'Distinga dispensa prevista em lei de competição inviável. O art. 72 exige instrução do processo em ambas.',['dispensa','inexigibilidade']],
      ['Fiscalização', 'O fiscal registra ocorrências na execução e comunica o que ultrapassa sua competência.', 'O aceite de um bem defeituoso é obrigatório se o fornecedor emitiu a nota fiscal.', 'Compare entrega e contrato. Registre a divergência e solicite a correção conforme as atribuições do fiscal.',['entrega','ocorrências']],
    ],
  },
  privacidade: {
    subject: 'legislacao', discipline: 'Transparência e dados', title: 'Acesso à informação, integridade e LGPD',
    intro: 'Antes de divulgar uma planilha, identifique a finalidade pública e os campos que revelam pessoas.',
    items: [
      ['Transparência ativa', 'Divulgar espontaneamente informações de interesse coletivo é transparência ativa.', 'Responder a um pedido individual é exemplo típico de divulgação espontânea.', 'A transparência passiva depende de solicitação. A ativa antecipa dados de interesse público.',['divulgação','iniciativa']],
      ['Dado sensível', 'Dados de saúde vinculados a uma pessoa natural exigem proteção específica.', 'Trocar o nome pelo número de prontuário torna qualquer documento irreversivelmente anônimo.', 'Uma chave que permite reidentificação mantém o risco. Avalie o conjunto de dados.',['saúde','proteção']],
      ['Necessidade', 'Coletar só os campos pertinentes à finalidade concretiza a minimização.', 'Uma finalidade legítima autoriza coletar qualquer informação disponível.', 'Os dados devem ser adequados, pertinentes e limitados ao necessário para a atividade.',['finalidade','mínimo']],
      ['Controle de acesso', 'A mudança de função justifica revisar permissões no sistema.', 'Uma única conta compartilhada melhora a identificação de quem acessou um registro.', 'Contas individuais e permissões por atividade favorecem rastreabilidade.',['perfil','permissão']],
      ['Integridade', 'Comunicar conflito de interesse ajuda a prevenir favorecimento.', 'Interesse pessoal no resultado de uma contratação reforça a imparcialidade do decisor.', 'Reconheça o conflito e acione os mecanismos previstos no órgão antes da decisão.',['conflitos','prevenção']],
    ],
  },
  bens: {
    subject: 'administracao', discipline: 'Materiais e patrimônio', title: 'Almoxarifado, patrimônio e controle',
    intro: 'Acompanhe a vida de um bem do recebimento ao inventário. Compare quantidade física, registro e responsável.',
    items: [
      ['Recebimento', 'Comparar o material recebido com a especificação do pedido ajuda a detectar divergências.', 'O recebimento físico de dez caixas comprova que o conteúdo satisfaz todos os requisitos.', 'É preciso conferir quantidade, características e integridade com o documento da compra.',['conferência','quantidade']],
      ['Estoque de segurança', 'Uma reserva pode absorver oscilações de consumo durante a reposição.', 'Mais estoque sempre reduz o custo total de armazenagem.', 'Pondere o risco de ruptura contra os custos de espaço e perdas.',['reserva','incerteza']],
      ['Ponto de pedido', 'Consumo diário de 4, prazo de 5 dias e reserva de 6 dão ponto de pedido de 26 unidades.', 'Com consumo diário de 3 e espera de 4 dias, uma reserva de 5 fixa o ponto de reposição em 12.', 'Multiplique consumo médio pelo prazo e some a reserva. Com 3 por dia, 4 dias de espera e reserva de 5, o resultado seria 17.',['consumo','prazo']],
      ['Inventário', 'A contagem física pode revelar divergências no saldo do sistema.', 'Ajustar registros sem apurar diferenças conclui corretamente o inventário.', 'Reconcilie, investigue e documente a causa antes de ajustar saldos.',['contagem','conciliação']],
      ['Tombamento', 'A identificação patrimonial permite rastrear mudanças de localização de um equipamento.', 'A transferência entre setores equivale à baixa definitiva do bem.', 'O registro individual liga o bem ao responsável. Atualize local e carga na movimentação interna.',['identificação','patrimônio']],
    ],
  },
  agentes: {
    subject: 'legislacao', discipline: 'Servidores do DF', title: 'Regime distrital e deveres funcionais',
    intro: 'Consulte a LC distrital 840/2011 e separe a trajetória do servidor das regras da carreira específica.',
    items: [
      ['Concurso', 'O provimento efetivo pressupõe aprovação em concurso público.', 'Uma função de confiança substitui o concurso para ingresso efetivo.', 'Funções de confiança são exercidas por servidores de cargo efetivo. O ingresso segue o art. 37 da Constituição.',['ingresso','seleção']],
      ['Investidura', 'A posse e o efetivo início do exercício são eventos distintos.', 'A aprovação em concurso já equivale ao exercício das funções.', 'Diferencie classificação, ato de nomeação, posse e desempenho das atribuições.',['posse','vínculo']],
      ['Estágio probatório', 'A aptidão para as atribuições do cargo é avaliada durante o estágio.', 'A estabilidade decorre da publicação do resultado da prova escrita.', 'Vincule a estabilidade ao efetivo exercício e à avaliação especial de desempenho nos termos constitucionais.',['avaliação','aptidão']],
      ['Vencimento', 'Uma vantagem remuneratória pode compor a remuneração sem integrar o vencimento básico.', 'Somar todo auxílio indenizatório ao vencimento básico é obrigatório.', 'Identifique o valor do cargo e separe vantagens e indenizações conforme a natureza da parcela.',['cargo','valor básico']],
      ['Desligamento', 'Demissão é penalidade disciplinar.', 'A exoneração a pedido é uma sanção por infração funcional.', 'A vacância pode ter causa não punitiva. Verifique o motivo indicado no ato.',['vacância','motivo']],
    ],
  },
} satisfies Record<string, Unit>
