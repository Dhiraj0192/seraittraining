<template>
  <div class="space-y-6">
    <div
      v-for="item in contactInfo"
      :key="item.title"
      class="flex items-start gap-4"
    >
      <div class="p-3 bg-green-50 rounded-lg">
        <i :class="item.icon + ' text-xl text-green-600'"></i>
      </div>
      <div>
        <h3 class="font-semibold text-lg mb-1">{{ item.title }}</h3>
        <p class="text-gray-600">{{ item.content }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const contactInfo = [
  {
    icon: "pi pi-map-marker",
    title: "Visit Us",
    content: "Shorakhutte Chowk, Kathmandu 44600, Nepal",
  },
  {
    icon: "pi pi-envelope",
    title: "Email Us",
    content: "training@sera.com.np",
  },
  {
    icon: "pi pi-phone",
    title: "Call Us",
    content: "+977 9802265464",
  },
  {
    icon: "pi pi-clock",
    title: "Opening Hours",
    content: "Sunday - Friday: 7:00 AM - 6:00 PM",
  },
];
</script>

<style scoped>
main {
  font-family: "Barlow", serif;
}
</style>
