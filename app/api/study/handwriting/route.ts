import { reserveEssayRequest } from '../../../../lib/essay-access.server'
import { handwritingProvider } from '../../../../lib/feedback.server'
import { isSheetPng, maxSheetBytes, readTranscript, transcriptionRequest } from '../../../../lib/handwriting'
import { recordUsage } from '../../../../lib/usage.server'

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
  const provider = handwritingProvider()
  if (!provider) return reply({ error: 'A leitura automática não está ativa. Você pode conferir o texto manualmente.' }, 503)
  if (request.headers.get('sec-fetch-site') === 'cross-site' || request.headers.get('content-type') !== 'image/png') {
    return reply({ error: 'Envie a folha diretamente do caderno.' }, 400)
  }
  const image = await receive(request).catch(() => undefined)
  if (!image || !isSheetPng(image)) return reply({ error: 'Não foi possível ler a imagem da folha.' }, 400)
  if (!provider.local) {
    const denied = await reserveEssayRequest(provider.ownerOnly)
    if (denied) return denied
  }
  try {
    const response = await fetch(provider.endpoint, {
      method: 'POST', redirect: 'error', cache: 'no-store',
      headers: { Authorization: 'Bearer ' + provider.key, 'Content-Type': 'application/json' },
      body: JSON.stringify(transcriptionRequest(provider.model, image.toString('base64'))),
      signal: AbortSignal.timeout(45000),
    })
    if (response.ok) {
      const data = await response.json()
      await recordUsage('handwriting', 'NVIDIA', provider.model, data.usage)
      const text = readTranscript(data.choices?.[0])
      if (text) return reply({ text })
      return reply({ error: 'Não consegui reconhecer a folha inteira. Confira a letra ou faça a transcrição manual.' }, 422)
    }
  } catch { /* No image, student text or upstream response is logged. */ }
  return reply({ error: 'A leitura falhou. Tente novamente ou transcreva manualmente.' }, 502)
}
