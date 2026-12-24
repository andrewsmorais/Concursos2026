import { trainingQuestions, type TrainingItem } from './exam-training'
import { linkedLessons } from './linked-lessons'
import { bankItems, readingItems } from './second-exam-common'
import { seducNoticeFile } from './contest-documents'

const management: TrainingItem[] = [
  ['seducPlanejamento','O objetivo é justificar inferências com evidências do texto. Qual atividade produz a evidência mais direta dessa aprendizagem?','Pedir uma inferência com indicação da passagem que a sustenta.',['Contar o tempo de permanência em sala.','Copiar a definição sem aplicá-la.','Ordenar a turma apenas pela nota anterior.','Perguntar apenas se a atividade foi divertida.'],'O produto solicitado precisa tornar observável a habilidade prevista no objetivo.'],
  ['seducPlanejamento','Antes de começar uma sequência, a docente lê respostas curtas para descobrir o que a turma já sabe. Qual é a função dessa avaliação?','Diagnóstica',['Somativa final','Certificação externa','Promoção automática','Premiação competitiva'],'O diagnóstico informa o ponto de partida e ajuda a ajustar o ensino.'],
  ['seducPlanejamento','O plano previa uma exposição de vinte minutos, mas a turma precisa de mais prática guiada. Qual decisão é mais coerente com o planejamento pedagógico?','Ajustar o tempo e observar se a prática aprofunda o objetivo.',['Manter o tempo previsto mesmo sem aprendizagem.','Eliminar o objetivo e aplicar uma tarefa aleatória.','Trocar a atividade por controle de presença.','Repetir a exposição sem verificar o que os alunos compreenderam.'],'O planejamento conecta objetivos, estratégias e evidências, permitindo ajustes com base na aprendizagem.'],
  ['seducParticipacao','Qual organização ajuda a tornar uma discussão em grupos realmente colaborativa?','Definir uma tarefa comum, papéis que circulem e um registro das contribuições.',['Pedir que somente o aluno mais rápido trabalhe.','Dividir as carteiras sem definir tarefa.','Avaliar apenas quem falou primeiro.','Escolher papéis fixos de acordo com estereótipos.'],'A colaboração requer responsabilidade compartilhada e oportunidades de contribuição.'],
  ['seducParticipacao','Qual adaptação mantém a exigência de interpretar um texto e reduz uma barreira de acesso?','Disponibilizar versão com leitura por tecnologia assistiva e manter o critério de interpretação.',['Substituir a atividade por cópia sem objetivo.','Atribuir nota sem evidência de aprendizagem.','Retirar o aluno do trabalho da turma sem necessidade.','Exigir um recurso incompatível com o material.'],'Acessibilidade amplia as formas de acesso preservando a habilidade que deve ser demonstrada.'],
  ['seducParticipacao','Durante um debate, dois alunos concentram a fala. Qual estratégia tende a ampliar a participação?','Dar tempo de preparação em duplas e organizar a distribuição das falas.',['Manter os mesmos porta-vozes em todos os encontros.','Suspender qualquer produção oral.','Premiar somente respostas dadas sem pensar.','Exigir unanimidade antes da discussão.'],'A preparação e a distribuição de turnos permitem que mais estudantes tenham condições de contribuir.'],
  ['seducAvaliacao','Qual devolutiva é formativa?','Indicar um acerto concreto e propor revisar uma passagem com critério claro.',['Informar somente a classificação na turma.','Devolver a redação sem comentários e encerrar a atividade.','Apontar que o aluno deve melhorar tudo.','Dar uma nota baseada na letra mais bonita.'],'A devolutiva formativa indica a distância até o objetivo e oferece ação viável para a próxima tentativa.'],
  ['seducAvaliacao','Vários estudantes confundiram opinião com fato. Qual uso dos resultados é pedagogicamente adequado?','Analisar os padrões de resposta, retomar a distinção e propor nova verificação.',['Atribuir a mesma causa individual sem evidência.','Classificar a turma uma única vez.','Eliminar o conteúdo do restante do planejamento.','Corrigir só as questões com mais acertos.'],'Os erros mostram o que precisa de intervenção. Uma verificação posterior permite acompanhar o efeito.'],
  ['seducParticipacao','Qual procedimento é compatível com o estabelecimento de regras de convivência em sala?','Tornar as regras explícitas, conversar sobre sua finalidade e aplicá-las com consistência.',['Alterar regras retroativamente a cada conflito.','Tratar acordos apenas como punições surpresa.','Proibir qualquer escuta dos estudantes.','Confiar exclusivamente em regras que não foram comunicadas.'],'Expectativas explícitas e coerentes favorecem participação, previsibilidade e resolução de conflitos.'],
  ['seducAvaliacao','Ao escolher tecnologia para uma tarefa, qual pergunta prioriza a aprendizagem?','O recurso ajuda a cumprir o objetivo, oferece acesso e permite verificar o que foi aprendido?',['O aplicativo está na moda?','O recurso pode substituir todos os objetivos?','O aplicativo usa mais elementos visuais do que os demais?','A plataforma garante nota alta automaticamente?'],'O recurso é avaliado pelo alinhamento didático, pela acessibilidade e pela evidência que produz.'],
]
const specific: TrainingItem[] = [
  ...readingItems.map(([, ...item]):TrainingItem=>['seducLinguagem',...item]),
  ...bankItems('portugues',[['seducLinguagem',1,[0,2,4]],['seducLinguagem',2,[0,1,3,4]]]),
  ['seducLiteratura','Uma adaptação muda o narrador de terceira para primeira pessoa. Qual análise ajuda a interpretar o efeito da alteração?','Comparar o alcance das informações e a perspectiva das versões.',['Contar apenas quantos capítulos foram mantidos.','Identificar a data da impressão do livro.','Presumir que narrador e autor são sempre a mesma pessoa.','Concluir que a mudança elimina a possibilidade de ironia.'],'O foco narrativo determina o acesso à informação, a seleção de detalhes e a distância em relação às personagens.'],
  ['seducLiteratura','Em sátira que imita um anúncio conhecido para criticar seu apelo ao consumo, qual relação intertextual se destaca?','Paródia',['Cópia literal de regulamento','Descrição sem texto de referência','Cronologia','Pontuação enumerativa'],'A paródia recria um texto ou forma reconhecível, produzindo deslocamento de sentido e efeito crítico.'],
  ['seducLiteratura','O que torna uma atividade de leitura literária culturalmente contextualizada?','Conectar escolhas formais do texto ao contexto e perguntar como produzem efeitos.',['Reduzir a aula ao ano de nascimento do autor.','Confundir o eu lírico com o autor em todos os textos.','Substituir a leitura por uma lista de datas.','Escolher uma interpretação sem evidência textual.'],'O contexto amplia a interpretação, que continua ancorada nos recursos expressivos da obra.'],
  ['seducReescrita','Um editorial apresenta tese e exemplos, mas dois parágrafos defendem ideias opostas sem transição. Qual ação priorizar na revisão?','Explicitar a relação entre as ideias e ligar cada argumento à tese.',['Somente trocar o tipo de letra.','Substituir todos os verbos pelo gerúndio.','Aumentar o número de palavras sem reorganizar.','Corrigir apenas as vírgulas antes de reler.'],'A dificuldade é de coerência global e progressão. Revisar a articulação vem antes de ajustes cosméticos.'],
  ['seducReescrita','Qual tarefa avalia se um estudante adequa a escrita ao gênero e aos interlocutores?','Reescrever a mesma informação como aviso escolar e como notícia, explicando as escolhas.',['Copiar literalmente dois textos.','Memorizar uma lista de pronomes sem uso.','Substituir aleatoriamente os conectores.','Contar a quantidade de palavras somente.'],'A mudança de gênero e destinatário torna observáveis as decisões de finalidade, registro e organização.'],
]

export const seducObjective = trainingQuestions('seduc-sp-lp-a-',[
  ['administracao',management],['portugues',specific],
])
const managementSource: [string,string] = ['Seduc-SP · Anexo VI · Gestão de sala de aula',seducNoticeFile+'#page=82']
const languageSource: [string,string] = ['Seduc-SP · Anexo VI · Língua Portuguesa',seducNoticeFile+'#page=90']
export const seducLessons = linkedLessons(seducObjective,{
  seducPlanejamento:{subject:'Gestão de sala de aula',title:'Planejamento do ensino e organização do trabalho',focus:'Objetivo, sequência e evidência',intro:'Um plano útil antecipa o que o aluno fará e como a aprendizagem será verificada.',source:managementSource,sections:[
    ['Objetivos','Especifique uma ação do estudante que possa ser observada. Transforme “trabalhar notícia” em “distinguir afirmações verificáveis de comentários”.'],
    ['Diagnóstico','Observe conhecimentos prévios e necessidades. Use leitura curta com duas perguntas para estabelecer um ponto de partida.'],
    ['Sequência','Proponha ativação de conhecimentos prévios, modelagem, prática guiada e aplicação autônoma. Ajuste o percurso à turma.'],
    ['Tempo e espaço','Distribua períodos conforme a complexidade. Planeje transições, disposição de grupos e disponibilidade de materiais.'],
    ['Critérios','Associe evidência ao objetivo. Para inferência, peça conclusão e trecho que a sustenta. Rapidez de resposta é outra medida.'],
    ['Replanejamento','Ao detectar dificuldade persistente, mude a intervenção e compare evidências antes e depois, mantendo a meta observável.'],
  ]},
  seducParticipacao:{subject:'Gestão de sala de aula',title:'Participação, clima de sala e inclusão',focus:'Condução do ensino, colaboração e acessibilidade',intro:'Antecipe formas de participação que permitam contribuição efetiva de cada estudante.',source:managementSource,sections:[
    ['Interação','Estabeleça regras de escuta, turnos e convivência. Em um debate, peça preparação individual ou em duplas antes da fala pública.'],
    ['Colaboração','Dê objetivo comum, papéis claros e responsabilidade individual. Solicite registros de contribuição e compartilhe o produto do grupo.'],
    ['Engajamento','Vincule a atividade a um problema que o aluno possa investigar, discutir ou resolver. Use instruções e critérios explícitos.'],
    ['Inclusão','Identifique a barreira da tarefa e ofereça formato acessível ou apoio. Preserve a habilidade que será avaliada.'],
    ['Conflitos','Retome regras conhecidas, escute os envolvidos e intervenha proporcionalmente. Evite exposição ou generalização sobre o estudante.'],
    ['Tecnologia','Escolha ferramentas alinhadas ao propósito, com alternativas para estudantes sem acesso. Combine uso com evidência de aprendizagem.'],
  ]},
  seducAvaliacao:{subject:'Gestão de sala de aula',title:'Avaliação, devolutiva e recuperação',focus:'Evidências, monitoramento e recuperação da aprendizagem',intro:'Use o resultado de cada atividade para decidir a próxima intervenção pedagógica.',source:managementSource,sections:[
    ['Diagnóstico','Localize pré-requisitos e dificuldades antes de iniciar. Uma tarefa curta ajuda a escolher os exemplos e a ordem do ensino.'],
    ['Formativa','Colete evidências durante o processo. Compare a resposta com o objetivo e devolva uma ação concreta de melhoria.'],
    ['Somativa','Ao fim de uma etapa, sintetize o desempenho com critérios prévios. A síntese não substitui as observações do percurso.'],
    ['Critérios','Em uma resenha, avalie compreensão da obra, justificativa e adequação ao gênero. Explicite o que diferencia níveis de desempenho.'],
    ['Recuperação','Identifique a habilidade que exige retomada, proponha intervenção específica e repita a verificação com tarefa equivalente e diferente.'],
    ['Comunicação','Apresente resultados com clareza ao aluno e à equipe. Preserve a privacidade e relacione a orientação ao trabalho real produzido.'],
  ]},
  seducLinguagem:{subject:'Língua Portuguesa',title:'Gêneros, leitura, gramática e efeitos de sentido',focus:'Anexo VI · Construção do sentido no texto',intro:'Leia as escolhas linguísticas como parte de uma situação comunicativa.',source:languageSource,sections:[
    ['Contexto','Identifique finalidade, interlocutores e suporte. Um aviso público e uma crônica podem mencionar o mesmo fato com objetivos diferentes.'],
    ['Inferência','Separe dado explícito, pressuposto e conclusão inferida. Em “ainda não chegou”, a expectativa de chegada decorre da escolha de ainda.'],
    ['Multissemiose','Compare o que imagem e texto reforçam, acrescentam ou contradizem. Inclua escala, legenda e enquadramento na análise.'],
    ['Referenciação','Observe pronomes, retomadas lexicais, anáfora, catáfora e conectores. Verifique se o leitor identifica os referentes.'],
    ['Gramática','Relacione sintaxe, pontuação, concordância, regência, crase e colocação pronominal à clareza. Compare efeitos de coordenação e subordinação.'],
    ['Variação e estilo','Diferencie variação regional, social e situacional. Oralidade e escrita têm recursos próprios. Norma-padrão é uma referência para gêneros formais.'],
  ]},
  seducLiteratura:{subject:'Língua Portuguesa',title:'Literatura, repertório cultural e intertextualidade',focus:'Anexo VI · Forma literária e contexto',intro:'Formule interpretações ligando recursos do texto a evidências e contextos de produção.',source:languageSource,sections:[
    ['Gêneros','Compare narrativa, lírica e texto dramático. Observe narrador, eu lírico, organização do tempo e estrutura de cena.'],
    ['Foco narrativo','Primeira pessoa pode restringir acesso aos acontecimentos. Em terceira pessoa, verifique a distância e o acesso à interioridade.'],
    ['Expressividade','Ritmo, metáfora, ironia e repetição podem reorganizar o sentido. Explique com um trecho o efeito produzido.'],
    ['Contexto','Localize condições históricas, circulação e convenções literárias. Relacione contexto à leitura do texto e evite substituir análise por datas.'],
    ['Intertextualidade','Distinga citação, alusão e paródia. Compare como uma recriação confirma, questiona ou muda o sentido de um texto conhecido.'],
    ['Formação do leitor','Proponha comparação de leituras fundamentadas. Solicite que cada interpretação seja defendida com elementos do texto.'],
  ]},
  seducReescrita:{subject:'Língua Portuguesa',title:'Produção, revisão e reescrita de textos',focus:'Anexo VI · Progressão temática e argumentação',intro:'Revise em camadas, da adequação ao gênero aos ajustes linguísticos.',source:languageSource,sections:[
    ['Planejamento','Defina o destinatário, a situação e o propósito. Organize tese ou tema e a função de cada parágrafo.'],
    ['Argumentação','Considere tese, evidências, contraponto e refutação. Teste se exemplos realmente sustentam a afirmação, especialmente em textos midiáticos.'],
    ['Modalização','Expresse grau de certeza com escolhas como “indica”, “sugere” ou “demonstra”. Certeza deve acompanhar a qualidade da evidência.'],
    ['Coerência','Verifique se cada parágrafo desenvolve o anterior. Elimine contradições involuntárias e explicite o vínculo entre ideias.'],
    ['Revisão','Leia primeiro para conferir o gênero, o conteúdo e a estrutura. Depois revise coesão, concordância, regência, ortografia e pontuação.'],
    ['Reescrita','Compare versões e justifique escolhas. Em atividade escolar, peça que o estudante marque uma intervenção relevante e explique seu efeito.'],
  ]},
})
