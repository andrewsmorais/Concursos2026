import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Trilha da Prova', short_name: 'Trilha', lang: 'pt-BR', id: '/portal',
    description: 'Apostilas, simulados e revisões para o Enem e concursos.',
    start_url: '/portal', scope: '/', display: 'standalone',
    background_color: '#f5f6fc', theme_color: '#414bcf',
    icons: [192, 512].map(size => ({ src: '/portal-' + size + '.png', sizes: size + 'x' + size, type: 'image/png' })),
  }
}
