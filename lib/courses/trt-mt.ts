import type { Unit } from './course-builder'

export const court = {
  pessoas: {
    subject:'administracao',discipline:'Gestão de pessoas',title:'Clima, cultura e desenvolvimento de equipes',
    intro:'Em uma vara, diferencie o que a equipe sente hoje dos valores que orientam o trabalho ao longo de anos. Depois, identifique que intervenção o diagnóstico justifica.',
    items:[
      ['Clima organizacional','Qual conceito descreve a percepção atual da equipe sobre apoio da chefia e condições de trabalho?', 'Uma pesquisa mede a satisfação da unidade após mudar o horário de atendimento. O que está sendo avaliado?', 'A percepção pode mudar com uma nova chefia. Compare pesquisas realizadas antes e depois da mudança.',['percepção','satisfação']],
      ['Cultura organizacional','Como se chama o conjunto de valores e pressupostos compartilhados que orienta a ação do grupo?', 'Novos servidores aprendem um costume que se mantém há décadas na equipe. Qual conceito explica a transmissão dessa prática?', 'Rituais visíveis podem revelar pressupostos que orientam decisões mesmo quando ninguém os escreveu.',['valores','hábitos']],
      ['Gestão por competências','Que modelo mapeia diferenças entre conhecimentos, habilidades e atitudes requeridos e disponíveis?', 'Uma unidade compara competências necessárias ao atendimento com as já dominadas pela equipe. Que modelo adota?', 'Uma lacuna pode orientar capacitação. Falta de equipamento, por si só, pede outra solução.',['lacuna','capacitação']],
      ['Gestão de desempenho','Qual processo pactua metas individuais, acompanha entregas e oferece devolutivas periódicas?', 'A chefia compara entregas com metas e ajusta o plano de trabalho em conversa com o servidor. Que ciclo está em curso?', 'A avaliação é uma etapa. Acompanhamento e planejamento permitem agir antes do encerramento do ciclo.',['metas','devolutiva']],
      ['Mediação de conflitos','Que intervenção usa um terceiro imparcial para facilitar uma solução construída pelas partes?', 'Um facilitador ajuda duas equipes a negociar prazos sem impor a decisão. Qual técnica emprega?', 'A autonomia das partes distingue a facilitação de uma decisão imposta. Identifique interesses comuns antes de formular alternativas.',['facilitação','acordo']],
    ],
  },
  direitos: {
    subject:'direito',discipline:'Direitos humanos',title:'Tratados e proteção dos direitos fundamentais',
    intro:'Separe o documento internacional, o tema que ele protege e o mecanismo de controle. Verifique o rito de aprovação antes de atribuir hierarquia constitucional a um tratado.',
    items:[
      ['Declaração Universal','Qual documento proclamado em 1948 reúne direitos civis, políticos e sociais?', 'Qual declaração da Assembleia Geral da ONU reconhece que todos nascem livres e iguais em dignidade e direitos?', 'É uma declaração de referência. Os dois pactos de 1966 assumem a forma de tratados.',['ONU','1948']],
      ['Pacto de direitos civis e políticos','Qual dos pactos de 1966 trata expressamente da participação política e do voto?', 'Qual pacto de 1966 protege a liberdade de expressão e as garantias do processo?', 'Associe a participação na vida pública e as liberdades ao eixo civil e político.',['voto','liberdade']],
      ['Pacto de direitos econômicos, sociais e culturais','Qual pacto de 1966 aborda a realização progressiva dos direitos à saúde e à educação?', 'Que pacto de 1966 protege o trabalho e o acesso à vida cultural?', 'A realização progressiva convive com deveres imediatos, como a proibição de discriminação.',['saúde','educação']],
      ['Controle de convencionalidade','Como se chama a verificação da compatibilidade de norma interna com tratado de direitos humanos?', 'Que controle usa a convenção internacional como parâmetro para avaliar uma regra nacional?', 'Identifique o parâmetro invocado. A questão pede a compatibilidade com o compromisso internacional.',['parâmetro','tratado']],
      ['Equivalência a emenda constitucional','Que efeito prevê o art. 5º, § 3º, para tratados de direitos humanos aprovados pelo rito qualificado?', 'Um tratado de direitos humanos é aprovado em dois turnos por três quintos dos membros de cada Casa. Qual o efeito constitucional?', 'Confira os três requisitos em conjunto. A aprovação exige duas Casas, dois turnos em cada uma e o quórum de três quintos.',['dois turnos','três quintos']],
    ],
  },
  acesso: {
    subject:'direito',discipline:'Direitos das pessoas com deficiência',title:'Barreiras e atendimento acessível',
    intro:'O art. 3º da Lei Brasileira de Inclusão distingue obstáculos pelo contexto. Procure primeiro onde está a barreira e depois qual solução garante autonomia.',
    items:[
      ['Desenho universal','Qual princípio orienta projetar um serviço para ampla diversidade de usuários desde a concepção?', 'Uma plataforma nasce utilizável por pessoas com capacidades diversas sem projeto específico para cada perfil. Qual é a abordagem?', 'O planejamento inclusivo desde o início reduz a necessidade de ajustes posteriores.',['autonomia','concepção']],
      ['Adaptação razoável','Como se chama o ajuste necessário ao caso concreto que não gera ônus desproporcional ou indevido?', 'Para garantir igualdade a um usuário, a unidade faz um ajuste individual viável no atendimento. Que conceito se aplica?', 'Considere as necessidades da pessoa no contexto específico. A solução varia conforme a barreira.',['ajuste','caso concreto']],
      ['Barreira arquitetônica','Como classificar uma escada sem alternativa acessível na entrada de um edifício?', 'Um corredor estreito impede o acesso à sala de audiências. Qual é o tipo de barreira?', 'O obstáculo está no edifício. Nas vias e espaços públicos externos, avalie a categoria urbanística.',['edificação','acesso']],
      ['Barreira atitudinal','Como classificar a conduta de ignorar uma pessoa e se dirigir exclusivamente ao acompanhante por preconceito?', 'Qual barreira decorre de um comportamento discriminatório que impede participação em igualdade?', 'O problema está na conduta. Pergunte à própria pessoa como prefere ser atendida.',['conduta','preconceito']],
      ['Tecnologia assistiva','Que categoria inclui recursos de apoio à autonomia como um leitor de tela?', 'Qual é o conceito que abrange dispositivos e estratégias voltados à funcionalidade e à participação da pessoa com deficiência?', 'Combine o recurso com documentos acessíveis. Um leitor de tela depende da estrutura do conteúdo.',['recurso','funcionalidade']],
    ],
  },
  sentido: {
    subject: 'portugues', discipline: 'Língua Portuguesa', title: 'Interpretação, conectivos e redação oficial',
    intro: 'Ao revisar um ofício, mantenha impessoalidade e precisão. Reescreva os períodos e classifique a relação entre as orações.',
    items: [
      ['Concessão', 'Em “Embora estivesse incompleto, o cadastro foi recebido”, que relação a primeira oração estabelece?', 'Em “Ainda que discorde, cumprirei a decisão”, qual relação o conector introduz?', 'O obstáculo anunciado não impede a ação principal. Substituir por “apesar de” exige ajustar a forma verbal.',['embora','contraste']],
      ['Causa', 'Em “A sessão foi remarcada porque faltou energia”, que valor tem a oração subordinada?', 'Em “Como a sala estava cheia, abrimos o auditório”, qual é o valor de “como” no contexto?', 'A oração informa o motivo de um fato ocorrido. O conector “como” também pode ter outros valores conforme o contexto.',['motivo','porque']],
      ['Condição', 'Em “Se tiver procuração, poderá representar a empresa”, que relação introduz “se”?', 'Em “Salvo se chover, sairemos cedo”, a ressalva apresenta qual circunstância?', 'A realização da ação depende de uma hipótese. Cuidado com se como pronome ou introdução de pergunta indireta.',['hipótese','se']],
      ['Finalidade', 'Em “O aviso foi republicado para que todos tivessem ciência”, qual relação é marcada?', 'Em “Redigiu o manual a fim de orientar os usuários”, qual o sentido do trecho iniciado por “a fim de”?', 'O segmento apresenta o propósito da ação. A intenção não garante o resultado.',['objetivo','para que']],
      ['Consequência', 'Em “Tão extensa era a fila que a espera chegou a duas horas”, a segunda oração expressa o quê?', 'Em “A equipe trabalhou tanto que terminou antes do prazo”, qual o valor da oração finalizada por “prazo”?', 'A correlação entre intensidade e que introduz o efeito produzido. Diferencie resultado de objetivo.',['efeito','tanto que']],
    ],
  },
  numeros: {
    subject: 'logica', discipline: 'Matemática e raciocínio lógico', title: 'Proporção, estatística e dedução',
    intro: 'Converta a situação em uma operação antes de ler as opções. Teste se o resultado tem a unidade solicitada.',
    items: [
      ['12', 'Dos 60 processos, 20% voltaram para ajustes. Quantos voltaram?', 'Em uma lista ordenada com 4, 9, 12, 19 e 28, qual a mediana?', 'Multiplique 60 por 0,20. Em cinco valores ordenados, a mediana ocupa a terceira posição.',['percentual','mediana']],
      ['15', 'A média de 10, 12 e 23 é quanto?', 'Um lote de 40 pastas foi dividido na razão 3 para 5. Quantas pastas tem a menor parte?', 'A soma de 45 dividida por três dá 15. Na partilha, três das oito partes de cinco cabem ao grupo menor.',['média','partilha']],
      ['18', 'Qual a amplitude dos tempos 7, 13, 16 e 25 minutos?', 'Três servidores processam 12 solicitações em duas horas. Mantido o ritmo, quantas processarão em três horas?', 'Subtraia o mínimo do máximo para obter a amplitude. A taxa conjunta é de seis solicitações por hora.',['amplitude','proporção']],
      ['20', 'Uma fila caiu de 150 para 120 pessoas. Qual o percentual de redução sobre o total inicial?', 'Em um gráfico de setores, 72 graus correspondem a que porcentagem do círculo?', 'A fração 30 sobre 150 equivale a 72 sobre 360. Ambas representam um quinto do total.',['redução','setor']],
      ['24', 'Há 40 pedidos. Todos os 16 urgentes já foram analisados e nenhum outro foi analisado. Quantos restam?', 'Qual o menor múltiplo positivo comum a 6 e 8?', 'A exclusão de outros atendimentos permite subtrair 16 de 40. O MMC combina 8 e 3.',['conjuntos','MMC']],
    ],
  },
  inclusao: {
    subject: 'legislacao', discipline: 'Legislação', title: 'Ética, acessibilidade e sustentabilidade',
    intro: 'Associe o risco à política aplicável. Revise as Resoluções Administrativas 299/2017 e 630/2024 do TRT e as normas do CNJ e CSJT.',
    items: [
      ['Acessibilidade', 'Qual princípio orienta a remoção de barreiras que impedem o uso autônomo dos serviços por pessoas com deficiência?', 'Disponibilizar um documento compatível com leitor de tela atende diretamente a qual objetivo de inclusão?', 'Examine barreiras físicas, comunicacionais, tecnológicas e atitudinais à luz da Convenção e da Lei Brasileira de Inclusão.',['barreiras','autonomia']],
      ['Sustentabilidade', 'A qual política se vincula o Plano de Logística Sustentável previsto na Resolução CNJ 400?', 'O monitoramento de consumo, resíduos e uso racional de recursos se vincula diretamente a qual política do Judiciário?', 'Associe o plano a metas mensuráveis e à política da Justiça do Trabalho da Resolução CSJT 460/2026.',['metas','recursos']],
      ['Prevenção do assédio', 'Que eixo institucional justifica canais de acolhimento para situações de humilhação reiterada no trabalho?', 'Qual tema é tratado pela Resolução Administrativa 630/2024 do TRT-23 ao abordar violência e discriminação no trabalho?', 'Prevenir requer orientação, acolhimento protegido e encaminhamento responsável. Separe cobrança legítima de constrangimento.',['proteção','acolhimento']],
      ['Imparcialidade', 'Qual dever ético impede alterar a ordem dos processos para beneficiar um parente?', 'Qual atributo de isenção está em risco quando interesse privado orienta uma decisão funcional?', 'Priorize critérios objetivos e comunique conflitos. O estatuto de conduta orienta a atuação do servidor.',['isenção','critério']],
      ['Universalidade dos direitos humanos', 'Que característica sustenta que direitos humanos pertencem a todas as pessoas independentemente da nacionalidade?', 'A dignidade é reconhecida inclusive a quem não possui cidadania local. Que atributo dos direitos humanos se destaca?', 'A titularidade decorre da condição humana. Diferencie titularidade de mecanismos concretos de proteção.',['dignidade','titularidade']],
    ],
  },
  info: {
    subject: 'informatica', discipline: 'Informática', title: 'Windows, ferramentas de escritório e navegação segura',
    intro: 'Ao resolver uma situação de suporte, identifique se a necessidade é localizar, editar, compartilhar ou recuperar.',
    items: [
      ['Explorador de Arquivos', 'No Windows 11, qual ferramenta permite mover pastas entre unidades?', 'Qual utilitário do Windows é aberto por Win + E?', 'A ferramenta exibe diretórios, arquivos e unidades. Compare caminho de origem e destino antes de mover.',['pastas','Win + E']],
      ['Planilha eletrônica', 'Qual ferramenta calcula totais automaticamente com a função SOMA?', 'Em que tipo de aplicativo se usa $B$2 para manter uma referência fixa ao copiar fórmulas?', 'A referência absoluta fixa coluna e linha. Uma fórmula como =SOMA(A1:A3) agrega as três células.',['SOMA','referência']],
      ['Cópia de segurança', 'Qual recurso permite recuperar a versão preservada de documentos após perda de um disco?', 'O que se avalia ao testar periodicamente a restauração de arquivos preservados em local separado?', 'Mantenha cópias recuperáveis e verifique a restauração. Sincronização pode replicar uma exclusão.',['restauração','versão']],
      ['Navegador', 'A que categoria pertence o Microsoft Edge?', 'Em qual aplicativo o usuário abre abas e examina o domínio de uma página antes de preencher um formulário?', 'O endereço e a origem ajudam a reconhecer imitações. Um cadeado sozinho não garante idoneidade.',['abas','endereço']],
      ['Editor de textos', 'Qual ferramenta oferece mala direta para produzir ofícios personalizados?', 'Que aplicativo é indicado para controlar alterações e revisar estilos de títulos em uma minuta?', 'Use estilos para padronizar o documento, comentários para discutir e controle de alterações para registrar a revisão.',['estilos','mala direta']],
    ],
  },
  constituicao: {
    subject: 'direito', discipline: 'Direito Constitucional', title: 'Organização do Estado e do Judiciário',
    intro: 'Identifique se o enunciado pede função jurisdicional, controle administrativo ou defesa de direitos. Revise os arts. 92 a 116.',
    items: [
      ['STF', 'Qual órgão tem a guarda precípua da Constituição Federal?', 'Quem julga originariamente ação direta de inconstitucionalidade de lei federal perante a Constituição da República?', 'O art. 102 define a competência da corte constitucional. Diferencie controle de constitucionalidade de uniformização da lei federal.',['Constituição','guarda']],
      ['STJ', 'Qual tribunal aprecia recurso especial nas hipóteses do art. 105, III, da Constituição?', 'Que corte superior da justiça comum uniformiza a interpretação do direito federal infraconstitucional por recurso especial?', 'Verifique a origem da decisão e o fundamento federal. A Justiça do Trabalho possui vias recursais próprias.',['lei federal','interpretação']],
      ['TST', 'Qual é o tribunal superior da Justiça do Trabalho?', 'Qual tribunal recebe, nas hipóteses da CLT, recurso de revista de acórdão regional?', 'O TST compõe a Justiça do Trabalho com os TRTs e juízes do trabalho. O recurso de revista tem hipóteses específicas de cabimento.',['trabalho','jurisdição']],
      ['CNJ', 'Qual conselho exerce controle da atuação administrativa e financeira do Judiciário nacional nos termos do art. 103-B?', 'A qual conselho nacional compete zelar pelo cumprimento dos deveres funcionais dos magistrados?', 'O Conselho Nacional de Justiça controla a atividade administrativa. Não é instância recursal para reformar sentenças.',['administração','controle']],
      ['CSJT', 'Qual conselho supervisiona administrativamente a Justiça do Trabalho de primeiro e segundo graus como órgão central do sistema?', 'Qual órgão de supervisão previsto no art. 111-A, § 2º, II, funciona junto ao TST?', 'A competência do Conselho Superior é própria da Justiça do Trabalho e abrange orçamento, finanças e patrimônio.',['Justiça do Trabalho','supervisão']],
    ],
  },
  atos: {
    subject: 'direito', discipline: 'Direito Administrativo', title: 'Ato administrativo e processo federal',
    intro: 'Enquadre a falha, o poder exercido e o efeito do ato. A Lei 9.784 disciplina o processo administrativo federal.',
    items: [
      ['Anulação', 'Como se denomina o desfazimento de ato por vício insanável de legalidade?', 'Uma autoridade reconhece ilegalidade de origem e invalida o ato após processo regular. Qual instituto aplicou?', 'A invalidação enfrenta ilegalidade e deve observar contraditório, limites temporais e proteção da confiança.',['ilegalidade','revisão']],
      ['Revogação', 'Como se desfaz ato válido discricionário, quando cabível, por inconveniência superveniente?', 'Qual instrumento de autotutela reavalia o mérito futuro de autorização precária ainda válida?', 'A administração reavalia conveniência e oportunidade dentro dos limites jurídicos. A causa não é vício de origem.',['mérito','oportunidade']],
      ['Convalidação', 'Qual instituto permite preservar ato com defeito sanável sem lesão ao interesse público ou a terceiros?', 'Que providência do art. 55 da Lei 9.784 permite corrigir vício sanável mantendo o ato?', 'Verifique se o defeito admite correção. A competência exclusiva, por exemplo, impede o saneamento por simples ratificação.',['vício sanável','correção']],
      ['Delegação', 'Como se chama a transferência parcial do exercício de competência autorizada pelo art. 12 da Lei 9.784?', 'Uma autoridade atribui a outra o exercício de parcela delegável de suas atribuições. Que instituto utiliza?', 'A titularidade permanece com o delegante. Atos normativos, decisão de recurso e competência exclusiva ficam fora.',['exercício','limites']],
      ['Avocação', 'Como se denomina atrair temporariamente competência de órgão subordinado em caráter excepcional?', 'Uma chefia assume por tempo limitado decisão do inferior por motivos relevantes justificados. O que ocorreu?', 'O art. 15 exige excepcionalidade, temporariedade e motivação. Observe o sentido ascendente do exercício.',['exceção','hierarquia']],
    ],
  },
  servidor: {
    subject: 'legislacao', discipline: 'Direito Administrativo', title: 'Pessoal, contratos e responsabilidade',
    intro: 'Associe os fatos ao diploma principal. Nos casos que envolvem várias normas, procure a matéria específica indicada.',
    items: [
      ['Lei 8.112/1990', 'Qual diploma federal disciplina posse, exercício e licença do servidor civil estatutário da União?', 'Qual lei consultar sobre o processo administrativo disciplinar de servidor federal estatutário?', 'A União possui regime próprio. Para as carreiras dos servidores do Judiciário da União consulte também a Lei 11.416.',['servidor','União']],
      ['Lei 14.133/2021', 'Qual lei geral atual disciplina o diálogo competitivo?', 'Qual diploma de licitações prevê a fase preparatória e a atuação do fiscal de contrato administrativo?', 'O planejamento antecede a seleção e a execução exige registro da fiscalização. Contratação direta também exige motivação.',['licitação','contrato']],
      ['Lei 13.709/2018', 'Em qual diploma estão os princípios de finalidade e necessidade do tratamento de dados pessoais?', 'Qual lei define controlador, operador e dado pessoal sensível?', 'A LGPD delimita o tratamento. Harmonize a proteção dos titulares com transparência e acesso à informação.',['dados','privacidade']],
      ['Lei 8.429/1992', 'Qual diploma trata diretamente da improbidade administrativa por enriquecimento ilícito?', 'Em qual lei se examina a tipificação dolosa de improbidade por dano ao erário?', 'Diferencie improbidade, falta disciplinar e responsabilidade civil. Cada esfera tem pressupostos próprios.',['improbidade','dolo']],
      ['Lei 12.846/2013', 'Que diploma trata da responsabilidade objetiva de pessoas jurídicas por atos lesivos à administração pública?', 'Qual é a Lei Anticorrupção empresarial brasileira?', 'A responsabilização administrativa e civil da pessoa jurídica não se confunde com a apuração individual da conduta dos dirigentes.',['pessoa jurídica','atos lesivos']],
    ],
  },
  gestao: {
    subject: 'administracao', discipline: 'Administração pública', title: 'Pessoas, processos, projetos e documentos',
    intro: 'Delimite o nível da decisão e a evidência necessária. Compare o desempenho de equipes com os resultados entregues aos usuários.',
    items: [
      ['Gestão por competências', 'Que modelo compara conhecimentos, habilidades e atitudes requeridos com os disponíveis?', 'Identificar lacunas de capacidades para orientar desenvolvimento é característica de qual modelo de pessoas?', 'Descreva o comportamento esperado e confronte-o com evidências do trabalho. O diagnóstico orienta o desenvolvimento.',['pessoas','lacunas']],
      ['Gestão por processos', 'Qual abordagem mapeia fluxos recorrentes de ponta a ponta para reduzir retrabalho?', 'Qual perspectiva destaca entradas, atividades repetidas, gargalos e entregas ao usuário?', 'Represente o fluxo entre áreas e monitore tempo e falhas. Um projeto pode redesenhar o processo existente.',['fluxo','entrega']],
      ['Gestão de projetos', 'Qual disciplina organiza a implantação temporária de um serviço novo com escopo definido?', 'Qual campo trata de marcos, riscos e entregas de um esforço temporário singular?', 'O projeto termina quando entrega seu resultado ou é encerrado. Planeje a passagem para a operação rotineira.',['escopo','tempo']],
      ['Planejamento estratégico', 'Qual nível de planejamento define missão, visão e objetivos globais de longo prazo?', 'Que instrumento orienta o desdobramento de metas institucionais em planos táticos e operacionais?', 'A estratégia estabelece direção. Liderança, comunicação e monitoramento articulam as equipes na execução.',['missão','metas']],
      ['Gestão documental', 'Qual área utiliza tabela de temporalidade e plano de classificação?', 'A Resolução CNJ 324 e o Proname orientam qual atividade ligada ao ciclo de vida dos autos?', 'Da produção à destinação, protocolo e arquivo preservam contexto e acesso. A avaliação fundamenta guarda ou eliminação.',['arquivo','destinação']],
    ],
  },
  vinculo: {
    subject: 'direito', discipline: 'Direito do Trabalho', title: 'Relação de emprego e sujeitos do contrato',
    intro: 'Nos arts. 2º e 3º da CLT, identifique a característica destacada pelos fatos. Vários requisitos precisam coexistir.',
    items: [
      ['Pessoalidade', 'Qual requisito se evidencia na impossibilidade de o trabalhador mandar livremente um substituto?', 'A empresa contrata aquele trabalhador e não admite livre troca por terceiro. Qual elemento se destaca?', 'O trabalho é prestado pela pessoa física contratada. Substituições pontuais autorizadas não resolvem sozinhas o caso.',['pessoa','substituição']],
      ['Onerosidade', 'Qual elemento se revela no compromisso de pagar pela prestação do trabalho?', 'A expectativa contratual de contraprestação econômica distingue o emprego do voluntariado em qual aspecto?', 'A contraprestação é devida pelo trabalho. O atraso no pagamento não converte a atividade em voluntariado.',['contraprestação','salário']],
      ['Subordinação', 'Qual elemento se manifesta no poder jurídico de direção exercido sobre a prestação?', 'Ordens obrigatórias sobre o modo de prestar os serviços indicam especialmente qual requisito?', 'O empregador dirige a atividade. Diferencie subordinação jurídica de necessidade econômica.',['direção','ordens']],
      ['Não eventualidade', 'Qual requisito diz respeito à inserção regular da prestação na dinâmica do empregador?', 'A prestação integra permanentemente a organização da empresa embora ocorra só em dias determinados. Que requisito temporal se destaca?', 'A análise considera o vínculo da atividade com a dinâmica empresarial. Não é indispensável trabalhar todos os dias.',['regularidade','atividade']],
      ['Alteridade', 'Qual princípio atribui os riscos normais da atividade econômica ao empregador?', 'Que expressão explica por que o empregado não assume, como empresário, as perdas normais do empreendimento?', 'O art. 2º da CLT atribui ao empregador os riscos da atividade. Distinga risco do negócio de dano causado pelo agente.',['risco','empregador']],
    ],
  },
  contrato: {
    subject: 'direito', discipline: 'Direito do Trabalho', title: 'Contrato, jornada, remuneração e término',
    intro: 'Reconstrua a linha do tempo do contrato e identifique se a verba decorre do trabalho diário, do ciclo anual ou do desligamento.',
    items: [
      ['Horas extras', 'Como se chama o trabalho além da jornada normal sujeito ao adicional de pelo menos 50%, sem compensação válida?', 'Um empregado de jornada de oito horas trabalha nove por ordem patronal, sem compensação. A hora excedente pertence a qual categoria?', 'O art. 7º, XVI, trata da remuneração superior à normal. Examine acordos de compensação antes de calcular.',['jornada','adicional']],
      ['Adicional noturno', 'Qual parcela remunera especificamente o trabalho urbano comum no período legal entre 22h e 5h?', 'Qual adicional do art. 73 da CLT acompanha a regra geral da hora urbana reduzida de 52 minutos e 30 segundos?', 'No regime urbano comum, a regra geral prevê ao menos 20% de acréscimo. Verifique regimes especiais e norma coletiva.',['horário','acréscimo']],
      ['Férias', 'A qual direito anual se associa o terço constitucional?', 'Qual período de repouso anual remunerado se relaciona a um período aquisitivo e outro concessivo?', 'O art. 7º, XVII, garante acréscimo mínimo de um terço. Diferencie aquisição e concessão.',['descanso','período']],
      ['Aviso prévio', 'Qual instituto comunica antecipadamente a ruptura sem justa causa do contrato por prazo indeterminado?', 'A proporcionalidade ao tempo de serviço prevista na Lei 12.506/2011 refere-se a qual direito?', 'Diferencie aviso trabalhado e indenizado. Na dispensa, o período pode alcançar 90 dias conforme o tempo de serviço.',['término','prazo']],
      ['Décimo terceiro', 'Qual gratificação natalina é devida com base na remuneração integral segundo a Constituição?', 'Qual direito anual da Lei 4.090 conta a fração igual ou superior a 15 dias de trabalho como mês integral?', 'O cálculo básico considera duodécimos. Conte os meses que atendem à fração mínima legal.',['ano','gratificação']],
    ],
  },
  audiencia: {
    subject: 'direito', discipline: 'Processo do Trabalho', title: 'Reclamação, partes e audiência',
    intro: 'Compare quem compareceu e qual ato deveria ocorrer. Identifique consequências da ausência e exceções antes de concluir.',
    items: [
      ['Reclamação trabalhista', 'Qual peça inaugural de dissídio individual pode ser apresentada verbalmente e reduzida a termo?', 'Qual instrumento do art. 840 da CLT, se escrito, exige pedido certo, determinado e com indicação de valor?', 'A parte apresenta a pretensão e os fatos. A forma verbal também exige registro conforme o procedimento.',['pedido','ação']],
      ['Conciliação', 'Que solução consensual deve ser proposta pelo juiz na abertura da audiência trabalhista?', 'Que tentativa de acordo é renovada depois das razões finais no procedimento ordinário?', 'A CLT prevê tentativas de composição em momentos distintos. Uma solução consensual homologada pode encerrar o litígio.',['acordo','partes']],
      ['Arquivamento', 'Qual consequência típica da ausência injustificada do reclamante à audiência inicial, sem exceção aplicável?', 'Faltou o autor à primeira audiência de dissídio individual. Segundo a regra geral do art. 844, qual o destino da reclamação?', 'Diferencie ausência inicial da falta à instrução depois de apresentada a defesa. A consequência varia conforme o momento.',['ausência','reclamante']],
      ['Revelia', 'Que instituto pode decorrer do não comparecimento do reclamado à audiência inicial?', 'Que situação processual do réu ausente pode vir acompanhada de confissão quanto à matéria de fato?', 'Confira as ressalvas do art. 844. A falta não assegura procedência automática de todo pedido.',['ausência','reclamado']],
      ['Rito sumaríssimo', 'Em regra, qual rito rege dissídio individual de 30 salários mínimos entre empregado e empresa privada?', 'Que procedimento do art. 852-A adota teto de 40 salários mínimos e exclui administração direta, autárquica e fundacional?', 'Verifique valor na data de ajuizamento e natureza da parte. No sumaríssimo, a citação por edital é vedada.',['valor','limite']],
    ],
  },
  recursos: {
    subject: 'direito', discipline: 'Processo do Trabalho', title: 'Recursos, prazos e execução',
    intro: 'Localize a fase do processo e o defeito da decisão antes de escolher a via de impugnação. Na CLT, os prazos processuais em dias contam dias úteis.',
    items: [
      ['Recurso ordinário', 'Qual recurso cabe normalmente da sentença definitiva da Vara do Trabalho na fase de conhecimento?', 'Qual via do art. 895, I, leva ao TRT a impugnação de decisão terminativa da Vara?', 'A regra é prazo de oito dias. Confira a intimação, inclusive no processo eletrônico, e as hipóteses específicas.',['sentença','reexame']],
      ['Embargos de declaração', 'Qual medida permite solicitar ao mesmo juízo que supra omissão na sentença?', 'Qual instrumento do art. 897-A se destina a esclarecer contradição interna de acórdão?', 'Em regra, o prazo é de cinco dias. Identifique exatamente o ponto omitido ou contraditório.',['omissão','contradição']],
      ['Agravo de petição', 'Qual recurso trabalhista do art. 897, a, é típico da execução?', 'Ao recorrer da decisão que julga embargos à execução, qual recurso exige delimitar justificadamente matérias e valores impugnados?', 'A delimitação permite prosseguimento da parte incontroversa. Distinga o recurso da defesa do executado.',['execução','impugnação']],
      ['Agravo de instrumento', 'Qual agravo do art. 897, b, impugna despacho que denega a interposição de recurso?', 'Uma Vara nega seguimento ao recurso ordinário. Qual a via típica para destrancá-lo?', 'O objeto é o obstáculo ao processamento do recurso. Não confunda com agravo de petição.',['recurso','destrancamento']],
      ['Embargos à execução', 'Qual defesa típica o executado pode apresentar após garantida a execução trabalhista?', 'Qual medida do devedor, regulada pelo art. 884, permite alegar quitação após a garantia do juízo?', 'Na regra geral, o executado tem cinco dias para embargar, com igual prazo para o exequente impugnar.',['garantia','defesa']],
    ],
  },
} satisfies Record<string, Unit>
