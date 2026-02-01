// plugins/tiktok-pixel.client.ts

declare global {
  interface Window {
    ttq?: any
    TiktokAnalyticsObject?: string
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const pixelIdsStr = config.public.pixelTtIds as string

  // Skip if no pixel IDs configured
  if (!pixelIdsStr) return

  const pixelIds = pixelIdsStr.split(',').map(id => id.trim()).filter(Boolean)
  if (pixelIds.length === 0) return

  if (import.meta.client) {
    // Load TikTok Pixel script
    ;(function (w: any, d: Document, t: string) {
      w.TiktokAnalyticsObject = t
      const ttq = w[t] = w[t] || []
      ttq.methods = [
        'page', 'track', 'identify', 'instances', 'debug', 'on', 'off',
        'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie',
      ]
      ttq.setAndDefer = function (t: any, e: string) {
        t[e] = function () {
          t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
        }
      }
      for (let i = 0; i < ttq.methods.length; i++) {
        ttq.setAndDefer(ttq, ttq.methods[i])
      }
      ttq.instance = function (t: string) {
        const e = ttq._i[t] || []
        for (let n = 0; n < ttq.methods.length; n++) {
          ttq.setAndDefer(e, ttq.methods[n])
        }
        return e
      }
      ttq.load = function (e: string, n?: any) {
        const i = 'https://analytics.tiktok.com/i18n/pixel/events.js'
        ttq._i = ttq._i || {}
        ttq._i[e] = []
        ttq._i[e]._u = i
        ttq._t = ttq._t || {}
        ttq._t[e] = +new Date()
        ttq._o = ttq._o || {}
        ttq._o[e] = n || {}
        const o = d.createElement('script')
        o.type = 'text/javascript'
        o.async = true
        o.src = i + '?sdkid=' + e + '&lib=' + t
        const a = d.getElementsByTagName('script')[0]
        a.parentNode?.insertBefore(o, a)
      }

      // Init all TikTok Pixels from env
      pixelIds.forEach((id) => {
        ttq.load(id)
        ttq.page()
      })
    })(window, document, 'ttq')

    // Track PageView on route change (SPA)
    nuxtApp.hook('page:finish', () => {
      pixelIds.forEach((id) => {
        window.ttq?.instance(id)?.page()
      })
    })
  }
})
