import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/study/spelling': [
      './node_modules/dictionary-pt/index.aff',
      './node_modules/dictionary-pt/index.dic',
    ],
  },
}

export default nextConfig
