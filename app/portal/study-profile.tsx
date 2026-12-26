import PhotoPicker from './photo-picker'
import InstallGuide from './install-guide'
import { labels, type Membership } from '../../lib/subscription'
import { useState } from 'react'
import type { FormEvent } from 'react'
import Link from 'next/link'
import { plan } from '../../lib/public-site'
import { subscriptionPlans } from '../../lib/subscription-plans'
import { portalLanguages, portalText } from './portal-language'
import type { PortalLanguage } from './portal-language'
import styles from './portal.module.css'

export type PersonalProfile = { photo?: string; name: string; age: string; email: string; phone: string; studySupport?: boolean }
const offerLabel = (access?: Membership) => {
  const offer = access?.plan ? subscriptionPlans[access.plan] : subscriptionPlans.mensal
  return `${offer.price} / ${offer.period}`
}

export default function StudyProfile({ access, profile, onSave, onSettings }: {
  access?: Membership
  profile: PersonalProfile
  onSave: (profile: PersonalProfile) => void
  onSettings: () => void
}) {
  const [saved, setSaved] = useState(false)
  const [photo,setPhoto] = useState(profile.photo)
  const [busy,setBusy] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (field: string) => String(data.get(field) ?? '').trim()
    if (busy) return
    onSave({ photo, name: value('name'), age: value('age'), email: value('email'), phone: value('phone'),
      studySupport: data.has('studySupport') })
    setSaved(true)
  }
  return <>
    <h3>Meu perfil</h3>
    <form className={styles.plannerForm} onSubmit={submit} onChange={() => setSaved(false)}>
      <PhotoPicker photo={photo} onBusy={setBusy} onChange={src=>{setPhoto(src);setSaved(false)}}/>
      <div className={styles.fields}>
        <div><label htmlFor="personal-name">Nome</label>
          <input id="personal-name" name="name" autoComplete="name" maxLength={120} defaultValue={profile.name} /></div>
        <div><label htmlFor="personal-age">Idade</label>
          <input id="personal-age" name="age" type="number" min={1} max={120} defaultValue={profile.age} /></div>
        <div><label htmlFor="personal-email">E-mail</label>
          <input id="personal-email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={profile.email} /></div>
        <div><label htmlFor="personal-phone">Telefone</label>
          <input id="personal-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} defaultValue={profile.phone} /></div>
      </div>
      <label className={styles.studySupportOption}>
        <input name="studySupport" type="checkbox" defaultChecked={profile.studySupport ?? false} />
        Quero receber sugestões do tutor de estudos
      </label>
      <p className="study-note">Campos opcionais. {access ? 'Seu perfil é sincronizado com a conta.' : 'Os dados desta prévia ficam neste navegador.'}</p>
      <button type="submit" disabled={busy || access?.status === 'unavailable'}>Salvar perfil</button>
      {saved && <p role="status">Perfil atualizado.</p>}
    </form>
    <h3>Seu plano</h3>
    <p>{access ? labels[access.status] : 'Prévia local'} · {access?.trialDays ? access.trialDays + ' dia(s) de teste restantes' : offerLabel(access)}</p>
    <button type="button" className="study-secondary" onClick={onSettings}>Ver assinatura e pagamento</button>
  </>
}

type SettingsTab = 'install' | 'profile' | 'history' | 'preferences' | 'billing' | 'privacy' | 'guide'
const settingsTabs: SettingsTab[] = ['profile', 'history', 'preferences', 'billing', 'privacy', 'install', 'guide']

export function PortalSettings({ access, profilePanel, historyPanel, hasProfile, onClear, language, onLanguage, theme, onTheme, initialTab }: {
  access?: Membership
  profilePanel: (openBilling: () => void) => React.ReactNode
  historyPanel: React.ReactNode
  hasProfile: boolean
  onClear: () => void
  language: PortalLanguage
  onLanguage: (language: PortalLanguage) => void
  theme: 'light' | 'dark'
  onTheme: (theme: 'light' | 'dark') => void
  initialTab: SettingsTab
}) {
  const [cleared, setCleared] = useState(false)
  const [tab, setTab] = useState(initialTab)
  const copy = portalText[language]
  return <div lang={language}>
    <h2 id="study-heading">{copy.settings}</h2>
    <nav className={styles.profileTabs} aria-label={copy.settings}>
      {settingsTabs.map(item => <button type="button" key={item} className="study-secondary"
        aria-current={tab === item ? 'page' : undefined} onClick={() => setTab(item)}>{copy[item]}</button>)}
    </nav>
    {tab === 'profile' && profilePanel(() => setTab('billing'))}
    {tab === 'history' && historyPanel}
    {tab === 'preferences' && <>
      <h3>{copy.preferences}</h3>
      <div className={styles.fields}>
        <div><label htmlFor="portal-language">{copy.language}</label>
          <select id="portal-language" value={language} onChange={event => onLanguage(event.target.value as PortalLanguage)}>
            {Object.entries(portalLanguages).map(([value, label]) => <option key={value} value={value} lang={value}>{label}</option>)}
          </select>
        </div>
        <div><label htmlFor="portal-theme">{copy.theme}</label>
          <select id="portal-theme" value={theme} onChange={event => onTheme(event.target.value as 'light' | 'dark')}>
            <option value="light">{copy.light}</option><option value="dark">{copy.dark}</option>
          </select>
        </div>
      </div>
      <p className="study-note">{copy.languageNote}</p>
    </>}
    {tab === 'billing' && <>
      <h3>{copy.billing}</h3>
    <dl className={styles.dates}>
      <div><dt>{copy.status}</dt><dd>{access ? labels[access.status] : copy.preview}</dd></div>
      <div><dt>{copy.trial}</dt><dd>{access?.trialEnd ? 'Até ' + new Date(access.trialEnd).toLocaleString('pt-BR') : copy.trialStatus(plan.trialDays)}</dd></div>
      <div><dt>{copy.price}</dt><dd>{offerLabel(access)}</dd></div>
      <div><dt>{copy.renewal}</dt><dd>{access?.status === 'paid' && access.paidUntil ? access.paidUntil.split('-').reverse().join('/') : copy.noneScheduled}</dd></div>
      <div><dt>{copy.payment}</dt><dd>{access && ['paid','overdue'].includes(access.status) ? 'Cartão · Asaas Sandbox' : copy.noneRegistered}</dd></div>
    </dl>
      <p><Link href="/assinar">{copy.offer}</Link></p>
      <p><Link href="/institucional/pagamentos">{copy.methods}</Link> · <Link href="/institucional/reembolso">{copy.refunds}</Link></p>
    </>}
    {tab === 'privacy' && <>
      <h3>{copy.privacy}</h3>
      <p>{access ? 'O perfil e os estudos são sincronizados no Supabase. Remover os dados do perfil também limpa os campos sincronizados após a próxima atualização.' : copy.storage}</p>
      <p><Link href="/institucional/privacidade">{copy.privacyPolicy}</Link> · <Link href="/institucional/cookies">{copy.cookies}</Link> · <Link href="/institucional/termos-de-uso">{copy.terms}</Link></p>
      {hasProfile && access?.status !== 'unavailable' && <button type="button" className="study-secondary" onClick={() => {
        if (!window.confirm(access ? 'Limpar os campos do perfil nesta conta?' : copy.confirm)) return
        onClear()
        setCleared(true)
      }}>{access ? 'Remover dados do perfil' : copy.delete}</button>}
      {cleared && <p role="status">{copy.removed}</p>}
    </>}
    <div hidden={tab !== 'install'}><InstallGuide /></div>
    {tab === 'guide' && <>
      <h3>{copy.guide}</h3>
      <ol className={styles.guide}>{copy.help.map(([title, description]) =>
        <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>
    </>}
  </div>
}
