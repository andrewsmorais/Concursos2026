import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Trilha da Prova', short_name: 'Trilha', lang: 'pt-BR', id: '/portal',
    description: 'Apostilas, simulados e revisões para o Enem e concursos.',
    start_url: '/portal', scope: '/', display: 'standalone',
    background_color: '#f5f6fc', theme_color: '#414bcf',
    icons: [
      { src: '/portal-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/portal-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/portal-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Página inicial', url: '/' },
      { name: 'Notas', url: '/portal?secao=notas' },
    ],
  }
}
