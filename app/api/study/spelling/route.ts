import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { loadModule } from 'hunspell-asm'
import type { Hunspell } from 'hunspell-asm'

let dictionary: Promise<Hunspell> | undefined

function loadDictionary() {
  dictionary ??= Promise.all([
    readFile(join(process.cwd(), 'node_modules/dictionary-pt/index.aff')),
    readFile(join(process.cwd(), 'node_modules/dictionary-pt/index.dic')),
    loadModule(),
  ]).then(([aff, dic, engine]) => {
    const affPath = engine.mountBuffer(aff, 'pt_BR.aff')
    const dicPath = engine.mountBuffer(dic, 'pt_BR.dic')
    try {
      return engine.create(affPath, dicPath)
    } finally {
      engine.unmount(affPath)
      engine.unmount(dicPath)
    }
  }).catch(error => {
    dictionary = undefined
    throw error
  })
  return dictionary
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const text = typeof body?.text === 'string' ? body.text.trim() : ''
  if (!text || text.length > 6000) {
    return Response.json({ error: 'Escreva um texto de até 6.000 caracteres para revisar.' }, { status: 400 })
  }

  try {
    const checker = await loadDictionary()
    const tokens = text.normalize('NFC').replace(/https?:\/\/\S+|\S+@\S+/giu, '')
      .match(/\p{L}{3,}(?:[-’']\p{L}+)*/gu) ?? []
    const seen = new Set<string>()
    const results: { word: string; suggestions: string[] }[] = []
    for (const word of tokens) {
      const normalized = word.toLocaleLowerCase('pt-BR')
      if (seen.has(normalized) || word === word.toLocaleUpperCase('pt-BR')) continue
      seen.add(normalized)
      if (checker.spell(word) || checker.spell(normalized)) continue
      results.push({ word, suggestions: word.length <= 32 ? checker.suggest(normalized).slice(0, 3) : [] })
      if (results.length === 8) break
    }
    return Response.json({ results })
  } catch {
    return Response.json({ error: 'A checagem de dicionário está temporariamente indisponível.' }, { status: 503 })
  }
}
