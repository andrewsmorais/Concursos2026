import 'server-only'

export function ownerEssayTrial() {
  return process.env.STUDY_AI_OWNER_TRIAL === 'true' && Boolean(process.env.NVIDIA_API_KEY && process.env.NVIDIA_MODEL)
}

export function availableFeedback() {
  const enabled = process.env.NODE_ENV === 'development' && process.env.STUDY_AI_LOCAL === 'true'
  return {
    lumi: Boolean(enabled && (process.env.NVIDIA_LUMI_API_KEY || process.env.NVIDIA_API_KEY) && process.env.NVIDIA_MODEL),
    nvidia: Boolean(enabled && process.env.NVIDIA_API_KEY && process.env.NVIDIA_MODEL),
    openai: Boolean(enabled && process.env.OPENAI_API_KEY),
    ownerEssay: false,
  }
}
