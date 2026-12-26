import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }]
  },
  outputFileTracingIncludes: {
    '/api/study/spelling': [
      './node_modules/dictionary-pt/index.aff',
      './node_modules/dictionary-pt/index.dic',
    ],
  },
}

export default nextConfig
