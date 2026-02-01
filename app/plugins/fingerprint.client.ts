import { defineNuxtPlugin } from '#app'
import FingerprintJS from '@fingerprintjs/fingerprintjs'

export default defineNuxtPlugin(async (nuxtApp) => {
  // Chỉ chạy trên client
  const fp = await FingerprintJS.load()
  const result = await fp.get()

  // Gán visitorId vào nuxtApp để dùng toàn cục
  nuxtApp.provide('visitorId', result.visitorId)
})
