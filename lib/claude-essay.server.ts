import 'server-only'
import { reserveEssayRequest } from './essay-access.server'
import { readTranscript, transcriptionInstructions } from './handwriting'
import { recordUsage } from './usage.server'

const model = 'claude-haiku-5-5'
type Task = { kind: 'handwriting'; image: Uint8Array } | { kind: 'essay'; instructions: string; input: string }

export function claudeAccess() {
  if (!process.env.ANTHROPIC_API_KEY?.trim()) return
  if (process.env.NODE_ENV === 'development') return process.env.STUDY_AI_LOCAL === 'true' ? 'local' : undefined
  const mode = process.env.STUDY_AI_CLAUDE_PRODUCTION ?? 'owner'
  if (mode === 'true') return 'members'
  if (mode === 'owner') return 'owner'
}

function payload(task: Task) {
  const reading = task.kind === 'handwriting'
  return {
    model,
    max_tokens: reading ? 3100 : 1600,
    thinking: { type: 'disabled' },
    system: reading ? transcriptionInstructions : task.instructions,
    messages: [{
      role: 'user',
      content: reading ? [
        { type: 'image', source: { type: 'base64', media_type: 'image/png', data: Buffer.from(task.image).toString('base64') } },
        { type: 'text', text: 'Transcreva esta folha de redação.' },
      ] : task.input,
    }],
  }
}

const reply = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } })

// Never retry a paid request automatically or route student content to a different service.
export async function claudeEssay(request: Request, task: Task) {
  const access = claudeAccess()
  if (!access) return reply({ error: 'A revisão não está ativa.' }, 503)
  if (request.headers.get('sec-fetch-site') === 'cross-site') return reply({ error: 'Use o caderno do portal.' }, 403)
  if (access !== 'local') {
    const denied = await reserveEssayRequest(access === 'owner')
    if (denied) return denied
  }
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', redirect: 'error', cache: 'no-store',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY!.trim(),
        'anthropic-version': '2026-10-21',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload(task)),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(45000)]),
    })
    if (response.status === 429 || response.status === 529) {
      return reply({ error: 'A Corujinha está ocupada. Aguarde um pouco antes de tentar novamente.' }, 503)
    }
    if (response.ok) {
      const data = await response.json()
      await recordUsage(task.kind, 'Anthropic', model, data.usage)
      const text = data.stop_reason === 'end_turn' && Array.isArray(data.content)
        ? data.content.flatMap((block: { type?: string; text?: unknown }) =>
            block?.type === 'text' && typeof block.text === 'string' ? [block.text] : []).join('\n').trim()
        : ''
      if (task.kind === 'handwriting') {
        const transcript = readTranscript(text)
        return transcript ? reply({ text: transcript })
          : reply({ error: 'Não consegui ler a folha inteira. Confira a letra ou transcreva manualmente.' }, 422)
      }
      if (text) return reply({ feedback: text })
      return reply({ error: 'A correção ficou incompleta. Revise o texto e tente novamente.' }, 422)
    }
  } catch {
    // Neither the request contents nor the provider's errors belong in the logs.
  }
  return reply({ error: 'A Corujinha não conseguiu concluir a solicitação. Tente novamente mais tarde.' }, 502)
}
