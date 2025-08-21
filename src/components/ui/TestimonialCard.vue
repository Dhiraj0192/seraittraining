<template>
  <div class="p-10 rounded-3xl border border-gray-200 shadow-lg shadow-gray-200/20 max-w-xs w-full bg-white h-64 flex flex-col justify-between hover:shadow-[#3fa3e1]/10 hover:border-[#4fba32]/30 transition-all duration-300">
    <div class="text-gray-700">{{ text }}</div>
    <div class="flex items-center gap-2 mt-5">
      <img
        :src="image"
        :alt="name"
        class="h-10 w-10 rounded-full object-cover border-2 border-[#4fba32]/20"
        width="40"
        height="40"
      />
      <div class="flex flex-col">
        <div class="font-medium tracking-tight leading-5 text-[#3fa3e1]">{{ name }}</div>
        <div class="leading-5 text-gray-500 tracking-tight text-sm">{{ role }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, required: true },
  image: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, required: true },
});
</script> 