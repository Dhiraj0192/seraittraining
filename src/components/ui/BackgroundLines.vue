<template>
  <div class="relative w-full h-[20rem] md:h-screen bg-white dark:bg-black overflow-hidden" :class="customClass">
    <!-- Animated SVG festive lines background -->
    <svg
      class="absolute inset-0 w-full h-full z-0 pointer-events-none"
      viewBox="0 0 1440 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0,80 C480,160 960,0 1440,80"
        stroke="#4fba32"
        stroke-width="2"
        fill="none"
        stroke-dasharray="30 18"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="0;48"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M0,160 C480,240 960,80 1440,160"
        stroke="#3fa3e1"
        stroke-width="2"
        fill="none"
        stroke-dasharray="30 18"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="0;48"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M0,240 C480,320 960,160 1440,240"
        stroke="#fff"
        stroke-width="2"
        fill="none"
        stroke-dasharray="30 18"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="0;48"
          dur="3.5s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
    <div class="relative z-10 flex items-center justify-center w-full flex-col px-4 h-full">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  customClass: {
    type: String,
    default: ''
  }
});
</script> 