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
    '~/plugins/gtm',
    '~/plugins/facebook-pixel.client',
    '~/plugins/tiktok-pixel.client',
  ],
  modules: [
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    'nuxt-toast',
  ],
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
      pixelFbIds: process.env.NUXT_PIXEL_FB_IDS || '',
      pixelTtIds: process.env.NUXT_PIXEL_TT_IDS || '',
    },
  },
})
