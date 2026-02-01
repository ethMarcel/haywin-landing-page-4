import { deferredPrompt, installed } from '~/composables/useA2HS'

type BIPEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform?: string }>
}

export default defineNuxtPlugin(() => {
  if (!process.client) return

  window.addEventListener(
    'beforeinstallprompt',
    (e: Event) => {
      try {
        e.preventDefault()
      } catch {}
      deferredPrompt.value = e as BIPEvent
      ;(window as any).__HAYWIN_BIP__ = true
      console.log('[HAYWIN] beforeinstallprompt captured')
    },
    { capture: true }
  )

  window.addEventListener('appinstalled', () => {
    installed.value = true
    deferredPrompt.value = null
    ;(window as any).__HAYWIN_INSTALLED__ = true
    console.log('[HAYWIN] appinstalled')
  })
})
