import './style.css'
import type { Metadata } from 'next'
import { brand, siteOrigin } from '../lib/public-site'

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: brand, template: `%s | ${brand}` },
  applicationName: brand,
  ...(process.env.VERCEL_ENV === 'preview' ? { robots: { index: false, follow: true } } : {}),
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="pt-BR"><body>{children}</body></html>
}
