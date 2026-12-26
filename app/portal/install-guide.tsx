import { useEffect, useState } from 'react'
import { CircleCheck, Compass, EllipsisVertical, Globe, Share, SquarePlus, Smartphone, Tablet, Download, Check } from 'lucide-react'
import styles from './install.module.css'
import { clearPwaInstallPrompt, pwaInstallPrompt } from '../pwa-setup'

type Prompt = Event & { prompt: () => Promise<{ outcome: string }> }
const devices = ['Android', 'iPhone', 'Tablet Android', 'iPad']

export default function InstallGuide() {
  const [device, setDevice] = useState(0)
  const [installed, setInstalled] = useState(false)
  const [prompt, setPrompt] = useState<Prompt>()
  useEffect(() => {
    const userAgent = navigator.userAgent
    const appleTablet = /iPad/.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    setDevice(appleTablet ? 3 : /iPhone/.test(userAgent) ? 1 : /Android/.test(userAgent) && !/Mobile/.test(userAgent) ? 2 : 0)
    setInstalled(matchMedia('(display-mode: standalone)').matches || !!(navigator as Navigator & { standalone?: boolean }).standalone)
    setPrompt(pwaInstallPrompt())
    function ready(e: Event) { e.preventDefault(); setPrompt(e as Prompt) }
    const done = () => setInstalled(true)
    window.addEventListener('beforeinstallprompt', ready)
    window.addEventListener('appinstalled', done)
    return () => {
      window.removeEventListener('beforeinstallprompt', ready)
      window.removeEventListener('appinstalled', done)
    }
  }, [])
  const apple = !!(device % 2)
  const tablet = device > 1
  const browser = apple ? 'Safari' : 'Chrome'
  const steps = [
    { icon: apple ? Compass : Globe, title: 'Abra o ' + browser, label: 'trilhadaprova.com.br', text: 'Acesse o portal pelo navegador do aparelho. Se abriu pelo WhatsApp, copie o endereço para o ' + browser + '.' },
    { icon: apple ? Share : EllipsisVertical, title: apple ? 'Compartilhe' : 'Abra o menu', label: apple ? 'Compartilhar' : 'Mais opções',
      text: apple ? tablet ? 'Toque no quadrado com a seta para cima, na barra do Safari. Se necessário, toque em Ver Mais.' : 'Toque no quadrado com a seta para cima. Em alguns layouts, abra o menu da página e toque em Compartilhar.' : 'Toque nos três pontos no canto superior direito do Chrome.' },
    { icon: SquarePlus, title: 'Adicione o ícone', label: apple ? 'Adicionar à Tela de Início' : 'Instalar e criar atalho',
      text: apple ? 'Procure essa opção na lista. Se estiver oculta, use Editar Ações para incluí-la.' : 'Selecione Instalar e criar atalho, depois Instalar. Em algumas versões, procure Adicionar à tela inicial. Criar atalho também coloca um ícone na tela.' },
    { icon: CircleCheck, title: 'Confirme', label: apple ? 'Adicionar' : 'Instalar',
      text: apple ? 'Ative Abrir como App da Web, se disponível, e toque em Adicionar. Abra a Trilha pela tela de início.' : 'Confirme a instalação e procure a Trilha da Prova entre seus aplicativos ou atalhos.' },
  ]
  return <section lang="pt-BR">
    <h3>Instalar no celular ou tablet</h3>
    <p>Escolha o aparelho para ver como abrir a Trilha da Prova direto da tela inicial.</p>
    {installed ? <p role="status"><Check size={17}/> Você já abriu o portal como aplicativo.</p> :
      prompt && !apple && <button onClick={async () => { await prompt.prompt(); clearPwaInstallPrompt(); setPrompt(undefined) }}><Download size={16}/> Instalar neste aparelho</button>}
    <div className={styles.devices} role="group" aria-label="Aparelho">
      {devices.map((label, index) => <button className="study-secondary" key={label} aria-pressed={device === index}
        onClick={() => setDevice(index)}>{index > 1 ? <Tablet size={16}/> : <Smartphone size={16}/>} {label}</button>)}
    </div>
    <ol className={styles.steps} aria-label={devices[device] + ' · ' + browser}>
      {steps.map(({ icon: Icon, title, label, text }, i) => <li key={title}>
        <div className={styles.illustration} aria-hidden="true">
          <div className={styles.screen} data-tablet={tablet}>
            <span>{browser}</span>
            <Icon size={29} strokeWidth={2}/>
            <b>{label}</b>
          </div>
        </div>
        <h4><span>{i+1}</span> {title}</h4>
        <p>{text}</p>
      </li>)}
    </ol>
    <p className="study-note">Use uma conexão com a internet. Para ler sem conexão, baixe os PDFs da apostila. Os menus variam conforme a versão do aparelho.</p>
    <a href={!apple ? 'https://support.google.com/chrome/answer/9658361?hl=pt-BR&co=GENIE.Platform%3DAndroid'
      : tablet ? 'https://support.apple.com/pt-br/guide/ipad/ipad8f1f7a29/ipados' : 'https://support.apple.com/pt-br/guide/iphone/iph42ab2f3a7/ios'}
      target="_blank" rel="noreferrer">Guia oficial do {browser}</a>
  </section>
}
