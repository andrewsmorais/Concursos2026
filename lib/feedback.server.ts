import 'server-only'

export function productionEssayProvider() {
  const key = process.env.NVIDIA_PRODUCTION_API_KEY?.trim()
  const model = process.env.NVIDIA_PRODUCTION_MODEL?.trim()
  const rawEndpoint = process.env.NVIDIA_PRODUCTION_CHAT_URL?.trim()
  const mode = process.env.STUDY_AI_NVIDIA_PRODUCTION
  if ((mode !== 'true' && mode !== 'owner') || !key || !model || !rawEndpoint) return undefined
  try {
    const url = new URL(rawEndpoint)
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) return undefined
    return { key, model, endpoint: url.href, ownerOnly: mode === 'owner' }
  } catch { return undefined }
}

export function availableFeedback() {
  const enabled = process.env.NODE_ENV === 'development' && process.env.STUDY_AI_LOCAL === 'true'
  return {
    lumi: Boolean(enabled && (process.env.NVIDIA_LUMI_API_KEY || process.env.NVIDIA_API_KEY) && process.env.NVIDIA_MODEL),
    nvidia: Boolean(enabled && process.env.NVIDIA_API_KEY && process.env.NVIDIA_MODEL),
    openai: Boolean(enabled && process.env.OPENAI_API_KEY),
    productionEssay: false,
  }
}

export function handwritingProvider() {
  const production = productionEssayProvider()
  if (production) {
    const model = process.env.NVIDIA_PRODUCTION_VISION_MODEL?.trim()
    return model ? { ...production, model, local: false } : undefined
  }
  if (!availableFeedback().nvidia) return undefined
  return {
    key: process.env.NVIDIA_API_KEY!.trim(),
    model: process.env.NVIDIA_VISION_MODEL?.trim() || process.env.NVIDIA_MODEL!.trim(),
    endpoint: 'https://integrate.api.nvidia.com/v1/chat/completions',
    local: true, ownerOnly: true,
  }
}
