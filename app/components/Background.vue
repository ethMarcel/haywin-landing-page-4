<template>
  <picture class="absolute left-0 top-0 w-full h-full">
    <source
      srcset="/images/bg-pc-haywin.webp"
      media="(min-width: 768px)"
      type="image/webp"
    />
    <source
      srcset="/images/bg-mb-haywin.webp"
      media="(max-width: 767px)"
      type="image/webp"
    />
    <img
      src="/images/bg-pc-haywin.webp"
      alt="background haywin"
      class="w-full h-full object-cover object-top aspect-auto[2000/4331] md:aspect-auto[2370/1686]"
      loading="eager"
    />
  </picture>
  <!-- <ClientOnly>
    <div class="absolute w-full h-full z-[1] block">
      <video
        v-if="videoSrc"
        ref="videoRef"
        :src="videoSrc"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        class="w-full h-full object-cover object-top xl:object-center"
      ></video>
    </div>
  </ClientOnly> -->
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const srcMb = '/videos/bg-mb.mp4'
const srcPc = '/videos/bg-pc.mp4'

const videoRef = ref<HTMLVideoElement | null>(null)
const videoSrc = ref('')

const setVideoSrc = () => {
  const isMobile = window.innerWidth < 1280
  const newSrc = isMobile ? srcMb : srcPc
  if (videoSrc.value !== newSrc) {
    videoSrc.value = newSrc
    // thử play sau khi đổi source
    setTimeout(() => videoRef.value?.play().catch(() => {}), 50)
  }
}

const onLoaded = () => {
  try {
    videoRef.value?.play().catch(() => {})
  } catch (e) {}
}

onMounted(() => {
  setVideoSrc()
  window.addEventListener('resize', setVideoSrc)
})

onUnmounted(() => {
  window.removeEventListener('resize', setVideoSrc)
})
</script>
