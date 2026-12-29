import type { Question } from './study'

type Item = [chapter: string, prompt: string, answer: string, distractors: string[], explanation: string]

const portuguese: Item[] = [
  ['conectivos', '“A sala estava vazia, mas a luz permanecia acesa.” Que relação o conectivo estabelece?', 'Oposição', ['Causa','Finalidade','Conclusão','Proporção'], 'O segundo fato contrasta com o que se esperaria de uma sala vazia.'],
  ['conectivos', '“Ainda que chova, a reunião ocorrerá.” Qual a relação entre as orações?', 'Concessão', ['Consequência','Condição','Comparação','Explicação'], 'A chuva é apresentada como obstáculo que não impede a reunião.'],
  ['conectivos', '“Fechou a janela para que o ruído diminuísse.” Indique a relação expressa.', 'Finalidade', ['Causa','Tempo','Conformidade','Adição'], 'A segunda oração apresenta a finalidade da ação de fechar a janela.'],
  ['inferencia', '“Marina emprestou um atlas a João. O estudante devolveu o livro no dia seguinte.” A que se refere “o livro”?', 'Ao atlas', ['Ao estudante','Ao empréstimo','Ao dia seguinte','A um livro diferente'], 'A expressão nominal retoma o atlas por meio de um termo mais abrangente.'],
  ['inferencia', '“Quando saiu pela manhã, Lia levou um guarda-chuva. Voltou com ele seco.” Qual afirmação é sustentada pelo trecho?', 'O guarda-chuva estava seco no retorno.', ['Não choveu na cidade.','Lia perdeu o guarda-chuva.','Lia voltou à noite.','A previsão do tempo estava errada.'], 'O trecho informa o estado do objeto. As demais hipóteses dependem de informação adicional.'],
  ['pmesPortugues', 'Em qual expressão a palavra “chave” está em sentido figurado?', 'A chave do argumento', ['A chave da porta','A chave do cadeado','A chave do armário','A chave da gaveta'], 'Chave designa aqui o elemento central que permite compreender o argumento.'],
  ['pmesPortugues', 'Qual palavra pode substituir “breve” em “uma pausa breve”, mantendo o sentido?', 'Curta', ['Obrigatória','Longa','Frequente','Imprevista'], 'Nesse contexto, breve caracteriza a curta duração da pausa.'],
  ['pmesPortugues', 'Qual palavra é antônimo de “escasso” em “recurso escasso”?', 'Abundante', ['Raro','Limitado','Insuficiente','Reduzido'], 'Abundância se opõe à escassez de recursos.'],
  ['tjGramatica', 'Em qual frase a vírgula isola um vocativo?', 'Paulo, revise a ficha.', ['Paulo revisou a ficha, o recibo e o anexo.','Paulo, que mora perto, chegou antes.','No fim da tarde, Paulo saiu.','Paulo saiu, mas voltou cedo.'], 'Paulo é a pessoa diretamente interpelada.'],
  ['tjGramatica', 'Assinale a frase com pontuação adequada.', 'Depois da reunião, a equipe revisou as notas.', ['A equipe, revisou as notas.','A equipe revisou, as notas.','Depois, da reunião a equipe revisou as notas.','A equipe do turno da tarde, revisou as notas.'], 'A vírgula separa o adjunto adverbial inicial. As demais separam termos ligados entre si.'],
  ['tjGramatica', 'Qual opção respeita a concordância verbal?', 'Havia três pedidos na fila.', ['Haviam três pedidos na fila.','Existe três pedidos na fila.','Fazem dois dias que a fila abriu.','Chegou três pedidos hoje.'], 'Haver com sentido de existir é impessoal e fica no singular.'],
  ['tjGramatica', 'Qual opção respeita a concordância nominal?', 'As cópias seguem anexas.', ['As cópias seguem anexo.','As cópias segue anexas.','As cópias seguem anexos.','A cópia seguem anexa.'], 'O adjetivo “anexas” concorda com “as cópias” no feminino plural.'],
  ['pmesPortugues', 'Em “As equipes trabalharam cuidadosamente”, qual é a classe de “cuidadosamente”?', 'Advérbio', ['Substantivo','Adjetivo','Pronome','Preposição'], 'A palavra modifica o verbo e indica o modo da ação.'],
  ['pmesPortugues', 'Em “Este arquivo foi revisado”, “este” é pronome de que tipo?', 'Demonstrativo', ['Possessivo','Indefinido','Relativo','Interrogativo'], '“Este” localiza o referente em relação ao contexto de enunciação.'],
  ['pmesPortugues', 'Em “O relatório de Ana chegou”, qual é a classe da palavra “de”?', 'Preposição', ['Conjunção','Artigo','Pronome','Advérbio'], '“De” liga os termos e introduz o complemento de especificação.'],
  ['tjGramatica', 'Complete segundo a norma-padrão, com sentido de ver. “A turma assistiu ___ sessão.”', 'à', ['a','a as','as','às'], 'Assistir no sentido de ver rege a preposição “a”, que se funde com o artigo feminino singular.'],
  ['tjGramatica', 'Em qual expressão a crase é obrigatória?', 'O setor fecha às duas horas.', ['O setor atende a todos.','O setor funciona de segunda a sexta.','O setor fica a cem metros.','O setor atende a partir das nove.'], 'A indicação de hora determinada usa a locução com crase.'],
  ['tjGramatica', 'Em qual frase a palavra negativa atrai o pronome átono?', 'Ninguém se inscreveu.', ['Ninguém inscreveu-se.','Ninguém inscrever-se-á.','Ninguém se inscrever-se-á.','Ninguém inscreveu ele.'], 'A palavra negativa favorece a próclise, com o pronome antes do verbo.'],
  ['tjGramatica', 'Qual frase está de acordo com a regência de “preferir” na norma-padrão?', 'Prefiro o estudo em grupo ao estudo individual.', ['Prefiro mais o estudo em grupo do que o individual.','Prefiro o estudo em grupo que o individual.','Prefiro ao estudo em grupo o estudo em grupo.','Prefiro do estudo em grupo ao estudo individual.'], 'A construção regular é preferir uma coisa a outra.'],
  ['inferencia', '“As inscrições cresceram mesmo sem divulgação adicional. A equipe, por isso, decidiu ampliar o atendimento.” Qual fato motivou a decisão?', 'O aumento das inscrições', ['A redução do horário','Uma nova campanha','A perda de documentos','Uma queda na procura'], 'A expressão “por isso” liga a decisão ao crescimento mencionado antes.'],
]

const mathematics: Item[] = [
  ['pmesNumeros', 'Qual o resultado de 9 − 4 × 3?', '−3', ['15','−15','3','27'], 'Efetue a multiplicação primeiro. 9 − 12 = −3.'],
  ['pmesNumeros', 'Quanto é 3/4 + 1/6?', '11/12', ['4/10','9/12','2/3','5/6'], 'O denominador comum é 12. Some 9/12 e 2/12.'],
  ['pmesNumeros', 'Qual é o mínimo múltiplo comum de 12 e 18?', '36', ['6','24','48','54'], 'A decomposição exige 2² e 3², cujo produto é 36.'],
  ['proporcao', 'Divida 84 itens na razão 3 para 4. Qual a menor parte?', '36', ['48','28','21','42'], 'São sete partes de 12. A menor porção reúne três delas.'],
  ['porcentagem', 'Um preço de R$ 240 recebe desconto de 15%. Qual o preço final?', 'R$ 204', ['R$ 225','R$ 216','R$ 200','R$ 276'], 'O preço final equivale a 85% do inicial, ou R$ 204.'],
  ['proporcao', 'Três impressoras iguais produzem 240 folhas em uma hora. Quantas cinco impressoras produzem no mesmo tempo?', '400', ['336','144','320','480'], 'Cada impressora produz 80 folhas por hora. Multiplique por cinco.'],
  ['pmesProblemas', 'Quatro caixas têm média de 12 peças. Três delas contêm 8, 15 e 11 peças. Quantas há na quarta?', '14', ['12','13','16','18'], 'O total é 48 e as três primeiras somam 34. A diferença é 14.'],
  ['pmesProblemas', 'Qual o valor de x em 3(x − 2) = x + 10?', '8', ['4','6','10','12'], 'Desenvolva 3x − 6 = x + 10 para obter 2x = 16.'],
  ['pmesProblemas', 'Se x + y = 17 e x − y = 5, qual o valor de y?', '6', ['5','7','11','12'], 'Somando as equações, 2x = 22. Logo x = 11 e y = 6.'],
  ['pmesGeometria', 'Converta 2,75 litros em mililitros.', '2.750 mL', ['275 mL','27,5 mL','275.000 mL','750 mL'], 'Um litro equivale a mil mililitros.'],
  ['pmesProblemas', 'Em três meses, um setor registrou 45, 60 e 75 atendimentos. Qual a elevação percentual do primeiro para o terceiro?', '66,7% aproximadamente', ['30%','40%','60%','75%'], 'O aumento foi 30 sobre a base 45, cerca de 66,7%.'],
  ['pmesGeometria', 'Um retângulo de 8 m por 6 m tem diagonal de quanto?', '10 m', ['14 m','7 m','12 m','48 m'], 'Pelo teorema de Pitágoras, a diagonal ao quadrado é 64 + 36.'],
  ['pmesGeometria', 'Qual o volume de um paralelepípedo de arestas 2 m, 3 m e 4 m?', '24 m³', ['9 m³','12 m³','18 m³','36 m³'], 'O volume é o produto das três dimensões.'],
  ['logica', 'Se todos os A são B e nenhum B é C, qual conclusão decorre das premissas?', 'Nenhum A é C.', ['Todo C é A.','Todo B é A.','Algum A é C.','Todo C é B.'], 'A está contido em B, que não tem elementos em comum com C.'],
  ['pmesProblemas', 'Uma sala tem 50 lugares. Foram ocupados 3/5 deles e mais 10 lugares depois. Quantos ainda estão livres?', '10', ['8','12','15','20'], 'O primeiro grupo ocupa 30. Com mais 10 ocupados, sobram 10.'],
]

const history: Item[] = [
  ['pmesHistoriaGeral', 'Qual fato desencadeou a crise de julho de 1914?', 'O assassinato do arquiduque Francisco Ferdinando', ['A invasão da Polônia','A crise dos mísseis em Cuba','O ataque a Pearl Harbor','A queda do Muro de Berlim'], 'O assassinato em Sarajevo acionou a crise diplomática que antecedeu a Primeira Guerra.'],
  ['pmesHistoriaGeral', 'Qual traço marcou os regimes fascistas europeus do entreguerras?', 'Autoritarismo nacionalista e repressão ao pluralismo', ['Defesa da alternância partidária','Supremacia do parlamento eleito sobre o governo','Internacionalismo operário democrático','Abandono da propaganda estatal'], 'A concentração de poder e a perseguição a opositores foram traços centrais desses regimes.'],
  ['pmesHistoriaGeral', 'Qual episódio marca o início convencional da Segunda Guerra na Europa?', 'A invasão alemã da Polônia em 1939', ['A invasão alemã da URSS em 1941','A ocupação de Berlim em 1945','O desembarque na Normandia','O bombardeio de Hiroshima'], 'A invasão da Polônia foi seguida pelas declarações de guerra britânica e francesa.'],
  ['pmesHistoriaGeral', 'Qual evento ilustra a disputa entre EUA e URSS durante a Guerra Fria?', 'A crise dos mísseis em Cuba', ['A Conferência de Berlim de 1884','A Guerra dos Cem Anos','A Revolução de 1930 no Brasil','A assinatura do Tratado de Versalhes'], 'O episódio de 1962 envolveu o confronto diplomático e nuclear entre as duas potências.'],
  ['pmesHistoriaBrasil', 'Qual mudança política ocorreu no Brasil após o movimento de 1930?', 'Getúlio Vargas assumiu o governo provisório.', ['Pedro II voltou ao trono.','O Estado Novo terminou.','A Constituição de 1988 foi promulgada.','O parlamentarismo foi adotado em 1961.'], 'A deposição de Washington Luís abriu caminho para o governo provisório de Vargas.'],
  ['pmesHistoriaBrasil', 'Qual constituição foi outorgada na instalação do Estado Novo?', 'A de 1937', ['A de 1891','A de 1934','A de 1946','A de 1988'], 'A carta outorgada em 1937 acompanhou a centralização autoritária do Estado Novo.'],
  ['pmesHistoriaBrasil', 'Qual medida caracterizou o AI-5, de 1968?', 'Ampliação dos poderes de exceção do Executivo', ['Restabelecimento imediato de eleições presidenciais diretas','Criação do voto secreto','Promulgação da Constituição de 1988','Fim da censura política'], 'O ato autorizou medidas de exceção e restringiu garantias institucionais.'],
  ['pmesHistoriaBrasil', 'O movimento Diretas Já defendia principalmente qual medida?', 'Eleições diretas para presidente', ['A volta do voto censitário','A adoção da monarquia','O fechamento do Congresso','O fim da Justiça Eleitoral'], 'A mobilização defendia a escolha direta do presidente da República.'],
]

const geography: Item[] = [
  ['pmesGeografia', 'Qual situação exemplifica a globalização econômica?', 'Uma mercadoria combina componentes produzidos em vários países.', ['Uma aldeia só consome o que produz.','Uma cidade restringe o comércio ao bairro.','Um país encerra importações e exportações.','Uma família cultiva hortaliças para uso próprio.'], 'Cadeias produtivas internacionais distribuem etapas da produção por diferentes territórios.'],
  ['pmesGeografia', 'Qual par descreve corretamente desmatamento e erosão?', 'A retirada da cobertura vegetal pode intensificar a perda de solo.', ['A retirada de árvores impede o escoamento superficial.','A erosão cria vegetação instantaneamente.','A perda de solo ocorre apenas em desertos.','A impermeabilização urbana elimina enxurradas.'], 'A vegetação intercepta a chuva e ajuda a proteger o solo contra o transporte de sedimentos.'],
  ['pmesGeografiaTerritorio', 'Qual característica é típica do Cerrado?', 'Vegetação savânica com forte sazonalidade das chuvas', ['Domínio de tundra','Frio permanente e geleiras','Manguezais em toda a sua extensão','Floresta de coníferas boreais'], 'O Cerrado inclui formações da savana e apresenta estação chuvosa e estação seca.'],
  ['pmesGeografiaTerritorio', 'Qual bacia brasileira é associada ao Pantanal?', 'Bacia do Paraguai', ['Bacia do Uruguai','Bacia do São Francisco','Bacia do Parnaíba','Bacia do Tocantins-Araguaia'], 'O rio Paraguai e seus afluentes drenam a planície pantaneira.'],
  ['pmesGeografiaTerritorio', 'O que o saldo migratório de um município mede?', 'Entradas de migrantes menos saídas de migrantes', ['Nascimentos menos mortes','População urbana menos rural','Número total de habitantes','Óbitos por faixa etária'], 'O indicador compara as entradas e saídas por migração no período.'],
  ['pmesGeografiaTerritorio', 'Um território possui 120 mil habitantes e 600 km². Qual a densidade populacional?', '200 habitantes por km²', ['72 habitantes por km²','20 habitantes por km²','600 habitantes por km²','720 habitantes por km²'], 'Divida a população pela área territorial.'],
  ['pmesAtualidades', 'Uma campanha apresenta como fato e sem fonte um recorte de vídeo sobre enchentes. Qual a primeira checagem adequada?', 'Localizar a gravação original, a data e a localidade.', ['Confirmar pela quantidade de compartilhamentos.','Assumir que ocorreu no local citado.','Validar apenas pela qualidade da imagem.','Difundir o vídeo e verificar depois.'], 'Origem, data e local ajudam a verificar se o recorte representa o evento alegado.'],
]

const computing: Item[] = [
  ['pmesInformatica', 'No Explorador de Arquivos do Windows, qual ação normalmente move um arquivo usando o teclado?', 'Ctrl+X e depois Ctrl+V na pasta de destino', ['Ctrl+C e depois Ctrl+V','Ctrl+A e depois Ctrl+P','Ctrl+Z e depois Ctrl+S','Ctrl+F e depois Ctrl+H'], 'Recortar e colar move o arquivo. Copiar e colar mantém a origem.'],
  ['pmesOffice', 'No Word, qual recurso torna os títulos reconhecíveis no sumário automático?', 'Estilos de título', ['Cor da página','Zoom','Borda de parágrafo','Modo de leitura'], 'Os níveis dos estilos de título estruturam o documento para o sumário.'],
  ['planilhas', 'No Excel, o que indica $B$2 em uma fórmula?', 'Coluna e linha fixas ao copiar a fórmula', ['Linha relativa e coluna fixa','Coluna relativa e linha fixa','Referência para a pasta anterior','Um valor monetário constante'], 'Cada cifrão ancora a coordenada que vem logo depois dele.'],
  ['pmesOffice', 'No PowerPoint, qual recurso facilita aplicar o mesmo rodapé e a mesma identidade visual a vários slides?', 'Slide mestre', ['Painel de anotações','Verificação ortográfica','Classificação de slides','Efeito de transição'], 'O mestre e seus layouts controlam elementos recorrentes da apresentação.'],
  ['pmesInformatica', 'Em uma mensagem de e-mail, qual campo oculta um destinatário dos outros destinatários?', 'Cco', ['Cc','Para','Assunto','Responder a'], 'A cópia oculta evita que os outros destinatários vejam aquele endereço.'],
]

const administration: Item[] = [
  ['artigo37', 'Qual princípio é desrespeitado quando um servidor privilegia um conhecido exclusivamente pelo vínculo pessoal?', 'Impessoalidade', ['Publicidade','Continuidade','Autotutela','Especialidade'], 'O vínculo pessoal não pode substituir critérios objetivos e de interesse público.'],
  ['artigo37', 'Qual princípio orienta a divulgação dos atos administrativos, observadas as restrições legais?', 'Publicidade', ['Eficiência','Impessoalidade','Especialidade','Continuidade'], 'A publicidade permite conhecimento e controle dos atos, com as exceções previstas.'],
  ['artigo37', 'Um agente público usa recursos do órgão para promover sua imagem pessoal. Qual princípio é diretamente afrontado pela finalidade promocional?', 'Impessoalidade', ['Continuidade','Especialidade','Hierarquia','Presunção de legitimidade'], 'A atuação pertence ao órgão e deve se orientar pelo interesse público.'],
  ['artigo37', 'Qual alternativa melhor descreve a legalidade na atuação administrativa?', 'O agente atua nos limites das competências e autorizações do ordenamento.', ['A preferência do agente substitui a norma.','Todo ato é livre quando praticado sem remuneração.','A tradição do setor prevalece sempre sobre a lei.','A chefia pode afastar qualquer regra por conveniência.'], 'A atuação administrativa está vinculada às competências, formas e finalidades previstas pelo ordenamento.'],
  ['artigo37', 'Qual exemplo ilustra eficiência na administração pública?', 'Reduzir retrabalho com um fluxo mais simples e preservar a qualidade do atendimento.', ['Encerrar solicitações sem exame para melhorar um indicador.','Aumentar etapas idênticas sem benefício.','Concentrar respostas em casos de conhecidos.','Ocultar o tempo de atendimento dos relatórios.'], 'Eficiência envolve qualidade no resultado e bom uso dos recursos disponíveis.'],
]

function section(subject: Question['subject'], items: Item[]): Question[] {
  return items.map(([chapter, prompt, result, distractors, explanation], index) => {
    const options = [...distractors]
    options.splice(index % 5, 0, result)
    return { chapter, id: `pmes2603-v1-${subject}-${index + 1}`, subject, prompt, options, result, explanation, tip: 'Revise o conceito abordado antes de tentar uma questão semelhante.' }
  })
}

const firstEdition = [
  ...section('portugues', portuguese),
  ...section('matematica', mathematics),
  ...section('historia', history),
  ...section('geografia', geography),
  ...section('informatica', computing),
  ...section('administracao', administration),
]

const updates: Record<string, {subject: Question['subject']; item: Item}> = {
  'historia-4': {subject:'atualidades',item:['atualidadesPanorama2026',
    'Qual grupo de cargos foi disputado nas eleições gerais brasileiras de 2026?',
    'Presidente, governadores, senadores e deputados.',
    ['Prefeitos e vereadores.','Governadores e vereadores.','Prefeitos, senadores e deputados.','Somente presidente e governadores.'],
    'O calendário do TSE abrangeu eleições presidenciais, estaduais e legislativas, com primeiro turno em 4 de outubro. Prefeitos e vereadores são eleitos no pleito municipal.',
  ]},
  'geografia-6': {subject:'atualidades',item:['atualidadesPanorama2026',
    'Quais países receberam a Copa do Mundo masculina da FIFA em 2026?',
    'Canadá, México e Estados Unidos',
    ['Argentina, Chile e Uruguai','Espanha, Portugal e Marrocos','Alemanha, França e Itália','Japão, China e Coreia do Sul'],
    'A FIFA definiu três sedes norte-americanas para a edição de 2026.',
  ]},
  'geografia-7': {subject:'atualidades',item:['atualidadesPanorama2026',
    'A conferência COP31, realizada em Antalya em novembro de 2026, diz respeito a qual tema?',
    'Mudança do clima e cooperação internacional',
    ['Padronização do comércio marítimo','Controle internacional do tráfego aéreo','Regulação dos torneios esportivos','Distribuição de frequências de radiodifusão'],
    'A COP31 é a 31ª Conferência das Partes da Convenção-Quadro das Nações Unidas sobre Mudança do Clima.',
  ]},
  'informatica-4': {subject:'informatica',item:['pmesColaboracao',
    'No Google Workspace, qual ferramenta permite coletar respostas a um questionário e vinculá-las a uma planilha?',
    'Google Formulários',
    ['Google Meet','Google Agenda','Google Apresentações','Google Chat'],
    'O Formulários cria o questionário e pode encaminhar as respostas para o Planilhas.',
  ]},
  'informatica-5': {subject:'informatica',item:['pmesColaboracao',
    'No Microsoft Teams, qual recurso é adequado para uma conversa escrita com um grupo definido de colegas?',
    'Chat em grupo',
    ['Área de transferência do Windows','Caixa de texto do PowerPoint','Guia de impressão do Word','Gerenciador de nomes do Excel'],
    'O chat em grupo reúne os destinatários em uma conversa dentro do Teams.',
  ]},
  'administracao-2': {subject:'administracao',item:['pmesConstituicao',
    'Segundo a Constituição Federal, qual situação admite voto facultativo?',
    'A de uma pessoa de 17 anos.',
    ['A de toda pessoa entre 18 e 70 anos.','A de toda pessoa que mora na capital.','A de todo servidor público.','A de toda pessoa com ensino superior.'],
    'O art. 14 prevê voto facultativo, entre outros casos, para maiores de 16 e menores de 18 anos.',
  ]},
  'administracao-3': {subject:'administracao',item:['pmesPaulista',
    'Qual princípio consta expressamente na Constituição paulista ao lado da finalidade e do interesse público?',
    'Motivação',
    ['Sigilo indiscriminado','Hierarquia eleitoral','Reserva de mercado','Pessoalidade'],
    'O art. 111 da Constituição paulista enumera motivação, finalidade e interesse público, entre outros princípios.',
  ]},
  'administracao-4': {subject:'administracao',item:['pmesLai',
    'Ao solicitar informação de interesse público, o cidadão precisa justificar o motivo do pedido?',
    'Não. A Lei de Acesso à Informação veda exigir os motivos.',
    ['Sim, sempre por escrito.','Sim, apenas para pedidos eletrônicos.','Sim, se não for servidor público.','Sim, quando o pedido for dirigido a órgão estadual.'],
    'O art. 10, § 3º, da LAI veda exigências relativas aos motivos determinantes da solicitação.',
  ]},
  'administracao-5': {subject:'administracao',item:['pmesSic',
    'Qual ato regulamenta a Lei de Acesso à Informação no âmbito da Administração Pública estadual paulista?',
    'Decreto estadual 68.155/2023',
    ['Código de Processo Civil','Lei dos Juizados Especiais','Lei Brasileira de Inclusão','Estatuto da Cidade'],
    'O Decreto 68.155/2023 dispõe sobre os procedimentos de acesso a informações nos órgãos e entidades estaduais.',
  ]},
}

// Retain replaced questions so saved attempts and error reviews resolve their original IDs.
export const pmesArchivedQuestions = firstEdition.filter(question => updates[question.id.slice('pmes2603-v1-'.length)])
export const pmesObjective = firstEdition.map((question, index): Question => {
  const update = updates[question.id.slice('pmes2603-v1-'.length)]
  if (!update) return question
  const [chapter,prompt,result,distractors,explanation] = update.item
  const options = [...distractors]
  options.splice(index % 5,0,result)
  return { ...question, chapter, id:question.id.replace('-v1-','-v2-'), subject:update.subject, prompt,result,options,explanation }
})
