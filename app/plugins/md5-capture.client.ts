import { getTrackingFromUrl, persistTracking, getBestTracking, ensureCurrentUrlHasMd5 } from '~/utils/md5-tracking.client'

export default defineNuxtPlugin(() => {
  if (!process.client) return

  const tracking = getTrackingFromUrl()
  
  if (Object.keys(tracking).length > 0) {
    persistTracking(tracking)
  }

  const best = getBestTracking()
  const md5 = best.a || best.md5 || ''
  if (md5) {
    ensureCurrentUrlHasMd5(md5)
  }
})
