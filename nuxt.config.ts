// https://nuxt.com/docs/api/configuration/nuxt-config

// Parse Facebook Domain Verification codes for meta tags
const fbdVerifyCodes = (process.env.NUXT_FBD_VERIFY || '').split(',').filter(Boolean)
const fbdVerifyMeta = fbdVerifyCodes.map((code, index) => ({
  name: 'facebook-domain-verification',
  content: code.trim(),
  key: `fb-domain-verify-${index}`,
}))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  robots: {
    mergeWithRobotsTxtPath: 'assets/robots.txt',
  },
  image: {
    format: ['webp', 'avif'],
  },
  site: {
    url: process.env.NUXT_PUBLIC_URI || 'http://localhost:3000',
  },
  sitemap: {
    sitemaps: {
      pages: {
        includeAppSources: true,
        defaults: { priority: 1 },
      },
    },
  },
  app: {
    head: {
      meta: [...fbdVerifyMeta],
    },
  },
  plugins: [
    '~/plugins/md5-capture.client',
    '~/plugins/a2hs.client',
    '~/plugins/auto-redirect.client',
    '~/plugins/gtm',
    '~/plugins/facebook-pixel.client',
    '~/plugins/tiktok-pixel.client',
  ],
  modules: [
    '@vite-pwa/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    'nuxt-toast',
  ],
  pwa: {
    registerType: 'autoUpdate',
    includeAssets: ['favicon.ico', 'robots.txt', 'pwa/*.png', 'pwa/*.ico'],
    manifest: {
      id: '/',
      name: 'HAYWin',
      short_name: 'HAYWin',
      description: 'HAYWin',
      lang: 'vi',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#000000',
      theme_color: '#000000',
      icons: [
        { src: '/pwa/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa/icon-512.png', sizes: '512x512', type: 'image/png' },
        {
          src: '/pwa/maskable-192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any maskable',
        },
        {
          src: '/pwa/maskable-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable',
        },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
      navigateFallback: null,
    },
    devOptions: {
      enabled: true,
      type: 'module',
    },
  },
  eslint: {
    checker: {
      configType: 'eslintrc',
    },
    config: {
      stylistic: true,
    },
  },
  runtimeConfig: {
    apiUrl: process.env.NUXT_API_URI,
    public: {
      baseUri: process.env.NUXT_PUBLIC_URI,
      apiUrl: process.env.NUXT_API_URI,
      recaptchaSiteKey: process.env.NUXT_RECAPTCHA_SITE_KEY,
      gtmId: process.env.NUXT_PUBLIC_GTM_ID,
      requestId: process.env.NUXT_REQUEST_ID,
      redirectURL: process.env.NUXT_RDR_URI,
      mainSite: process.env.NUXT_MAINSITE,
      fbPixelIds: process.env.NUXT_PIXEL_FB_IDS || '',
      ttPixelIds: process.env.NUXT_PIXEL_TT_IDS || '',
      shortcut: process.env.NUXT_SHORTCUT,
      shortcutRedirect: process.env.NUXT_SHORTCUT_REDIRECT,
      targetPath: process.env.NUXT_TARGET_PATH,
    },
  },
})
