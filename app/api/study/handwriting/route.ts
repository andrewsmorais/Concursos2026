import { claudeAccess, claudeEssay } from '../../../../lib/claude-essay.server'
import { isSheetPng, maxSheetBytes } from '../../../../lib/handwriting'

export const maxDuration = 60

const reply = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } })

async function receive(request: Request) {
  const reader = request.body?.getReader()
  if (!reader || Number(request.headers.get('content-length')) > maxSheetBytes) return
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) return Buffer.concat(chunks, total)
    total += value.byteLength
    if (total > maxSheetBytes) { await reader.cancel(); return }
    chunks.push(value)
  }
}

export async function POST(request: Request) {
  if (!claudeAccess()) return reply({ error: 'A leitura automática não está ativa. Você pode conferir o texto manualmente.' }, 503)
  if (request.headers.get('sec-fetch-site') === 'cross-site' || request.headers.get('content-type') !== 'image/png') {
    return reply({ error: 'Envie a folha diretamente do caderno.' }, 400)
  }
  const image = await receive(request).catch(() => undefined)
  if (!image || !isSheetPng(image)) return reply({ error: 'Não foi possível ler a imagem da folha.' }, 400)
  return claudeEssay(request, { kind: 'handwriting', image })
}
