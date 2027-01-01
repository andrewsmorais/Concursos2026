import { trainingQuestions, type TrainingItem } from './exam-training'
import type { Question } from './study'

type Extra = { discipline: string; question: Question }
type Judgment = [chapter: string, statement: string, correct: boolean, explanation: string]

// Stable IDs for saved practice attempts. Append items within a set, never reorder.
function choices(set: string, discipline: string, subject: Question['subject'], items: TrainingItem[]): Extra[] {
  return trainingQuestions('extra-' + set + '-', [[subject, items]]).map(question => ({ discipline, question }))
}

function judgments(set: string, discipline: string, subject: Question['subject'], items: Judgment[]): Extra[] {
  return items.map(([chapter, prompt, correct, explanation], index) => ({
    discipline, question: {
      id: 'extra-' + set + '-' + (index + 1), chapter, subject, prompt, explanation,
      result: correct ? 'Certo' : 'Errado', options: ['Certo', 'Errado', 'Em branco'],
      tip: 'Confira cada afirmação usando os dados do enunciado.',
    },
  }))
}

const extras: Record<string, Extra[]> = {
  pmes2603: choices('pm', 'Informática', 'informatica', [
    ['planilhas', 'Em C2 foi digitado =B2*$F$1. Ao copiar C2 para C5, qual fórmula passa a constar na célula de destino?',
      '=B5*$F$1', ['=B2*$F$1', '=B5*$F$4', '=B2*F5', '=C5*$F$1'],
      'O deslocamento é de três linhas para baixo. B2 acompanha esse deslocamento e vira B5. Os dois cifrões mantêm fixas a coluna F e a linha 1.'],
    ['planilhas', 'Uma planilha contém os valores 6, 10, 14 e 18 em A1, A2, A3 e A4. Qual é o resultado de =SOMA(A1:A3)-A4/2?',
      '21', ['6', '12', '15', '39'],
      'O intervalo A1 até A3 soma 30. A divisão de 18 por 2 ocorre antes da subtração. Restam 30 menos 9, ou seja, 21.'],
    ['planilhas', 'B2 contém 70. Que texto será exibido por =SE(B2>70;"Acima";SE(B2=70;"No limite";"Abaixo"))?',
      'No limite', ['Acima', 'Abaixo', 'VERDADEIRO', '70'],
      'O primeiro teste exige valor estritamente maior que 70 e falha. O segundo compara por igualdade e retorna “No limite”.'],
    ['pmesOffice', 'Em um relatório com 40 páginas, o nome da seção deve aparecer no alto de todas as páginas da mesma seção. Onde inserir esse conteúdo repetido?',
      'No cabeçalho da seção.', ['Na primeira nota de rodapé.', 'Em uma quebra de coluna.', 'Na legenda da última imagem.', 'Em uma entrada de índice remissivo.'],
      'O cabeçalho é a área repetida no topo das páginas. Verifique também se há configurações específicas para a primeira página ou para páginas pares e ímpares.'],
    ['pmesColaboracao', 'O responsável por um arquivo no Google Drive quer que três colegas façam observações sem alterar diretamente o texto. Qual papel atende ao pedido com o menor acesso necessário?',
      'Comentador', ['Leitor', 'Editor', 'Proprietário', 'Administrador do domínio'],
      'O papel de comentador permite registrar observações sem editar diretamente o conteúdo. O leitor apenas consulta e o editor possui permissões mais amplas.'],
  ]),
  tjsp2607: choices('tj', 'Matemática', 'matematica', [
    ['tjMatematica', 'Em um arquivo, 35% das 480 pastas foram digitalizadas na segunda-feira. Na terça, digitalizou-se um quarto das restantes. Quantas pastas ainda precisam ser digitalizadas?',
      '234', ['120', '168', '192', '312'],
      'Na segunda foram digitalizadas 168 pastas. Das 312 restantes, um quarto equivale a 78. O saldo é 312 menos 78, ou 234.'],
    ['tjMatematica', 'Seis servidores, com ritmos constantes e iguais, organizam 540 documentos em três horas. Em quanto tempo quatro deles organizam 480 documentos?',
      '4 horas', ['2 horas', '3 horas', '4 horas e 30 minutos', '6 horas'],
      'A produtividade individual é 540 dividido por 18 horas de trabalho individual, ou 30 documentos por hora. Quatro servidores organizam 120 por hora e levam quatro horas para organizar 480.'],
    ['tjMatematica', 'Uma taxa hipotética aumenta 20% e depois diminui 20% sobre o valor reajustado. Se ao final vale R$ 144,00, qual era o valor inicial?',
      'R$ 150,00', ['R$ 138,24', 'R$ 144,00', 'R$ 148,00', 'R$ 160,00'],
      'Os fatores sucessivos são 1,20 e 0,80. O produto é 0,96. Para desfazer as mudanças, divida 144 por 0,96 e obtenha 150.'],
    ['tjMatematicaEquacoes', 'Em duas salas há 96 cadeiras. Transferindo oito da sala A para a B, as duas ficam com a mesma quantidade. Quantas cadeiras havia inicialmente na sala A?',
      '56', ['40', '44', '48', '52'],
      'Depois da mudança cada sala tem 48 cadeiras. A sala A perdeu oito. Para recuperar o número inicial, some essas oito às 48 restantes.'],
    ['tjMatematicaEquacoes', 'Um setor usa caixas de 8 e de 12 pastas. Foram preenchidas 17 caixas com exatamente 172 pastas. Quantas caixas de 12 pastas foram usadas?',
      '9', ['5', '7', '8', '10'],
      'Se todas fossem de oito, caberiam 136 pastas. Cada substituição por uma caixa maior acrescenta quatro lugares. A diferença de 36 exige nove substituições.'],
  ]),
  'sjp-545': [
    ...choices('sjp-mat', 'Matemática/Raciocínio Lógico', 'matematica', [
      ['porcentagem', 'Um município recebeu 250 solicitações em março e 310 em abril. Qual foi o aumento percentual em relação a março?',
        '24%', ['19,35%', '20%', '31%', '60%'],
        'Houve 60 solicitações adicionais. Divida a diferença pela quantidade de março, que é a base do cálculo. A fração 60/250 corresponde a 24%.'],
      ['porcentagem', 'Dos 450 protocolos de uma semana, 60% chegaram pela internet. Destes, 20% precisaram de complementação. Quantos protocolos digitais dispensaram complementação?',
        '216', ['54', '90', '180', '270'],
        'Foram 270 protocolos digitais. O grupo que dispensou complementação corresponde a 80% desses 270, ou seja, 216.'],
      ['proporcao', 'Uma remessa de 360 envelopes será dividida entre três setores na razão 2 para 3 para 4. Quantos envelopes receberá o setor com a segunda maior cota?',
        '120', ['40', '80', '135', '160'],
        'São nove partes iguais de 40 envelopes. A segunda maior cota corresponde a três partes, portanto recebe 120 envelopes.'],
    ]),
    ...choices('sjp-info', 'Informática', 'informatica', [
      ['planilhas', 'Em uma planilha, B2 contém 10, B3 está vazia, B4 contém o número zero e B5 contém 20. Qual o resultado de =MÉDIA(B2:B5)?',
        '10', ['7,5', '15', '20', '30'],
        'A célula vazia fica fora do cálculo. O zero, por ser numérico, entra na contagem. Assim, divide-se a soma 30 por três células.'],
      ['planilhas', 'Um cadastro tem nomes na coluna A, datas na B e protocolos na C, sem linhas vazias. Como ordenar por data mantendo cada protocolo associado ao nome correto?',
        'Classificar o intervalo inteiro usando a coluna B como chave e identificando o cabeçalho.',
        ['Classificar apenas as células da coluna B.', 'Ordenar cada coluna separadamente em ordem crescente.', 'Aplicar um novo formato de data à coluna B.', 'Congelar a linha de títulos e ordenar apenas C.'],
        'As células de cada linha representam o mesmo atendimento e devem se mover juntas. Classificar apenas as datas pode trocar as correspondências entre nomes e protocolos.'],
    ]),
  ],
  'seap-pe-26': choices('pe', 'Português', 'portugues', [
    ['inferencia', 'O registro informa que “nem todos os visitantes chegaram antes das oito”. O que decorre necessariamente dessa frase?',
      'Pelo menos um visitante não chegou antes das oito.',
      ['Nenhum visitante chegou antes das oito.', 'A maioria chegou às oito em ponto.', 'Exatamente um visitante atrasou-se.', 'Todos chegaram após as oito.'],
      'Negar que todos satisfazem uma condição equivale a afirmar que pelo menos um não a satisfaz. A frase não fixa a quantidade nem distingue quem chegou às oito de quem chegou depois.'],
    ['inferencia', '“Somente após a conferência a equipe liberou a passagem.” Qual interpretação respeita os limites da informação?',
      'A conferência precedeu a liberação da passagem.',
      ['A conferência demorou uma hora.', 'A passagem foi liberada imediatamente após a conferência.', 'A equipe dispensou a conferência.', 'Houve irregularidade na documentação.'],
      'A expressão marca a ordem dos fatos. Ela não informa quanto tempo transcorreu entre eles nem revela o resultado detalhado da conferência.'],
    ['conectivos', 'Em “O prazo era curto. A equipe, contudo, concluiu o levantamento”, qual palavra substitui “contudo” preservando a relação entre os períodos?',
      'Entretanto', ['Portanto', 'Assim', 'Ademais', 'Consequentemente'],
      'O segundo período contraria a expectativa criada pelo prazo curto. “Entretanto” preserva essa oposição. “Portanto” e “consequentemente” sugeririam conclusão ou consequência.'],
    ['conectivos', '“Os agentes reorganizaram a escala a fim de que todos pudessem participar da capacitação.” A oração iniciada por “a fim de que” expressa qual relação?',
      'Finalidade', ['Causa comprovada', 'Comparação', 'Concessão', 'Proporção'],
      'A oração apresenta o objetivo pretendido com a reorganização. A frase não garante que todos tenham efetivamente participado.'],
    ['pePortugues', '“Encaminharam-se os relatórios à chefia.” Qual reescrita mantém o sentido passivo e o tempo verbal?',
      'Os relatórios foram encaminhados à chefia.',
      ['A chefia encaminhou os relatórios.', 'Os relatórios serão encaminhados à chefia.', 'Encaminhavam-se os relatórios à chefia.', 'A chefia foi encaminhada aos relatórios.'],
      'Na passiva sintética, “os relatórios” é o sujeito paciente. A construção com “foram encaminhados” preserva o pretérito perfeito e mantém a chefia como destinatária.'],
  ]),
  'trt23-08': choices('trt', 'Gestão de pessoas', 'administracao', [
    ['trt23-08-pessoas', 'Uma vara enfrenta atrasos. Em qual situação a capacitação em uso do sistema é a intervenção mais diretamente indicada?',
      'A equipe tem acesso e tempo, mas erra repetidamente uma operação que ainda não aprendeu.',
      ['A rede fica indisponível todas as manhãs.', 'Os servidores dominam o sistema, mas não receberam permissão de acesso.', 'A unidade recebe duas ordens incompatíveis sobre a fila prioritária.', 'A equipe treinada aguarda a entrega de computadores.'],
      'Treinamento atende a uma lacuna de conhecimento ou habilidade. Indisponibilidade, falta de equipamentos e conflito de orientação exigem outras intervenções.'],
    ['trt23-08-pessoas', 'Uma pesquisa anônima registra piora na percepção de apoio da chefia logo após uma mudança de escala. Qual variável foi medida diretamente?',
      'Clima organizacional', ['Estrutura formal de cargos', 'Custo de treinamento', 'Produtividade individual', 'Taxa de rotatividade'],
      'A pesquisa trata de percepções dos trabalhadores em um período. Medir clima permite levantar hipóteses sobre a mudança, sem demonstrar por si só uma relação de causa e efeito.'],
    ['trt23-08-pessoas', 'Dois setores disputam o uso de uma sala. Um facilitador imparcial organiza as falas e ajuda as partes a construir sua própria solução. Qual característica distingue esse procedimento de uma decisão imposta?',
      'As partes conservam a responsabilidade pelo acordo.',
      ['O facilitador fixa o resultado ao encerrar a escuta.', 'O setor mais antigo decide por ambos.', 'A discussão se limita à apuração de culpa.', 'A solução resulta de sorteio compulsório.'],
      'Na mediação, o terceiro facilita o diálogo e a identificação de interesses. A solução é construída pelas partes, o que difere da decisão vinculante tomada por um terceiro.'],
    ['trt23-08-pessoas', 'Uma chefia acompanha a qualidade dos registros de atendimento. Qual indicador permite comparar a frequência relativa de retrabalho entre equipes com volumes muito diferentes?',
      'Registros devolvidos para correção divididos pelos registros produzidos no mesmo período.',
      ['Número absoluto de devoluções.', 'Quantidade de servidores lotados na equipe.', 'Total de registros produzidos no ano anterior.', 'Duração do último treinamento.'],
      'O denominador ajusta o número de devoluções ao volume de trabalho. Com a mesma definição de devolução e o mesmo período, a taxa é mais comparável que o total bruto.'],
    ['trt23-08-pessoas', 'Em uma conversa de acompanhamento, o gestor pretende fazer uma devolutiva específica e verificável. Qual formulação atende melhor a esse objetivo?',
      '“Em três registros faltou o código do setor. Use a lista de conferência e vamos rever a próxima amostra na sexta.”',
      ['“Todos deveriam trabalhar melhor.”', '“Você precisa demonstrar mais comprometimento.”', '“Sua nota está abaixo da média, voltaremos ao tema no ano que vem.”', '“Procure ser tão organizado quanto seu colega.”'],
      'A fala descreve uma ocorrência observável, propõe uma ação e combina quando conferir o resultado. Uma avaliação genérica da personalidade não orienta como corrigir o registro.'],
  ]),
  'ses-df-01': judgments('ses', 'Materiais e patrimônio', 'administracao', [
    ['ses-df-01-bens', 'Um almoxarifado iniciou o mês com 280 unidades, recebeu 95 e registrou saídas de 110. Se a contagem física indicar 260 unidades, haverá uma falta de cinco unidades em relação ao saldo registrado.', true,
      'O saldo registrado é 280 mais 95 menos 110, ou 265. A contagem física está cinco unidades abaixo desse total. A diferença deve ser investigada.'],
    ['ses-df-01-bens', 'Um item tem consumo constante de 12 unidades diárias, prazo de reposição de cinco dias e estoque de segurança de 24 unidades. Nesse modelo, o ponto de pedido é 60 unidades.', false,
      'As 60 unidades cobrem apenas o consumo durante a espera. Somando o estoque de segurança, o ponto de pedido é de 84 unidades.'],
    ['ses-df-01-bens', 'Em um inventário, uma divergência entre a quantidade física e o sistema comprova, por si só, que houve desvio de material.', false,
      'A divergência é um indício a conferir. Erro de contagem, movimentação ainda não registrada e duplicidade de lançamento são explicações possíveis.'],
    ['ses-df-01-bens', 'Se o controle de uma cadeira patrimonial identifica o bem e sua localização, uma mudança permanente de setor deve ser refletida nesse controle mesmo que a quantidade total de cadeiras da instituição não mude.', true,
      'A movimentação interna altera a localização e pode mudar o responsável pela guarda. Manter apenas a quantidade global não permite localizar o bem durante o inventário.'],
    ['ses-df-01-bens', 'O item X custa R$ 15 por unidade e tem consumo anual de 800 unidades. O item Y custa R$ 50 e tem consumo anual de 180 unidades. Pelo valor anual de consumo, X tem maior peso que Y.', true,
      'Multiplique preço e quantidade anual de cada item. X soma R$ 12.000 e Y soma R$ 9.000. O maior preço unitário de Y não determina o maior peso financeiro.'],
  ]),
  'seedf-73': judgments('seedf', 'Informática', 'informatica', [
    ['seedf-73-digital', 'Na fórmula =$B3*C$2, ao copiar a célula uma coluna para a direita e duas linhas para baixo, obtém-se =$B5*D$2.', true,
      'Em $B3 a coluna fica fixa e a linha avança duas posições. Em C$2 a linha permanece fixa e a coluna se desloca para D.'],
    ['seedf-73-digital', 'Um relatório tem 90 linhas de dados e uma linha de títulos. Congelar a primeira linha de uma planilha impede que outro editor altere o conteúdo dos títulos.', false,
      'Congelar painéis mantém a linha visível durante a rolagem. Restringir edição envolve permissões ou proteção de células, uma função distinta.'],
    ['seedf-73-digital', 'Uma escola aplicou um filtro que exibe apenas turmas do período da manhã. Ao remover esse filtro, as linhas ocultadas pelo critério voltam a ser exibidas, desde que não tenham sido excluídas nem estejam ocultas por outro motivo.', true,
      'O filtro altera quais registros são mostrados. Os registros fora do critério permanecem na planilha.'],
    ['seedf-73-digital', 'Ao usar o compartilhamento de um documento no Google Drive, conceder o papel de editor a uma pessoa é indispensável para que ela apenas leia o arquivo.', false,
      'O papel de leitor já permite a consulta. Conceder edição oferece permissões adicionais que não são necessárias para essa tarefa.'],
    ['seedf-73-digital', 'Em uma planilha, =SOMA(A1:A4) e =SOMA(A1;A4) sempre dão o mesmo resultado, quaisquer que sejam os quatro números da coluna.', false,
      'Os dois-pontos indicam o intervalo inteiro. O ponto e vírgula separa apenas os dois argumentos informados. Para os valores 1, 2, 3 e 4, os resultados são 10 e 5.'],
  ]),
}

export function practiceExtras(id: string) {
  return Object.hasOwn(extras, id) ? extras[id] : []
}

export const extraQuestions = Object.values(extras).flatMap(items => items.map(item => item.question))
