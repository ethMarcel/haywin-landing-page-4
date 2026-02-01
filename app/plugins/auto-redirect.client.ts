import {
  getBestTracking,
  appendTrackingToUrl,
  persistTracking,
  getTrackingFromUrl,
} from '~/utils/md5-tracking.client'

export default defineNuxtPlugin(async () => {
  if (!process.client) return

  const config = useRuntimeConfig()

  const urlTracking = getTrackingFromUrl()
  if (Object.keys(urlTracking).length > 0) {
    persistTracking(urlTracking)
  }

  const shortcutRedirect = String(config.public.shortcutRedirect) === '1'
  const sp = new URLSearchParams(window.location.search)

  if (sp.has('no_redirect') || sp.has('lp') || sp.has('landing')) return

  const sessionIdCookie = useCookie('haywin_lp_session_id')
  const savedToken = sessionIdCookie.value
  const tracking = getBestTracking()
  const affId = tracking.a || 'HAYWIN'

  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)')?.matches === true ||
    (navigator as any).standalone === true

  if (!(isStandalone || (savedToken && shortcutRedirect))) return

  let mainSite = ''
  // try {
  //   const brandRes = await fetch(
  //     `${config.public.apiUrl}/api/v1/brand/main-site/${config.public.requestId}`
  //   )
  //   const brandJson = await brandRes.json()
  //   mainSite = brandJson?.data?.main_site
  // } catch (e) {
  //   console.error('[Redirect] Error fetching main-site:', e)
  // }

  mainSite = (mainSite || (config.public?.mainSite as string) || '').replace(/\/$/, '')
  if (!mainSite) return

  let targetUrl = mainSite
  if (savedToken) {
    targetUrl = `${mainSite}/?sessionid=${encodeURIComponent(savedToken as string)}&a=${affId}`
  } else {
    targetUrl = `${mainSite}/?a=${affId}`
  }

  const finalTarget = appendTrackingToUrl(targetUrl, tracking)

  console.log('Auto-Login Redirect:', finalTarget)

  try {
    window.location.replace(finalTarget)
  } catch {
    window.location.href = finalTarget
  }
})
