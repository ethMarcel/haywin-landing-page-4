<template>
  <div class="w-full relative mb-[40px] md:mb-[30px]">
    <picture class="absolute left-0 top-0 object-contain w-full h-auto">
      <source srcset="/images/bg-form-haywin.webp" type="image/webp" />
      <img
        src="/images/bg-form-haywin.webp"
        alt="form"
        class="h-full w-full object-contain"
        loading="eager"
      />
    </picture>
    <div class="w-full px-[10%] m-auto mt-[0px] z-[3] relative">
      <Form
        @submit="onSubmit"
        v-slot="{ errors }"
        class="flex flex-col justify-start w-full"
      >
        <div class="title-form">Đăng Ký</div>
        <div class="des-form">Bính Ngọ Cược To, Chỉ Lo Thắng Lớn</div>
        <div
          class="relative aspect-[872/130] md:aspect-[872/123] mb-[3.8vw] w-500:mb-[20px] md:mb-[30px]"
        >
          <img
            class="absolute left-[20px] h-[calc(50%-4px)] w-auto top-[50%] -translate-y-1/2 z-[3]"
            src="/images/icon-u.png"
            alt="user"
            width="103"
            height="101"
            loading="eager"
          />

          <Field
            name="username"
            type="text"
            placeholder="Tên đăng nhập"
            rules="usernameRule"
            :class="[
              errors.username && 'shadow-red-700 border-red-300',
              'border-[2px] flex items-center justify-center text-white w-full pl-[14%] h-full relative outline-none rounded-[12px] md:rounded-[24px] border-[#ffb372] placeholder:text-[3.2vw] placeholder:text-white text-[3.2vw] w-300:placeholder:text-[16px]  w-330:text-[16px] w-500:text-[20px] w-500:placeholder:text-[20px] md:text-[20px] md:placeholder:text-[20px] font-extralight w-500:placeholder:text-white',
            ]"
          />
          <p
            class="absolute left-[4%] text-[2.8vw] bottom-[-4vw] w-500:bottom-[-17px] md:bottom-[-22px] w-500:text-[13px] text-error"
          >
            {{ errors.username }}
          </p>
        </div>

        <div
          class="relative aspect-[872/130] md:aspect-[872/123] mb-[3.8vw] w-500:mb-[20px] md:mb-[30px]"
        >
          <img
            class="absolute left-[20px] h-[calc(50%-4px)] w-auto top-[50%] -translate-y-1/2 z-[3]"
            src="/images/icon-p.png"
            alt="password"
            width="103"
            height="101"
            loading="eager"
          />
          <Field
            name="password"
            :type="showPassword ? 'text' : 'password'"
            rules="passwordRule"
            placeholder="Mật khẩu"
            :class="[
              errors.password && 'shadow-red-700 border-red-300',
              'border-[2px] flex items-center justify-center text-white w-full pr-[12vw] w-500:pr-[60px] pl-[14%] h-full relative outline-none rounded-[12px] md:rounded-[24px] border-[#ffb372] placeholder:text-[3.2vw] placeholder:text-white text-[3.2vw] w-500:text-[20px] w-500:placeholder:text-[20px] md:text-[20px] md:placeholder:text-[20px] font-extralight w-500:placeholder:text-white',
            ]"
          />
          <div
            @click="showPassword = !showPassword"
            class="absolute cursor-pointer right-[3.5vw] w-500:right-[16px] top-1/2 -translate-y-1/2 rounded-[10px] flex items-center justify-center"
          >
            <EyeSlashIcon
              v-if="showPassword"
              class-name="m-auto relative text-[#92877b] w-[6vw] w-500:w-[25px]"
            />
            <EyeIcon
              v-else
              class-name="m-auto relative text-[#92877b]  w-[6vw] w-500:w-[25px]"
            />
          </div>
          <p
            class="absolute left-[4%] pt-1 text-[2.8vw] bottom-[-5vw] w-500:bottom-[-17px] md:bottom-[-22px] w-500:text-[13px] text-error"
          >
            {{ errors.password }}
          </p>
        </div>

        <div
          class="absolute mt-[40px] bottom-[-25px] md:bottom-[-22px] left-1/2 -translate-x-1/2 mb-[-16%] w-500:mb-[-15%] bottom-0 w-[60%] h-auto"
        >
          <button
            class="w-full"
            :disabled="isLoading"
            :class="{ 'opacity-50 pointer-events-none': isLoading }"
          >
            <img
              class="w-full h-auto btn-scale"
              :class="{ '!animation-none': isLoading }"
              src="/images/btn-bg.webp"
              alt="button-form"
              width="400"
              height="100"
              format="webp"
              preload
              loading="eager"
            />
          </button>
        </div>
      </Form>
    </div>
  </div>
</template>

<script setup>
import { Form, Field, configure, defineRule, useForm } from 'vee-validate'
import { useToast } from '#imports'
import { ref, onMounted, onUnmounted } from 'vue'
import {
  getBestTracking,
  appendTrackingToUrl,
} from '~/utils/md5-tracking.client'
import EyeIcon from '~/icons/EyeIcon.vue'
import EyeSlashIcon from '~/icons/EyeSlashIcon.vue'
const config = useRuntimeConfig()
const paramsToCheck = [
  'a',
  'utm_campaign',
  'utm_content',
  'utm_medium',
  'utm_source',
  'utm_term',
]

const { resetForm } = useForm()
const toast = useToast()
const { $fbTrackRegister, $ttTrackRegister } = useNuxtApp()
const { isIOS, isInstalled, canPromptInstall, promptInstall } = useA2HS()
const os = ref('')
const device = ref('')
const browser = ref('')
const isLoading = ref(false)
const showPassword = ref(false)
const visitorId = ref('')
const ip = ref('')
const ipCountry = ref('')

onMounted(async () => {
  const nuxtApp = useNuxtApp()
  visitorId.value = nuxtApp.$visitorId || ''
  os.value = getOS()
  device.value = getDevice()
  browser.value = getBrowser()
  ipCountry.value = await getIPCountryInfo()

  try {
    const res = await fetch('https://api.ipify.org?format=json')
    const data = await res.json()
    ip.value = data.ip
  } catch (err) {
    console.error('error get IP', err)
  }
})

const sessionIdCookie = useCookie('haywin_lp_session_id', {
  maxAge: 60 * 60 * 24 * 30,
  path: '/',
  sameSite: 'lax',
})

const addShortcut = async () => {
  if (!canPromptInstall.value) return false
  try {
    const choice = await promptInstall()
    if (choice?.outcome === 'accepted') {
      return true
    }
  } catch {}
  return false
}

const waitForInstallPrompt = async (maxWaitMs = 3500) => {
  const start = Date.now()
  while (Date.now() - start < maxWaitMs) {
    if (canPromptInstall.value) return true
    await new Promise((r) => setTimeout(r, 120))
  }
  return canPromptInstall.value
}

const isMobile = ref(false)
const isTabletOrMobile = ref(false)
const mobileFieldsRevealed = ref(false)

const detectMobile = () => {
  if (typeof window === 'undefined') return
  const w = window.innerWidth
  isMobile.value = w < 768
  isTabletOrMobile.value = w < 1025
  if (!isTabletOrMobile.value) mobileFieldsRevealed.value = true
}

defineRule('usernameRule', (value) => {
  if (!value || !value.trim()) return 'Tên đăng nhập không được để trống'
  if (value.length < 6) return 'Tên đăng nhập phải có ít nhất 6 ký tự'
  if (value.length > 15) return 'Tên đăng nhập không được vượt quá 15 ký tự'
  if (/\s/.test(value)) return 'Tên đăng nhập không được chứa khoảng trắng'
  if (!/[a-zA-Z]/.test(value))
    return 'Không được toàn số. Phải có ít nhất 1 chữ cái.'
  if (!/^[a-zA-Z0-9]+$/.test(value))
    return 'Tên đăng nhập không được chứa ký tự đặc biệt'
  return true
})

defineRule('passwordRule', (value) => {
  if (!value || !value.trim()) return 'Mật khẩu không được để trống'
  if (value.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự'
  if (value.length > 15) return 'Mật khẩu không được vượt quá 15 ký tự'
  if (/\s/.test(value)) return 'Mật khẩu không được chứa khoảng trắng'
  if (
    /[àáạảãăắằẳẵặâầấẩẫậèéẹẻẽêềếểễệìíịỉĩòóọỏõôồốổỗộơờớởỡợùúụủũưừứửữựỳýỵỷỹđ]/i.test(
      value
    )
  )
    return 'Mật khẩu không được chứa tiếng Việt có dấu'
  return true
})

configure({
  validateOnInput: true,
})

const onSubmit = async (values) => {
  if (isLoading.value) return
  isLoading.value = true
  let data = values

  data['fullname'] = values['username']
  if (os.value) data['os'] = os.value
  if (device.value) data['device'] = device.value
  if (browser.value) data['browser'] = browser.value

  data['app_id'] = 'bc115868'
  if (ip.value) data['ip'] = ip.value
  if (visitorId.value) data['fg'] = visitorId.value
  if (ipCountry.value?.ip) data['ip_country'] = ipCountry.value.ip

  const tracking = getBestTracking()
  const affId = tracking.a || 'HAYWIN'

  paramsToCheck.forEach((param) => {
    const value = tracking[param]
    if (param === 'a') {
      data['aff_id'] = value || 'HAYWIN'
    } else if (value) {
      data[param] = value
    }
  })

  data.requestId = config.public.requestId

  try {
    const res = await fetch('/api/register-and-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    const result = await res.json()

    if (result.code === 200 && result?.status === 'OK') {
      if ($fbTrackRegister) $fbTrackRegister()
      if ($ttTrackRegister) $ttTrackRegister()

      toast.success({
        message: 'Đăng ký và đăng nhập thành công.',
        position: 'center',
      })
      resetForm()

      const sessionId = result?.data?.[0]?.session_id
      if (sessionId) {
        sessionIdCookie.value = sessionId
      }

      if (config.public.shortcut == '1' && !isInstalled.value) {
        if (isIOS.value) {
          toast.info?.({
            message: 'iOS: bấm Share → Add to Home Screen',
            position: 'center',
          })
          await new Promise((r) => setTimeout(r, 2000))
        } else {
          const ok = await waitForInstallPrompt(2500)
          if (ok) await addShortcut()
        }
      }

      const apiMainSite = config.public.mainSite.replace(/\/$/, '')
      const targetPath = config.public.targetPath

      if (sessionId) {
        const redirectBase = result?.data?.[0]?.redirectURL || apiMainSite
        let finalUrl = `${redirectBase}/?sessionid=${encodeURIComponent(sessionId)}&a=${affId}`

        if (targetPath) {
          finalUrl += `&redirectUrl=${encodeURIComponent(targetPath)}`
        }

        window.location.href = appendTrackingToUrl(finalUrl, tracking)
        return
      }

      window.location.href = appendTrackingToUrl(apiMainSite, tracking)
    } else {
      toast.error({ message: result?.message || 'Có lỗi xảy ra!' })
    }
  } catch (e) {
    toast.error({ message: 'Lỗi đăng ký, vui lòng thử lại!' })
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  detectMobile()
  window.addEventListener('resize', detectMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', detectMobile)
})
</script>

<style scoped>
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0px 1000px white inset !important;
  box-shadow: 0 0 0px 1000px white inset !important;
  -webkit-text-fill-color: black !important;
  caret-color: black;
  transition: background-color 9999s ease-in-out 0s;
}
.text-error {
  color: red;
}
.btn-scale {
  position: relative; /* cần để ::after định vị */
  display: inline-block; /* để giữ kích thước nút */
  overflow: hidden;
  animation: btn-scale-anim 1s ease-out infinite;
  filter: drop-shadow(0px 0px 3px #ded466);
  transition: transform 0.3s ease;
}
.title-form {
  position: relative;
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 45px;
  line-height: normal;
  letter-spacing: 0;
  text-transform: uppercase;
  background: linear-gradient(180deg, #cc3e23 12.06%, #641409 80.39%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  text-align: center;
  margin-bottom: 30px;
  margin-top: 25px;
}

.des-form {
  position: relative;
  font-family: Inter;
  font-weight: 600;
  font-style: Semi Bold;
  font-size: 22px;
  leading-trim: NONE;
  line-height: 100%;
  letter-spacing: 0%;
  text-transform: uppercase;
  color: #542009;
  text-align: center;
  margin-bottom: 32px;
  margin-top: 10px;
}

input {
  background: #542009;
}
@media only screen and (max-width: 48em) {
  .swiper-pagination-bullet {
    width: 30px !important;
    border-radius: 10px !important;
    height: 5px !important;
  }
  .swiper-pagination-bullet-active {
    opacity: var(--swiper-pagination-bullet-opacity, 1);
    background: #ff2400 !important;
  }
  .title-form {
    font-size: 26px;
    margin-bottom: 10px;
    margin-top: 16px;
  }
  .des-form {
    font-size: 13px;
    margin-bottom: 20px;
    margin-top: 15px;
    text-wrap-mode: nowrap;
    text-align: center;
  }
}
@keyframes btn-scale-anim {
  0% {
    transform: scale(0.97);
    filter: drop-shadow(0px 0px 3px #ded466) brightness(1);
  }
  35% {
    transform: scale(1.05);
    filter: drop-shadow(0px 0px 7px #ded466) brightness(1.15);
  }
  45% {
    transform: scale(1.05);
    filter: drop-shadow(0px 0px 7px #ded466) brightness(1.15);
  }
  98% {
    transform: scale(0.95);
    filter: drop-shadow(0px 0px 3px #ded466) brightness(1);
  }
  100% {
    transform: scale(0.97);
    filter: drop-shadow(0px 0px 3px #ded466) brightness(1);
  }
}
</style>
