export function getOS(ua?: string): string {
  ua = ua ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '')
  if (!ua) return 'Unknown'

  const osMap: Record<string, string> = {
    'iphone|ipad|ipod': 'iOS',
    android: 'Android',
    'windows nt 10\\.0': 'Windows 10/11',
    'windows nt 6\\.3': 'Windows 8.1',
    'windows nt 6\\.2': 'Windows 8',
    'windows nt 6\\.1': 'Windows 7',
    'windows nt 6\\.0': 'Windows Vista',
    'windows nt 5\\.1|windows xp': 'Windows XP',
    'macintosh|mac os x': 'OS X',
    mac_powerpc: 'Mac OS 9',
    linux: 'Linux',
  }

  for (const pattern in osMap) {
    const regex = new RegExp(pattern, 'i')
    if (regex.test(ua)) return osMap[pattern]!
  }

  return 'Unknown'
}

export function getBrowser(ua?: string): string {
  ua = ua ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '')
  if (!ua) return 'Unknown'

  const browserMap: Record<string, string> = {
    edg: 'Edge',
    edge: 'Edge (Legacy)',
    'opr|opera': 'Opera',
    'chrome|crios': 'Chrome',
    'firefox|fxios': 'Firefox',
    safari: 'Safari',
    'msie|trident': 'Internet Explorer',
  }

  for (const pattern in browserMap) {
    const regex = new RegExp(pattern, 'i')
    if (regex.test(ua)) return browserMap[pattern]!
  }

  return 'Unknown'
}

export function getDevice(ua?: string): string {
  if (!ua && typeof navigator !== 'undefined') ua = navigator.userAgent
  if (!ua) return 'Unknown'

  if (/ipad|tablet/i.test(ua)) return 'Tablet'
  if (/mobi|iphone|android.+mobile/i.test(ua)) return 'Mobile'
  return 'Computer'
}

export interface IPCountryInfo {
  ip: string
  country: string
}

export async function getIPCountryInfo(): Promise<IPCountryInfo | null> {
  try {
    const res = await fetch('https://api.country.is/')
    const data = await res.json()

    return {
      ip: data?.ip ?? '',
      country: data?.country ?? '',
    }
  } catch (e) {
    return null
  }
}
