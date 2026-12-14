const checks: { pattern: RegExp; advice: string }[] = [
  { pattern: /(?<!\p{L})concerteza(?!\p{L})/iu, advice: 'Escreva “com certeza” em duas palavras.' },
  { pattern: /(?<!\p{L})derrepente(?!\p{L})/iu, advice: 'Escreva “de repente” em duas palavras.' },
  { pattern: /(?<!\p{L})excessão(?!\p{L})/iu, advice: 'A grafia correta é “exceção”.' },
  { pattern: /(?<!\p{L})previlégio(?!\p{L})/iu, advice: 'A grafia correta é “privilégio”.' },
  { pattern: /(?<!\p{L})há\s+\d+\s+(?:anos?|meses?|dias?)\s+atrás(?!\p{L})/iu, advice: 'Para tempo passado, use “há” ou “atrás”. Exemplo: “há 3 anos”.' },
  { pattern: /\b(?:a gente)\s+(?:vamos|temos|podemos|precisamos|fazemos)\b/iu, advice: 'Com “a gente”, use o verbo na terceira pessoa do singular. Em texto formal, “nós” com a primeira pessoa do plural também funciona.' },
  { pattern: /\b(\p{L}{3,})[ \t]+\1(?!\p{L})/iu, advice: 'Confira se a repetição consecutiva foi intencional.' },
  { pattern: /\p{L}[ \t]+[,;.!?]/u, advice: 'Em geral, a pontuação vem logo depois da palavra, sem espaço antes.' },
]

export function checkWriting(text: string) {
  return checks.flatMap(({ pattern, advice }) => {
    const match = text.match(pattern)
    return match ? [{ excerpt: match[0], advice }] : []
  })
}
