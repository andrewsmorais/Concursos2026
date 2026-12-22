import type { Question } from './study'
import type { Lesson } from './visual-lessons'

const matrix: [string,string] = ['Matriz de referência do Inep','https://download.inep.gov.br/enem/outros_documentos/enem_matriz_referencia.pdf']
const writing: [string,string] = ['Cartilha de redação do Inep','https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/enem-2026-cartilha-da-redacao-esta-disponivel']

type Topic = {
  id: string
  subject: Question['subject']
  discipline: string
  title: string
  objective: string
  branches: [string,string,string][]
  exercise: [string,string,[string,string,string],string]
}

const topics: Topic[] = [
  {
    id:'enemGeneros', subject:'portugues', discipline:'Português', title:'Gêneros textuais, finalidade e público',
    objective:'Reconhecer como a situação de comunicação orienta o gênero.',
    branches:[
      ['Notícia','Fato e fonte','O texto jornalístico organiza um acontecimento em torno de quem, o quê, quando e onde. Atribuir uma declaração à fonte é diferente de a afirmar como fato confirmado.'],
      ['Artigo de opinião','Tese e argumentos','O articulista sustenta um ponto de vista. Separe a opinião defendida dos fatos e exemplos mobilizados para justificá-la.'],
      ['Campanha','Público e ação','Imperativos, segunda pessoa e imagens podem orientar uma ação. Em “Use água com moderação”, o objetivo é mudar um comportamento.'],
      ['Crônica','Cotidiano e perspectiva','Um acontecimento comum pode servir a uma reflexão ou efeito de humor. O tema não é necessariamente o fato inicial.'],
      ['Charge','Imagem e contexto','O humor pode depender do contraste entre fala e gesto. Verifique a referência social ou histórica antes de tomar a frase ao pé da letra.'],
      ['Variação linguística','Registro e contexto','Compare interlocutores e finalidade. Uma gíria em diálogo informal e a linguagem técnica em um manual podem ser adequadas a seus contextos.'],
    ],
    exercise:['Um cartaz traz uma pia aberta e a chamada “Feche a torneira enquanto ensaboa as mãos”. Qual sua finalidade?', 'Incentivar uma mudança de hábito.', ['Definir a estrutura de uma torneira.','Narrar a história de uma comunidade.','Divulgar resultados de uma pesquisa.'],'A imagem e o imperativo se combinam para orientar uma ação.'],
  },
  {
    id:'enemLiteratura', subject:'portugues', discipline:'Português', title:'Leitura literária e efeitos de sentido',
    objective:'Relacionar escolhas formais, contexto e interpretação.',
    branches:[
      ['Narrador','Voz e perspectiva','Uma narrativa em primeira pessoa mostra o ponto de vista de quem relata. Essa voz não se confunde automaticamente com a do autor.'],
      ['Tempo','Ordem e duração','Conte o que aconteceu e em que ordem foi contado. Um retorno ao passado pode revelar o motivo de uma escolha da personagem.'],
      ['Poesia','Imagem e ritmo','Pausas, repetições e sons participam do sentido. Em “pingava, pingava, pingava”, a repetição também sugere duração.'],
      ['Ironia','Superfície e contexto','Uma negação indireta pode surgir quando a avaliação literal contradiz a situação. Procure no trecho o sinal dessa distância.'],
      ['Intertextualidade','Referência e transformação','Compare o que foi mantido de outra obra e o que foi alterado. Uma paródia reusa uma forma conhecida para produzir um efeito novo.'],
      ['Contexto','Época e evidência','O contexto histórico ajuda a ler conflitos e vocabulário. Sustente a interpretação com marcas do texto antes de nomear um período literário.'],
    ],
    exercise:['Uma personagem chega três horas atrasada e outra diz “Que pontualidade exemplar!”. Que efeito predomina?', 'Ironia.', ['Eufemismo.','Comparação explícita.','Descrição literal.'],'O elogio literal entra em conflito com o atraso.'],
  },
  {
    id:'enemBrasil', subject:'historia', discipline:'História', title:'Brasil, trabalho e cidadania',
    objective:'Analisar continuidades e mudanças nas relações de trabalho e nos direitos.',
    branches:[
      ['Colônia','Produção e coerção','A economia exportadora coexistiu com circuitos internos. Explique a importância do trabalho escravizado sem tratar a sociedade colonial como economicamente uniforme.'],
      ['Escravidão e resistência','Agência e conflitos','Pessoas escravizadas atuaram por meio de fugas, quilombos, ações judiciais e outras estratégias. Leia fontes que revelem ação e negociação.'],
      ['Abolição','Lei e desigualdade','O fim legal da escravidão em 1888 alterou a situação jurídica. Acesso à terra, educação e trabalho continuaram atravessados por desigualdades.'],
      ['República','Voto e exclusão','Compare quem podia votar em épocas diferentes e como se organizava o poder local. Ampliar a participação legal não elimina práticas de exclusão.'],
      ['Trabalho urbano','Industrialização e proteção','Urbanização, organização de trabalhadores e regulação estatal se relacionam. Distinga criação de direitos, acesso efetivo e grupos excluídos.'],
      ['Redemocratização','Movimentos e Constituição','A Constituição de 1988 ampliou direitos e instituiu mecanismos de participação. Observe como movimentos sociais influenciaram a agenda constitucional.'],
    ],
    exercise:['A abolição ocorreu em 1888, mas uma fonte posterior registra desigualdade no acesso à terra. O que a comparação mostra?', 'Mudança jurídica com permanência de desigualdades.', ['Ausência de mudança no estatuto jurídico.','Igualdade material imediata.','Revogação automática da abolição.'],'As duas fontes tratam de dimensões diferentes: liberdade legal e acesso a recursos.'],
  },
  {
    id:'enemMundo', subject:'historia', discipline:'História', title:'Poder, revoluções e conflitos no mundo',
    objective:'Relacionar processos históricos, disputas políticas e mudanças sociais.',
    branches:[
      ['Antiguidade','Cidadania e limites','Compare participação em comunidades antigas com universos atuais. A cidadania ateniense excluía parcelas da população.'],
      ['Formações medievais','Dependência e trocas','Estude relações senhoriais ao lado da expansão urbana e comercial. Evite reduzir séculos diferentes a uma configuração única.'],
      ['Revoluções','Direitos e contradições','Declarações de direitos podem propor universais e coexistir com exclusões. Compare a linguagem de um documento com a participação real.'],
      ['Industrialização','Energia e trabalho','Máquinas e novas fontes de energia alteraram produtividade, lugares de produção e formas de trabalho. Investigue a organização do tempo e os conflitos sociais.'],
      ['Imperialismo','Economia e justificativas','Compare interesses econômicos, disputas geopolíticas e discursos usados para justificar o domínio. Identifique também resistências locais.'],
      ['Século XX','Guerras e descolonização','Ligue conflitos mundiais, Guerra Fria e independências sem tratar a política local como mero reflexo das grandes potências.'],
    ],
    exercise:['Uma declaração proclama igualdade, mas a regra de voto exclui quem não tem determinada renda. Que contraste o documento permite analisar?', 'Universalidade declarada e participação restrita.', ['Ausência de regras eleitorais.','Igualdade política integral.','Inexistência de direitos declarados.'],'A regra de acesso restringe na prática a participação que o discurso afirma em termos amplos.'],
  },
  {
    id:'enemTerritorio', subject:'geografia', discipline:'Geografia', title:'População, urbanização e redes',
    objective:'Interpretar fluxos, indicadores demográficos e desigualdades espaciais.',
    branches:[
      ['População','Total e densidade','Densidade é população dividida pela área. Um lugar populoso pode ter densidade menor que um lugar pequeno.'],
      ['Transição demográfica','Natalidade e mortalidade','A velocidade do crescimento muda quando as taxas caem em ritmos diferentes. Leia a base e o topo da pirâmide etária.'],
      ['Migração','Entrada e saída','O saldo migratório compara entradas e saídas. Deslocamento diário para trabalhar não implica mudança de residência.'],
      ['Urbanização','Repartição e desigualdade','Urbanização é o aumento da parcela urbana. A distribuição de emprego, moradia e transporte ajuda a explicar desigualdades dentro da cidade.'],
      ['Redes','Conexão e hierarquia','Cidades se conectam por serviços, fluxos e informação. A importância na rede depende das funções exercidas, além do tamanho populacional.'],
      ['Produção','Globalização e território','Uma cadeia produtiva pode distribuir produção, gestão e consumo por países diferentes. Infraestrutura e custo de transporte afetam a localização.'],
    ],
    exercise:['Um município recebeu 1.200 migrantes e perdeu 850 no mesmo ano. Qual é seu saldo migratório?', '350 pessoas.', ['850 pessoas.','1.200 pessoas.','2.050 pessoas.'],'Subtraia as saídas das entradas no mesmo intervalo.'],
  },
  {
    id:'enemAmbiente', subject:'geografia', discipline:'Geografia', title:'Clima, água, solo e riscos ambientais',
    objective:'Explicar processos físicos, usos do território e exposição a riscos.',
    branches:[
      ['Tempo e clima','Duração e séries','Tempo descreve as condições no momento. Clima sintetiza padrões em séries longas. Um dia frio isolado não informa a tendência da série.'],
      ['Bacia hidrográfica','Divisor e escoamento','Uma bacia reúne áreas que drenam para um curso principal. A ocupação a montante pode afetar trechos a jusante.'],
      ['Solo','Erosão e conservação','Cobertura vegetal protege o solo contra impacto da chuva e escoamento. Solo exposto em encosta tende a perder partículas com mais facilidade.'],
      ['Vegetação','Biomas e uso','Relacionar clima, relevo e disponibilidade de água ajuda a explicar paisagens. Desmatamento e fragmentação afetam conectividade ecológica.'],
      ['Riscos','Ameaça e vulnerabilidade','Enchentes e deslizamentos produzem impactos distintos conforme exposição, drenagem, manutenção e capacidade de resposta.'],
      ['Energia','Emissões e impactos','Compare fontes de energia pelo ciclo de vida, regularidade e efeitos locais. Fonte renovável pode ter impactos ambientais e sociais.'],
    ],
    exercise:['Que alteração tende a aumentar o escoamento superficial de uma chuva forte?', 'Substituir terreno permeável por asfalto.', ['Aumentar a infiltração.','Restaurar a vegetação marginal.','Criar jardins de chuva.'],'A impermeabilização diminui a infiltração e acelera o deslocamento da água pela superfície.'],
  },
  {
    id:'enemEcologia', subject:'biologia', discipline:'Biologia', title:'Ecologia, ciclos e biodiversidade',
    objective:'Relacionar energia, matéria e mudanças nos ecossistemas.',
    branches:[
      ['Cadeias e teias','Níveis tróficos e energia','Produtores incorporam energia ao sistema. Parte da energia se dissipa a cada transferência, e decompositores participam da reciclagem da matéria.'],
      ['Carbono','Reservatórios e fluxos','Fotossíntese incorpora carbono em matéria orgânica. Respiração, decomposição e combustão devolvem carbono à atmosfera em processos diferentes.'],
      ['Água e nitrogênio','Circulação e microrganismos','A água circula por evaporação, condensação e precipitação. Bactérias são importantes em etapas como fixação e desnitrificação.'],
      ['Interações','Competição e mutualismo','Classifique efeitos sobre cada espécie. No mutualismo há benefício para ambas. Na competição, o custo surge do compartilhamento de recurso limitante.'],
      ['Sucessão','Colonização e mudança','A sucessão depende do histórico e de condições locais. Compare recuperação com solo remanescente a colonização de um novo substrato.'],
      ['Conservação','Fragmentação e riscos','Fragmentos isolados podem limitar o movimento de organismos. Corredores, controle de pressões e monitoramento têm funções diferentes.'],
    ],
    exercise:['Por que a energia disponível costuma cair nos níveis mais altos de uma cadeia alimentar?', 'Parte é dissipada nos processos metabólicos.', ['Toda energia volta aos níveis superiores por decomposição.','O carbono deixa de existir.','Produtores nunca absorvem energia.'],'Consumidores usam energia no metabolismo e dissipam parte como calor.'],
  },
  {
    id:'enemGenetica', subject:'biologia', discipline:'Biologia', title:'Genética, evolução e biotecnologia',
    objective:'Interpretar cruzamentos, seleção natural e técnicas de análise de DNA.',
    branches:[
      ['Gene e expressão','DNA e proteínas','O DNA contém informação. A transcrição gera RNA, e a tradução converte a informação de um RNA mensageiro em sequência de aminoácidos.'],
      ['Meiose','Segregação e variabilidade','A meiose produz células com metade do número de cromossomos. Segregação independente e recombinação podem gerar variabilidade.'],
      ['Herança','Alelos e probabilidades','Em Aa × Aa, os genótipos esperados são 1 AA, 2 Aa e 1 aa em quatro resultados equiprováveis. Fenótipo depende do padrão de herança.'],
      ['Seleção','Variação e ambiente','Variantes hereditárias podem ter sucesso reprodutivo distinto em um ambiente. A população muda ao longo das gerações.'],
      ['Evidências','Homologia e ancestralidade','Estruturas homólogas compartilham origem evolutiva. Função parecida por si só não prova ancestralidade próxima.'],
      ['Biotecnologia','PCR e perfis','A PCR pode amplificar um trecho de DNA. A interpretação de perfis depende da comparação de marcadores e de critérios de qualidade.'],
    ],
    exercise:['No cruzamento Aa × Aa, qual é a probabilidade de um descendente aa?', '25%.', ['0%.','50%.','75%.'],'Cada genitor transmite a com chance 1/2. O produto das probabilidades é 1/4.'],
  },
  {
    id:'enemSaude', subject:'biologia', discipline:'Biologia', title:'Fisiologia, saúde coletiva e imunidade',
    objective:'Integrar sistemas do corpo e interpretar medidas de prevenção.',
    branches:[
      ['Digestão','Digestão e absorção','A digestão transforma substâncias em moléculas absorvíveis. A maior parte da absorção de nutrientes ocorre no intestino delgado.'],
      ['Circulação','Transporte e trocas','O sangue transporta gases e nutrientes. Artérias saem do coração e veias chegam a ele. O teor de oxigênio depende do circuito.'],
      ['Respiração e excreção','Trocas e equilíbrio','Alvéolos participam das trocas gasosas. Rins filtram o sangue e regulam o balanço de água e solutos por filtração, reabsorção e secreção.'],
      ['Regulação','Feedback e hormônios','A insulina contribui para reduzir a glicose sanguínea. A regulação depende de sinais e respostas, e não de valores fixos imutáveis.'],
      ['Imunidade','Defesa e memória','Vacinas treinam a resposta imune e favorecem memória imunológica. A proteção coletiva depende do alcance e das características da doença.'],
      ['Prevenção','Transmissão e intervenção','Saneamento, vacinação, ventilação e controle de vetores atuam em vias diferentes. Relacione a medida ao mecanismo de transmissão descrito.'],
    ],
    exercise:['Qual mecanismo explica a resposta mais rápida a um antígeno conhecido depois da vacinação?', 'Memória imunológica.', ['Aumento permanente da temperatura.','Substituição de todas as hemácias.','Produção de anticorpos pelo antígeno.'],'Células de memória reconhecem o antígeno e favorecem uma resposta secundária.'],
  },
  {
    id:'enemMecanica', subject:'fisica', discipline:'Física', title:'Movimento, forças e conservação',
    objective:'Escolher o modelo físico adequado para descrever uma situação cotidiana.',
    branches:[
      ['Cinemática','Posição e velocidade','Velocidade média é deslocamento por tempo. Rapidez média usa distância percorrida. As duas podem divergir em um percurso de ida e volta.'],
      ['Gráficos','Inclinação e área','A inclinação de posição por tempo representa velocidade. A área sob velocidade por tempo representa deslocamento, com sinal.'],
      ['Forças','Massa e aceleração','A força resultante é massa vezes aceleração. Força de ação e reação atua em corpos diferentes, portanto não se cancela no diagrama de um corpo.'],
      ['Trabalho','Energia cinética e potencial','O trabalho da força resultante altera a energia cinética. Se forças dissipativas puderem ser desprezadas, energia potencial e cinética podem se transformar entre si.'],
      ['Momento','Impulso e colisão','Impulso corresponde à variação da quantidade de movimento. Num sistema isolado, a quantidade de movimento total é conservada na colisão.'],
      ['Fluidos','Pressão e empuxo','Pressão cresce com profundidade no fluido em repouso. O empuxo tem módulo igual ao peso do fluido deslocado.'],
    ],
    exercise:['Um veículo vai 40 km para leste e volta ao ponto inicial. Qual foi seu deslocamento total?', '0 km.', ['40 km.','80 km.','−40 km.'],'O deslocamento depende da posição inicial e final, que coincidem.'],
  },
  {
    id:'enemOndas', subject:'fisica', discipline:'Física', title:'Ondas, óptica e calor',
    objective:'Interpretar propagação, formação de imagens e trocas de energia térmica.',
    branches:[
      ['Ondas','Frequência e comprimento','Velocidade de propagação é frequência vezes comprimento de onda. Período é o inverso da frequência.'],
      ['Som','Altura e intensidade','Altura relaciona-se à frequência. Intensidade envolve energia transmitida por área e tempo. Som precisa de meio material.'],
      ['Reflexão e refração','Ângulo e meio','Na reflexão, os ângulos de incidência e reflexão coincidem em relação à normal. Na refração, mudam velocidade e comprimento de onda, mas a frequência se conserva.'],
      ['Óptica','Espelhos e lentes','Antes de aplicar fórmulas, desenhe raios principais e localize objeto, foco e imagem. Distinguir real de virtual impede erros de interpretação.'],
      ['Calor','Condução, convecção e radiação','Condução ocorre por interação entre regiões do material. Convecção tem movimento do fluido. Radiação pode propagar-se no vácuo.'],
      ['Mudança de fase','Calor sensível e latente','Calor sensível altera temperatura. Durante a mudança de fase de uma substância pura a pressão constante, o calor latente altera a fase.'],
    ],
    exercise:['Por qual mecanismo a energia do Sol chega à Terra através do vácuo?', 'Radiação.', ['Condução.','Convecção.','Evaporação.'],'A radiação eletromagnética se propaga sem meio material.'],
  },
  {
    id:'enemCircuitos', subject:'fisica', discipline:'Física', title:'Circuitos, potência e segurança elétrica',
    objective:'Ler circuitos simples e interpretar consumo de energia.',
    branches:[
      ['Grandezas','Tensão, corrente e resistência','Para resistor ôhmico, U = R × I. Tensão mede energia por carga. Corrente mede o fluxo de carga por unidade de tempo.'],
      ['Série','Corrente e resistência equivalente','Resistores em série compartilham a corrente. A resistência equivalente é a soma das resistências.'],
      ['Paralelo','Tensão e ramos','Resistores em paralelo têm a mesma tensão entre terminais. A corrente total é a soma das correntes dos ramos.'],
      ['Potência','Taxa de consumo','Potência mede energia por tempo. Em um circuito, P = U × I. Em resistor ôhmico, calores podem ser analisados por P = R × I².'],
      ['Conta de luz','kWh e tempo','Para calcular energia em kWh, multiplique potência em kW por tempo em horas. Uma potência alta por pouco tempo pode consumir menos que uma baixa por muitas horas.'],
      ['Proteção','Disjuntor e aterramento','Disjuntor abre o circuito diante de sobrecorrente conforme sua especificação. Aterramento e proteção diferencial cumprem papéis distintos.'],
    ],
    exercise:['Um aparelho de 1.000 W funciona durante duas horas. Qual o consumo?', '2 kWh.', ['0,5 kWh.','20 kWh.','2.000 kWh.'],'1.000 W equivale a 1 kW. A energia de 1 kW por 2 h é 2 kWh.'],
  },
  {
    id:'enemReacoes', subject:'quimica', discipline:'Química', title:'Matéria, ligações e estequiometria',
    objective:'Interpretar transformações e calcular relações entre reagentes e produtos.',
    branches:[
      ['Matéria','Substância e mistura','Uma mistura pode ter mais de um componente mesmo em fase única. Use propriedades para decidir entre filtração, decantação e destilação.'],
      ['Ligações','Estrutura e propriedades','Relacione ligações e interações a propriedades como condutividade e solubilidade. Um composto iônico sólido não se comporta como sua solução.'],
      ['Reações','Átomos e coeficientes','Balancear conserva o número de átomos de cada elemento. Ajuste coeficientes, não índices das fórmulas químicas.'],
      ['Mol','Massa molar e quantidade','Converta massa em mol antes de aplicar a relação dos coeficientes. Uma mistura com impurezas exige separar a massa efetivamente reativa.'],
      ['Reagente limitante','Proporção e rendimento','Compare quanto produto cada reagente pode formar. O que permite a menor quantidade limita a reação.'],
      ['Química orgânica','Funções e grupos','Identifique o grupo funcional e, depois, relacione estrutura a polaridade, ponto de ebulição ou reatividade.'],
    ],
    exercise:['Na equação 2 H₂ + O₂ → 2 H₂O, quantos mols de O₂ reagem com 4 mols de H₂?', '2 mols.', ['1 mol.','4 mols.','8 mols.'],'A razão entre H₂ e O₂ é 2 para 1.'],
  },
  {
    id:'enemEquilibrio', subject:'quimica', discipline:'Química', title:'Equilíbrio, pH, energia e eletroquímica',
    objective:'Interpretar concorrência de processos e transformações químicas da vida cotidiana.',
    branches:[
      ['Velocidade','Temperatura e catalisador','Temperatura e concentração podem alterar a taxa. Catalisadores fornecem caminho com menor energia de ativação sem alterar a constante de equilíbrio.'],
      ['Equilíbrio','Processo dinâmico','Em equilíbrio, as velocidades direta e inversa são iguais. Concentrações podem permanecer constantes sem ser iguais entre si.'],
      ['pH','Escala logarítmica','Cada unidade de pH representa um fator de dez na concentração de íons H⁺ no modelo usual. Compare as concentrações antes de comparar acidez.'],
      ['Calor de reação','Exotérmica e endotérmica','Reações exotérmicas liberam calor e têm variação de entalpia negativa nas condições estudadas. Endotérmicas absorvem calor.'],
      ['Pilha','Oxidação e redução','Oxidação perde elétrons; redução ganha. O ânodo é o local de oxidação e o cátodo, de redução.'],
      ['Aplicações','Corrosão e tratamento','Revestimentos podem bloquear contato com reagentes do ambiente. No tratamento de água, cada etapa resolve um tipo específico de problema.'],
    ],
    exercise:['Ao diminuir de pH 5 para pH 4, como varia a concentração de H⁺?', 'Fica dez vezes maior.', ['Fica duas vezes maior.','Fica dez vezes menor.','Não muda.'],'Como pH = −log₁₀[H⁺], a queda de uma unidade multiplica [H⁺] por dez.'],
  },
  {
    id:'enemFuncoes', subject:'matematica', discipline:'Matemática', title:'Funções, equações e sequências',
    objective:'Transformar um problema em expressão, tabela ou gráfico e escolher o modelo.',
    branches:[
      ['Função afim','Inclinação e parte fixa','Em y = ax + b, a é a variação por unidade de x e b é o valor inicial. Uma tarifa com cobrança fixa e por quilômetro é um exemplo.'],
      ['Quadrática','Raízes e vértice','Raízes são valores de x com y = 0. O vértice indica máximo ou mínimo, conforme a orientação da parábola.'],
      ['Exponencial','Fator multiplicativo','Aumento de 10% por período equivale a multiplicar por 1,1 a cada vez. O acréscimo absoluto muda porque a base muda.'],
      ['Logaritmo','Expoente inverso','log₂ 8 vale 3 porque 2³ = 8. Modelos de escalas logarítmicas resumem variações de muitas ordens de grandeza.'],
      ['Sequências','PA e PG','Uma PA soma um valor fixo. Uma PG multiplica por um valor fixo. Teste diferenças ou quocientes entre termos.'],
      ['Sistemas','Interseção e validade','Resolver duas condições pode significar encontrar a interseção de dois gráficos. Verifique se valores negativos ou fracionários fazem sentido no problema.'],
    ],
    exercise:['Uma tarifa cobra R$ 6 fixos mais R$ 2 por quilômetro. Qual o preço para 7 km?', 'R$ 20.', ['R$ 14.','R$ 19.','R$ 42.'],'Use y = 2x + 6. Para x = 7, y = 20.'],
  },
  {
    id:'enemGeometria', subject:'matematica', discipline:'Matemática', title:'Geometria, escalas e medidas',
    objective:'Resolver medições espaciais, com atenção às unidades.',
    branches:[
      ['Ângulos','Paralelas e triângulos','Use relações entre ângulos em paralelas e a soma interna de um triângulo plano. Confirme a unidade em graus.'],
      ['Semelhança','Lados correspondentes','Compare lados que ocupam posições correspondentes. A razão linear aparece em mapas, sombras e ampliação de figuras.'],
      ['Triângulo retângulo','Pitágoras e trigonometria','Pitágoras relaciona hipotenusa e catetos. Seno, cosseno e tangente relacionam comprimentos a um ângulo de referência.'],
      ['Áreas','Composição e escala','Particione figuras irregulares em formas conhecidas. Dobrar todas as medidas lineares multiplica a área por quatro.'],
      ['Volumes','Capacidade e conversão','Em prisma e cilindro, multiplique a área da base pela altura. Um litro equivale a um decímetro cúbico.'],
      ['Plano cartesiano','Distância e posições','Diferenças horizontal e vertical podem formar catetos. Use esse desenho para calcular distâncias, localizar pontos e interpretar gráficos.'],
    ],
    exercise:['Todas as medidas lineares de um quadrado dobram. Por qual fator sua área aumenta?', '4.', ['2.','6.','8.'],'A área é lado ao quadrado. Dobrar o lado produz (2l)² = 4l².'],
  },
  {
    id:'enemDados', subject:'matematica', discipline:'Matemática', title:'Estatística, probabilidade e contagem',
    objective:'Conferir a qualidade dos dados e calcular medidas e chances.',
    branches:[
      ['Gráficos','Eixos e denominadores','Confira unidade, escala, período e base de comparação. Eixo truncado pode ampliar a impressão de diferença.'],
      ['Tendência central','Média, mediana e moda','A mediana vem da posição dos dados ordenados. A média pode ser puxada por um extremo. A moda é o valor mais frequente.'],
      ['Dispersão','Amplitude e variabilidade','A amplitude é máximo menos mínimo. Conjuntos com médias iguais podem ter espalhamentos diferentes.'],
      ['Contagem','Etapas e restrições','Multiplique as quantidades de opções de etapas sucessivas quando for possível escolher cada combinação. Ajuste o cálculo quando houver restrições.'],
      ['Probabilidade','Favoráveis e possíveis','A razão entre casos favoráveis e casos possíveis pressupõe equiprobabilidade. Defina o espaço amostral e verifique o que o enunciado informou.'],
      ['Dependência','Reposição e condicionamento','Sem reposição, uma escolha altera o conjunto disponível. A segunda probabilidade deve considerar o resultado da primeira.'],
    ],
    exercise:['Em uma lista ordenada 2, 2, 4, 8, 19, qual é a mediana?', '4.', ['2.','7.','8.'],'Há cinco observações. A mediana é a terceira após a ordenação.'],
  },
  {
    id:'enemIntervencao', subject:'escrita', discipline:'Redação', title:'Proposta de intervenção ligada à tese',
    objective:'Redigir uma intervenção específica, viável e coerente com a argumentação.',
    branches:[
      ['Problema','Recorte e evidência','Escolha uma causa trabalhada no desenvolvimento. Se o problema foi falta de acesso, a intervenção deve explicar como reduzir essa barreira.'],
      ['Agente','Competência e responsabilidade','Escolha quem pode executar a ação. Uma escola pode organizar formação interna; uma secretaria pode coordenar políticas da rede.'],
      ['Ação','Verbo e objeto','Prefira ação observável. “Implantar atendimento assistido” é mais preciso do que simplesmente “melhorar tudo”.'],
      ['Meio','Instrumento e execução','Explique como. Atendimento assistido pode operar em pontos públicos, com horários e pessoal treinado.'],
      ['Finalidade e detalhe','Meta e verificação','Associe um resultado esperado à causa e detalhe pelo menos um elemento. Registre o que será feito e como saber se funciona.'],
      ['Direitos','Inclusão e dignidade','A proposta precisa respeitar direitos humanos. Confira se o texto exclui, pune indiscriminadamente ou expõe o grupo afetado.'],
    ],
    exercise:['Em “As bibliotecas municipais devem oferecer oficinas, com monitores treinados, para reduzir a exclusão digital”, quem é o agente?', 'As bibliotecas municipais.', ['Os monitores treinados.','A exclusão digital.','As oficinas.'],'As bibliotecas são responsáveis por executar a ação. Os monitores integram o meio.'],
  },
  {
    id:'enemRepertorio', subject:'escrita', discipline:'Redação', title:'Repertório produtivo e revisão da argumentação',
    objective:'Usar referências pertinentes e explicar sua relação com a tese.',
    branches:[
      ['Recorte','Tema e limites','Transforme a proposta numa pergunta. Uma redação sobre redução do desperdício de alimentos exige discutir o desperdício, mesmo se contextualizar a fome.'],
      ['Tese','Posição e razões','Apresente a posição e prepare o leitor para os argumentos. Use causas, consequências ou obstáculos que possam ser desenvolvidos.'],
      ['Repertório','Pertinência e uso','Uma referência deve ajudar a justificar uma ideia. Depois de citá-la, explique a ligação com o problema e evite atribuir dados sem fonte.'],
      ['Parágrafo','Afirmação, evidência e análise','Faça uma afirmação, apresente um exemplo ou evidência e explique por que isso apoia sua tese. Um exemplo solto deixa a inferência implícita.'],
      ['Encadeamento','Coesão e progressão','Conectivos precisam expressar a relação correta. “Portanto” anuncia conclusão; “porém” marca contraste. Use retomadas claras e avance a ideia.'],
      ['Revisão','Checklist e ajuste','Leia cada parágrafo procurando uma função. Reescreva desvios do recorte, corrija regência e pontuação e confirme se a proposta responde ao problema discutido.'],
    ],
    exercise:['Depois de citar um exemplo histórico no desenvolvimento, qual é o próximo passo mais útil?', 'Explicar como o exemplo sustenta o argumento.', ['Adotar outro tema na conclusão.','Substituir a tese por uma lista.','Repetir a data sem contextualizar.'],'A análise torna a relação entre evidência e tese explícita para o leitor.'],
  },
  {
    id:'enemFilosofia', subject:'filosofia', discipline:'Filosofia', title:'Ética, conhecimento e filosofia política',
    objective:'Identificar teses filosóficas e comparar os critérios usados para sustentá-las.',
    branches:[
      ['Argumento','Premissas e conclusão','Identifique o que o texto procura demonstrar. Depois separe as razões oferecidas e veja se elas sustentam a conclusão.'],
      ['Conhecimento','Razão e experiência','Uma tese pode enfatizar a observação ou o raciocínio. Pergunte de onde vem a justificação e o que poderia colocar uma crença em dúvida.'],
      ['Virtude','Hábitos e escolhas','Uma abordagem centrada nas virtudes pergunta que disposições a pessoa desenvolve ao agir, como justiça ou coragem.'],
      ['Dever','Princípios e respeito','Uma abordagem centrada no dever avalia a ação pelo princípio que a orienta. Uma consequência vantajosa pode deixar intacto o problema ético.'],
      ['Consequências','Bem-estar e decisões','Uma abordagem consequencialista considera os efeitos previsíveis das opções. Identifique quem se beneficia, quem sofre perdas e como isso entra no argumento.'],
      ['Poder político','Autoridade e legitimidade','Diferencie ter força para impor uma decisão de ter uma justificativa para exercer autoridade. Leia quais limites o texto impõe a quem governa.'],
    ],
    exercise:['Um texto sustenta que fraudar uma fila é errado mesmo quando ninguém percebe, porque a regra deve valer igualmente para todos. Qual critério orienta o argumento?', 'O dever de respeitar um princípio comum.', ['A vantagem pessoal.','A opinião da maioria.','A ausência de punição.'],'A justificativa está no princípio de igualdade da regra, independentemente da punição.'],
  },
  {
    id:'enemSociologia', subject:'sociologia', discipline:'Sociologia', title:'Cultura, desigualdade e participação social',
    objective:'Relacionar experiências individuais a instituições e processos sociais.',
    branches:[
      ['Socialização','Aprendizagem e instituições','Família, escola, grupos e mídias participam da aprendizagem de normas. Compare como os contextos podem reforçar ou transformar expectativas.'],
      ['Cultura','Práticas e significados','Analise uma prática no contexto em que ganha sentido. Julgá-la apenas pela familiaridade com a própria cultura é uma postura etnocêntrica.'],
      ['Desigualdade','Recursos e oportunidades','Renda, acesso a serviços e direitos são dimensões diferentes. Procure mecanismos que reproduzem desigualdades entre grupos ou gerações.'],
      ['Trabalho','Organização e autonomia','Observe quem controla o ritmo, os instrumentos e os resultados da produção. Mudanças técnicas podem redistribuir poder e riscos.'],
      ['Cidadania','Direitos e acesso','A existência formal de um direito e as condições de exercê-lo são aspectos distintos. Identifique barreiras concretas e meios de reivindicação.'],
      ['Ação coletiva','Mobilização e representação','Movimentos sociais articulam demandas por meio de organização coletiva. Examine objetivos, repertórios de ação e interlocutores.'],
    ],
    exercise:['Dois bairros têm formalmente direito ao transporte público, mas um tem linhas frequentes e o outro recebe poucos ônibus. O que o caso evidencia?', 'Diferença entre direito formal e acesso efetivo.', ['Ausência de direito em ambos os bairros.','Mesma oferta de serviços.','Diferença restrita à vontade individual.'],'O direito é comum, enquanto a oferta desigual altera a possibilidade de exercê-lo.'],
  },
  {
    id:'enemArtes', subject:'artes', discipline:'Artes', title:'Linguagens artísticas, produção e patrimônio',
    objective:'Ler escolhas de forma e material e relacioná-las ao contexto de produção e circulação.',
    branches:[
      ['Artes visuais','Composição e contraste','Observe cores, formas, escala e posição dos elementos. Explique como a composição orienta o olhar antes de interpretar o tema.'],
      ['Música','Ritmo e timbre','Uma escolha de instrumentos ou acentos pode marcar pertencimento, contraste ou transformação. Relacione a escuta às informações do enunciado.'],
      ['Cena e corpo','Gesto e espaço','No teatro e na dança, movimento, figurino e posição no espaço participam do sentido. Examine a relação entre corpo, cena e público.'],
      ['Patrimônio','Bem material e prática cultural','Uma construção pode ser preservada como bem material. Saberes, celebrações e modos de fazer são exemplos de patrimônio imaterial.'],
      ['Circulação','Suporte e público','A mesma imagem pode ter leituras diferentes numa rua, num museu ou numa rede social. Considere como o local e o suporte mudam o encontro com a obra.'],
      ['Contexto','Identidade e disputa','Pergunte quem produz, quem interpreta e quem tem acesso à obra. Diferentes grupos podem disputar quais práticas são reconhecidas.'],
    ],
    exercise:['Uma comunidade protege a técnica de confecção de instrumentos e a ensina em oficinas. Qual aspecto está em primeiro plano?', 'A transmissão de um saber imaterial.', ['A conservação exclusiva de um prédio.','O valor de mercado dos instrumentos.','A catalogação apenas da matéria-prima.'],'O foco é transmitir o modo de fazer entre gerações.'],
  },
  {
    id:'enemOrganica', subject:'quimica', discipline:'Química', title:'Funções orgânicas, combustíveis e polímeros',
    objective:'Relacionar grupos funcionais e estrutura molecular a propriedades e usos cotidianos.',
    branches:[
      ['Hidrocarbonetos','Carbono e hidrogênio','Hidrocarbonetos contêm somente carbono e hidrogênio. Compare cadeias saturadas, com ligações simples entre carbonos, e insaturadas, com ligações múltiplas.'],
      ['Grupos funcionais','Hidroxila e carbonila','Em um álcool, a hidroxila está ligada a um carbono saturado. Em cetonas, a carbonila fica entre carbonos. Em ácidos carboxílicos, a carboxila reúne carbonila e hidroxila no mesmo carbono.'],
      ['Ésteres','Estrutura e aplicações','Ésteres têm uma carbonila ligada a um oxigênio que por sua vez se liga a outro carbono. Aparecem em aromas e nos triglicerídeos dos óleos e das gorduras.'],
      ['Isomeria','Fórmula e estrutura','Substâncias podem compartilhar a fórmula molecular e diferir na conectividade. Etanol e éter dimetílico têm fórmula C₂H₆O e grupos funcionais distintos.'],
      ['Combustão','Oxigênio e produtos','Na combustão completa de um hidrocarboneto, os principais produtos são CO₂ e água. Com oxigênio insuficiente, podem surgir monóxido de carbono e fuligem.'],
      ['Polímeros','Monômero e descarte','Polímeros são macromoléculas formadas a partir de unidades menores. Compare as propriedades do material, sua vida útil e as condições de recuperação ou descarte.'],
    ],
    exercise:['O etanol e o éter dimetílico têm a mesma fórmula molecular e pertencem a funções orgânicas diferentes. Qual fenômeno isso exemplifica?', 'Isomeria de função.', ['Neutralização.','Polimerização.','Mudança de estado físico.'],'A mesma fórmula corresponde a duas conectividades e dois grupos funcionais.'],
  },
  {
    id:'enemFluidosCampo', subject:'fisica', discipline:'Física', title:'Fluidos, gravitação e indução eletromagnética',
    objective:'Interpretar pressão, equilíbrio de corpos e fenômenos produzidos por campos.',
    branches:[
      ['Pressão','Força e área','Uma força de 100 N distribuída sobre 0,02 m² produz pressão média de 5.000 Pa. Diminuir a área com a mesma força aumenta a pressão.'],
      ['Hidrostática','Profundidade e densidade','Em um líquido em repouso, a diferença de pressão é proporcional à densidade do líquido e à diferença de profundidade. Pontos à mesma profundidade têm a mesma pressão no mesmo líquido conectado.'],
      ['Empuxo','Volume e flutuação','O módulo do empuxo corresponde ao peso do fluido deslocado. Um corpo que flutua em equilíbrio desloca uma massa de fluido igual à sua.'],
      ['Gravitação','Massa e distância','A força gravitacional diminui com o quadrado da distância entre os centros de duas massas. Dobrar a distância reduz a força a um quarto, com as massas constantes.'],
      ['Campo magnético','Ímãs e correntes','Uma corrente elétrica produz campo magnético. O campo de uma bobina pode variar com o número de espiras, a corrente e o material em seu interior.'],
      ['Indução','Fluxo e variação','O movimento relativo de um ímã e uma bobina pode variar o fluxo magnético e induzir tensão. Em um circuito fechado, isso permite que circule corrente.'],
    ],
    exercise:['Um objeto flutua em repouso e desloca 0,6 kg de água. Qual é a massa do objeto?', '0,6 kg.', ['0,3 kg.','1,2 kg.','Depende da pressão do ar.'],'No equilíbrio, o peso do objeto iguala o empuxo, que corresponde ao peso da água deslocada.'],
  },
  {
    id:'enemTrigonometria', subject:'matematica', discipline:'Matemática', title:'Trigonometria e geometria analítica',
    objective:'Representar distâncias, inclinações e fenômenos periódicos em problemas contextualizados.',
    branches:[
      ['Triângulo retângulo','Oposto e adjacente','Seno usa cateto oposto sobre hipotenusa. Cosseno usa cateto adjacente sobre hipotenusa. Tangente relaciona os dois catetos.'],
      ['Inclinação','Altura e avanço','Se a altura de uma rampa é 1 m e a projeção horizontal é 5 m, a tangente vale 0,2 e a inclinação percentual é 20%.'],
      ['Período','Repetição e amplitude','O período é o intervalo de repetição de um ciclo. A amplitude indica o afastamento máximo do nível central em um modelo senoidal.'],
      ['Plano cartesiano','Diferenças e distância','Entre os pontos (1,2) e (4,6), os deslocamentos horizontal e vertical são 3 e 4. A distância é 5 pelo teorema de Pitágoras.'],
      ['Retas','Coeficiente angular e intercepto','O coeficiente angular compara a variação vertical com a horizontal. Em y = 2x + 3, y aumenta 2 quando x aumenta 1, e a reta intercepta o eixo vertical em 3.'],
      ['Circunferência','Centro e raio','A equação (x − a)² + (y − b)² = r² descreve os pontos a distância r do centro (a,b). O quadrado na equação precisa ser desfeito para obter o raio.'],
    ],
    exercise:['Uma escada de 5 m encosta em uma parede a 4 m do solo. Qual é o seno do ângulo entre a escada e o chão?', '4/5.', ['3/5.','3/4.','5/4.'],'O cateto oposto mede 4 m e a hipotenusa, a escada, mede 5 m.'],
  },
  {
    id:'enemConsumo', subject:'matematica', discipline:'Matemática', title:'Matemática financeira e consumo',
    objective:'Comparar preços, descontos, planos e custos usando a base e o período corretos.',
    branches:[
      ['Preço unitário','Unidade e comparação','Converta embalagens para a mesma unidade. Se 750 g custam R$ 18, cada kg custa R$ 24. Compare esse valor ao preço por unidade da outra oferta.'],
      ['Variações sucessivas','Desconto e reajuste','Dois descontos de 10% multiplicam o preço por 0,9 duas vezes. O fator final é 0,81 e o desconto acumulado é de 19%.'],
      ['Juros simples','Capital e período','Juros simples crescem de modo linear. R$ 100 a 2% ao mês durante três meses geram R$ 6 em juros, se todas as unidades de tempo coincidirem.'],
      ['Juros compostos','Fator e potência','Nos juros compostos, cada período atualiza o saldo. R$ 100 a 10% por dois períodos resultam em R$ 121.'],
      ['Tarifas','Parcela fixa e variável','Em um plano de custo 20 + 3x, os R$ 20 são cobrados mesmo com consumo zero. Para comparar planos, iguale as expressões ou teste a faixa de consumo proposta.'],
      ['Decisão','Total e condições','Compare valor total, período, frete e tarifas. A menor prestação pode corresponder ao maior custo total se o pagamento for diluído em mais parcelas.'],
    ],
    exercise:['Um produto de R$ 200 recebe dois descontos consecutivos de 10%. Qual é o preço final?', 'R$ 162.', ['R$ 160.','R$ 170.','R$ 180.'],'O segundo desconto incide sobre R$ 180. Multiplique 200 por 0,9².'],
  },
  {
    id:'enemMidias', subject:'portugues', discipline:'Português', title:'Textos digitais, gráficos e linguagem multimodal',
    objective:'Interpretar como texto, imagem, escala e escolhas de edição atuam juntos.',
    branches:[
      ['Integração','Palavra e imagem','Identifique o que cada linguagem acrescenta. Uma legenda pode restringir a interpretação de uma foto, enquanto a expressão facial pode produzir ironia sobre uma fala.'],
      ['Gráficos','Escala e série','Compare unidade, eixos e período. Uma aparência de alta acentuada pode resultar de um eixo vertical iniciado perto do menor valor observado.'],
      ['Infográficos','Legenda e hierarquia','Leia título, fonte e legenda antes de concluir. Uma cor ou um tamanho só representa quantidade se a escala informar essa relação.'],
      ['Textos digitais','Hiperlink e percurso','Referências clicáveis ampliam o caminho de leitura. Identifique quem publicou, o destino do link e se a referência sustenta a afirmação.'],
      ['Publicidade','Persuasão e público','Observe imperativos, comparações e omissões. Uma campanha pode pedir uma ação sem apresentar dados suficientes para avaliar seu resultado.'],
      ['Edição','Recorte e contexto','Separar uma frase ou foto de seu contexto pode mudar o sentido. Conferir a fonte, a data e a publicação original ajuda a interpretar o recorte.'],
    ],
    exercise:['Dois gráficos mostram exatamente os mesmos valores, mas um deles começa o eixo vertical perto do menor valor. Qual efeito isso pode produzir?', 'A diferença visual entre os valores parece maior.', ['Os valores numéricos ficam maiores.','A série perde os registros originais.','O eixo horizontal muda de unidade.'],'O recorte do eixo amplia visualmente a variação relativa à altura mostrada, preservando os valores.'],
  },
]

export const enemExtraChapters = topics.map(item => item.id)
export const enemExtraLessons: Record<string, Lesson> = Object.fromEntries(topics.map(item => [item.id, {
  subject:item.discipline, title:item.title, focus:item.objective, intro:item.objective,
  tip:'Resolva o exemplo e explique em uma frase o motivo da alternativa escolhida.',
  branches:item.branches.map(([name,terms,body]) => [name,terms.split(' e '),body]),
  exercise:[item.exercise[0],item.exercise[3]],
  source:item.subject === 'escrita' ? writing : matrix,
} satisfies Lesson]))

export const enemExtraQuestions: Question[] = topics.map((item,index) => {
  const [prompt,result,distractors,explanation] = item.exercise
  const options = [...distractors]
  options.splice(index % 4,0,result)
  return {id:'book-v1-' + item.id,chapter:item.id,subject:item.subject,prompt,result,options,explanation,
    tip:enemExtraLessons[item.id].tip}
})
