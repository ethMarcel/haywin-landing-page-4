import { ref, computed } from 'vue'

export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export const deferredPrompt = ref<BeforeInstallPromptEvent | null>(null)
export const installed = ref(false)

export const useA2HS = () => {
  const isIOS = computed(() => {
    if (typeof navigator === 'undefined') return false
    return /iPad|iPhone|iPod/.test(navigator.userAgent || '')
  })

  const isStandalone = computed(() => {
    if (typeof window === 'undefined') return false
    const iosStandalone = (window.navigator as any).standalone === true
    const mqlStandalone = window.matchMedia?.(
      '(display-mode: standalone)'
    )?.matches
    return !!(iosStandalone || mqlStandalone)
  })

  const isInstalled = computed(() => installed.value || isStandalone.value)

  const canPromptInstall = computed(
    () => !!deferredPrompt.value && !isIOS.value && !isInstalled.value
  )

  const promptInstall = async () => {
    if (!deferredPrompt.value) return { outcome: 'dismissed' as const }

    const ev = deferredPrompt.value
    deferredPrompt.value = null

    await ev.prompt()
    const choice = await ev.userChoice
    return choice
  }

  return {
    deferredPrompt,
    installed,
    isIOS,
    isInstalled,
    canPromptInstall,
    promptInstall,
  }
}
