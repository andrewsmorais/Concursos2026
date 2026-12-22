import { useRef, useState } from 'react'
import { Camera, UserRound } from 'lucide-react'
import styles from './portal.module.css'

export function validPhoto(src:unknown):src is string {
  return typeof src==='string' && src.length<=140000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(src)
}

export default function PhotoPicker({ photo, onChange, onBusy }:{
  photo?:string; onChange:(photo?:string)=>void; onBusy:(busy:boolean)=>void
}) {
  const file = useRef<HTMLInputElement>(null)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  async function pick(value:File) {
    setError('')
    if (!['image/jpeg','image/png','image/webp'].includes(value.type) || value.size>5*1024*1024) {
      setError('Use uma foto JPG, PNG ou WebP de até 5 MB.')
      return
    }
    setBusy(true)
    onBusy(true)
    try {
      const bitmap = await createImageBitmap(value)
      const side = Math.min(bitmap.width,bitmap.height)
      const canvas = document.createElement('canvas')
      canvas.width=canvas.height=256
      const ctx=canvas.getContext('2d')!
      ctx.fillStyle='#fff'
      ctx.fillRect(0,0,256,256)
      ctx.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,256,256)
      bitmap.close()
      const jpeg=canvas.toDataURL('image/jpeg',0.82)
      if(!validPhoto(jpeg)) throw Error()
      onChange(jpeg)
    } catch { setError('Não foi possível abrir a foto. Tente outra imagem.') }
    finally { setBusy(false);onBusy(false) }
  }
  return <div className={styles.photo}>
    {validPhoto(photo)? <img src={photo} alt="Prévia da foto de perfil" width={80} height={80}/>:<UserRound size={44}/>}
    <div><input hidden type="file" ref={file} accept="image/jpeg,image/png,image/webp" aria-label="Arquivo da foto" onChange={event=>{
      const f=event.target.files?.[0]
      event.target.value=''
      if(f) void pick(f)
    }}/>
    <button type="button" disabled={busy} onClick={()=>file.current?.click()}><Camera size={17}/> {busy?'Abrindo…':photo?'Trocar foto':'Escolher foto'}</button>
    {photo && <button type="button" className="study-secondary" disabled={busy} onClick={()=>{setError('');onChange()}}>Remover foto</button>}
    <small>JPG, PNG ou WebP até 5 MB. A foto será recortada pelo centro ao salvar.</small>
    {error && <p role="alert">{error}</p>}</div>
  </div>
}
