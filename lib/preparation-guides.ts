export const preparationGuides: Record<string, {
  title: string
  paragraphs: string[]
  questions: [string, string][]
  history?: { label: string; url: string; context: string }
}> = {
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
      ['Provas antigas da prefeitura ajudam?', 'Ajudam a praticar assuntos semelhantes. A prova municipal de 2017 disponível no PCI é da Fundatec. Use o edital da edição atual para confirmar os conteúdos e a distribuição das questões.'],
    ],
    history: { label: 'Prova de Agente Administrativo da prefeitura em 2017 no PCI Concursos',
      url: 'https://www.pciconcursos.com.br/provas/download/agente-administrativo-prefeitura-sao-jose-dos-pinhais-pr-fundatec-2017',
      context: 'O acervo também retorna provas da Câmara Municipal. Esta referência de 2017 é da prefeitura e pode servir para treino complementar.' },
  },
  'seduc-sp-01-2026': {
    title: 'Como estudar para Professor de Língua Portuguesa da Seduc-SP',
    paragraphs: [
      'Planeje a preparação em dois eixos. Em Gestão de Sala de Aula, revise planejamento, participação e avaliação. Para o componente de Língua Portuguesa, alterne interpretação, análise de gêneros, literatura, gramática e reescrita. Registre em uma nota exemplos que você consiga explicar sem consultar o material.',
      'Nas questões técnico-didáticas, pratique a resposta a partir de uma situação de sala de aula. Identifique a dificuldade dos estudantes, proponha uma intervenção, explique o que espera observar e diga como avaliaria o resultado. Uma boa resposta mostra a relação entre o diagnóstico e a ação proposta.',
      'Use o simulado da trilha para comparar o desempenho nos dois eixos. Depois, pratique as duas propostas discursivas cronometrando o planejamento e a escrita. Releia o enunciado no fim para conferir se cada parte foi respondida.',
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
