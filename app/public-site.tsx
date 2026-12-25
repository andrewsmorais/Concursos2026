import '@fontsource-variable/inter'
import type { ReactNode } from 'react'
import SiteFooter from './institucional/site-footer'
import PublicHeader from './public-header'
import styles from './public.module.css'

export default function PublicSite({ hero, children }: { hero?: ReactNode; children: ReactNode }) {
  return <div className={styles.site}>
    <div className={styles.top}>
      <div className={styles.container}><PublicHeader /></div>
      {hero}
    </div>
    {children}
    <div className={styles.container}><SiteFooter /></div>
  </div>
}
