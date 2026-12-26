import './style.css'
import type { Metadata, Viewport } from 'next'
import { brand, siteOrigin } from '../lib/public-site'
import PwaSetup from './pwa-setup'

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: brand, template: `%s | ${brand}` },
  applicationName: brand,
  appleWebApp: { capable: true, title: brand, statusBarStyle: 'default' },
  ...(process.env.VERCEL_ENV === 'preview' ? { robots: { index: false, follow: true } } : {}),
}
export const viewport: Viewport = { themeColor: '#131638', viewportFit: 'cover' }
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="pt-BR"><body><PwaSetup />{children}</body></html>
}
