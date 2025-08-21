<template>
  <main>
    <PageHeader
      title="Our Gallery"
      description="Experience the vibrant culture and innovative spirit at SERA Digital Hub through our visual journey. Discover our workspace, team events, and success stories."
    />

    <!-- Featured Section -->
    <section class="py-16 bg-transparent font-Barlow">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div class="animate-fadeIn">
            <h2 class="text-3xl font-bold mb-6">
              Glimpses of SERA Digital Hub
            </h2>
            <p class="text-gray-600 mb-4">
              At <span class="sera-digital">SERA Digital Hub</span>, every
              moment tells a story of innovation, collaboration, and growth. Our
              workspace is more than just an office—it's a hub of creativity
              where ideas come to life and dreams turn into reality.
            </p>
            <div class="space-y-6 text-gray-600">
              <div class="flex items-start space-x-3">
                <i class="pi pi-users text-green-600 mt-1"></i>
                <p>
                  Experience our collaborative culture where team members from
                  diverse backgrounds work together to create exceptional
                  solutions.
                </p>
              </div>
              <div class="flex items-start space-x-3">
                <i class="pi pi-globe text-green-600 mt-1"></i>
                <p>
                  Witness our modern workspace equipped with cutting-edge
                  technology and designed for maximum productivity.
                </p>
              </div>
              <div class="flex items-start space-x-3">
                <i class="pi pi-star text-green-600 mt-1"></i>
                <p>
                  Share in our celebrations of milestones, achievements, and
                  team successes that make SERA unique.
                </p>
              </div>
            </div>
          </div>
          <div class="relative animate-slideInRight">
            <img
              src="/images/sera.webp"
              alt="SERA Digital Hub Workspace"
              class="rounded-lg shadow-xl hover:scale-105 transition-transform duration-300"
            />
            <div
              class="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg"
            >
              <p class="text-sm font-semibold text-green-600 sera-digital">
                Sera Digital Hub
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Categories -->
    <section class="py-12 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fadeIn">
          <div
            class="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
          >
            <i class="pi pi-users text-4xl text-green-600 mb-4"></i>
            <h3 class="text-xl font-bold mb-2">Team Events</h3>
            <p class="text-gray-600">
              Capturing moments of collaboration, celebration, and team building
              activities.
            </p>
          </div>
          <div
            class="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
          >
            <i class="pi pi-desktop text-4xl text-green-600 mb-4"></i>
            <h3 class="text-xl font-bold mb-2">Workspace</h3>
            <p class="text-gray-600">
              Our modern office environment designed for creativity and
              productivity.
            </p>
          </div>
          <div
            class="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
          >
            <i class="pi pi-star text-4xl text-green-600 mb-4"></i>
            <h3 class="text-xl font-bold mb-2">Achievements</h3>
            <p class="text-gray-600">
              Celebrating our milestones and success stories together as a team.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Gallery Grid -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-8 text-center">Photo Gallery</h2>
        <p class="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Explore our collection of moments that showcase the spirit of SERA
          Digital Hub. From team collaborations to celebration of achievements,
          each image tells a story of growth and innovation.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(image, index) in galleryImages"
            :key="index"
            class="group overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl animate-fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="relative aspect-w-16 aspect-h-12 overflow-hidden">
              <img
                :src="image.src"
                :alt="image.alt"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                class="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
              >
                <p
                  class="text-white text-center px-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                >
                  Click to view full image
                </p>
              </div>
            </div>
            <div class="p-6 bg-white">
              <h3 class="text-xl font-semibold mb-2">{{ image.title }}</h3>
              <p class="text-gray-600">{{ image.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Join Us Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-6">Be Part of Our Story</h2>
        <p class="text-gray-600 mb-8 max-w-2xl mx-auto">
          Want to be part of these amazing moments? Join our team and help us
          create more memorable experiences while building innovative solutions.
        </p>
        <router-link to="/careers">
          <Button
            label="Get Started"
            icon="pi pi-arrow-right"
            class="p-button-lg custom-get-started text-white py-3 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l hover:from-[#3fa3e1] hover:to-[#4fba32] focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
          />
        </router-link>
      </div>
    </section>

    <CtaSection />
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
import CtaSection from "@/components/cta/cta.vue";
import galleryImages from "@/data/gallery.js";
</script>

<style scoped>
main {
  font-family: "Barlow", serif;
}

.sera-digital {
  font-weight: 600;
  color: #059669;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.6s ease-out forwards;
}

.animate-slideInRight {
  animation: slideInRight 0.6s ease-out forwards;
}
</style>
