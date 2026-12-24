import type { MetadataRoute } from 'next'
import { publicUrl } from '../lib/public-site'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ['*', 'OAI-SearchBot', 'PerplexityBot'].map(userAgent => ({
      userAgent,
      allow: '/',
      disallow: '/api/',
    })),
    sitemap: publicUrl('/sitemap.xml'),
  }
}
