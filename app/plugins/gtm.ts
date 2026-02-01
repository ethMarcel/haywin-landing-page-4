export default defineNuxtPlugin(() => {
  if (process.server) return

  const config = useRuntimeConfig()
  const gtmId = config.public.gtmId

  if (!gtmId) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`
  document.head.appendChild(script)

  const noscript = document.createElement('noscript')
  noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`
  document.body.prepend(noscript)
})
