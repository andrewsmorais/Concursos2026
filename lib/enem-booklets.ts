import { enemPdf } from './exam-catalog'
import type { Question } from './study'

export type EnemLanguage = 'ingles' | 'espanhol'
export const enemYearsWithFullPapers = [2026, 2025, 2024] as const
type Booklet = {
  year: number
  day: 1 | 2
  answers: string
  languages?: Record<EnemLanguage, string>
}

// Chaves da aplicação regular dos cadernos azuis 1 e 7. Hífen representa item anulado
// ou uma posição cujo gabarito depende da língua escolhida.
const booklets: Booklet[] = [
  { year: 2024, day: 1, answers: '-----ECBECEDDCBDEDDCECBDCBCEADBBDBDDCBEDADEEBCECEBEBCDBADDEBBABCDCAECEDADBAEABEADCEDADACBC', languages: { ingles: 'CAAAE', espanhol: 'CDDDA' } },
  { year: 2024, day: 2, answers: 'BCEAACDEDCAAEDDDEBBDDBECCAEDBBAAACCAEE-CBBCEDABBABBADDDBBCECEADCEBCCCDBADCBEDAECADACDBCECE' },
  { year: 2025, day: 1, answers: '-----ECDCEBCECAECAEBCBCBEBABABDEBCEDABCABADDCEDECADCEEDCADBDEBBACDDECBADABBCABACEEDDBCBCEA', languages: { ingles: 'DDDEA', espanhol: 'BADDC' } },
  { year: 2025, day: 2, answers: 'DDCDCBDDCDAEAAEAECEEBDBBCCDCBBBD-BBDCEAEE-ABACBECECCADDBECBDDDACBECCDEABBADEDEABEAA-CCBEAD' },
  { year: 2026, day: 1, answers: '-----DBCABDBDABEEDBEABCDCECCEAAAADCBABABCDEDECCCDEBEDDDEAECBAADCABBAEABCDEDBEDABDEECBEACAE', languages: { ingles: 'BAEDC', espanhol: 'AACBD' } },
  { year: 2026, day: 2, answers: 'CCCBCCDECECEBDEACCDAEDECBADDDCBBDCEBAABCEAAAEAEECCDECBEDABAABDCEDDBD-CACCDCDDABDAEEACBBBBE' },
]

const alternatives = ['A','B','C','D','E']
const questionPool = booklets.flatMap(booklet => {
  const { year, day } = booklet
  const variants: EnemLanguage[] = day === 1 ? ['ingles','espanhol'] : ['ingles']
  return variants.flatMap(language => {
    const answers = booklet.languages
      ? booklet.languages[language] + booklet.answers.slice(5)
      : booklet.answers
    return [...answers].flatMap((answer,index): Question[] => {
      if (answer === '-') return []
      const number = (day === 1 ? 1 : 91) + index
      const suffix = day === 1 && number <= 5 ? '-' + language : ''
      if (day === 1 && !suffix && language === 'espanhol') return []
      const subject = day === 1 ? number <= 45 ? 'linguagens' : 'humanas'
        : number <= 135 ? 'natureza' : 'matematica'
      const label = `Enem ${year} · Dia ${day} · Caderno azul · Questão ${number}`
      return [{
        id: `inep-caderno-${year}-${day}-${number}${suffix}`,
        number,
        prompt: `Marque sua resposta à questão ${number} do caderno azul.`,
        subject,
        options: alternatives,
        result: answer,
        explanation: `Gabarito oficial do Inep para a questão ${number}: alternativa ${answer}.`,
        tip: 'Releia o enunciado, compare as alternativas e registre o motivo do erro no seu caderno.',
        exam: { label, url: enemPdf(year,day,'PV'), key: enemPdf(year,day,'GB') },
      }]
    })
  })
})

export const fullEnemQuestions = questionPool

export function enemBookletQuestions(year: number, day: 1 | 2, language: EnemLanguage) {
  const prefix = `inep-caderno-${year}-${day}-`
  return fullEnemQuestions.filter(q => q.id.startsWith(prefix) &&
    (!q.id.endsWith('-ingles') && !q.id.endsWith('-espanhol') || q.id.endsWith('-' + language)))
    .sort((a,b) => parseInt(a.id.slice(prefix.length),10) - parseInt(b.id.slice(prefix.length),10))
}
