<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col items-center justify-start font-Barlow mt-24">
    <!-- Modern Typing Test Header -->
    <header class="w-full flex items-center justify-between px-6 py-4 border-b border-gray-200 shadow-sm backdrop-blur-md bg-white/90">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] rounded-lg shadow-md">
          <i class="pi pi-bolt text-white text-lg"></i>
        </div>
        <span class="text-2xl font-bold tracking-wide text-gray-800">Typing Test</span>
      </div>
      <div class="flex gap-5">
        <button class="text-gray-500 hover:text-[#4fba32] transition-colors duration-300"><i class="pi pi-keyboard"></i></button>
        <button class="text-gray-500 hover:text-[#4fba32] transition-colors duration-300"><i class="pi pi-crown"></i></button>
        <button class="text-gray-500 hover:text-[#4fba32] transition-colors duration-300"><i class="pi pi-info-circle"></i></button>
        <button class="text-gray-500 hover:text-[#4fba32] transition-colors duration-300"><i class="pi pi-cog"></i></button>
      </div>
    </header>

    <!-- Mode & Time Selection Bar -->
    <div class="w-full flex flex-wrap items-center justify-center gap-3 py-6 relative">
      <div class="flex flex-wrap items-center justify-center p-2 bg-white/80 backdrop-blur-sm rounded-xl shadow-md">
        <button v-for="mode in modes" :key="mode" @click="selectedMode = mode"
          :class="['px-5 py-2.5 rounded-lg transition font-medium text-sm', 
                  selectedMode === mode ? 
                  'bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] text-white font-bold shadow-md' : 
                  'bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200 hover:shadow-sm']">
          {{ mode }}
        </button>
      </div>
      
      <span class="mx-3 text-gray-400 font-bold">|</span>
      
      <div class="flex items-center justify-center p-2 bg-white/80 backdrop-blur-sm rounded-xl shadow-md">
        <button v-for="t in times" :key="t" @click="selectedTime = t"
          :class="['px-4 py-2 rounded-lg transition font-medium min-w-[40px] text-sm', 
                  selectedTime === t ? 
                  'bg-[#3fa3e1] text-white font-bold shadow-md' : 
                  'bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200']">
          {{ t }}
        </button>
      </div>
    </div>

    <!-- Typing Test Area -->
    <div class="flex-1 w-full flex items-center justify-center">
      <div class="w-full max-w-3xl flex flex-col items-center justify-center">
        <FullPageTypingTest
          :threshold="typingThreshold"
          :mode="selectedMode"
          :time="selectedTime"
          @result="handleTypingResult"
          @back="goBack"
        />
      </div>
    </div>

    <!-- Results Modal -->
    <Dialog v-model:visible="showResults" modal header="Your Typing Test Results" 
            :style="{ width: '90%', maxWidth: '550px' }" 
            :breakpoints="{'960px': '75vw', '640px': '90vw'}"
            class="p-fluid">
      <div v-if="results" class="results-container">
        <!-- Speed -->
        <div class="result-card bg-white p-6 rounded-xl shadow-md mb-4">
          <h3 class="text-lg font-semibold text-gray-700 mb-2">Speed</h3>
          <div class="flex items-end gap-4">
            <div class="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4fba32] to-[#3fa3e1]">
              {{ results.wpm }}
            </div>
            <div class="text-gray-600 font-medium mb-1">WPM</div>
          </div>
          <p class="text-sm text-gray-500 mt-2">
            Words per minute - a standard measure of typing speed
          </p>
        </div>

        <!-- Accuracy -->
        <div class="result-card bg-white p-6 rounded-xl shadow-md mb-4">
          <h3 class="text-lg font-semibold text-gray-700 mb-2">Accuracy</h3>
          <div class="flex items-end gap-4">
            <div class="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4fba32] to-[#3fa3e1]">
              {{ results.accuracy }}%
            </div>
          </div>
          <p class="text-sm text-gray-500 mt-2">
            Percentage of keystrokes that were correct
          </p>
        </div>

        <!-- Errors & Time -->
        <div class="grid grid-cols-2 gap-4">
          <div class="result-card bg-white p-5 rounded-xl shadow-md">
            <h3 class="text-base font-semibold text-gray-700 mb-2">Errors</h3>
            <div class="text-3xl font-bold text-red-500">{{ results.errors }}</div>
          </div>
          <div class="result-card bg-white p-5 rounded-xl shadow-md">
            <h3 class="text-base font-semibold text-gray-700 mb-2">Time</h3>
            <div class="text-3xl font-bold text-gray-800">{{ results.time }}s</div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="flex justify-between">
          <Button label="Try Again" class="p-button-outlined" @click="resetTest" />
          <Button label="Share Results" class="p-button-success" />
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';
import FullPageTypingTest from '@/components/ui/FullPageTypingTest.vue';

const router = useRouter();
const modes = ['words', 'time', 'quote'];
const times = [15, 30, 60, 120];
const selectedMode = ref('time');
const selectedTime = ref(30);
const typingThreshold = ref(10); // Min chars before timer starts
const showResults = ref(false);
const results = ref(null);

const handleTypingResult = (result) => {
  results.value = result;
  showResults.value = true;
};

const resetTest = () => {
  showResults.value = false;
  // Trigger test reset in child component if needed
};

const goBack = () => {
  router.push('/exam-selection');
};
</script>

<style scoped>
.active-tab {
  background: linear-gradient(90deg, #4fba32, #3fa3e1);
}

/* Custom styling for PrimeVue Dialog */
:deep(.p-dialog-header) {
  border-bottom: 1px solid #e2e8f0;
  padding: 1.25rem 1.5rem;
}

:deep(.p-dialog-title) {
  font-weight: 600;
  color: #374151;
  font-size: 1.25rem;
}

:deep(.p-dialog-content) {
  padding: 1.5rem;
}

:deep(.p-dialog-footer) {
  border-top: 1px solid #e2e8f0;
  padding: 1rem 1.5rem;
}

:deep(.p-button) {
  border-radius: 0.5rem;
  padding: 0.75rem 1.5rem;
  transition: all 0.3s ease;
}

:deep(.p-button-outlined) {
  border: 1px solid #3fa3e1;
  color: #3fa3e1;
}

:deep(.p-button-outlined:hover) {
  background-color: rgba(63, 163, 225, 0.1);
}

:deep(.p-button-success) {
  background: linear-gradient(90deg, #4fba32, #3fa3e1);
  border: none;
}

:deep(.p-button-success:hover) {
  opacity: 0.9;
  transform: translateY(-1px);
}
</style>
