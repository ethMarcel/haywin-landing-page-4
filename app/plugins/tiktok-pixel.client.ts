declare global {
  interface Window {
    ttq?: any
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) {
    ;(function (w: any, d: any, t: string) {
      if (w.ttq) return

      w.TiktokAnalyticsObject = t
      const ttq = (w[t] = w[t] || [])

      ttq.methods = [
        'page',
        'track',
        'identify',
        'instances',
        'debug',
        'on',
        'off',
        'once',
        'ready',
        'alias',
        'group',
        'enableCookie',
        'disableCookie',
      ]

      ttq.setAndDefer = function (t: any, e: any) {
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

        const o = document.createElement('script')
        o.type = 'text/javascript'
        o.async = true
        o.src = i + '?sdkid=' + e + '&lib=' + t

        const a = document.getElementsByTagName('script')[0]
        if (a?.parentNode) {
          a.parentNode.insertBefore(o, a)
        }
      }

      w.ttq = ttq
    })(window, document, 'ttq')

    const config = useRuntimeConfig()
    const pixelIdsString = (config.public.ttPixelIds as string) || ''
    const pixelIds = pixelIdsString
      .split(',')
      .map((id: string) => id.trim())
      .filter((id: string) => id.length > 0)

    pixelIds.forEach((id: string) => {
      window.ttq?.load(id)
      window.ttq?.page()
    })

    nuxtApp.hook('page:finish', () => {
      if (pixelIds.length > 0) {
        window.ttq?.page()
      }
    })

    return {
      provide: {
        ttTrackRegister: () => {
          if (pixelIds.length > 0 && window.ttq) {
            window.ttq.track('CompleteRegistration') 
            console.log('toptop tracked: Hoàn tất đăng ký HAYWin')
          }
        }
      }
    }
  }
})