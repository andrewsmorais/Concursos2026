import { courseLessons } from './courses/editions'
import { humanities } from './enem-chapters'
import type { Topic } from './study'
import { extraChapters } from './book-chapters'
import { tjspLessons } from './tjsp-lessons'
import { enemExtraLessons } from './enem-lessons-extra'
import { pmesLessons } from './pmes-lessons'
import { seapLessons } from './seap-lessons'
import { sjpLessons } from './sjp-lessons'
import { seducLessons } from './seduc-study'

export type Lesson = {
  subject: string; title: string; focus: string; intro: string; tip: string
  branches: [name: string, words: string[], lesson: string][]
  exercise: [question: string, solution: string]
  source?: [string, string]
  practice?: Topic
}

export const lessons: Record<string, Lesson> = {
  ...courseLessons,
  ...humanities,
  ...extraChapters,
  ...tjspLessons,
  ...enemExtraLessons,
  ...pmesLessons,
  ...seapLessons,
  ...sjpLessons,
  ...seducLessons,
  fotossintese: {
    subject: 'Biologia', title: 'Fotossíntese', focus: 'Da luz à matéria orgânica',
    intro: 'Como uma planta produz açúcares? Siga o caminho da luz, da água e do carbono.',
    tip: 'O oxigênio liberado na fotossíntese vem da água. O carbono incorporado aos açúcares vem do CO₂.',
    branches: [
      ['Energia', ['Luz solar', 'Clorofila', 'Energia química'], 'A clorofila absorve luz. Essa energia movimenta elétrons e permite formar ATP e NADPH, usados na produção de moléculas orgânicas.'],
      ['Onde ocorre', ['Folhas', 'Cloroplastos', 'Tilacoides'], 'Nas folhas, muitas células contêm cloroplastos. Os pigmentos ficam nas membranas dos tilacoides. O fluido ao redor deles, o estroma, abriga as reações do ciclo de Calvin.'],
      ['Fase luminosa', ['Água', 'ATP e NADPH', 'Liberação de O₂'], 'Quando a água é dividida no fotossistema II, são liberados elétrons, prótons e oxigênio. O transporte de elétrons permite formar ATP e NADPH.'],
      ['Ciclo de Calvin', ['Entrada de CO₂', 'Fixação de carbono', 'Formação de G3P'], 'A enzima rubisco incorpora CO₂ a uma molécula orgânica. Com ATP e NADPH, o ciclo produz G3P, precursor de açúcares. Ele não precisa esperar anoitecer para acontecer.'],
      ['O que limita', ['Luminosidade', 'Temperatura', 'Disponibilidade de CO₂'], 'A taxa fotossintética pode aumentar com a luz até que outro fator limite o processo. Na seca, o fechamento dos estômatos reduz a entrada de CO₂.'],
      ['Importância', ['Biomassa', 'Cadeias alimentares', 'Oxigênio atmosférico'], 'Organismos fotossintetizantes convertem energia luminosa em energia química armazenada na matéria orgânica. Consumidores obtêm parte dessa energia ao se alimentar.'],
    ],
    exercise: ['Se apenas a água contiver oxigênio marcado, em qual gás a marca aparecerá?', 'No O₂. A divisão da água durante a fase luminosa libera esse gás.'],
    source: ['OpenStax · Biologia, capítulo 8', 'https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis'],
  },
  artigo37: {
    subject: 'Direito Administrativo', title: 'Artigo 37', focus: 'Administração pública',
    intro: 'Leia o caput e identifique os cinco princípios em situações do serviço público.',
    tip: 'Use a sigla LIMPE para recordar os cinco princípios expressos no caput do art. 37 da Constituição.',
    branches: [
      ['Legalidade', ['Base normativa', 'Competência', 'Limites'], 'Antes de praticar um ato, o agente deve conferir se a norma autoriza a atuação e qual autoridade é competente. A conveniência sozinha não cria competência.'],
      ['Impessoalidade', ['Interesse público', 'Critérios objetivos', 'Sem promoção pessoal'], 'Um serviço público deve atender à finalidade pública. O § 1º do art. 37 restringe a publicidade oficial à finalidade educativa, informativa ou de orientação social e veda a promoção pessoal.'],
      ['Moralidade', ['Ética', 'Boa-fé', 'Probidade'], 'A conduta do agente também deve observar padrões de honestidade e boa-fé. Em uma questão, pergunte se houve desvio ético mesmo quando os procedimentos formais parecem corretos.'],
      ['Publicidade', ['Transparência', 'Controle social', 'Sigilo legal'], 'Divulgar atos possibilita fiscalização. A transparência convive com hipóteses legais de sigilo e proteção de informações pessoais.'],
      ['Eficiência', ['Qualidade', 'Recursos', 'Tempo de atendimento'], 'Um órgão pode reorganizar a fila para reduzir a espera e preservar a qualidade. A busca por agilidade deve respeitar as exigências legais.'],
      ['Alcance', ['Todos os Poderes', 'Todos os entes', 'Direta e indireta'], 'Os princípios também valem para autarquias e para a atividade administrativa dos Poderes Legislativo e Judiciário. Pense em quem pratica o ato e em qual função.'],
    ],
    exercise: ['Um cartaz de vacinação usa o slogan pessoal do prefeito. Qual princípio está em jogo?', 'Impessoalidade. O art. 37, § 1º, veda a promoção pessoal na publicidade institucional.'],
    source: ['Constituição Federal · art. 37', 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm#art37'],
  },
  porcentagem: {
    subject: 'Matemática', title: 'Porcentagem', focus: 'Como comparar grandezas', practice: 'percentual',
    intro: 'Encontre a base da comparação antes de calcular um aumento ou um desconto.',
    tip: 'Um aumento de 20% seguido de desconto de 20% deixa o preço em 96% do valor inicial.',
    branches: [
      ['Fração', ['Por cem', '25/100', 'Um quarto'], 'A palavra porcentagem indica uma razão por cem. Para calcular 25% de 80, divida 80 por quatro. O resultado é 20.'],
      ['Decimal', ['Dividir por 100', '8% = 0,08', '125% = 1,25'], 'Mova a vírgula duas casas para a esquerda. Um percentual maior que cem equivale a um fator maior que um.'],
      ['Aumento', ['Valor inicial', 'Fator 1 + taxa', 'Novo preço'], 'Para acrescentar 12% a R$ 50, multiplique 50 por 1,12. O novo preço é R$ 56.'],
      ['Desconto', ['Preço cheio', 'Fator 1 − taxa', 'Preço final'], 'Num desconto de 30%, pagam-se 70% do preço. Se o preço era R$ 90, o novo preço será R$ 63.'],
      ['Variação', ['Diferença', 'Dividir pela base', 'Multiplicar por 100'], 'Se uma população passa de 200 a 250, o aumento é de 50 sobre a base 200. Isso equivale a 25%.'],
      ['Taxas em série', ['Base variável', 'Multiplicar fatores', 'Conferir resultado'], 'Dois aumentos de 10% multiplicam o valor por 1,1 e novamente por 1,1. O fator acumulado de 1,21 corresponde a um aumento de 21%.'],
    ],
    exercise: ['Uma mochila custava R$ 120 e teve 15% de desconto. Qual é o preço final?', 'R$ 102. Multiplique 120 por 0,85 ou subtraia R$ 18 do preço original.'],
  },
  conectivos: {
    subject: 'Português', title: 'Conectivos', focus: 'Relações entre ideias', practice: 'portugues',
    intro: 'Observe como uma palavra muda a relação entre duas partes de uma frase.',
    tip: 'Troque a conjunção por uma expressão equivalente e confira se o sentido original foi preservado.',
    branches: [
      ['Causa', ['Porque', 'Uma vez que', 'Já que'], 'Em “Fiquei em casa porque choveu”, a segunda oração indica o motivo da primeira. Pergunte por que a ação aconteceu.'],
      ['Concessão', ['Embora', 'Ainda que', 'Mesmo que'], 'Em “Embora cansada, treinou”, o cansaço criava uma expectativa que não se cumpriu.'],
      ['Tempo', ['Quando', 'Assim que', 'Enquanto'], 'Em “Enquanto lia, anotava”, as duas ações acontecem ao mesmo tempo.'],
      ['Condição', ['Se', 'Caso', 'Desde que'], 'Em “Irei se puder”, a possibilidade de ir depende do cumprimento de uma condição.'],
      ['Finalidade', ['Para que', 'A fim de que', 'Com o objetivo de'], 'Em “Leu alto para que todos ouvissem”, o segundo trecho explicita a intenção de quem leu.'],
      ['Consequência', ['Tanto que', 'Tão… que', 'De modo que'], 'Em “Riu tanto que chorou”, o choro é apresentado como efeito da intensidade do riso.'],
    ],
    exercise: ['Em “Mesmo que chova, irei à aula”, a chuva impede a ida?', 'Não. A locução “mesmo que” introduz uma concessão.'],
  },
}

export const iffar = {
  role: 'Assistente em administração',
  pdf: 'https://www.iffar.edu.br/component/k2/attachments/download/61095/d90826c32f21b79cb58e2e941f1de563',
  topics: [
    'Português | Interpretação, coesão, vocabulário e figuras de linguagem',
    'Português | Ortografia, formação de palavras e flexões',
    'Português | Sintaxe, regência, crase, concordância e pontuação',
    'Legislação | Constituição Federal, arts. 1º a 9º, 37 a 41 e 205 a 214',
    'Legislação | Servidores e ética, Lei 8.112/90 e Decreto 1.171/94',
    'Legislação | Improbidade e processo administrativo, Leis 8.429/92 e 9.784/99',
    'Legislação | Leis 11.892/08, 9.394/96 e 11.091/05 e PDI do IFFar',
    'Conhecimentos específicos | Administração pública, atos e Lei 14.133/21',
    'Conhecimentos específicos | Organização, redação oficial e comunicação',
    'Conhecimentos específicos | Atendimento, secretariado e arquivos',
    'Conhecimentos específicos | Suprimentos, patrimônio, inventário e logística',
    'Conhecimentos específicos | Liderança, equipes e gestão de processos',
    'Conhecimentos específicos | Lei 8.745/93 e Decreto 9.739/19',
  ].join('\n'),
}
