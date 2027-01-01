import 'server-only'
import { privateDb } from './data.server'
import { usageCost } from './metrics'

const tokens = (n:unknown) => typeof n==='number' && Number.isSafeInteger(n) && n>=0 ? n : null
export async function recordUsage(agent:string, provider:'NVIDIA'|'OpenAI'|'Anthropic', model:string, usage?:Record<string,unknown>) {
  try {
    const input_tokens = tokens(usage?.prompt_tokens ?? usage?.input_tokens)
    const output_tokens = tokens(usage?.completion_tokens ?? usage?.output_tokens)
    const rates = provider === 'Anthropic' ? process.env.ANTHROPIC_BRL_PER_MILLION ?? '0.55,2.75'
      : provider === 'OpenAI' ? process.env.OPENAI_BRL_PER_MILLION : process.env.NVIDIA_BRL_PER_MILLION
    const brl = usageCost(input_tokens,output_tokens,rates)
    await privateDb().from('study_ai_usage').insert({ agent,provider,model,input_tokens,output_tokens,brl })
      .abortSignal(AbortSignal.timeout(3000)).throwOnError()
  } catch { console.warn('Falha ao registrar o consumo de IA.') }
}
