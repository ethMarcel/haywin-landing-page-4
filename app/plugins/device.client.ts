import { detectDeviceFromUA, detectDeviceClient } from '@/utils/device'

export default defineNuxtPlugin(() => {
  let device: 'Android' | 'iOS' | 'Desktop' = 'Desktop'

  if (process.server) {
    const headers = useRequestHeaders(['user-agent'])
    device = detectDeviceFromUA(headers['user-agent'])
  }

  if (process.client) {
    device = detectDeviceClient()
  }

  return {
    provide: {
      device,
    },
  }
})
