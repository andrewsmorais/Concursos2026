import { enemPdf } from './exam-catalog'
import type { Discipline } from './question-bank'
import type { Question } from './study'

export const sciences = { biologia: 'Biologia', fisica: 'Física', quimica: 'Química' }
export const additional = { filosofia:'Filosofia', sociologia:'Sociologia', artes:'Artes', edfisica:'Educação Física', ingles:'Inglês', espanhol:'Espanhol' }
export const professional = { direito:'Direito', informatica:'Informática', logica:'Raciocínio lógico', administracao:'Administração', escrita:'Redação', oficio:'Redação oficial', atualidades:'Atualidades e inclusão',
  legislacao:'Legislação', gerais:'Conhecimentos gerais e atualidades', especificos:'Conhecimentos específicos' }
export const enemAreas = { linguagens:'Linguagens', humanas:'Ciências Humanas', natureza:'Ciências da Natureza' }
export type ExamSubject = Discipline | keyof typeof sciences | keyof typeof additional | keyof typeof professional | keyof typeof enemAreas
export type ExamReference = { label: string; url: string; key: string; chapter?: string }

export function essayPaper(year: number) {
  const pages: Record<number,number> = { 2024:19, 2025:20, 2026:18 }
  return enemPdf(year,1,'PV') + (pages[year] ? '#page=' + pages[year] : '')
}

// Index into the public blue booklets. Keep the question and illustrations in the original PDF.
function item(year: number, day: 1|2, page: number, number: number, chapter: string, subject: ExamSubject,
  result: 'A'|'B'|'C'|'D'|'E', explanation: string, tip: string, second = false): Question & { exam: ExamReference } {
  const file = (kind: 'PV'|'GB') => second
    ? '/editais/' + year + '_' + kind + '_reaplicacao_PPL_D2_CD7.pdf'
    : enemPdf(year,day,kind)
  const label = 'Enem ' + year + (second ? ' · Reaplicação/PPL' : '') + ' · Azul ' + (day === 1 ? 1 : 7) + ' · Questão ' + number + ' · pág. ' + page
  const language = subject === 'ingles' || subject === 'espanhol' ? subject : undefined
  return {
    id: 'inep-' + year + (second ? '-ppl' : '-regular') + '-azul-' + number + (language ? '-' + language : ''), subject, prompt: label,
    options:['A','B','C','D','E'], result, explanation, tip,
    exam: {label, chapter, url:file('PV') + '#page=' + page, key:file('GB')},
  }
}
export const pastQuestions = [
  item(2023,2,14,123,'fotossintese','biologia','C',
    'Na fase luminosa, a quebra da água repõe os elétrons perdidos pelo fotossistema II e libera oxigênio.',
    'Desenhe o caminho dos elétrons. Diferencie a origem do oxigênio da fonte de carbono dos açúcares.',true),
  item(2026,1,5,7,'inferencia','portugues','B',
    'A artista retira as cartelas de remédio de seu uso cotidiano. Ao incluir fotografias da cidade, atribui um novo sentido a esse suporte.',
    'Compare a função original do objeto com a que ele assume na obra.'),
  item(2025,1,19,44,'conectivos','portugues','D',
    'O texto reúne benefícios da leitura para convencer o adulto a ler para a criança. Uma condição isolada não explica a estratégia do texto inteiro.',
    'Sublinhe os argumentos e identifique que comportamento eles pretendem incentivar.'),
  item(2025,1,25,58,'fontes','historia','D',
    'Os dados mostram uma forte redução do eleitorado. A exigência de alfabetização na reforma eleitoral de 1881 afastou uma parcela expressiva da população.',
    'Compare os anos com a data da reforma e identifique qual regra mudou o acesso ao voto.'),
  item(2025,1,27,68,'fontes','geografia','E',
    'A concentração de edifícios altos em Salvador evidencia a verticalização urbana. A imagem sozinha não informa o preço dos imóveis.',
    'Separe o que a fotografia mostra das hipóteses sobre a economia local.'),
  item(2024,2,20,151,'escala','matematica','E',
    'A escala linear é 1 para 200. Na área, divida 1.672 m² por 200² e multiplique por 10.000 para passar a cm². O resultado é 418 cm².',
    'Eleve o fator de escala ao quadrado quando a medida for uma área.'),
  item(2024,2,20,153,'porcentagem','matematica','D',
    'Dividir 135,25 por 100 dá 1,3525. A taxa pode ultrapassar a unidade quando passa de 100%.',
    'Confira a posição da vírgula antes de escolher a alternativa.'),
  item(2024,2,31,179,'proporcao','matematica','C',
    '40% de 71.250 são 28.500. Dividindo por 57 horas, cada hora vale 500. A diferença de sete horas equivale a 3.500.',
    'Calcule primeiro o valor de uma hora e depois compare os extremos.'),
  item(2026,2,11,119,'energia','fisica','D',
    'Em uso, a TV consome 158 × 4 = 632 Wh. Em espera, 1 × 20 = 20 Wh. A fração de espera é 20 divididos por 652, aproximadamente 3,1%.',
    'Use o consumo dos dois períodos no denominador.'),
  item(2024,2,3,97,'solucoes','quimica','D',
    'Em 2.000 mL são 2.800 mg de sódio. Multiplique 2,8 g pela razão de massas molares 58,5/23 e divida por dois para obter cerca de 3,6 g de sal.',
    'Converta miligramas em gramas e diferencie a massa do elemento da massa do sal.'),
  item(2025,1,22,48,'persuadir','filosofia','E',
    'A credulidade de quem escuta e a ousadia de quem fala reforçam uma à outra. A crítica de Hume trata do poder de persuadir, aproximando-se da crítica platônica aos sofistas.',
    'Diferencie convencer um público de demonstrar uma conclusão.'),
  item(2025,1,24,54,'mobilidade','sociologia','E',
    'As condições de trabalho e renda permitem que um grupo específico mude de cidade. A seletividade do deslocamento limita a ideia de um êxodo generalizado.',
    'Identifique quais grupos a generalização deixa de fora.'),
  item(2025,1,9,15,'retrato','artes','A',
    'Dar visibilidade e identidade aos retratados questiona a exclusão de determinados grupos na tradição do retrato.',
    'Relacione as escolhas do artista à história do gênero.'),
  item(2025,1,10,19,'esporte','edfisica','E',
    'Os relatos destacam o suporte emocional na preparação esportiva. Eles não estabelecem uma superioridade sobre o treino físico.',
    'Busque a ideia que se repete nas falas.'),
  item(2025,1,2,2,'ingles','ingles','D',
    'Angela Davis relaciona a importância da filosofia ao enfrentamento de problemas vividos pelas pessoas, entre eles a pobreza.',
    'Releia as condições introduzidas por if e procure a finalidade defendida.'),
  item(2025,1,4,2,'espanhol','espanhol','A',
    'As hipóteses sobre a origem da palavra guagua indicam a incorporação de um vocábulo de outra língua ao espanhol.',
    'Procure a ideia comum às hipóteses de origem.'),
]
