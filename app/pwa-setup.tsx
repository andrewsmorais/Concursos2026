'use client'

import { useEffect } from 'react'

type InstallPrompt = Event & { prompt: () => Promise<{ outcome: string }> }
let availablePrompt: InstallPrompt | undefined
export function pwaInstallPrompt() { return availablePrompt }
export function clearPwaInstallPrompt() { availablePrompt = undefined }

export default function PwaSetup() {
  useEffect(() => {
    const prepare = (event: Event) => {
      event.preventDefault()
      availablePrompt = event as InstallPrompt
    }
    window.addEventListener('beforeinstallprompt', prepare)
    window.addEventListener('appinstalled', clearPwaInstallPrompt)
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {})
    }
    return () => {
      window.removeEventListener('beforeinstallprompt', prepare)
      window.removeEventListener('appinstalled', clearPwaInstallPrompt)
    }
  }, [])
  return null
}
