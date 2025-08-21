<template>
  <main>
    <!-- Hero Section -->
    <section class="relative h-[340px] md:h-[420px] flex items-center justify-center overflow-hidden">
      <img
        src="/images/Testimonials_hero.jpg"
        alt="Our Courses - SERA IT Training"
        class="absolute inset-0 w-full h-full object-cover object-center z-0"
      />
      <div class="absolute inset-0 bg-black/60 z-10"></div>
      <div class="relative z-20 flex flex-col items-center justify-center text-center px-4">
        <h1 class="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mb-4">Our Courses</h1>
        <p class="text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md">
          Unlock your potential with our comprehensive IT courses designed to equip you with the skills needed to thrive in the digital world.
        </p>
      </div>
    </section>

    <section class="py-8 bg-gray-50 lg:px-32">
      <div class="container mx-auto px-4">
        <!-- Search and Filter Controls -->
        <div class="mb-8 max-w-6xl mx-auto">
          <!-- Main Search -->
          <div class="relative mb-6">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search courses..."
              class="w-full px-5 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4fba32] focus:border-transparent outline-none text-lg shadow-sm"
            />
            <button
              @click="clearSearch"
              v-if="searchQuery"
              class="absolute right-12 top-3.5 text-gray-400 hover:text-gray-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
            <span class="absolute right-3 top-3.5 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
          </div>

          <!-- Filter and Sort Controls -->
          <div class="flex flex-wrap gap-4 mb-6 justify-center">
            <!-- Category Filter -->
            <div class="relative min-w-[200px]">
              <label class="block text-sm font-medium text-gray-700 mb-1 ml-1">Category</label>
              <select
                v-model="selectedCategory"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white cursor-pointer shadow-sm hover:border-[#4fba32] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4fba32] focus:border-transparent"
              >
                <option value="">All Categories</option>
                <option
                  v-for="category in categories"
                  :key="category"
                  :value="category"
                >
                  {{ category }}
                </option>
              </select>
              <span
                class="absolute right-3 top-9 text-gray-500 pointer-events-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  />
                </svg>
              </span>
            </div>

            <!-- Difficulty Level Filter -->
            <div class="relative min-w-[200px]">
              <label class="block text-sm font-medium text-gray-700 mb-1 ml-1">Difficulty</label>
              <select
                v-model="selectedLevel"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white cursor-pointer shadow-sm hover:border-[#4fba32] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4fba32] focus:border-transparent"
              >
                <option value="">All Levels</option>
                <option v-for="level in levels" :key="level" :value="level">
                  {{ level }}
                </option>
              </select>
              <span
                class="absolute right-3 top-9 text-gray-500 pointer-events-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  />
                </svg>
              </span>
            </div>

            <!-- Duration Filter -->
            <div class="relative min-w-[200px]">
              <label class="block text-sm font-medium text-gray-700 mb-1 ml-1">Duration</label>
              <select
                v-model="selectedDuration"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white cursor-pointer shadow-sm hover:border-[#4fba32] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4fba32] focus:border-transparent"
              >
                <option value="">Any Duration</option>
                <option value="short">Short (< 5 weeks)</option>
                <option value="medium">Medium (5-8 weeks)</option>
                <option value="long">Long (> 8 weeks)</option>
              </select>
              <span
                class="absolute right-3 top-9 text-gray-500 pointer-events-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  />
                </svg>
              </span>
            </div>

            <!-- Sort Options -->
            <div class="relative min-w-[200px]">
              <label class="block text-sm font-medium text-gray-700 mb-1 ml-1">Sort By</label>
              <select
                v-model="sortBy"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white cursor-pointer shadow-sm hover:border-[#4fba32] transition-colors focus:outline-none focus:ring-2 focus:ring-[#4fba32] focus:border-transparent"
              >
                <option value="relevant">Most Relevant</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <span
                class="absolute right-3 top-9 text-gray-500 pointer-events-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  />
                </svg>
              </span>
            </div>
          </div>

          <!-- Active Filters Display -->
          <div class="flex flex-wrap gap-2 mb-6 mt-2" v-if="hasActiveFilters">
            <div class="bg-white rounded-lg p-3 shadow-sm w-full">
              <div class="flex flex-wrap items-center">
                <h3 class="font-medium mr-3 text-gray-700">Active Filters:</h3>
                <div class="flex flex-wrap gap-2">
                  <div
                    v-for="filter in activeFilters"
                    :key="filter.type"
                    class="inline-flex items-center px-3 py-1.5 rounded-full bg-gradient-to-r from-[#4fba32]/10 to-[#3fa3e1]/10 text-gray-800 border border-[#4fba32]/20"
                  >
                    {{ filter.label }}
                    <button
                      @click="removeFilter(filter.type)"
                      class="ml-2 text-gray-500 hover:text-[#4fba32] p-0.5 rounded-full hover:bg-white transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  @click="clearAllFilters"
                  class="ml-auto px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700 rounded-md font-medium text-sm flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Clear all
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Results Count -->
        <div class="mb-6 text-gray-700 font-medium text-lg bg-white px-4 py-3 rounded-lg shadow-sm inline-block">
          Found <span class="font-bold text-[#4fba32]">{{ filteredCourses.length }}</span>
          {{ filteredCourses.length === 1 ? "course" : "courses" }}
        </div>

        <!-- Courses Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          <router-link
            v-for="course in sortedAndFilteredCourses"
            :key="course.title"
            :to="course.link"
            class="block transition-transform hover:-translate-y-1 duration-200"
          >
            <CourseCard
              :image="course.image"
              :title="course.title"
              :description="course.description"
              :category="course.category"
              :level="course.level"
              :duration="course.duration"
              :rating="course.rating"
              :price="course.price"
            />
          </router-link>
        </div>

        <!-- No Results Message -->
        <div
          v-if="sortedAndFilteredCourses.length === 0"
          class="text-center mt-8 py-12 bg-white rounded-xl shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 class="text-xl font-bold text-gray-700 mb-2">No courses found</h3>
          <p class="text-gray-600 mb-4">
            We couldn't find any courses matching your search criteria.
          </p>
          <button
            @click="clearAllFilters"
            class="px-6 py-2 bg-[#4fba32] text-white rounded-lg hover:bg-[#3fa3e1] transition-colors font-medium"
          >
            Clear all filters
          </button>
        </div>
      </div>
    </section>

    <CtaSection class="bg-[#4fba32] text-white py-12 text-center" />
    <BackToTop />
  </main>
</template>

<script setup>
import { ref, computed } from "vue";
import PageHeader from "@/components/shared/PageHeader.vue";
import CourseCard from "@/components/courses/CourseCard.vue";
import { courses } from "@/data/courses";
import CtaSection from "@/components/cta/cta.vue";
import BackToTop from "@/components/scroll/ScrollButton.vue";

// State
const searchQuery = ref("");
const selectedCategory = ref("");
const selectedLevel = ref("");
const selectedDuration = ref("");
const sortBy = ref("relevant");

// Available filter options (these would typically come from your data)
const categories = [
  "Mobile Development",
  "Digital Marketing",
  "Cybersecurity",
  "Artificial Intelligence",
  "Data Science",
  "Programming",
  "Finance",
  "Creative Design",
  "Video Production",
];

const levels = ["Beginner", "Intermediate", "Advanced"];

// Computed Properties
const filteredCourses = computed(() => {
  let filtered = [...courses];
  const query = searchQuery.value.toLowerCase().trim();

  // Text search
  if (query) {
    filtered = filtered.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query)
    );
  }

  // Category filter
  if (selectedCategory.value) {
    filtered = filtered.filter(
      (course) => course.category === selectedCategory.value
    );
  }

  // Level filter
  if (selectedLevel.value) {
    filtered = filtered.filter(
      (course) => course.level === selectedLevel.value
    );
  }

  // Duration filter
  if (selectedDuration.value) {
    filtered = filtered.filter((course) => {
      const weeks = course.duration;
      switch (selectedDuration.value) {
        case "short":
          return weeks < 5;
        case "medium":
          return weeks >= 5 && weeks <= 10;
        case "long":
          return weeks > 10;
        default:
          return true;
      }
    });
  }

  return filtered;
});

const sortedAndFilteredCourses = computed(() => {
  const filtered = [...filteredCourses.value];

  switch (sortBy.value) {
    case "newest":
      return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    case "oldest":
      return filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    case "price-low":
      return filtered.sort((a, b) => a.price - b.price);
    case "price-high":
      return filtered.sort((a, b) => b.price - a.price);
    case "rating":
      return filtered.sort((a, b) => b.rating - a.rating);
    default:
      return filtered; // Most relevant (default order)
  }
});

const hasActiveFilters = computed(() => {
  return (
    searchQuery.value ||
    selectedCategory.value ||
    selectedLevel.value ||
    selectedDuration.value
  );
});

const activeFilters = computed(() => {
  const filters = [];

  if (searchQuery.value) {
    filters.push({ type: "search", label: `Search: ${searchQuery.value}` });
  }
  if (selectedCategory.value) {
    filters.push({
      type: "category",
      label: `Category: ${selectedCategory.value}`,
    });
  }
  if (selectedLevel.value) {
    filters.push({ type: "level", label: `Level: ${selectedLevel.value}` });
  }
  if (selectedDuration.value) {
    const durationLabels = {
      short: "Short (< 1 months)",
      medium: "Medium (1-3 months)",
      long: "Long (> 3 months)",
    };
    filters.push({
      type: "duration",
      label: `Duration: ${durationLabels[selectedDuration.value]}`,
    });
  }

  return filters;
});

// Methods
const clearSearch = () => {
  searchQuery.value = "";
};

const removeFilter = (filterType) => {
  switch (filterType) {
    case "search":
      searchQuery.value = "";
      break;
    case "category":
      selectedCategory.value = "";
      break;
    case "level":
      selectedLevel.value = "";
      break;
    case "duration":
      selectedDuration.value = "";
      break;
  }
};

const clearAllFilters = () => {
  searchQuery.value = "";
  selectedCategory.value = "";
  selectedLevel.value = "";
  selectedDuration.value = "";
};
</script>
