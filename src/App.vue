<template>
  <div
    class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 font-Barlow"
  >
    <Navbar />
    <router-view />
  </div>
  <Footer />
</template>

<script setup>
import Navbar from "@/components/Navbar.vue";
import Footer from "@/components/Footer.vue";
</script>
