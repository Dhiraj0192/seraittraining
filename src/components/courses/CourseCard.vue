<template>
  <div
    ref="cardRef"
    class="course-card cursor-pointer h-half relative overflow-hidden group"
    @mousemove="handleMouseMove"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    style="will-change: transform;"
  >
    <!-- Gradient Border -->
    <div class="absolute inset-0 z-0 rounded-xl border-3 border-transparent group-hover:border-gradient-to-r group-hover:from-[#4fba32] group-hover:to-[#3fa3e1] transition-all duration-300 pointer-events-none"></div>
    <!-- Soft white background for card -->
    <div class="absolute inset-0 z-0 rounded-2xl bg-white border border-gray-200 shadow-lg"></div>
    
    <!-- Category badge -->
    <div class="absolute top-3 right-3 z-20">
      <span class="px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-[#4fba32]/20 to-[#3fa3e1]/20 text-gray-700 border border-gray-100">
        {{ category }}
      </span>
    </div>
    
    <!-- Hot indicator for popular courses -->
    <div v-if="rating >= 4.8" class="absolute top-3 left-3 z-20">
      <span class="inline-flex items-center px-2 py-1 text-xs font-bold rounded-full bg-red-100 text-red-600 border border-red-200">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
        </svg>
        HOT
      </span>
    </div>
    
    <div class="relative z-10">
      <!-- Image with overlay -->
      <div class="relative overflow-hidden">
        <div class="flex justify-center items-center mb-3 pt-3 px-3">
          <img
            :src="image"
            :alt="title"
            class="h-48 w-full rounded-lg shadow-md object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      </div>
      
      <div class="px-4 pb-4">
        <h3 class="text-lg font-bold mb-2 line-clamp-2 text-gray-800 group-hover:text-[#4fba32] transition-colors">
          {{ title }}
        </h3>
        
        <div class="flex justify-between items-center mb-3">
          <!-- Price badge -->
          <div class="bg-[#4fba32]/10 inline-block px-3 py-1 rounded-full">
            <span class="text-lg font-bold text-[#4fba32]">Rs. {{ price }}</span>
          </div>
          
          <!-- Duration indicator if available -->
          <div v-if="duration" class="flex items-center text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-sm">{{ duration }} weeks</span>
          </div>
        </div>
        
        <!-- Level indicator with icon -->
        <div class="flex items-center mt-2 border-t pt-2 border-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-[#3fa3e1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span class="ml-1 font-medium text-[#3fa3e1]">{{ level }}</span>
        </div>
      </div>
      
      <!-- Bottom gradient bar -->
      <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const props = defineProps({
  image: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  level: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 5.0 },
  duration: { type: Number, default: 0 }
});

const cardRef = ref(null);

function handleMouseMove(e) {
  const card = cardRef.value;
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / 25).toFixed(2); // Reduced sensitivity for smoother effect
  const rotateY = ((x - centerX) / 25).toFixed(2);
  card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
}

function handleMouseEnter() {
  const card = cardRef.value;
  if (card) {
    card.style.transition = 'transform 0.2s';
  }
}

function handleMouseLeave() {
  const card = cardRef.value;
  if (card) {
    card.style.transition = 'transform 0.5s';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  }
}
</script>

<style scoped>
.course-card {
  transition: transform 0.3s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.3s ease;
  border-radius: 1.25rem;
  box-shadow: 0 4px 16px 0 rgba(20,30,60,0.06);
  padding: 0;
  border: 1px solid #e5e7eb;
  background: #fff;
  min-height: 360px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

img {
  object-fit: cover;
  transition: transform 0.5s ease;
}

.course-card:hover img {
  transform: scale(1.05);
}

/* Custom hover effects */
.group:hover .course-card {
  box-shadow: 0 8px 30px 0 rgba(79,186,50,0.15), 0 2px 15px 0 rgba(63,163,225,0.12);
  transform: translateY(-5px);
}

/* Animated gradient background movement */
@keyframes bg-move {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.animate-bg-move {
  background-size: 200% 200%;
  animation: bg-move 6s ease-in-out infinite;
}

/* Line clamp for title */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Card image container */
.course-card img {
  transition: transform 0.5s ease-in-out;
  width: 100%;
  height: 160px;
  object-fit: cover;
}

/* Card hover animations */
@keyframes pulse-subtle {
  0% { opacity: 0.8; }
  50% { opacity: 1; }
  100% { opacity: 0.8; }
}

.course-card:hover [class*="bg-"] {
  animation: pulse-subtle 2s infinite;
}
</style>




