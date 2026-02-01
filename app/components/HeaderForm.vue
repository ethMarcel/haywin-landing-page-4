<template>
  <div class="relative flex flex-col justify-center items-center w-full z-[3]">
    <div class="w-full h-fit flex justify-center items-center">
      <picture class="max-w-[100%] w-[40%] sm:w-[300px] md:w-[200px] z-[2]">
        <source
          srcset="/images/logo-pc.webp"
          media="(min-width: 768px)"
          type="image/webp"
        />
        <source
          srcset="/images/logo-mb.webp"
          media="(max-width: 767px)"
          type="image/webp"
        />
        <img
          src="/images/logo-pc.webp"
          alt="logo haywin"
          class="w-full aspect-[769/532] md:aspect-[345/238]"
          loading="eager"
        />
      </picture>
    </div>
    <picture class="w-[95%] md:w-[550px] mt-0 mb-[0px]">
      <source
        srcset="/images/sologan.webp"
        type="image/webp"
      />
      <source
        srcset="/images/sologan.webp"
        type="image/webp"
      />
      <img
        src="/images/sologan.webp"
        alt="title haywin"
        class="w-full"
        loading="eager"
      />
    </picture>
  </div>
</template>
