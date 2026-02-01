declare global {
  interface Window {
    fbq?: (...args: any[]) => void
    _fbq?: any
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) {
    ;(function (f: any, b: any, e: string, v: string) {
      if (window.fbq) return

      const n: any = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments)
      }

      window._fbq = n
      n.push = n
      n.loaded = true
      n.version = '2.0'
      n.queue = []

      const t = b.createElement(e)
      t.async = true
      t.src = v

      const s = b.getElementsByTagName(e)[0]
      s.parentNode.insertBefore(t, s)

      window.fbq = n
    })(
      window,
      document,
      'script',
      'https://connect.facebook.net/en_US/fbevents.js'
    )

    const config = useRuntimeConfig()
    const pixelIdsString = (config.public.fbPixelIds as string) || ''
    const pixelIds = pixelIdsString
      .split(',')
      .map((id: string) => id.trim())
      .filter((id: string) => id.length > 0)

    pixelIds.forEach((id: string) => {
      window.fbq?.('init', id)
    })

    if (pixelIds.length > 0) {
      window.fbq?.('track', 'PageView')
    }

    nuxtApp.hook('page:finish', () => {
      if (pixelIds.length > 0) {
        window.fbq?.('track', 'PageView')
      }
    })

    return {
      provide: {
        fbTrackRegister: () => {
          if (pixelIds.length > 0 && window.fbq) {
            window.fbq('track', 'CompleteRegistration')
            console.log('fb tracked: Hoàn tất đăng ký HAYWin')
          }
        }
      }
    }
  }
})