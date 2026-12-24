import { trainingQuestions, type TrainingItem } from './exam-training'
import { arithmeticItems, bankItems, officeItems, readingItems } from './second-exam-common'

const history: TrainingItem[] = [
  ['pmesHistoriaGeral','Qual característica ajuda a distinguir a Primeira Guerra Mundial de uma guerra restrita aos governos em combate?','Mobilização industrial e social para manter frentes prolongadas.',['Proibição geral do uso de ferrovias.','Neutralidade de todas as economias externas.','Ausência de participação civil na produção.','Combates limitados ao território francês.'],'A guerra mobilizou produção, transporte e mão de obra civil em escala industrial.'],
  ['pmesHistoriaGeral','Por que o Pacto de Varsóvia é associado à Guerra Fria?','Organizou a cooperação militar liderada pela União Soviética no Leste Europeu.',['Reuniu as potências do Eixo em 1939.','Formalizou a criação da União Europeia.','Criou a ONU antes da Segunda Guerra.','Foi a aliança militar dirigida pelos Estados Unidos.'],'O pacto surgiu em 1955 no bloco soviético. A OTAN era a aliança ocidental.'],
  ['pmesHistoriaGeral','Qual prática ajuda a identificar o fascismo italiano no entreguerras?','Supressão de oposição combinada à mobilização nacionalista.',['Transferência do poder a sindicatos independentes.','Separação estrita entre partido único e Estado multipartidário.','Organização do governo como federação socialista.','Ampla competição partidária com imprensa independente.'],'O fascismo concentrou poder e reprimiu opositores, associando nacionalismo à mobilização política controlada.'],
  ['pmesHistoriaGeral','O que caracteriza a globalização de uma cadeia produtiva?','Etapas de projeto, produção e logística distribuídas por vários países.',['Produção e venda obrigatoriamente realizadas no mesmo bairro.','Eliminação de toda divisão internacional do trabalho.','Fim de trocas financeiras em escala internacional.','Substituição do comércio exterior por autossuficiência de cada país.'],'O produto depende de atividades coordenadas internacionalmente, com benefícios e riscos distribuídos de forma desigual.'],
  ...bankItems('historia', [['pmesHistoriaBrasil',0,[3,5]],['pmesHistoriaBrasil',4,[2]]]),
]

const geography: TrainingItem[] = [
  ...bankItems('geografia', [['pmesGeografia',0,[3]],['pmesGeografiaTerritorio',1,[2,4]],['pmesGeografiaTerritorio',4,[0]]]),
  ['pmesGeografiaTerritorio','Uma cidade pavimentou áreas próximas ao rio sem ampliar a drenagem. Qual efeito tende a ocorrer sob chuva intensa?','Maior escoamento superficial e picos de vazão mais rápidos.',['Aumento uniforme da infiltração.','Redução automática do assoreamento.','Interrupção do fluxo nas bacias vizinhas.','Precipitação menor por causa direta do asfalto.'],'A impermeabilização reduz a infiltração e pode acelerar a chegada da água à rede de drenagem.'],
]

const current: TrainingItem[] = [
  ['pmesAtualidades','Na cobertura da Copa do Mundo masculina de 2026, qual alteração de formato é correta?','Participação de 48 seleções.',['Participação de 24 seleções.','Manutenção do teto de 32 seleções.','Participação de 64 seleções.','Eliminação da fase de grupos.'],'A competição de 2026 ampliou o número de participantes para 48 seleções.'],
  ['pmesAtualidades','Ao comparar dados de participação eleitoral de dois municípios, qual indicador responde melhor à pergunta “em qual a participação foi proporcionalmente maior”?','Número de votantes dividido pelo eleitorado de cada município.',['Número absoluto de votantes, sem referência ao eleitorado.','Número de candidatos dividido pelas seções.','Votos de um candidato dividido pela área municipal.','Número de seções calculado por região do estado.'],'A taxa controla a diferença de tamanho do eleitorado. Compare percentuais do mesmo pleito e da mesma definição.'],
  ['pmesAtualidades','Uma notícia sobre emprego informa que a taxa caiu de 8% para 7%. Qual descrição é precisa?','Queda de 1 ponto percentual.',['Queda de 7 pontos percentuais.','Queda de 8 pontos percentuais.','Aumento de 1 ponto percentual.','Queda de exatamente 1% em termos relativos.'],'Pontos percentuais comparam diretamente duas taxas. A queda relativa seria de 12,5% sobre a taxa inicial.'],
]

const administration: TrainingItem[] = [
  ['pmesConstituicao','Qual remédio constitucional protege a liberdade de locomoção contra ilegalidade ou abuso de poder?','Habeas corpus',['Habeas data','Ação popular','Mandado de injunção','Direito de resposta'],'O art. 5º, LXVIII, da Constituição trata do habeas corpus preventivo ou repressivo.'],
  ['pmesConstituicao','Na Constituição Federal, qual função cabe às polícias militares?','Polícia ostensiva e preservação da ordem pública.',['Polícia judiciária da União.','Processamento dos recursos eleitorais.','Representação judicial do estado.','Apuração privativa de crimes federais.'],'O art. 144, § 5º, atribui essas funções às polícias militares.'],
  ['artigo37','Em um anúncio institucional, qual prática entra em conflito com a impessoalidade do art. 37?','Usar a publicidade oficial para promover pessoalmente uma autoridade.',['Divulgar o prazo de atendimento.','Informar quais documentos serão aceitos.','Orientar o acesso a um serviço público.','Publicar o resultado geral de um programa.'],'O § 1º do art. 37 exige caráter educativo, informativo ou de orientação social e veda promoção pessoal na publicidade oficial.'],
  ['pmesSic','Uma solicitação de acesso pede cópia de um documento parcialmente protegido. Qual conduta aplica a LAI?','Fornecer a parte pública com ocultação da parte protegida.',['Recusar sempre a íntegra e a parte pública.','Expor os dados protegidos para justificar a resposta.','Exigir autorização do solicitante para consultar o item.','Substituir o documento por opinião informal do setor.'],'O art. 7º, § 2º, garante acesso à parte não sigilosa por certidão, extrato ou cópia com ocultação.'],
  ['pmesPaulista','Qual função expressa o princípio da motivação na prática administrativa?','Registrar as razões de fato e de direito da decisão.',['Eliminar registros quando há delegação.','Permitir decisão pela preferência de quem pede.','Substituir o processo pelo nome da autoridade.','Fornecer dados pessoais em todo ato público.'],'A motivação expõe os fundamentos e ajuda a permitir o controle da decisão. A Constituição paulista a enumera no art. 111.'],
]

export const pmesSecond = trainingQuestions('pmes2603-b-', [
  ['portugues',[...readingItems,...bankItems('portugues',[
    ['conectivos',0,[0,3,4]],['pmesPortugues',1,[0,1,2]],['pmesPortugues',2,[0,1,3]],['tjGramatica',3,[0,2,4]],
  ])]],
  ['matematica',arithmeticItems],
  ['historia',history],['geografia',geography],['atualidades',current],
  ['informatica',officeItems.slice(0,5)],['administracao',administration],
])
