import type { MetadataRoute } from 'next'
import { publicPreparations } from '../lib/public-preparations'
import { publicPaths, publicUrl } from '../lib/public-site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicPaths, ...publicPreparations.map(({ href }) => href)].map(path => ({
    url: publicUrl(path),
  }))
}
