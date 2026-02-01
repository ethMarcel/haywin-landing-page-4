const TRACKING_PARAMS = [
  'a',
  'md5',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]
const LS_KEY = 'say88_lp_tracking'
const CK_KEY = 'say88_lp_tracking'

export const isValidMd5 = (v: string) =>
  /^[a-f0-9]{32}$/i.test((v || '').trim())

export const getTrackingFromUrl = () => {
  const sp = new URLSearchParams(window.location.search)
  const data: Record<string, string> = {}

  TRACKING_PARAMS.forEach((key) => {
    const val = sp.get(key)?.trim()
    if (val) {
      if ((key === 'a' || key === 'md5') && !isValidMd5(val)) return
      data[key] = val
    }
  })
  return data
}

export const getBestTracking = () => {
  const url = getTrackingFromUrl()
  if (Object.keys(url).length > 0) return url
  try {
    const ls = localStorage.getItem(LS_KEY)
    return ls ? JSON.parse(ls) : {}
  } catch {
    return {}
  }
}

export const persistTracking = (data: Record<string, string>) => {
  if (!data || Object.keys(data).length === 0) return
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(data))
    const maxAge = 60 * 60 * 24 * 30
    document.cookie = `${CK_KEY}=${encodeURIComponent(JSON.stringify(data))}; Max-Age=${maxAge}; Path=/; SameSite=Lax`
  } catch {}
}

export const ensureCurrentUrlHasMd5 = (md5: string) => {
  if (!isValidMd5(md5)) return
  try {
    const u = new URL(window.location.href)
    if (!u.searchParams.get('md5') && !u.searchParams.get('a')) {
      u.searchParams.set('a', md5)
      history.replaceState(null, '', u.toString())
    }
  } catch {}
}

export const appendTrackingToUrl = (
  urlStr: string,
  tracking: Record<string, string>
) => {
  if (!tracking || Object.keys(tracking).length === 0) return urlStr
  try {
    const u = new URL(urlStr)
    Object.entries(tracking).forEach(([key, val]) => {
      if (!u.searchParams.has(key)) u.searchParams.set(key, val)
    })
    return u.toString()
  } catch {
    const join = urlStr.includes('?') ? '&' : '?'
    const query = new URLSearchParams(tracking).toString()
    return `${urlStr}${join}${query}`
  }
}
