import { linkedLessons } from './linked-lessons'
import { sjpObjective } from './sjp-simulation'
import { sjpNoticeFile } from './contest-documents'

const general: [string,string] = ['Edital 545/2026 · Anexo III, nível médio',sjpNoticeFile+'#page=63']
const specific: [string,string] = ['Edital 545/2026 · Anexo III, cargo 201',sjpNoticeFile+'#page=64']

export const sjpLessons = linkedLessons(sjpObjective, {
  sjpPortugues:{
    subject:'Português',title:'Fonologia, morfologia e organização do texto',focus:'Anexo III · Língua Portuguesa',intro:'Resolva as questões pelo sentido da frase e pela função dos termos.',source:general,
    sections:[
      ['Textos e linguagem','Reconheça tema, finalidade, gênero, inferência e vozes. Denotação é o sentido literal, conotação depende do uso figurado. Identifique emissor, destinatário, mensagem, canal e contexto.'],
      ['Som e grafia','Letra representa som, mas a relação não é de um para um. Em “chave”, ch forma dígrafo. Compare encontro vocálico, encontro consonantal e divisão silábica. Use a regra da sílaba tônica para acentuar.'],
      ['Palavras','Em “reorganizar”, re- é prefixo. Diferencie composição de derivação e classes variáveis das invariáveis. Em “deve chegar”, a locução verbal expressa modalidade.'],
      ['Que e se','Em “o aviso que li”, que retoma aviso. Em “soube que chegou”, introduz oração subordinada. Compare “vendem-se livros” com “precisa-se de servidores” para emprego do se.'],
      ['Sintaxe','Coordenação liga orações sintaticamente independentes. Subordinação põe uma oração em função de outra. Compare posição da vírgula, concordância, regência, crase e colocação pronominal.'],
      ['Coesão e variação','Use retomadas com referente claro e conectores adequados ao sentido. Formalidade depende de público, contexto e gênero, sem desvalorizar variedades da língua.'],
    ],
  },
  sjpMatematica:{
    subject:'Matemática',title:'Juros, álgebra, medidas e probabilidade',focus:'Anexo III · Matemática',intro:'Modele o problema, fixe unidades e confira se a resposta faz sentido.',source:general,
    sections:[
      ['Proporção e juros','A taxa usa o mesmo período do tempo. Juros simples somam incrementos iguais. Juros compostos multiplicam pelo fator 1+i a cada período.'],
      ['Álgebra','Em x + y = 12 e x − y = 4, somar dá 2x = 16. No segundo grau, teste raízes no contexto. Função afim tem gráfico de reta e a quadrática tem gráfico de parábola.'],
      ['Unidades e geometria','Converta comprimento, tempo, área, capacidade e massa antes das operações. Perímetro mede contorno e área mede superfície. Um retângulo de 6 por 4 tem contorno 20 e área 24 em unidades compatíveis.'],
      ['Tabelas e gráficos','Leia título, legenda, escalas e período. Média simples divide a soma pela quantidade. Um eixo truncado pode alterar a impressão visual.'],
      ['Combinatória','Em escolhas independentes feitas em etapas, multiplique as possibilidades. Antes de usar fórmulas, verifique se ordem e repetição importam.'],
      ['Probabilidade','Em resultados igualmente prováveis, divida casos favoráveis pelo total. Para “ao menos um”, às vezes é mais simples subtrair do total a probabilidade de nenhum.'],
    ],
  },
  sjpLogica:{
    subject:'Matemática',title:'Relações, conjuntos e estratégias de resolução',focus:'Matemática e raciocínio lógico',intro:'Escolha uma representação que deixe as condições do enunciado visíveis.',source:general,
    sections:[
      ['Ilustração','Um desenho, tabela ou diagrama pode separar objetos, horários e condições. Registre primeiro os dados do enunciado e só então faça deduções.'],
      ['Comparação','Para comparar valores relativos, use a mesma base. Percentual e contagem absoluta podem produzir rankings diferentes.'],
      ['Conjuntos','O total de uma união é a soma dos grupos descontada da parte contada duas vezes. Desenhe a interseção antes de preencher as outras regiões.'],
      ['Condicionais','Se P implica Q, a ocorrência de Q não garante P. A ausência de Q permite excluir P na mesma hipótese.'],
      ['Padrões','Veja diferença, razão e alternância. Um padrão deve explicar os termos fornecidos, não apenas os dois últimos.'],
      ['Verificação','Use um contraexemplo para eliminar uma conclusão que não seja necessária. Em problemas com medidas, teste também plausibilidade e unidade.'],
    ],
  },
  sjpInfo:{
    subject:'Informática',title:'Windows, hardware, Office e LibreOffice',focus:'Anexo III · Noções de Informática',intro:'Compare programas e dispositivos que executam funções parecidas.',
    source:general,
    sections:[
      ['Equipamentos','A CPU processa instruções, a RAM guarda dados temporários e o SSD armazena de modo persistente. Teclado e scanner fornecem entrada; monitor e impressora fornecem saída.'],
      ['Windows 10 e 11','Use pastas, atalhos, explorador, área de transferência e pesquisa. Diferencie renomear, copiar, mover e excluir. Verifique a versão quando a questão citar menus.'],
      ['Computação diária','Compactadores agrupam arquivos. Antivírus detecta ameaças. Visualizador abre imagens. Cliente de e-mail gerencia mensagens e anexos.'],
      ['Office 2013, 2016 e 365','Word usa estilos, tabelas e layout. Excel usa referências, funções e gráficos. PowerPoint distingue transição entre slides de animação de objetos.'],
      ['LibreOffice 6 e 7','Writer, Calc e Impress são os correspondentes para texto, planilha e slides. ODT, ODS e ODP são formatos nativos; confira o resultado ao salvar em formatos de outro pacote.'],
      ['Web e segurança','Diferencie navegador e buscador. O programa menciona Internet Explorer como referência histórica, além de Firefox e Chrome. Confira o domínio, proteja credenciais e evite anexos suspeitos.'],
    ],
  },
  sjpEstatuto:{
    subject:'Legislação',title:'Estatuto dos servidores de São José dos Pinhais',focus:'Lei Municipal 525/2004 e alterações',intro:'Separe as etapas de ingresso, as regras durante o vínculo e a responsabilidade funcional.',
    source:['Município · Estatuto na legislação municipal','https://prev.sjp.pr.gov.br/legislacao/'],
    sections:[
      ['Regime local','A Lei 525/2004 é o estatuto municipal de referência. Compare seu âmbito com o de estatutos federais ou estaduais.'],
      ['Convocação','O edital remete ao art. 14 do Estatuto. O comparecimento ao órgão de pessoal deve ocorrer em até cinco dias úteis a partir da publicação da convocação, conforme as regras do edital.'],
      ['Posse e exercício','A posse formaliza a investidura, quando exigida. Exercício é o desempenho das atribuições. Controle prazos, documentos e o registro de apresentação.'],
      ['Direitos e deveres','Diferencie vencimento, remuneração, vantagens, férias, licenças e afastamentos. Identifique fundamento e requisito antes de considerar um benefício devido.'],
      ['Responsabilidade','O servidor responde por sua conduta nas esferas cabíveis. Identifique dever, possível infração, autoridade competente e procedimento.'],
      ['Processo disciplinar','Instauração, produção de provas, defesa e decisão motivada são momentos distintos. A apresentação de notícia não comprova por si só a infração.'],
    ],
  },
  sjpEca:{
    subject:'Legislação',title:'Constituição e Estatuto da Criança e do Adolescente',focus:'Constituição Federal e Lei 8.069/1990',intro:'Classifique a idade, o direito e o órgão que atua em cada situação.',
    source:['Estatuto da Criança e do Adolescente','https://www.planalto.gov.br/ccivil_03/leis/l8069.htm'],
    sections:[
      ['Proteção integral','Criança tem menos de 12 anos. Adolescente tem de 12 a 18 anos, observadas exceções legais. A família, a sociedade e o poder público têm responsabilidades.'],
      ['Prioridade','A Constituição e o ECA asseguram prioridade e acesso a direitos como vida, saúde, educação, convivência familiar e proteção contra discriminação.'],
      ['Prevenção','Atendimento deve preservar dignidade e privacidade. Em suspeita de violação, registre apenas os elementos necessários e acione os canais previstos.'],
      ['Conselho Tutelar','É permanente, autônomo e não jurisdicional. Atua na garantia de direitos e encaminha providências conforme a competência legal.'],
      ['Medidas','Medidas protetivas respondem a ameaça ou violação de direitos. As socioeducativas dizem respeito a ato infracional de adolescente e têm regras distintas.'],
      ['Educação e trabalho','A Constituição prevê aprendizagem a partir de 14 anos. O acesso e a permanência na escola devem ser protegidos conforme a legislação.'],
    ],
  },
  sjpGestao:{
    subject:'Conhecimentos específicos',title:'Administração, decisão e gestão da qualidade',focus:'Cargo 201 · funções administrativas e rotinas',intro:'Aplique as funções da Administração a uma meta concreta de serviço.',source:specific,
    sections:[
      ['Planejamento','Defina objetivo, meta, recursos e prazo. Estratégico trata de direção geral, tático traduz para áreas e operacional organiza execução diária.'],
      ['Organização','Distribua tarefas, papéis, recursos e responsabilidades. O organograma apresenta relações estruturais, mas o fluxo mostra como o trabalho atravessa os setores.'],
      ['Direção','Oriente e coordene pessoas. Combine prioridades, comunicação e acompanhamento em vez de presumir que o plano se executa sozinho.'],
      ['Controle','Compare o executado com metas e corrija desvios. Eficiência olha recursos; eficácia, metas; efetividade, impacto real para a população.'],
      ['Decisão','Defina o problema, verifique fatos, escolha critérios, compare alternativas e acompanhe o resultado. Não trate sintoma como causa sem evidência.'],
      ['Qualidade','Compare prazo, resolutividade e satisfação. Teste uma mudança, meça o efeito e ajuste. Padronização facilita continuidade sem eliminar atenção às exceções.'],
    ],
  },
  sjpComunicacao:{
    subject:'Conhecimentos específicos',title:'Comunicação, atendimento e ética no serviço público',focus:'Cargo 201 · atendimento, trabalho em equipe e redação',intro:'Planeje o atendimento para o cidadão sair sabendo o que fará a seguir.',source:specific,
    sections:[
      ['Processo','Emissor, mensagem, canal, destinatário e retorno formam o processo. Ruído pode ser físico, semântico ou organizacional. Confirme entendimento.'],
      ['Canais','Na conversa presencial e por telefone, escute e confirme informações. Em canal digital, escreva a ação, o prazo e o próximo passo em linguagem clara.'],
      ['Formalidade','Comunicação formal é registrada nos canais da instituição. A informal ajuda a equipe a coordenar, mas uma decisão relevante precisa do registro adequado.'],
      ['Expedientes','Ofício comunica; requerimento solicita; ata registra reunião; despacho encaminha ou decide; certidão atesta um registro. Portaria formaliza atos da autoridade competente.'],
      ['Conduta','Use impessoalidade e urbanidade. Não confunda celeridade com favorecimento nem divulgue informação de terceiros ao orientar o usuário.'],
      ['Equipe','Defina a quem encaminhar e como acompanhar. Escuta, retorno e divisão explícita de responsabilidades reduzem retrabalho e respostas contraditórias.'],
    ],
  },
  sjpArquivo:{
    subject:'Conhecimentos específicos',title:'Arquivo, protocolo e gestão de documentos',focus:'Cargo 201 · ciclo documental e tramitação',intro:'Siga um documento da entrada até a destinação e confira o registro feito em cada etapa.',source:specific,
    sections:[
      ['Ciclo documental','Corrente é o arquivo de uso frequente. Intermediário tem consulta reduzida e guarda provisória. Permanente preserva documentos de valor duradouro.'],
      ['Classificação','Associe o documento à função que o produziu. Métodos alfabético, numérico, cronológico e geográfico dependem do acesso pretendido.'],
      ['Protocolo','Receba, registre, classifique, distribua e acompanhe. Registre expedição, destino, prazo e comprovante sem alterar o conteúdo original.'],
      ['Temporalidade','A tabela define prazos e destinação. Eliminação depende de procedimento e autorização. Transferência ao intermediário difere de recolhimento ao permanente.'],
      ['Documentos eletrônicos','Digitalizar muda o suporte. Preserve legibilidade, metadados, vínculo com o processo, integridade e controle de versões.'],
      ['Conservação','Use guarda adequada ao suporte e controle de acesso. Cópias de segurança e rotinas de restauração protegem o arquivo digital.'],
    ],
  },
  sjpRotinas:{
    subject:'Conhecimentos específicos',title:'Expedientes, controles e contratações públicas',focus:'Cargo 201 · Lei 14.133/2021 e rotinas administrativas',intro:'Identifique o documento, o responsável e a evidência correspondente a cada ação.',
    source:['Lei 14.133/2021','https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm'],
    sections:[
      ['Expediente','Organize agendas, encaminhamentos e relatórios. Diferencie minuta, documento final, recibo e certidão e mantenha controle de versões.'],
      ['Controles','Confronte caixa e registros com comprovantes. Em contratos, acompanhe responsáveis, prazos, entregas e documentos de recebimento.'],
      ['Planejamento','Defina a demanda, quantidades, critérios e justificativa. Pesquisa de preços estima referência e deve ser documentada por fontes comparáveis.'],
      ['Licitação','Princípios e objetivos orientam o procedimento. Escolha modalidade e critério segundo objeto e lei; compare preparação, julgamento, habilitação e homologação.'],
      ['Contratação direta','Dispensa exige hipótese legal. Inexigibilidade decorre de inviabilidade de competição. Ambas exigem instrução e justificativas cabíveis.'],
      ['Execução e sanções','Registre falhas, encaminhe à autoridade e observe contraditório e defesa. Distinga acompanhamento, recebimento, pagamento, alteração e eventual sanção.'],
    ],
  },
  sjpMateriais: {
    subject:'Conhecimentos específicos',title:'Materiais, patrimônio e controles financeiros',focus:'Cargo 201 · Rotinas patrimoniais e financeiras',
    intro:'Acompanhe cada recurso desde a entrada até a baixa e mantenha o comprovante associado ao registro.',source:specific,
    sections:[
      ['Recebimento','Confira item, quantidade, estado e documento de entrega. Registre divergências e encaminhe ao responsável pelo recebimento.'],
      ['Estoque','Registre entradas, saídas e devoluções. Ponto de reposição é o nível que dispara a compra e considera consumo e tempo de fornecimento.'],
      ['Patrimônio','Identifique bens permanentes com número patrimonial, localização e responsável. Registre movimentação, transferência e baixa autorizada.'],
      ['Inventário','Compare o bem ou saldo encontrado fisicamente com o cadastro. Documente diferenças, verifique causas e regularize com autorização.'],
      ['Controle financeiro','Relacione entrada e saída a data, valor e comprovante. O confronto entre registros e comprovantes é parte da conciliação.'],
      ['Relatórios','Indique período, fonte, unidade e responsável. Tabelas ajudam a verificar valores exatos. Gráficos ajudam a ver evolução ou diferenças.'],
    ],
  },
  sjpEscola: {
    subject:'Conhecimentos específicos',title:'Secretaria escolar e conferência de dados',focus:'Cargo 201 · Matrículas, transferências, históricos e frequência',
    intro:'Registre atos escolares com dados completos e acesso adequado a cada documento.',source:specific,
    sections:[
      ['Matrícula','Confira documentos, dados do aluno e do responsável, ano ou etapa e turma conforme as regras aplicáveis. Registre eventuais pendências.'],
      ['Transferência','Registre o pedido e a movimentação, emita os documentos devidos e mantenha cópia ou registro de expedição no prontuário.'],
      ['Histórico','Consolide períodos, resultados e demais registros oficiais exigidos. Confira dados de identificação antes de emitir e documente correções.'],
      ['Frequência','Confronte as faltas com os registros de origem e informe a equipe responsável quando houver divergência ou providência devida.'],
      ['Conferência','Use chaves de identificação, formatos padronizados e comparação com a fonte. Procure duplicidades e registre alterações no sistema.'],
      ['Relatórios e acesso','Agregue dados para relatórios gerais. Restrinja informações individuais conforme finalidade e autorização de acesso.'],
    ],
  },
  sjpAcesso: {
    subject:'Conhecimentos específicos',title:'Acessibilidade, transparência e proteção de dados',focus:'Cargo 201 · Atendimento prioritário, LAI, LGPD e artigo 37',
    intro:'Associe a obrigação de informar ao dever de proteger dados e oferecer atendimento acessível.',source:specific,
    sections:[
      ['Acessibilidade','Identifique barreiras físicas, comunicacionais e digitais. Adote formatos e canais acessíveis, respeitando autonomia e privacidade.'],
      ['Prioridade','Observe a prioridade prevista em lei e as regras de organização da fila. Oriente com clareza e registre o encaminhamento quando necessário.'],
      ['Transparência ativa','Publique de ofício as informações de interesse coletivo previstas em lei, em linguagem e formato acessíveis.'],
      ['Transparência passiva','Receba o pedido pelo canal competente e registre o prazo. Quando couber acesso parcial, disponibilize a parte pública com proteção das informações restritas.'],
      ['Proteção de dados','Use apenas os dados necessários à finalidade pública e controle o acesso. Transparência exige analisar restrições e dados pessoais antes da divulgação.'],
      ['Artigo 37','Associe legalidade, impessoalidade, moralidade, publicidade e eficiência às rotinas. Registre o ato, preserve sua finalidade e evite favorecimento.'],
    ],
  },
})
