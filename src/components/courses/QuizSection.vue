<template>
  <div>
    <!-- Trigger Slot -->
    <slot name="trigger" :openQuiz="openModal"></slot>

    <!-- Modal Overlay -->
    <transition name="fade">
      <div v-if="showModal" class="fixed inset-0 z-[9999] bg-black/40 flex items-start justify-center overflow-y-auto">
        <!-- Modal Content -->
        <div class="relative w-full max-w-2xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow-2xl border border-gray-100 max-h-[90vh] z-[10000] overflow-y-auto mt-40">
          <!-- Close Button -->
          <button @click="closeModal" class="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-2xl font-bold" aria-label="Close Quiz">&times;</button>

          <!-- Quiz Content -->
          <div v-if="!quizStarted && !quizFinished">
            <h2 class="text-2xl font-bold mb-4 text-gray-800 text-center">Start Quiz for {{ courseName }}</h2>
            <form @submit.prevent="startQuiz" class="space-y-4">
              <input v-model="user.name" required type="text" placeholder="Your Name" class="w-full p-2 border rounded text-gray-800" />
              <input v-model="user.email" required type="email" placeholder="Your Email" class="w-full p-2 border rounded text-gray-800" />
              <input v-model="user.contact" required type="text" placeholder="Contact Number" class="w-full p-2 border rounded text-gray-800" />
              <button type="submit" class="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 rounded font-semibold hover:from-blue-600 hover:to-green-500 transition">Start Quiz</button>
            </form>
          </div>

          <!-- No Questions Message -->
          <div v-if="questions.length === 0 && quizStarted && !quizFinished">
            <p class="text-center text-red-500 font-semibold py-8">
              No quiz available for this course yet.
            </p>
            <button @click="closeModal" class="mx-auto block bg-gray-200 text-gray-700 px-6 py-2 rounded mt-4">Close</button>
          </div>

          <div v-else-if="quizStarted && !quizFinished && questions.length > 0">
            <div class="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
              <h2 class="text-xl font-bold text-gray-800">Quiz: {{ courseName }}</h2>
              <!-- Timer -->
              <div class="flex items-center gap-2">
                <svg class="w-7 h-7" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" stroke-width="4" />
                  <circle cx="18" cy="18" r="16" fill="none" :stroke="timerColor" stroke-width="4" stroke-dasharray="100" :stroke-dashoffset="100 - (timerPercent * 100)" stroke-linecap="round" />
                </svg>
                <span class="text-lg font-semibold" :class="timerColorClass">{{ formattedTime }}</span>
              </div>
            </div>
            <!-- Progress Bar -->
            <div class="w-full bg-gray-200 rounded-full h-2 mb-6">
              <div class="bg-gradient-to-r from-green-500 to-blue-600 h-2 rounded-full" :style="{ width: progressPercent + '%' }"></div>
            </div>
            <!-- Question Navigation -->
            <form @submit.prevent="submitQuiz">
              <div class="mb-6">
                <div class="font-semibold mb-2 text-black">Q{{ currentQuestionIndex + 1 }}. {{ currentQuestion.question }}</div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <label v-for="(opt, oidx) in currentQuestion.options" :key="oidx" class="flex items-center p-2 bg-gray-50 rounded cursor-pointer border hover:bg-blue-50">
                    <input type="radio" :name="'q' + currentQuestionIndex" :value="oidx" v-model="userAnswers[currentQuestionIndex]" :disabled="quizFinished" class="mr-2" />
                    <span class="text-gray-900">{{ opt }}</span>
                  </label>
                </div>
              </div>
              <div class="flex justify-between items-center mb-4">
                <button type="button" @click="prevQuestion" :disabled="currentQuestionIndex === 0" class="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold disabled:opacity-50">Previous</button>
                <span class="text-gray-500">Question {{ currentQuestionIndex + 1 }} of {{ questions.length }}</span>
                <button type="button" @click="nextQuestion" :disabled="currentQuestionIndex === questions.length - 1" class="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold disabled:opacity-50">Next</button>
              </div>
              <button v-if="currentQuestionIndex === questions.length - 1" type="submit" class="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 rounded font-semibold hover:from-blue-600 hover:to-green-500 transition mt-4">Submit Quiz</button>
            </form>
          </div>

          <div v-else-if="showTypingTest">
            <TypingTest :threshold="meta.typingTestThreshold" @result="onTypingTestResult" />
          </div>
          <div v-else-if="quizFinished">
            <div class="text-center">
              <h2 class="text-2xl font-bold text-gray-800 mb-2">Quiz Completed!</h2>
              <p class="text-lg font-semibold mb-4" :class="passed ? 'text-green-600' : 'text-red-600'">
                <span v-if="passed">Congratulations! You passed the quiz.</span>
                <span v-else>Sorry, you did not pass. Try again!</span>
              </p>
              <p class="text-lg text-blue-600 font-semibold mb-4">Your Score: {{ score }} / {{ questions.length }} ({{ scorePercent }}%)</p>
              <div class="mb-6">
                <div v-for="(q, idx) in questions" :key="idx" class="mb-4 text-left">
                  <div class="font-semibold text-gray-800">Q{{ idx + 1 }}. {{ q.question }}</div>
                  <div class="ml-2">
                    <div v-for="(opt, oidx) in q.options" :key="oidx"
                      :class="[ 'p-1 rounded',
                        oidx === q.answer ? 'bg-green-100 text-green-700 font-bold' : '',
                        userAnswers[idx] === oidx && oidx !== q.answer ? 'bg-red-100 text-red-700' : '',
                        'text-gray-900'
                      ]">
                      <span v-if="oidx === q.answer">✔ </span>
                      <span v-else-if="userAnswers[idx] === oidx">✖ </span>
                      {{ opt }}
                    </div>
                  </div>
                </div>
              </div>
              <div class="bg-gray-50 p-4 rounded mb-4 text-left">
                <div><span class="font-semibold text-gray-800">Name:</span> <span class="text-blue-700">{{ user.name }}</span></div>
                <div><span class="font-semibold text-gray-800">Email:</span> <span class="text-blue-700">{{ user.email }}</span></div>
                <div><span class="font-semibold text-gray-800">Contact:</span> <span class="text-blue-700">{{ user.contact }}</span></div>
              </div>
              <div v-if="passed && meta.requiresTypingTest && !typingTestPassed">
                <button @click="startTypingTest" class="bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 px-6 rounded font-semibold hover:from-blue-600 hover:to-green-500 transition mt-4">Start Typing Test</button>
              </div>
              <div v-if="passed && (!meta.requiresTypingTest || typingTestPassed)">
                <div class="flex flex-col md:flex-row gap-4 justify-center">
                  <button @click="resetQuiz" class="bg-gradient-to-r from-blue-500 to-green-600 text-white py-2 px-6 rounded font-semibold hover:from-green-600 hover:to-blue-500 transition">Retake Quiz</button>
                  <button v-if="passed" @click="$emit('passed')" class="bg-gradient-to-r from-green-500 to-blue-600 text-white py-2 px-6 rounded font-semibold hover:from-blue-600 hover:to-green-500 transition">Proceed to Enroll</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue';
import { quizzes } from '@/data/quizzes.js';
import TypingTest from './TypingTest.vue';

const props = defineProps({
  courseName: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['passed']);

const user = ref({ name: '', email: '', contact: '' });
const quizStarted = ref(false);
const quizFinished = ref(false);
const questions = ref([]);
const userAnswers = ref([]);
const score = ref(0);
const timer = ref(0);
const intervalId = ref(null);
const showModal = ref(false);
const currentQuestionIndex = ref(0);
const PASS_PERCENT = 60;
const QUIZ_TIME = 60 * 2; // 2 minutes

// Per-course quiz meta config
const quizMeta = {
  'UI/UX Design': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 },
    discount: 10,
  },
  'Diploma in Computer': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 },
    discount: 10,
  },
  'Full Stack Web Development': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 },
    discount: 10,
  },
  // Add more courses as needed
};

const formattedTime = computed(() => {
  const min = Math.floor(timer.value / 60).toString().padStart(2, '0');
  const sec = (timer.value % 60).toString().padStart(2, '0');
  return `${min}:${sec}`;
});

const timerPercent = computed(() => timer.value / QUIZ_TIME);
const timerColor = computed(() => {
  if (timerPercent.value > 0.5) return '#22c55e'; // green
  if (timerPercent.value > 0.2) return '#3b82f6'; // blue
  return '#ef4444'; // red
});
const timerColorClass = computed(() => {
  if (timerPercent.value > 0.5) return 'text-green-600';
  if (timerPercent.value > 0.2) return 'text-blue-600';
  return 'text-red-600';
});

const progressPercent = computed(() => ((currentQuestionIndex.value + 1) / questions.value.length) * 100);
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value] || {});
const scorePercent = computed(() => questions.value.length ? Math.round((score.value / questions.value.length) * 100) : 0);
const passed = computed(() => scorePercent.value >= PASS_PERCENT);

// Typing test state
const showTypingTest = ref(false);
const typingTestPassed = ref(false);

// Get meta for this course
const meta = computed(() => quizMeta[props.courseName] || {});

function openModal() {
  showModal.value = true;
  resetQuiz();
}
function closeModal() {
  showModal.value = false;
  resetQuiz();
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function startQuiz() {
  let qset = quizzes[props.courseName] || [];
  // Shuffle questions to randomize order
  questions.value = shuffleArray([...qset]);
  if (questions.value.length === 0) {
    quizStarted.value = true;
    quizFinished.value = false;
    return;
  }
  userAnswers.value = Array(questions.value.length).fill(null);
  score.value = 0;
  timer.value = QUIZ_TIME;
  quizStarted.value = true;
  quizFinished.value = false;
  currentQuestionIndex.value = 0;
  startTimer();
}

function startTimer() {
  intervalId.value = setInterval(() => {
    if (timer.value > 0) {
      timer.value--;
    } else {
      submitQuiz();
    }
  }, 1000);
}

function stopTimer() {
  if (intervalId.value) {
    clearInterval(intervalId.value);
    intervalId.value = null;
  }
}

function submitQuiz() {
  stopTimer();
  let sc = 0;
  questions.value.forEach((q, idx) => {
    if (userAnswers.value[idx] === q.answer) sc++;
  });
  score.value = sc;
  quizFinished.value = true;
  quizStarted.value = false;
  showTypingTest.value = false;
}

function startTypingTest() {
  showTypingTest.value = true;
}

function onTypingTestResult(passedTyping) {
  typingTestPassed.value = passedTyping;
  showTypingTest.value = false;
}

function resetQuiz() {
  user.value = { name: '', email: '', contact: '' };
  quizStarted.value = false;
  quizFinished.value = false;
  questions.value = [];
  userAnswers.value = [];
  score.value = 0;
  timer.value = QUIZ_TIME;
  stopTimer();
  currentQuestionIndex.value = 0;
  showTypingTest.value = false;
  typingTestPassed.value = false;
}

function nextQuestion() {
  if (currentQuestionIndex.value < questions.value.length - 1) {
    currentQuestionIndex.value++;
  }
}
function prevQuestion() {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--;
  }
}

onUnmounted(() => {
  stopTimer();
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
input[type="radio"]:disabled + span {
  opacity: 0.7;
}
@media (max-width: 600px) {
  .max-w-2xl {
    max-width: 98vw !important;
    padding: 0.5rem !important;
  }
}
</style> 