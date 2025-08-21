<template>
  <section
    ref="heroSection"
    class="min-h-screen relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden"
  >
    <!-- Hero Slider Container -->
    <div class="w-full h-full relative">
      <!-- Slider Content -->
      <div class="relative h-full mt-6">
        <!-- Slide Items -->
        <div
          v-for="(slide, index) in slides"
          :key="index"
          :class="[
            'slide-item absolute inset-0 transition-all duration-1000 ease-in-out',
            index === currentSlide
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-full',
          ]"
        >
          <div class="h-full flex items-center">
            <div class="container mx-auto px-4 lg:px-8 xl:px-16 lg:pt-16">
              <div
                class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto"
              >
                <!-- Left Content Column -->
                <div
                  class="relative z-10 space-y-4 text-center lg:text-left py-8 lg:py-0"
                >
                  <!-- Floating Badge -->
                  <div
                    class="hero-content inline-flex items-center px-4 py-2 bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 rounded-full"
                  >
                    <div
                      class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"
                    ></div>
                    <span class="text-sm font-medium text-gray-300">{{
                      slide.badge
                    }}</span>
                  </div>

                  <!-- Main Heading -->
                  <h1
                    class="hero-content text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight mb-2"
                  >
                    <span class="block text-green-400 mb-1">{{
                      slide.title
                    }}</span>
                    <span class="block text-white">{{ slide.subtitle }}</span>
                  </h1>

                  <!-- Description -->
                  <p
                    class="hero-content text-base md:text-lg lg:text-lg text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-2"
                  >
                    {{ slide.description }}
                  </p>

                  <!-- Course Info (for course slides) -->
                  <div v-if="slide.type === 'course'" class="space-y-4">
                    <div
                      class="flex flex-wrap gap-3 justify-center lg:justify-start"
                    >
                      <div
                        class="bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-700/50"
                      >
                        <span class="text-green-400 font-semibold">{{
                          slide.course.formattedPrice
                        }}</span>
                      </div>
                      <div
                        class="bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-700/50"
                      >
                        <span class="text-yellow-400"
                          >⭐ {{ slide.course.rating }}</span
                        >
                      </div>
                      <div
                        class="bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-700/50"
                      >
                        <span class="text-blue-400">{{
                          slide.course.level
                        }}</span>
                      </div>
                    </div>

                    <div class="text-gray-300">
                      <span
                        class="flex items-center justify-center lg:justify-start gap-2"
                      >
                        <i class="pi pi-users text-green-400"></i>
                        {{ slide.course.enrolledStudents }}+ students enrolled
                      </span>
                    </div>
                  </div>

                  <!-- CTA Buttons -->
                  <div
                    class="hero-content flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2"
                  >
                    <router-link :to="slide.primaryCTA.link" class="group">
                      <button
                        class="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold inline-flex items-center justify-center gap-3 hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/25"
                      >
                        <i :class="slide.primaryCTA.icon"></i>
                        {{ slide.primaryCTA.text }}
                      </button>
                    </router-link>

                    <router-link :to="slide.secondaryCTA.link" class="group">
                      <button
                        class="w-full sm:w-auto px-8 py-4 rounded-xl border-2 border-gray-600 hover:border-green-500 bg-gray-800/60 backdrop-blur-sm text-white font-semibold inline-flex items-center justify-center gap-3 hover:bg-gray-700/60 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl"
                      >
                        <i :class="slide.secondaryCTA.icon"></i>
                        {{ slide.secondaryCTA.text }}
                      </button>
                    </router-link>
                  </div>

                  <!-- Stats Section (only for main slide) -->
                  <div
                    v-if="slide.type === 'main'"
                    class="hero-content relative pt-6"
                  >
                    <div
                      class="grid grid-cols-3 gap-2 md:gap-6 p-4 rounded-2xl bg-gray-800/40 backdrop-blur-sm border border-gray-700/50"
                    >
                      <!-- Students -->
                      <div class="text-center space-y-2">
                        <div
                          class="text-2xl md:text-3xl font-bold text-green-400"
                        >
                          1500+
                        </div>
                        <div
                          class="text-gray-400 text-xs md:text-sm font-medium"
                        >
                          Successful Students
                        </div>
                      </div>

                      <!-- Courses -->
                      <div class="text-center space-y-2">
                        <div
                          class="text-2xl md:text-3xl font-bold text-green-400"
                        >
                          25+
                        </div>
                        <div
                          class="text-gray-400 text-xs md:text-sm font-medium"
                        >
                          Professional Courses
                        </div>
                      </div>

                      <!-- Success Rate -->
                      <div class="text-center space-y-2">
                        <div
                          class="text-2xl md:text-3xl font-bold text-green-400"
                        >
                          97%
                        </div>
                        <div
                          class="text-gray-400 text-xs md:text-sm font-medium"
                        >
                          Placement Rate
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Right Image Column -->
                <div class="relative order-first lg:order-last">
                  <div
                    class="hero-image relative z-10 rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl"
                  >
                    <!-- Make the image clickable for courses -->
                    <router-link 
                      v-if="slide.type === 'course'" 
                      :to="slide.course.link"
                      class="block cursor-pointer transition-transform duration-300 hover:scale-105"
                    >
                      <img
                        :src="slide.image"
                        :alt="slide.imageAlt"
                        class="w-full h-64 md:h-80 lg:h-96 xl:h-[500px] object-cover"
                        loading="lazy"
                      />
                      <!-- Course overlay for course slides -->
                      <div
                        class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      >
                        <div class="absolute bottom-6 left-6 right-6">
                          <h3
                            class="text-lg md:text-xl font-bold text-white mb-2"
                          >
                            {{ slide.course.title }}
                          </h3>
                          <p class="text-gray-300 text-sm">
                            {{ slide.course.category }}
                          </p>
                          <div class="mt-2 inline-flex items-center bg-green-500/80 text-white px-3 py-1 rounded-full text-sm">
                            <i class="pi pi-arrow-right mr-1"></i> View Course Details
                          </div>
                        </div>
                      </div>
                    </router-link>
                    
                    <!-- Regular image for non-course slides -->
                    <img
                      v-else
                      :src="slide.image"
                      :alt="slide.imageAlt"
                      class="w-full h-64 md:h-80 lg:h-96 xl:h-[500px] object-cover"
                      loading="lazy"
                    />

                    <!-- Decorative elements -->
                    <div
                      class="absolute -top-4 -right-4 w-24 h-24 bg-green-400/20 rounded-full blur-xl"
                    ></div>
                    <div
                      class="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"
                    ></div>
                  </div>
                </div>
              </div>
              <div class="flex items-center justify-center space-x-4 mt-4">
                <button
                @click="previousSlide"
                class="w-8 h-8 bg-green-500/90 hover:bg-green-600/90 rounded-full flex items-center justify-center text-white text-2xl font-bold transition-all duration-300 hover:scale-110 z-50 border-2 border-white shadow-2xl"
                style="z-index: 50"
              >
                <i class="pi pi-chevron-left"></i>
              </button>

              <button
                @click="nextSlide"
                class="w-8 h-8 bg-green-500/90 hover:bg-green-600/90 rounded-full flex items-center justify-center text-white text-2xl font-bold transition-all duration-300 hover:scale-110 z-50 border-2 border-white shadow-2xl"
                style="z-index: 50"
              >
                <i class="pi pi-chevron-right"></i>
              </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Slider Navigation -->
        <div
          class="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20"
        >
          <!-- Slider Navigation & Arrows at Bottom -->
          <div
            class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-40 w-full pointer-events-none"
          >
            <div class="flex space-x-3 mb-3 justify-center pointer-events-auto">
              <button
                v-for="(slide, index) in slides"
                :key="index"
                @click="goToSlide(index)"
                :class="[
                  'transition-all duration-300 rounded-full border-2 border-white shadow-lg',
                  index === currentSlide
                    ? 'bg-green-400 w-8 h-4 opacity-100'
                    : 'bg-gray-500/80 hover:bg-green-400 w-4 h-4 opacity-80',
                ]"
                style="z-index: 40"
              ></button>
            </div>
            <div class="flex space-x-6 justify-center mt-2 pointer-events-auto">
              <button
                @click="previousSlide"
                class="w-12 h-12 bg-green-500/90 hover:bg-green-600/90 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all duration-300 hover:scale-110 z-50 border-2 border-white shadow-2xl"
                style="z-index: 50"
              >
                <i class="pi pi-chevron-left"></i>
              </button>
              <button
                @click="nextSlide"
                class="w-12 h-12 bg-green-500/90 hover:bg-green-600/90 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all duration-300 hover:scale-110 z-50 border-2 border-white shadow-2xl"
                style="z-index: 50"
              >
                <i class="pi pi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Navigation Arrows -->
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { courses } from "@/data/courses";

const currentSlide = ref(0);
let autoSlideInterval = null;

// Get top selling courses (those with highest enrolled students)
const topCourses = courses
  .filter((course) => course.enrolledStudents > 0)
  .sort((a, b) => b.enrolledStudents - a.enrolledStudents)
  .slice(0, 3);

// Create slides data
const slides = ref([
  // Main hero slide
  {
    type: "main",
    badge: "#1 IT Training Institute in Nepal",
    title: "Empower Your Future",
    subtitle: "with IT Training",
    description:
      "Transform your career with cutting-edge IT training designed to equip you with skills that matter.",
    image: "/images/hero.webp",
    imageAlt: "Creative workspace showcasing IT training sessions",
    primaryCTA: {
      text: "Explore Courses",
      link: "/courses",
      icon: "pi pi-book",
    },
    secondaryCTA: {
      text: "Get Started",
      link: "/contact-us",
      icon: "pi pi-send",
    },
  },
  // Top selling courses slides
  ...topCourses.map((course) => ({
    type: "course",
    badge: "🔥 Top Selling Course",
    title: "Master",
    subtitle: course.title,
    description: course.description,
    image: course.image,
    imageAlt: `${course.title} course preview`,
    course: course,
    primaryCTA: {
      text: "Enroll Now",
      link: course.link,
      icon: "pi pi-shopping-cart",
    },
    secondaryCTA: {
      text: "Learn More",
      link: course.link,
      icon: "pi pi-info-circle",
    },
  })),
]);

// Slider functions
const goToSlide = (index) => {
  currentSlide.value = index;
};

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length;
};

const previousSlide = () => {
  currentSlide.value =
    currentSlide.value === 0 ? slides.value.length - 1 : currentSlide.value - 1;
};

// Auto-slide functionality
const startAutoSlide = () => {
  autoSlideInterval = setInterval(() => {
    nextSlide();
  }, 5000); // Change slide every 5 seconds
};

const stopAutoSlide = () => {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
    autoSlideInterval = null;
  }
};

onMounted(() => {
  startAutoSlide();
});

onUnmounted(() => {
  stopAutoSlide();
});

// Pause auto-slide on hover
const heroSection = ref(null);

onMounted(() => {
  if (heroSection.value) {
    heroSection.value.addEventListener("mouseenter", stopAutoSlide);
    heroSection.value.addEventListener("mouseleave", startAutoSlide);
  }
});
</script>

<style scoped>
.slide-item {
  min-height: 100vh;
}

.hero-content {
  animation: fadeInUp 0.8s ease-out;
}

.hero-image {
  animation: fadeInScale 1s ease-out;
}

/* Add hover effects for clickable course images */
.hero-image a {
  position: relative;
  display: block;
  overflow: hidden;
}

.hero-image a:hover img {
  transform: scale(1.05);
  transition: transform 0.5s ease;
}

.hero-image a:hover .bg-green-500\/80 {
  background-color: rgba(34, 197, 94, 0.9); /* Brighter green on hover */
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.hero-image a .bg-green-500\/80 {
  transition: all 0.3s ease;
}

.hero-image a img {
  transition: transform 0.5s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Smooth transitions for slide changes */
.slide-item {
  transition: opacity 1s ease-in-out, transform 1s ease-in-out;
}

/* Custom scrollbar for mobile */
@media (max-width: 768px) {
  .slide-item {
    min-height: auto;
    padding: 1rem 0;
  }
}

/* Gradient overlay for better text readability */
.slide-item::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(17, 24, 39, 0.8) 0%,
    rgba(17, 24, 39, 0.4) 50%,
    rgba(17, 24, 39, 0.8) 100%
  );
  z-index: 1;
  pointer-events: none;
}

/* Ensure content is above the overlay */
.slide-item > div {
  position: relative;
  z-index: 2;
}
</style>
