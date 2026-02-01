export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)

  const apiUrl = config.apiUrl || config.public.apiUrl

  if (!apiUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Missing API base URL',
    })
  }

  try {
    // 1. Đăng ký user
    const registerResult: any = await $fetch(`${apiUrl}/user/register.aspx`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body,
    })

    // Nếu đăng ký thất bại, return ngay
    if (registerResult.code !== 200 || registerResult.status !== 'OK') {
      return registerResult
    }

    // 2. Đăng ký thành công -> tự động login
    const loginResult = await $fetch(`${apiUrl}/user/login.aspx`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-token': registerResult?.data[0]?.token,
      },
      body: JSON.stringify({
        fullname: body.fullname || body.username,
        username: body.username,
        password: body.password,
        app_id: body.app_id || 'bc115868',
        avatar: body.avatar || '',
        os: body.os || '',
        device: body.device || '',
        browser: body.browser || '',
        aff_id: body.aff_id || 'HAYWIN',
        fg: body.fg || '',
        bunleid: body.bunleid || '',
        version: body.version || '',
        ip_country: body.ip_country || '',
        utm_source: body.utm_source || '',
        utm_campaign: body.utm_campaign || '',
        utm_content: body.utm_content || '',
        utm_medium: body.utm_medium || '',
        utm_term: body.utm_term || '',
        ip: body.ip || '',
      }),
    })

    // Return kết quả login (có session_id)
    return loginResult
  } catch (error: any) {
    console.error('❌ Register and Login error:', error?.message)
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.message || 'Register and login failed',
    })
  }
})
