export const preparationGuides: Record<string, {
  title: string
  paragraphs: string[]
  questions: [string, string][]
  history?: { label: string; url: string; context: string }
}> = {
  'ses-df-01': {
    title:'Como estudar para Administrador da SES-DF',
    paragraphs:[
      'Ao resolver itens de certo e errado, destaque a palavra que decide o julgamento. Uma frase pode descrever corretamente o serviço e atribuir a decisão ao gestor errado. Reescreva a parte problemática antes de consultar a explicação.',
      'Em orçamento, refaça o percurso de uma compra de material. O empenho reserva a dotação, a liquidação verifica o direito do fornecedor e o pagamento quita a obrigação. Relacione cada etapa ao documento usado para conferi-la.',
      'Depois do primeiro simulado, registre pontos líquidos por bloco. Se o saldo em conhecimentos gerais ficar abaixo do mínimo, priorize esse bloco mesmo que a soma das duas provas tenha superado o mínimo global.',
    ],
    questions:[
      ['O que acontece se eu deixar um item em branco?', 'Ele vale zero. No simulado completo, a opção Em branco registra essa decisão e evita a perda de um ponto por resposta errada.'],
      ['Como treinar a redação de atualidades?', 'Separe os aspectos exigidos pelo comando, desenvolva um argumento para cada um e reserve alguns minutos para revisar a linguagem. Registre erros e linhas para estimar o desconto.'],
    ],
    history:{label:'Abrir prova de Administrador de 2018',url:'/editais/ses-df-2018.pdf',context:'O caderno do Iades usa alternativas. Aproveite os temas que continuam no programa e pratique o formato atual nos simulados.'},
  },
  'trt23-08': {
    title:'Como organizar a revisão para o TRT-23 em Mato Grosso',
    paragraphs:[
      'Use a distribuição dos pontos para escolher prioridades. Com 14 acertos em 20 básicos e 24 em 40 específicos, as notas dos blocos são 7 e 6. A média ponderada é 6,25, porque o segundo bloco tem peso três.',
      'Ao estudar Direito do Trabalho, descreva um vínculo e teste como a mudança de um fato afeta a conclusão. Em Processo do Trabalho, siga a mesma situação da ajuização à audiência e identifique o recurso cabível em cada decisão.',
      'Treine a redação junto com a prova objetiva. Antes de escrever, formule o ponto de vista em uma frase e procure uma objeção plausível. A resposta à objeção pode formar o segundo parágrafo de desenvolvimento.',
    ],
    questions:[
      ['A prova do cargo 08 inclui estudo de caso?', 'A produção escrita para Técnico Judiciário da Área Administrativa é uma redação dissertativo-argumentativa. Confira o capítulo 13 do edital.'],
      ['Como revisar o simulado da FCC?', 'Compare separadamente as notas de básicos e específicos. Para cada erro, explique qual palavra ou regra torna inadequada a alternativa escolhida.'],
    ],
    history:{label:'Consultar o gabarito de 2022',url:'/editais/trt23-2022-gab.pdf',context:'Na área de provas do portal, use sua cópia do caderno T17, tipo 001, para responder e conferir o gabarito.'},
  },
  'seedf-73': {
    title:'Como estudar para Apoio Administrativo da SEEDF',
    paragraphs:[
      'Organize o ciclo em conhecimentos básicos, complementares e específicos. Ao estudar um processo de compra da escola, associe a justificativa da necessidade às regras de controle e ao registro da execução.',
      'Reveja o saldo de cada bloco após o simulado. Por exemplo, acertar 18 itens e errar 11 nos básicos resulta em 7 pontos. Ainda que os outros blocos estejam fortes, esse saldo fica abaixo dos 8 exigidos em básicos.',
      'Na discursiva, transforme os verbos do enunciado em uma lista de verificação. Se a proposta pedir que você identifique, explique e recomende, apresentar apenas as causas deixa duas partes sem resposta.',
    ],
    questions:[
      ['Qual data devo consultar no edital?', 'Use a linha da carreira de Analista em Políticas Públicas e Gestão Educacional. O cargo 73 tem cronograma próprio em relação às provas do magistério.'],
      ['Como avaliar meu texto?', 'Atribua até três pontos para cada um dos três critérios. O formulário dá peso maior ao conteúdo e ao atendimento ao comando e converte o resultado para a escala de 40 pontos.'],
    ],
    history:{label:'Ler os dois blocos da prova de 2017',url:'/editais/seedf-2017.pdf',context:'A edição anterior de Técnico em Apoio Administrativo serve para revisar temas comuns. Confira o programa de Analista antes de escolher o que estudar.'},
  },
  pmes2603: {
    title: 'Como estudar para Aluno-Soldado da PM-SP',
    paragraphs: [
      'Use a primeira prova como diagnóstico. Separe acertos, questões que você resolveu com dúvida e erros de interpretação. Em Língua Portuguesa, trabalhe com o texto completo e grife a frase que sustenta cada resposta. Em Matemática, escreva as etapas do cálculo e confira a unidade antes de olhar o gabarito.',
      'Na segunda rodada, organize História, Geografia, Atualidades e Informática em blocos curtos. Para Administração Pública, anote o conceito em uma linha e tente identificar como ele aparece numa situação concreta. Termine cada sessão refazendo uma questão sem consultar as anotações.',
      'Treine a redação da PM-SP separadamente. Leia todos os textos de apoio, anote uma tese e escolha dois argumentos que respondam ao tema. Em seguida, treine a objetiva e a redação na mesma sessão para decidir quanto tempo reservar à leitura e à revisão final.',
    ],
    questions: [
      ['Qual banca é referência nesta preparação?', 'O material acompanha a edição da Vunesp identificada no edital acima. Ao consultar provas antigas, confira o ano e a organizadora, porque o acervo inclui edições de outras bancas.'],
      ['Como usar as duas provas simuladas?', 'Use a primeira para localizar lacunas. Estude os pontos em que teve dificuldade e só então faça a segunda, para comparar como você responde a questões diferentes.'],
    ],
    history: { label: 'Prova de Soldado PM-SP da Vunesp de 2025 no PCI Concursos',
      url: 'https://www.pciconcursos.com.br/provas/download/soldado-pm-de-2-classe-policia-militar-sp-vunesp-2025',
      context: 'O PCI registra uma prova de Soldado da Vunesp em 2025. Use a edição anterior para observar a leitura dos enunciados e o tipo de alternativa que costuma gerar dúvida.' },
  },
  tjsp2607: {
    title: 'O que estudar para Escrevente do TJSP Interior',
    paragraphs: [
      'Comece por Português e Direito, que têm blocos próprios no edital. Em Português, intercale interpretação, pontuação e reescrita de frases. Nas matérias jurídicas, transforme cada regra em uma pergunta de aplicação. Quem pratica o ato? Qual é o prazo? O que muda quando existe uma exceção?',
      'Para revisar as Normas da Corregedoria, organize as anotações por procedimento, responsável e documento. Em prazos do processo civil, resolva exemplos com datas e compare o dia inicial e o vencimento. Volte à redação do dispositivo sempre que a alternativa usar uma expressão absoluta, como “sempre” ou “em qualquer caso”.',
      'Reserve sessões para Informática, Matemática, Raciocínio Lógico e Atualidades. Faça o simulado completo depois de percorrer os blocos pelo menos uma vez. Na redação, reserve os minutos finais para revisar a relação entre a tese, os argumentos e a conclusão.',
    ],
    questions: [
      ['Por que conferir o resultado por bloco?', 'Nesta edição, a prova objetiva tem critérios próprios em Português, Direito e no total. Um bom desempenho geral pode esconder uma disciplina em que você ainda precisa avançar.'],
      ['Como treinar as Normas da Corregedoria?', 'Depois da leitura, tente explicar cada rotina sem consultar a apostila. Registre na nota o procedimento e a etapa que confundiu, e transforme a dúvida em uma pergunta para revisão.'],
    ],
    history: { label: 'Acervo de provas de Escrevente do TJSP no PCI Concursos',
      url: 'https://www.pciconcursos.com.br/provas/escrevente-tj-sp',
      context: 'O acervo reúne edições de anos e bancas diferentes. Para comparar com a preparação atual, priorize as provas da Vunesp e confirme o cargo e a região antes de usar o gabarito.' },
  },
  'seap-pe-26': {
    title: 'Como estudar para Policial Penal de Pernambuco',
    paragraphs: [
      'Divida o estudo em conhecimentos gerais e específicos. Em cada bloco, use a lista do edital para marcar o que leu, o que exercitou e o que precisa retomar. A separação ajuda a identificar se a dificuldade está em um conteúdo de base ou nas normas próprias da área penal.',
      'Em Execução Penal e Direitos Humanos, pratique a leitura de situações com sujeitos e competências diferentes. Anote qual norma fundamenta cada resposta. Mantenha a legislação estadual de Pernambuco em uma página separada, com a identificação de cada norma, para evitar confundir regras estaduais e federais.',
      'Na discursiva, leia o recorte do tema antes de escolher seus argumentos. Escreva um parágrafo para cada ideia central e revise se ela foi desenvolvida com lógica e clareza. Compare o texto com o roteiro do portal e registre na próxima revisão um ponto específico, como coesão ou precisão do argumento.',
    ],
    questions: [
      ['O que priorizar na apostila da SEAP-PE?', 'Comece pelos assuntos específicos do edital e reserve blocos recorrentes para conhecimentos gerais. Após um simulado, use os erros para decidir quais capítulos merecem outra leitura.'],
      ['Como conferir o formato oficial?', 'Use a página da seleção no Cebraspe para conferir instruções, edital e retificações. Compare cadernos históricos somente depois de identificar cargo, órgão e ano.'],
    ],
    history: { label: 'Prova de Agente de Segurança Penitenciária da SERES-PE de 2017 no PCI Concursos',
      url: 'https://www.pciconcursos.com.br/provas/download/agente-de-seguranca-penitenciaria-seres-pe-cespe-2017',
      context: 'O PCI identifica este caderno de 2017 como uma prova da SERES-PE para Agente de Segurança Penitenciária. Use a prova como referência histórica e o edital atual para definir o que praticar.' },
  },
  'sjp-545': {
    title: 'O que estudar para Agente Administrativo de São José dos Pinhais',
    paragraphs: [
      'Monte o caderno de estudos a partir do cargo 201. Em conhecimentos específicos, organize as rotinas por situação: atendimento ao público, protocolo, arquivo, movimentação de documentos e controle de bens. Para cada uma, descreva a sequência do trabalho e identifique quem registra ou recebe a informação.',
      'Em legislação municipal, consulte as normas da edição que você vai prestar. Estude Português, Informática e Matemática em blocos alternados. Experimente aplicar a teoria em tarefas comuns, como interpretar um comunicado, organizar uma planilha ou calcular uma variação percentual.',
      'Faça os dois simulados com um intervalo de revisão. Depois do primeiro, escolha as questões que errou ou acertou com dúvida. Antes do segundo, explique como chegaria a cada resposta correta, sem depender apenas da letra marcada no gabarito.',
    ],
    questions: [
      ['Qual cargo o portal atende?', 'A trilha é para Agente Administrativo, cargo 201, da Prefeitura de São José dos Pinhais. Confira o código e o órgão ao consultar materiais de outras edições.'],
      ['Como treinar com as provas anteriores?', 'Em Simulado, abra Prova completa. Para a Prefeitura de 2017, use sua cópia com o cartão de 40 respostas. Para a Câmara de 2016, abra o caderno no portal e responda às 39 questões válidas.'],
    ],
    history: { label: 'Treinar com as provas anteriores de São José dos Pinhais',
      url: '/portal?secao=simulado&prova=sjp-545',
      context: 'A Prefeitura e a Câmara têm provas diferentes. Confira a correção de cada edição pelos critérios da banca daquele ano e use os simulados autorais para o cargo 201.' },
  },
  'seduc-sp-01-2026': {
    title: 'Como estudar para Professor de Língua Portuguesa da Seduc-SP',
    paragraphs: [
      'Planeje a preparação em dois eixos. Em Gestão de Sala de Aula, revise planejamento, participação e avaliação. Para o componente de Língua Portuguesa, alterne interpretação, análise de gêneros, literatura, gramática e reescrita. Registre em uma nota exemplos que você consiga explicar sem consultar o material.',
      'Nas questões técnico-didáticas, pratique a resposta a partir de uma situação de sala de aula. Identifique a dificuldade dos estudantes, proponha uma intervenção, explique o que espera observar e diga como avaliaria o resultado. Uma boa resposta mostra a relação entre o diagnóstico e a ação proposta.',
      'Faça o primeiro simulado da Seduc-SP e use as resoluções para identificar o que revisar. Depois da revisão, resolva o segundo caderno com questões diferentes e compare seus acertos por disciplina. Nas duas propostas discursivas, cronometre o planejamento e a escrita. Releia o enunciado para conferir se respondeu a cada parte.',
    ],
    questions: [
      ['A preparação serve para outras disciplinas?', 'Esta trilha cobre o componente de Língua Portuguesa. As disciplinas específicas de outros componentes precisam de estudo próprio, conforme o edital.'],
      ['Como usar provas anteriores da Seduc-SP?', 'Confira a disciplina e a banca. O acervo do PCI inclui uma prova de Língua Portuguesa da Vunesp em 2025; a preparação desta página segue a edição da FGV identificada acima.'],
    ],
    history: { label: 'Prova de Professor de Língua Portuguesa da Seduc-SP de 2025 no PCI Concursos',
      url: 'https://www.pciconcursos.com.br/provas/download/professor-de-ensino-fundamental-e-ensino-medio-lingua-portuguesa-seduc-sp-vunesp-2025',
      context: 'A prova anterior ajuda a revisar conteúdo da disciplina e deve ser lida considerando a diferença de banca.' },
  },
}
