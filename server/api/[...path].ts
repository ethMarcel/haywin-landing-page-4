export default defineEventHandler(async (event) => {
  // ✅ Lấy config
  const config = useRuntimeConfig()
  console.log('🧠 Runtime config:', config)

  // ⚠️ Lưu ý: trong nuxt.config.ts bạn đặt tên là "apiUrl",
  // nên ở đây phải dùng đúng key "config.apiUrl"
  const api = config.apiUrl || config.public.apiUrl

  if (!api) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Missing API base URL (apiUrl is undefined)',
    })
  }

  // ✅ Lấy params từ URL
  const { path } = event.context.params || {}
  if (!path) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing path parameter',
    })
  }

  // ✅ Gộp URL
  const targetUrl = `${api}/api/${path}`
  const method = getMethod(event)
  const body = method !== 'GET' ? await readBody(event) : undefined

  // ✅ Lọc headers hợp lệ
  const rawHeaders = getHeaders(event)
  const headers: Record<string, string> = {}
  for (const key in rawHeaders) {
    const value = rawHeaders[key]
    if (typeof value === 'string') headers[key] = value
  }

  console.log(`🔁 Proxy: [${method}] ${targetUrl}`)

  try {
    const result = await $fetch(targetUrl, {
      method,
      headers,
      body,
    })

    return result
  } catch (error: any) {
    console.error('❌ Proxy error:', error?.message)
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.message || 'Proxy fetch failed',
    })
  }
})
