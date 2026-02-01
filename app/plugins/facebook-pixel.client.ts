// plugins/facebook-pixel.client.ts

// 1️⃣ Khai báo global để TypeScript biết window.fbq tồn tại
declare global {
  interface Window {
    fbq?: (...args: any[]) => void
    _fbq?: any
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const pixelIdsStr = config.public.pixelFbIds as string

  // Skip if no pixel IDs configured
  if (!pixelIdsStr) return

  const pixelIds = pixelIdsStr.split(',').map(id => id.trim()).filter(Boolean)
  if (pixelIds.length === 0) return

  if (import.meta.client) {
    // Load Facebook Pixel script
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
      'https://connect.facebook.net/en_US/fbevents.js',
    )

    // Init all Pixels from env
    pixelIds.forEach((id) => {
      window.fbq?.('init', id)
    })

    // Track PageView
    window.fbq?.('track', 'PageView')

    // Track PageView on route change (SPA)
    nuxtApp.hook('page:finish', () => {
      window.fbq?.('track', 'PageView')
    })
  }
})
