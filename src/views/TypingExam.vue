<template>
  <div class="min-h-screen bg-white text-gray-800 flex flex-col items-center justify-start font-sans mt-24">
    <!-- Modern Typing Test Header -->
    <header class="w-full flex items-center justify-between px-32 py-4 border-b border-gray-200 backdrop-blur-md bg-white shadow-sm">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-green-500 to-blue-500 rounded-lg">
          <i class="pi pi-bolt text-white"></i>
        </div>
        <span class="text-2xl font-bold tracking-wide header-title text-green-500">typing test</span>
      </div>
      <div class="flex gap-5">
        <button class="text-gray-500 hover:text-blue-500 transition-colors duration-300"><i class="pi pi-keyboard"></i></button>
        <button class="text-gray-500 hover:text-blue-500 transition-colors duration-300"><i class="pi pi-crown"></i></button>
        <button class="text-gray-500 hover:text-blue-500 transition-colors duration-300"><i class="pi pi-info-circle"></i></button>
        <button class="text-gray-500 hover:text-blue-500 transition-colors duration-300"><i class="pi pi-cog"></i></button>
      </div>
    </header>

    <!-- Mode & Time Selection Bar -->
    <div class="w-full flex flex-wrap items-center justify-center  gap-3 py-6 relative">
      <div class="flex flex-wrap items-center justify-center p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-md border border-gray-100 gap-3">
        <button v-for="mode in modes" :key="mode" @click="selectedMode = mode"
          :class="['px-5 py-2.5 rounded-lg transition font-medium text-sm', 
                  selectedMode === mode ? 
                  'active-tab text-white font-bold' : 
                  'bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200 hover:shadow-md']">
          {{ mode }}
        </button>
      </div>
      
      <span class="mx-3 text-gray-500 font-bold">|</span>
      
      <div class="flex items-center justify-center p-2  bg-white/90 backdrop-blur-sm rounded-xl shadow-md border border-gray-100">
        <button v-for="t in times" :key="t" @click="selectedTime = t"
          :class="['px-4 py-2 rounded-lg transition font-medium min-w-[40px] text-sm', 
                  selectedTime === t ? 
                  'bg-blue-400 text-white font-bold shadow-lg' : 
                  'bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200']">
          {{ t }}
        </button>
      </div>
    </div>

    <!-- Typing Test Area -->
    <div class="flex-1 w-full flex items-center justify-center px-12">
      <div class="w-full max-w-5xl flex flex-col items-center justify-center">
        <FullPageTypingTest
          :threshold="typingThreshold"
          :mode="selectedMode"
          :time="selectedTime"
          @result="handleTypingResult"
          @back="goBack"
        />
      </div>
    </div>
  </div>
</template>
<script
<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FullPageTypingTest from '@/components/courses/FullPageTypingTest.vue'

const route = useRoute()
const router = useRouter()

const courseName = route.query.course || 'General Course'
const level = route.query.level || 'beginner'

const modes = ['punctuation', 'numbers', 'time', 'words', 'quote', 'zen', 'custom']
const times = [15, 30, 60, 120]
const selectedMode = ref('time')
const selectedTime = ref(30)

const adminConfig = ref({
  excellentDiscount: 15,
  goodDiscount: 10,
  passDiscount: 5,
  minPassScore: 70,
  minTypingSpeed: 30,
  minTypingAccuracy: 90
})

const typingThreshold = computed(() => {
  const thresholds = {
    beginner: { wpm: 25, accuracy: 85 },
    intermediate: { wpm: 35, accuracy: 90 },
    advanced: { wpm: 45, accuracy: 95 }
  }
  return thresholds[level] || thresholds.beginner
})

function handleTypingResult(passed) {
  if (passed) {
    const discount = adminConfig.value.passDiscount
    router.push({
      name: 'Contact',
      query: {
        course: courseName,
        discount: discount,
        type: 'typing',
        passed: passed
      }
    })
  } else {
    // Show retry option or go back
    console.log('Typing test failed')
  }
}

function goBack() {
  router.go(-1)
}
</script>
<style scoped>
.min-h-screen {
  min-height: 100vh;
}

.bg-dark {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
}

.header-title {
  color: #4fba32; /* SERAIT brand green */
  font-family: 'Inter', 'Roboto', sans-serif;
  font-weight: 700;
  letter-spacing: -0.025em;
  text-transform: capitalize;
  font-size: 1.5rem;
}

/* Improved tab styling */
button.active-tab {
  background: linear-gradient(135deg, #4fba32 0%, #3fa3e1 100%); /* SERAIT brand colors */
  color: #fff;
  box-shadow: 0 8px 16px rgba(79, 186, 50, 0.2);
  transform: translateY(-1px);
  font-weight: 600;
}

/* Time buttons styling */
button.bg-green-400 {
  background: #4fba32; /* SERAIT brand green */
  box-shadow: 0 4px 12px rgba(79, 186, 50, 0.3);
  transform: translateY(-1px);
  color: white;
  font-weight: 600;
}

/* Button transitions */
button {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 8px;
  padding: 0.75rem 1.25rem;
  font-size: 0.95rem;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

/* Additional theme styling */
.typing-exam-container {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  color: #374151;
  padding-top: 2rem;
  padding-bottom: 3rem;
}

/* Fancy border for the mode/time selection */
.bg-gray-800\/40 {
  background-color: rgba(255, 255, 255, 0.8);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}
.py-4 {
  position: relative;
}

.py-4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(74, 222, 128, 0.3), transparent);
}
</style>
