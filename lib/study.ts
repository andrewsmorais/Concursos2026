import { enemEditions } from './exam-catalog'

export const tracks = { enem: 'Enem', concursos: 'Concursos' } as const
export type Track = keyof typeof tracks
export type Topic = 'percentual' | 'proporcao'
export const topics: Record<Topic, string> = {
  percentual: 'Porcentagem',
  proporcao: 'Razão e proporção',
}

const settings = [
  { enem: 'uma feira escolar', concursos: 'uma biblioteca municipal', item: 'livros' },
  { enem: 'um projeto de ciências', concursos: 'um centro comunitário', item: 'kits' },
  { enem: 'uma gincana', concursos: 'um programa municipal', item: 'inscrições' },
  { enem: 'uma campanha estudantil', concursos: 'uma campanha da prefeitura', item: 'doações' },
  { enem: 'um laboratório escolar', concursos: 'um almoxarifado público', item: 'caixas' },
]
const number = new Intl.NumberFormat('pt-BR')

export function makeQuestions(track: Track, topic: Topic) {
  return settings.flatMap((setting, index) => {
    const total = 120 + 40 * index
    const part = total * 0.2
    const group = 3 + index
    const rate = 4 + index
    const context = `Em ${setting[track]}`
    const item = setting.item
    const questions: [string, number, string, string][] = topic === 'percentual' ? [
      [`${context}, 20% de ${total} ${item} foram reservados. Quantos foram reservados?`, part, `${total} × 0,20 = ${part}.`, 'Converta 20% em uma fração de 100 antes de multiplicar.'],
      [`${context}, foram atendidos ${part} de ${total} pedidos. Qual porcentagem do total foi atendida?`, 20, `${part} ÷ ${total} × 100 = 20%.`, 'Identifique a parte e o total. Divida a parte pelo total.'],
      [`${context}, a quantidade de ${item} passou de ${total} para ${total + part}. Qual foi o aumento percentual?`, 20, `O aumento foi de ${part}. Dividindo por ${total}, o valor inicial, obtemos 20%.`, 'Use a quantidade inicial como base para calcular a variação.'],
      [`${context}, havia ${total} ${item}. Após uma redução de 25%, quantos restaram?`, total * 0.75, `Restam 75%: ${total} × 0,75 = ${total * 0.75}.`, 'Subtraia a taxa de redução de 100% para encontrar a parcela restante.'],
      [`${context}, uma meta teve aumento de 25% e passou a ${total * 1.25} ${item}. Qual era a meta inicial?`, total, `A meta nova é 125% da antiga. ${total * 1.25} ÷ 1,25 = ${total}.`, 'Para desfazer o aumento, divida pelo fator 1,25.'],
      [`${context}, ${total} ${item} aumentaram 50% e depois diminuíram 20%. Qual é o total final?`, total * 1.2, `${total} × 1,50 × 0,80 = ${total * 1.2}. A segunda taxa usa o total atualizado.`, 'Multiplique os fatores das duas variações sucessivas.'],
    ] : [
      [`${context}, ${group} equipes organizam ${group * rate} ${item} em uma hora. Mantendo o ritmo, quantos itens ${group + 2} equipes organizam?`, (group + 2) * rate, `Cada equipe organiza ${rate}. Logo, ${group + 2} × ${rate} = ${(group + 2) * rate}.`, 'Calcule primeiro a quantidade por equipe.'],
      [`${context}, ${group} equipes concluem uma tarefa em 12 horas. No mesmo ritmo por equipe, em quantas horas ${group * 2} equipes concluem a mesma tarefa?`, 6, 'Dobrar o número de equipes reduz o tempo à metade, de 12 para 6 horas.', 'Quando o trabalho total é fixo, equipes e tempo são inversamente proporcionais.'],
      [`${context}, ${total} ${item} são distribuídos entre dois grupos na razão 2 para 3. Quantos itens recebe o grupo menor?`, total * 0.4, `São 5 partes iguais. O grupo menor recebe 2: ${total} ÷ 5 × 2 = ${total * 0.4}.`, 'Some os termos da razão antes de dividir o total.'],
      [`${context}, 4 turnos de mesma duração produziram ${total} ${item}. Mantida a produtividade, em quantos turnos serão produzidos ${total * 2}?`, 8, 'A produção dobrou. À mesma produtividade, o número de turnos também dobra, de 4 para 8.', 'Verifique se as duas grandezas aumentam juntas à mesma taxa.'],
      [`${context}, cada centímetro no mapa representa ${rate * 10} metros. Que distância, em metros, corresponde a ${group} cm no mapa?`, group * rate * 10, `${group} × ${rate * 10} = ${group * rate * 10} metros.`, 'Multiplique a medida no mapa pela distância real por centímetro.'],
      [`${context}, uma pessoa organiza ${rate} ${item} em 15 minutos. No mesmo ritmo, quantos organiza em 1 hora e 15 minutos?`, rate * 5, `75 minutos correspondem a 5 grupos de 15 minutos. ${rate} × 5 = ${rate * 5}.`, 'Converta a duração total em minutos antes de comparar.'],
    ]
    return questions.map(([prompt, result, explanation, tip], exercise) => ({
      id: `${track}-${topic}-${index}-${exercise}`,
      prompt,
      result,
      explanation,
      tip,
      options: [result, result + 1, result + 5, Math.floor(result / 2)]
        .sort((a, b) => (index + exercise) % 2 ? a - b : b - a),
    }))
  })
}

export function matchesAnswer(value: string, expected: number) {
  const trimmed = value.trim()
  return /^-?\d+(?:[.,]\d+)?%?$/.test(trimmed)
    && Number(trimmed.replace('%', '').replace(',', '.')) === expected
}

export const formatNumber = (value: number) => number.format(value)

export const writingThemes = {
  enem: [
    'Como ampliar o acesso à leitura entre jovens brasileiros?',
    'Desafios para reduzir o desperdício de alimentos no Brasil',
    ...enemEditions.map(edition => edition.theme),
  ],
  concursos: [
    'Como melhorar a acessibilidade dos serviços públicos digitais?',
    'Como conciliar transparência e privacidade no serviço público?',
  ],
}

export const writingGuide = {
  enem: ['Defina uma tese que responda ao tema.', 'Desenvolva dois argumentos com exemplos pertinentes.', 'Proponha uma intervenção com responsável, ação, meio e finalidade.'],
  concursos: ['Responda diretamente ao tema e delimite sua tese.', 'Explique causas, impactos ou alternativas com exemplos.', 'Retome a tese na conclusão e confira a rubrica da banca escolhida.'],
}
