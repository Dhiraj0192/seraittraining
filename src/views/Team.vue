<template>
  <main>
    <PageHeader
      title="Meet the Experts"
      description="Our team is made up of passionate, skilled professionals dedicated to providing cutting-edge IT solutions for businesses in Nepal and beyond. With expertise in software development, cybersecurity, and blockchain, we are here to help you succeed in the digital world."
    />

    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center"
        >
          <div
            v-for="member in teamMembers"
            :key="member.name"
            class="relative overflow-hidden rounded-xl shadow-xl transition-transform duration-300 hover:scale-105 bg-white"
          >
            <div class="photo-background aspect-square">
              <img
                :src="member.image"
                :alt="`Meet ${member.name}, ${member.role} at the best IT agency in Nepal, specializing in IT solutions and development`"
              />
            </div>
            <div class="p-6 text-center">
              <a
                :href="member.profileLink"
                class="block text-2xl font-semibold text-gray-800 hover:text-primary transition-colors"
              >
                {{ member.name }}
              </a>
              <p class="text-sm text-gray-600 uppercase tracking-wider mt-2">
                {{ member.role }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
import { teamMembers } from "@/data/team.js";
</script>

<style scoped>
/* Photo background with gradient and lighter white overlay */
.photo-background {
  position: relative;
  overflow: hidden;
  border-radius: 1rem; /* Matches your rounded-xl class */
}

.photo-background::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.2); /* Lighter white overlay */
  z-index: 1; /* Sits above the gradient */
  pointer-events: none; /* Ensures it doesn't interfere with interactions */
}

.photo-background img {
  position: relative;
  z-index: 2; /* Image is above the gradient and white overlay */
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease-in-out;
}

.photo-background:hover img {
  transform: scale(1.1); /* Add hover zoom effect */
}
</style>
