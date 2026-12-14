import { useEffect, useState } from 'react'
import { checkWriting } from '../../lib/writing-check'

type SpellResult = { word: string; suggestions: string[] }

export default function WritingReview({ text }: { text: string }) {
  const [result, setResult] = useState<{ results?: SpellResult[]; error?: string }>({})
  const practice = checkWriting(text)
  const additional = result.results?.filter(item => !practice.some(rule =>
    rule.excerpt.toLocaleLowerCase('pt-BR') === item.word.toLocaleLowerCase('pt-BR')))

  useEffect(() => {
    const controller = new AbortController()
    void fetch('/api/study/spelling', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    }).then(async response => {
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.error)
      if (!controller.signal.aborted) setResult({ results: payload.results })
    }).catch(() => {
      if (!controller.signal.aborted) setResult({ error: 'A consulta ao dicionário ficou indisponível. A revisão de regras básicas continua abaixo.' })
    })
    return () => controller.abort()
  }, [text])

  return <div aria-live="polite">
    <h3>Checagem de português</h3>
    {practice.length > 0 && <ul>{practice.map(item => <li key={item.advice}><strong>“{item.excerpt}”</strong> {item.advice}</li>)}</ul>}
    {result.error && <p className="study-error">{result.error}</p>}
    {!result.results && !result.error && <p>Consultando o dicionário de português brasileiro…</p>}
    {result.results?.length === 0 && !practice.length && <p>A checagem não sinalizou grafias ou padrões de escrita. Na revisão manual, confira concordância, clareza e pontuação.</p>}
    {Boolean(additional?.length) && <>
      <p>Confira estas grafias. Nomes próprios, regionalismos e termos técnicos podem ficar fora do dicionário.</p>
      <ul>{additional.map(item => <li key={item.word}>
        <strong>“{item.word}”</strong>{item.suggestions.length > 0 && <> · Sugestões de grafia{' '}{item.suggestions.join(', ')}.</>}
      </li>)}</ul>
    </>}
    <p className="study-note">Dicionário brasileiro VERO. <a href="https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico">Consultar o vocabulário da Academia Brasileira de Letras</a>.</p>
  </div>
}
