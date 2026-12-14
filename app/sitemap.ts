import type { MetadataRoute } from 'next'
import { publicPaths, publicUrl } from '../lib/public-site'

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map(path => ({ url: publicUrl(path) }))
}
