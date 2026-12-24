import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Trilha da Prova. Estudo para o Enem e concursos.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function SocialImage() {
  const owl = await readFile(join(process.cwd(), 'public/corujinha-perfil.png'))
  return new ImageResponse(
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      width: '100%', height: '100%', padding: '76px', background: '#171b4b', color: 'white',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 690 }}>
        <div style={{ fontSize: 29, color: '#d4d7ff' }}>Trilha da Prova</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.08, marginTop: 19 }}>
          Estude para o Enem e concursos
        </div>
        <div style={{ fontSize: 28, color: '#e2e4ff', marginTop: 27 }}>
          Apostilas, simulados e treino de redação
        </div>
      </div>
      <img src={`data:image/png;base64,${owl.toString('base64')}`} width={276} height={276} alt="" />
    </div>,
    size,
  )
}
