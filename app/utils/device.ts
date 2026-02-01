export type DeviceType = 'Android' | 'iOS' | 'Desktop'

export function detectDeviceFromUA(ua = ''): DeviceType {
  if (/android/i.test(ua)) return 'Android'
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS'
  return 'Desktop'
}

export function detectDeviceClient(): DeviceType {
  if (!process.client) return 'Desktop'

  const ua = navigator.userAgent || ''
  return detectDeviceFromUA(ua)
}
