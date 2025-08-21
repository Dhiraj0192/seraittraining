<template>
  <main class="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-r from-green-600 to-blue-600 text-white px-32 py-20">
      <div class="absolute inset-0 bg-black/20"></div>
      <div class="container mx-auto px-4 relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <!-- Breadcrumb -->
            <div class="flex items-center gap-2 mb-6 text-white/80">
              <router-link to="/courses" class="hover:text-white transition-colors">
                <i class="pi pi-arrow-left mr-2"></i>Back to Courses
              </router-link>
            </div>
            
            <!-- Course Badge -->
            <div class="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <i :class="course.icon" class="mr-2"></i>
              <span class="font-medium">{{ course.category }}</span>
            </div>
            
            <!-- Course Title -->
            <h1 class="text-4xl lg:text-5xl font-bold mb-6 leading-tight">{{ course.title }}</h1>
            
            <!-- Course Description -->
            <p class="text-xl text-white/90 mb-8 leading-relaxed">{{ course.description }}</p>
            
            <!-- Course Stats -->
            <div class="flex flex-wrap gap-8 mb-8">
              <div class="flex items-center">
                <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <i class="pi pi-clock text-xl"></i>
                </div>
                <div>
                  <div class="text-sm text-white/70">Duration</div>
                  <div class="font-semibold">{{ course.duration }} weeks</div>
                </div>
              </div>
              <div class="flex items-center">
                <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <i class="pi pi-users text-xl"></i>
                </div>
                <div>
                  <div class="text-sm text-white/70">Students</div>
                  <div class="font-semibold">{{ course.enrolledStudents }}+ enrolled</div>
                </div>
              </div>
              <div class="flex items-center">
                <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <i class="pi pi-star text-xl"></i>
                </div>
                <div>
                  <div class="text-sm text-white/70">Rating</div>
                  <div class="font-semibold">{{ course.rating }}/5</div>
                </div>
              </div>
            </div>
            
            <!-- Price, Enroll Now, and Take Exam CTA (side by side) -->
            <div class="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div class="text-center sm:text-left">
                <div class="text-sm text-white/70 mb-1">Course Price</div>
                <div v-if="!passedQuiz" class="text-4xl font-bold text-white">{{ course.formattedPrice }}</div>
                <div v-else>
                  <span class="text-2xl line-through text-red-400">{{ course.formattedPrice }}</span>
                  <div class="text-green-400 text-2xl font-semibold mt-1">
                    Rs. {{ discountedPrice }} <span class="ml-1">({{ discountPercent }}% OFF!)</span>
                  </div>
                </div>
              </div>
              <div class="flex flex-row gap-3 w-full sm:w-auto">
                <router-link to="/contact-us">
                  <button class="bg-white text-green-600 px-4 py-1.5 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg text-base h-10 min-w-[100px]">
                    <i class="pi pi-send mr-2"></i>
                    Enroll Now
                  </button>
                </router-link>
                <button @click="goToFullPageExam" class="bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-1.5 rounded-xl font-semibold hover:from-blue-600 hover:to-green-500 transition text-base h-10 min-w-[100px]">
                  <i class="pi pi-play mr-2"></i>
                  Take Exam
                </button>
              </div>
            </div>
          </div>
          
          <!-- Course Image -->
          <div class="relative">
            <div class="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                :src="course.image"
                :alt="course.title"
                class="w-full h-80 object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <!-- Floating badge -->
            <div class="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
              Popular Course
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="py-20 px-32">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-3 gap-10">
          <!-- Left Column - Course Details -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Course Overview -->
            <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <i class="pi pi-book text-white"></i>
                </div>
                <h2 class="text-3xl font-bold text-gray-800">Course Overview</h2>
              </div>
              <p class="text-gray-600 text-lg leading-relaxed mb-8">{{ course.details }}</p>

              <!-- Skills You'll Learn -->
              <div class="mb-8">
                <h3 class="text-2xl font-bold mb-6 text-gray-800">Skills You'll Learn</h3>
                <div class="grid sm:grid-cols-2 gap-4">
                  <div
                    v-for="skill in course.skills"
                    :key="skill"
                    class="flex items-center bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-xl border border-green-100 hover:shadow-md transition-all duration-300"
                  >
                    <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                      <i class="pi pi-check text-white text-sm"></i>
                    </div>
                    <span class="font-medium text-gray-700">{{ skill }}</span>
                  </div>
                </div>
              </div>

              <!-- Prerequisites -->
              <div>
                <h3 class="text-2xl font-bold mb-6 text-gray-800">Prerequisites</h3>
                <div class="bg-gray-50 rounded-xl p-6">
                  <ul class="space-y-3">
                    <li
                      v-for="prereq in course.prerequisites"
                      :key="prereq"
                      class="flex items-start"
                    >
                      <i class="pi pi-circle-fill text-green-500 mt-2 mr-3 text-xs"></i>
                      <span class="text-gray-700">{{ prereq }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Course Curriculum -->
            <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div class="flex justify-between items-center mb-8">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                    <i class="pi pi-file text-white"></i>
                  </div>
                  <h2 class="text-3xl font-bold text-gray-800">Course Curriculum</h2>
                </div>
                <a
                  :href="course.curriculum"
                  target="_blank"
                  class="flex items-center bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-green-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <i class="pi pi-file-pdf mr-2"></i>
                  <span>Download PDF</span>
                </a>
              </div>
              <div class="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 text-center">
                <i class="pi pi-file-pdf text-4xl text-green-600 mb-4"></i>
                <p class="text-gray-600">Download the complete course curriculum to see all topics covered in detail.</p>
              </div>
            </div>
          </div>

          <!-- Right Column - Additional Info -->
          <div class="space-y-8">
            <!-- Course Information -->
            <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <i class="pi pi-info-circle text-white"></i>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Course Information</h3>
              </div>
              <div class="space-y-4">
                <div class="flex justify-between items-center py-3 border-b border-gray-100">
                  <span class="text-gray-600 font-medium">Instructor</span>
                  <span class="font-semibold text-gray-800">{{ course.instructor }}</span>
                </div>
                <div class="flex justify-between items-center py-3 border-b border-gray-100">
                  <span class="text-gray-600 font-medium">Level</span>
                  <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">{{ course.level }}</span>
                </div>
                <div class="flex justify-between items-center py-3 border-b border-gray-100">
                  <span class="text-gray-600 font-medium">Language</span>
                  <span class="font-semibold text-gray-800">{{ course.language }}</span>
                </div>
                <div class="flex justify-between items-center py-3">
                  <span class="text-gray-600 font-medium">Rating</span>
                  <div class="flex items-center">
                    <span class="font-semibold text-gray-800 mr-2">{{ course.rating }}/5</span>
                    <div class="flex">
                      <i v-for="n in 5" :key="n" class="pi pi-star-fill text-yellow-400"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Topics Covered -->
            <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <i class="pi pi-tags text-white"></i>
                </div>
                <h3 class="text-2xl font-bold text-gray-800">Topics Covered</h3>
              </div>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="tag in course.tags"
                  :key="tag"
                  class="bg-gradient-to-r from-green-100 to-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium border border-green-200 hover:shadow-md transition-all duration-300"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Quick Contact -->
            <div class="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-white">
              <div class="text-center">
                <i class="pi pi-phone text-3xl mb-4"></i>
                <h3 class="text-xl font-bold mb-2">Need Help?</h3>
                <p class="text-white/90 mb-4">Have questions about this course? Contact our team.</p>
                <router-link to="/contact-us">
                  <button class="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300">
                    Contact Us
                  </button>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  <CtaSection />
  <BackToTop />
</template>

<script setup>
import { courses } from "@/data/courses";
import { useRoute, useRouter } from "vue-router";
import BackToTop from "@/components/scroll/ScrollButton.vue";
import CtaSection from "@/components/cta/cta.vue";
import QuizSection from "@/components/courses/QuizSection.vue";
import { ref, computed } from "vue";

const route = useRoute();
const router = useRouter();
const courseTitle = route.params.courseTitle;
const course = courses.find((c) => c.link.endsWith('/' + courseTitle)) || {};
const showEnroll = ref(false);
const passedQuiz = ref(false);
const discountPercent = 10;

const discountedPrice = computed(() => {
  if (!passedQuiz.value) return course.price;
  return Math.round(course.price * (1 - discountPercent / 100));
});

function goToFullPageExam() {
  router.push({
    name: 'ExamSelection',
    query: {
      course: course.title,
      level: 'beginner'
    }
  });
}
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #4fba32, #3fa3e1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #3fa3e1, #4fba32);
}

/* Smooth transitions */
* {
  transition: all 0.3s ease;
}
</style>
