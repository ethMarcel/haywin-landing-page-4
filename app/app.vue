<template>
  <NuxtPwaManifest />
  <div class="relative w-[100vw] overflow-hidden">
    <div
      class="w-full flex-col min-h-dvh md:pb-[30px] md:min-h-[100vh] justify-between flex md:justify-start 3xl:justify-center items-center"
    >
      <Background />
      <div class="w-full pt-[10px] z-[3]">
        <HeaderForm />
        <div class="w-full flex flex-col justify-center items-center mt-[-10px]">
          <div class="w-full flex justify-evenly">
            <picture class="w-[400px] hidden md:block z-[1] mt-[0px] ">
              <source srcset="/images/banner-left-1.webp" type="image/webp" />
              <img
                src="/images/banner-left-1.webp"
                alt="small banner haywin"
                class="w-full h-full"
                loading="eager"
              />
            </picture>
            <!-- <LeftBanner /> -->
            <div
              class="max-w-[90%] w-[500px] md:w-[580px] flex flex-col items-center"
            >
              <FormRes />
            </div>
            <!-- <RightBanner /> -->
             <picture class="w-[400px] hidden md:block z-[1] mt-[0px]">
              <source srcset="/images/banner-left-haywin.webp" type="image/webp" />
              <img
                src="/images/banner-left-haywin.webp"
                alt="small banner haywin"
                class="w-full h-full "
                loading="eager"
              />
            </picture>
          </div>
          <!-- Block 1111 - Truy cập trang chính hãng -->
              <div class="block-1111">
                <a :href="url1111" class="enter-1111" target="_blank">
                  <img
                    src="/images/btn-1111.webp"
                    class="img-1111"
                    alt="Truy cập ngay"
                  />
                </a>
                <a :href="mainsiteWithParams" class="enter-1111" target="_blank">
                  <img
                    src="/images/btn-mainsite.webp"
                    class="img-1111"
                    alt="Truy cập ngay"
                  />
                </a>
              </div>
          <div class="slide-mobil md:hidden w-full mt-[10px]">
            <Swiper
              :modules="[Autoplay, Pagination]"
              :slides-per-view="1"
              :loop="true"
              :autoplay="{ delay: 3000, disableOnInteraction: false }"
              :space-between="10"
              :pagination="{ clickable: true }"
              class="w-full"
            >
              <SwiperSlide>
                <picture class="w-full flex justify-center">
                  <source srcset="/images/banner-mb-1.webp" type="image/webp" />
                  <img
                    src="/images/banner-mb-1.webp"
                    alt="banner haywin"
                    class="w-[80%] h-auto"
                    loading="lazy"
                  />
                </picture>
              </SwiperSlide>
              <SwiperSlide>
                <picture class="w-full flex justify-center">
                  <source srcset="/images/banner-mb-2.webp" type="image/webp" />
                  <img
                    src="/images/banner-mb-2.webp"
                    alt="banner haywin"
                    class="w-[80%] h-auto"
                    loading="lazy"
                  />
                </picture>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const config = useRuntimeConfig()
const mainsite = config.public.mainSite || ''

// URL 1111 based on device type - must use ref + onMounted for SSR compatibility
const url1111 = ref('https://one.one.one.one/')

// Mainsite with current URL query parameters
const mainsiteWithParams = ref(mainsite)

onMounted(() => {
  const ua = navigator.userAgent || ''

  if (/android/i.test(ua)) {
    url1111.value = 'https://play.google.com/store/apps/details?id=com.cloudflare.onedotonedotonedotone'
  } else if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    url1111.value = 'https://apps.apple.com/us/app/1-1-1-1-faster-internet/id1423538627'
  }

  // Append current URL query parameters to mainsite
  const queryString = window.location.search
  if (queryString) {
    mainsiteWithParams.value = mainsite + queryString
  }
})
import HeaderForm from './components/HeaderForm.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

useHead({
  title: 'HAYWIN - Cổng Game HAY WIN Chơi Casino, Nổ Hũ Đổi Tiền Thật',
  meta: [
    {
      name: 'description',
      content:
        'HAYWIN mang tới vô vàn trò chơi cá cược đổi thưởng hấp dẫn như: Nổ hũ, Bầu cua, Bắn cá, Tài xỉu,... HAY WIN cam kết các trò chơi đều công bằng, chất lượng.',
    },
    // {
    //   name: 'facebook-domain-verification',
    //   content: 'esakqkdq0pgcezwd4pgmmm0m4a8t8o',
    // },
  ],
  link: [
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: '',
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: '/favicon-16x16.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicon-32x32.png',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/bg-form.webp',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-pc.webp',
      media: '(min-width: 1023px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-mb.webp',
      media: '(max-width: 768px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/bg-pc.webp',
      media: '(min-width:640px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/bg-mb.webp',
      media: '(max-width:768px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/logo-pc.webp',
      media: '(min-width:767px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/logo-mb.webp',
      media: '(max-width:767px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-1-pc.webp',
      media: '(min-width:768px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-1-mb.webp',
      media: '(max-width:767px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/shadowformmb.webp',
      media: '(max-width:767px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/shadowformpc.webp',
      media: '(min-width:768px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/button.webp',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-left.webp',
      media: '(min-width:1024px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-right.webp',
      media: '(min-width:1024px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/banner-mb.webp',
      media: '(max-width:767px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/title-pc.webp',
      media: '(min-width:768px)',
    },
    {
      rel: 'preload',
      as: 'image',
      href: '/images/title-mb.webp',
      media: '(max-width:767px)',
    },
  ],
})

useSeoMeta({
  title: 'HAYWIN - Cổng Game HAY WIN Chơi Casino, Nổ Hũ Đổi Tiền Thật',
  ogTitle: 'HAYWIN - Cổng Game HAY WIN Chơi Casino, Nổ Hũ Đổi Tiền Thật',
  description:
    'HAYWIN mang tới vô vàn trò chơi cá cược đổi thưởng hấp dẫn như: Nổ hũ, Bầu cua, Bắn cá, Tài xỉu,... HAY WIN cam kết các trò chơi đều công bằng, chất lượng.',
  ogDescription:
    'HAYWIN mang tới vô vàn trò chơi cá cược đổi thưởng hấp dẫn như: Nổ hũ, Bầu cua, Bắn cá, Tài xỉu,... HAY WIN cam kết các trò chơi đều công bằng, chất lượng.',
})
</script>


<style>
.slide-mobil .swiper-pagination {
  left: auto;
  right: 16%;
  width: auto;
  bottom: 0px;
}
.block-1111 {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 5px;
  width: 680px;
  max-width: 100%;
  margin: auto;
  margin-top: 50px;
}

@media (max-width: 760px) {
  .block-1111 {
    margin-top: 30px;
    margin-left: 0;
    padding: 16px;
  }
}
</style>
