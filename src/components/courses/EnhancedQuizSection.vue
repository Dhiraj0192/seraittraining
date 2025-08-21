<template>
  <div>
    <!-- Trigger Slot -->
    <slot name="trigger" :openQuiz="openModal"></slot>

    <!-- Modal Overlay -->
    <transition name="fade">
      <div v-if="showModal" class="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center overflow-y-auto backdrop-blur-sm">
        <!-- Modal Content -->
        <div class="relative w-full max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 p-6 md:p-8 rounded-3xl shadow-2xl border border-slate-700/50 max-h-[95vh] overflow-y-auto mt-4 mb-4">
          
          <!-- Close Button -->
          <button @click="closeModal" 
                  class="absolute top-4 right-4 text-slate-400 hover:text-red-400 text-3xl font-bold transition-colors z-50" 
                  aria-label="Close Quiz">
            <i class="pi pi-times"></i>
          </button>

          <!-- Quiz Start Screen -->
          <div v-if="!quizStarted && !quizFinished" class="text-center">
            <div class="mb-8">
              <div class="text-6xl mb-4">🎯</div>
              <h2 class="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                {{ courseName }} Quiz Challenge
              </h2>
              <p class="text-xl text-slate-300 mb-8">Test your knowledge and unlock exclusive discounts!</p>
              
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div class="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
                  <div class="text-3xl mb-2">⏱️</div>
                  <div class="text-lg font-semibold text-blue-400">{{ QUIZ_TIME / 60 }} Minutes</div>
                  <div class="text-sm text-slate-400">Time Limit</div>
                </div>
                <div class="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
                  <div class="text-3xl mb-2">📝</div>
                  <div class="text-lg font-semibold text-green-400">{{ availableQuestions.length }} Questions</div>
                  <div class="text-sm text-slate-400">Total Questions</div>
                </div>
                <div class="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
                  <div class="text-3xl mb-2">🎉</div>
                  <div class="text-lg font-semibold text-purple-400">{{ PASS_PERCENT }}% Pass</div>
                  <div class="text-sm text-slate-400">Required Score</div>
                </div>
              </div>
            </div>

            <!-- User Information Form -->
            <form @submit.prevent="startQuiz" class="space-y-6 max-w-md mx-auto">
              <div>
                <label class="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                <input v-model="user.name" 
                       required 
                       type="text" 
                       placeholder="Enter your full name" 
                       class="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <input v-model="user.email" 
                       required 
                       type="email" 
                       placeholder="Enter your email" 
                       class="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-300 mb-2">Contact Number</label>
                <input v-model="user.contact" 
                       required 
                       type="text" 
                       placeholder="Enter your phone number" 
                       class="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all" />
              </div>
              <button type="submit" 
                      class="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                🚀 Start Quiz Challenge
              </button>
            </form>
          </div>

          <!-- No Questions Available -->
          <div v-if="questions.length === 0 && quizStarted && !quizFinished" class="text-center py-12">
            <div class="text-6xl mb-4">📚</div>
            <h3 class="text-2xl font-bold text-slate-300 mb-4">Quiz Coming Soon!</h3>
            <p class="text-slate-400 mb-8">We're preparing an amazing quiz for this course. Check back soon!</p>
            <button @click="closeModal" 
                    class="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-xl transition-colors">
              Close
            </button>
          </div>

          <!-- Quiz Interface -->
          <div v-else-if="quizStarted && !quizFinished && questions.length > 0" class="quiz-interface">
            <!-- Header -->
            <div class="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8 gap-4">
              <div>
                <h2 class="text-2xl font-bold text-white mb-2">{{ courseName }} Quiz</h2>
                <p class="text-slate-400">Question {{ currentQuestionIndex + 1 }} of {{ questions.length }}</p>
              </div>
              
              <!-- Timer -->
              <div class="flex items-center gap-4">
                <div class="relative">
                  <svg class="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path class="text-slate-700" stroke="currentColor" stroke-width="2" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
                    <path class="text-blue-400" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" :stroke-dasharray="timerCircumference" :stroke-dashoffset="timerOffset" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
                  </svg>
                  <div class="absolute inset-0 flex items-center justify-center">
                    <span class="text-lg font-bold" :class="timerColorClass">{{ formattedTime }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full bg-slate-700/50 rounded-full h-3 mb-8 overflow-hidden">
              <div class="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300" 
                   :style="{ width: progressPercent + '%' }"></div>
            </div>

            <!-- Question -->
            <form @submit.prevent="submitQuiz" class="space-y-6">
              <div class="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50">
                <div class="text-xl font-semibold mb-6 text-white leading-relaxed">
                  {{ currentQuestion.question }}
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label v-for="(option, oidx) in currentQuestion.options" 
                         :key="oidx"
                         class="flex items-center p-4 bg-slate-700/30 border border-slate-600/50 rounded-xl cursor-pointer hover:bg-slate-700/50 hover:border-blue-400/50 transition-all group">
                    <input type="radio" 
                           :name="'q' + currentQuestionIndex" 
                           :value="oidx" 
                           v-model="userAnswers[currentQuestionIndex]" 
                           class="sr-only" />
                    <div class="w-5 h-5 rounded-full border-2 border-slate-500 mr-3 group-hover:border-blue-400 transition-colors flex items-center justify-center">
                      <div v-if="userAnswers[currentQuestionIndex] === oidx" 
                           class="w-2.5 h-2.5 bg-blue-400 rounded-full"></div>
                    </div>
                    <span class="text-slate-200 group-hover:text-white transition-colors">{{ option }}</span>
                  </label>
                </div>
              </div>

              <!-- Navigation -->
              <div class="flex justify-between items-center">
                <button type="button" 
                        @click="prevQuestion" 
                        :disabled="currentQuestionIndex === 0" 
                        class="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                  <i class="pi pi-chevron-left"></i>
                  Previous
                </button>
                
                <div class="flex gap-2">
                  <div v-for="(_, idx) in questions" 
                       :key="idx"
                       class="w-3 h-3 rounded-full transition-colors"
                       :class="idx === currentQuestionIndex ? 'bg-blue-400' : idx < currentQuestionIndex ? 'bg-green-400' : 'bg-slate-600'">
                  </div>
                </div>
                
                <button v-if="currentQuestionIndex < questions.length - 1"
                        type="button" 
                        @click="nextQuestion" 
                        class="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-colors">
                  Next
                  <i class="pi pi-chevron-right"></i>
                </button>
                
                <button v-else
                        type="submit" 
                        class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200">
                  <i class="pi pi-check"></i>
                  Submit Quiz
                </button>
              </div>
            </form>
          </div>

          <!-- Typing Test -->
          <div v-else-if="showTypingTest">
            <TypingTest :threshold="meta.typingTestThreshold" @result="onTypingTestResult" />
          </div>

          <!-- Results -->
          <div v-else-if="quizFinished" class="results-section">
            <div class="text-center mb-8">
              <div class="text-6xl mb-4">{{ passed ? '🎉' : '📚' }}</div>
              <h2 class="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Quiz Complete!
              </h2>
              <p class="text-xl mb-6" :class="passed ? 'text-green-400' : 'text-orange-400'">
                {{ passed ? 'Congratulations! You passed the quiz!' : 'Keep learning! You can try again.' }}
              </p>
              
              <!-- Score Display -->
              <div class="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 mb-8">
                <div class="text-5xl font-bold mb-2" :class="passed ? 'text-green-400' : 'text-orange-400'">
                  {{ scorePercent }}%
                </div>
                <div class="text-xl text-slate-300 mb-2">{{ score }} / {{ questions.length }} Correct</div>
                <div class="text-sm text-slate-400">{{ passed ? 'Well done!' : 'Try again to improve your score!' }}</div>
              </div>
            </div>

            <!-- Question Review -->
            <div class="mb-8">
              <h3 class="text-2xl font-bold text-white mb-6">📊 Detailed Review</h3>
              <div class="space-y-4 max-h-96 overflow-y-auto">
                <div v-for="(q, idx) in questions" :key="idx" 
                     class="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
                  <div class="flex items-start gap-4">
                    <div class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                         :class="userAnswers[idx] === q.answer ? 'bg-green-400 text-slate-900' : 'bg-red-400 text-white'">
                      {{ userAnswers[idx] === q.answer ? '✓' : '✗' }}
                    </div>
                    <div class="flex-1">
                      <div class="font-semibold text-white mb-3">Q{{ idx + 1 }}. {{ q.question }}</div>
                      <div class="space-y-2">
                        <div v-for="(opt, oidx) in q.options" :key="oidx" 
                             class="flex items-center gap-2 p-2 rounded-lg"
                             :class="{
                               'bg-green-400/20 text-green-400': oidx === q.answer,
                               'bg-red-400/20 text-red-400': userAnswers[idx] === oidx && oidx !== q.answer,
                               'text-slate-400': oidx !== q.answer && userAnswers[idx] !== oidx
                             }">
                          <span class="text-sm">
                            {{ oidx === q.answer ? '✓' : userAnswers[idx] === oidx ? '✗' : '' }}
                          </span>
                          <span>{{ opt }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- User Information -->
            <div class="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 mb-8">
              <h3 class="text-xl font-bold text-white mb-4">👤 Your Information</h3>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span class="text-slate-400">Name:</span>
                  <span class="text-blue-400 ml-2">{{ user.name }}</span>
                </div>
                <div>
                  <span class="text-slate-400">Email:</span>
                  <span class="text-blue-400 ml-2">{{ user.email }}</span>
                </div>
                <div>
                  <span class="text-slate-400">Contact:</span>
                  <span class="text-blue-400 ml-2">{{ user.contact }}</span>
                </div>
              </div>
            </div>

            <!-- Next Steps -->
            <div class="text-center">
              <div v-if="passed && meta.requiresTypingTest && !typingTestPassed" class="mb-6">
                <div class="bg-blue-500/20 border border-blue-500/50 p-6 rounded-2xl mb-4">
                  <h3 class="text-xl font-bold text-blue-400 mb-2">⚡ Next Challenge</h3>
                  <p class="text-slate-300 mb-4">Complete the typing test to unlock your full discount!</p>
                  <div class="text-sm text-slate-400">
                    Required: {{ meta.typingTestThreshold?.wpm || 30 }} WPM, {{ meta.typingTestThreshold?.accuracy || 90 }}% Accuracy
                  </div>
                </div>
                <button @click="startTypingTest" 
                        class="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-8 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200">
                  🎯 Start Typing Test
                </button>
              </div>

              <div v-else-if="passed && (!meta.requiresTypingTest || typingTestPassed)" class="mb-6">
                <div class="bg-green-500/20 border border-green-500/50 p-6 rounded-2xl mb-4">
                  <h3 class="text-xl font-bold text-green-400 mb-2">🎉 Congratulations!</h3>
                  <p class="text-slate-300 mb-2">You've earned a special discount on this course!</p>
                  <div class="text-2xl font-bold text-green-400">{{ meta.discount || 10 }}% OFF</div>
                </div>
                <button @click="$emit('passed')" 
                        class="bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 px-8 rounded-xl font-semibold hover:from-green-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200">
                  🎁 Claim Discount & Enroll
                </button>
              </div>

              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <button @click="resetQuiz" 
                        class="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-colors">
                  <i class="pi pi-refresh"></i>
                  Try Again
                </button>
                <button @click="closeModal" 
                        class="flex items-center gap-2 px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-xl font-semibold transition-colors">
                  <i class="pi pi-times"></i>
                  Close
                </button>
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

const emit = defineEmits(['passed', 'completed']);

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
const PASS_PERCENT = 70; // Increased from 60% to 70%
const QUIZ_TIME = 60 * 5; // Increased from 2 to 5 minutes

// Enhanced quiz metadata with more courses
const quizMeta = {
  'UI/UX Design': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 35, accuracy: 95 },
    discount: 15,
  },
  'Diploma in Computer': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 },
    discount: 10,
  },
  'Full Stack Web Development': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 40, accuracy: 95 },
    discount: 20,
  },
  'Python Programming': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 35, accuracy: 90 },
    discount: 15,
  },
  'Basic Web Development': {
    requiresTypingTest: false,
    discount: 10,
  },
  'Basic Digital Marketing': {
    requiresTypingTest: false,
    discount: 10,
  },
  'Foundation of Artificial Intelligence with Python': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 35, accuracy: 90 },
    discount: 15,
  },
  'Machine Learning Comprehensive Course': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 35, accuracy: 90 },
    discount: 15,
  },
  'Data Analysis with Python: From Basics to Advanced Techniques': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 35, accuracy: 90 },
    discount: 15,
  },
  'Foundations of Cybersecurity & Ethical Hacking': {
    requiresTypingTest: false,
    discount: 12,
  },
  'Basic Mobile App Development': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 },
    discount: 12,
  },
  'Foundations of Graphic Design': {
    requiresTypingTest: false,
    discount: 10,
  },
  'Basic Video Editing': {
    requiresTypingTest: false,
    discount: 10,
  },
  'Professional Video Editing': {
    requiresTypingTest: false,
    discount: 12,
  },
  'Professional Digital Marketing': {
    requiresTypingTest: false,
    discount: 12,
  },
  'Business Analytics with Tableau: Comprehensive Data Visualization Mastery': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 },
    discount: 15,
  },
  'Containerization and Version Control: DevOps Fundamentals': {
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 35, accuracy: 90 },
    discount: 15,
  },
};

// Get available questions for the course
const availableQuestions = computed(() => {
  return quizzes[props.courseName] || [];
});

// Timer computations
const formattedTime = computed(() => {
  const min = Math.floor(timer.value / 60).toString().padStart(2, '0');
  const sec = (timer.value % 60).toString().padStart(2, '0');
  return `${min}:${sec}`;
});

const timerPercent = computed(() => timer.value / QUIZ_TIME);
const timerCircumference = computed(() => 2 * Math.PI * 15.9155);
const timerOffset = computed(() => {
  const progress = timerPercent.value;
  return timerCircumference.value * (1 - progress);
});

const timerColorClass = computed(() => {
  if (timerPercent.value > 0.5) return 'text-green-400';
  if (timerPercent.value > 0.2) return 'text-yellow-400';
  return 'text-red-400';
});

const progressPercent = computed(() => ((currentQuestionIndex.value + 1) / questions.value.length) * 100);
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value] || {});
const scorePercent = computed(() => questions.value.length ? Math.round((score.value / questions.value.length) * 100) : 0);
const passed = computed(() => scorePercent.value >= PASS_PERCENT);

// Typing test state
const showTypingTest = ref(false);
const typingTestPassed = ref(false);

// Get meta for this course
const meta = computed(() => quizMeta[props.courseName] || { discount: 10 });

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
  let qset = availableQuestions.value || [];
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
  
  // Calculate score and prepare detailed results
  const detailedQuestions = [];
  const byDifficulty = {
    easy: { correct: 0, total: 0 },
    medium: { correct: 0, total: 0 },
    hard: { correct: 0, total: 0 }
  };
  
  questions.value.forEach((q, idx) => {
    const userAnswer = userAnswers.value[idx];
    const isCorrect = userAnswer === q.answer;
    
    // Assign difficulty based on question index if not provided
    let difficulty = q.difficulty || 'easy';
    if (!q.difficulty) {
      if (idx < questions.value.length * 0.4) difficulty = 'easy';
      else if (idx < questions.value.length * 0.8) difficulty = 'medium';
      else difficulty = 'hard';
    }
    
    if (isCorrect) sc++;
    
    // Track by difficulty
    byDifficulty[difficulty].total++;
    if (isCorrect) byDifficulty[difficulty].correct++;
    
    // Store detailed question data for review
    detailedQuestions.push({
      question: q.question,
      options: q.options,
      correctAnswer: q.answer,
      userAnswer: userAnswer,
      isCorrect: isCorrect,
      difficulty: difficulty
    });
  });
  
  score.value = sc;
  const scorePercent = Math.round((sc / questions.value.length) * 100);
  
  // Prepare results object
  const results = {
    score: scorePercent,
    correct: sc,
    total: questions.value.length,
    timeUsed: formatTime(QUIZ_TIME - timer.value),
    passed: scorePercent >= PASS_PERCENT,
    byDifficulty: byDifficulty,
    questions: detailedQuestions
  };
  
  // Emit completed event with detailed results
  emit('completed', results);
  
  quizFinished.value = true;
  quizStarted.value = false;
  showTypingTest.value = false;
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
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
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.quiz-interface {
  animation: slideIn 0.5s ease-out;
}

.results-section {
  animation: slideIn 0.5s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(71, 85, 105, 0.1);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(71, 85, 105, 0.5);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(71, 85, 105, 0.7);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .quiz-interface {
    padding: 0;
  }
  
  .results-section {
    padding: 0;
  }
  
  .grid-cols-1.md\\:grid-cols-2 {
    grid-template-columns: 1fr;
  }
  
  .grid-cols-1.md\\:grid-cols-3 {
    grid-template-columns: 1fr;
  }
  
  .text-4xl {
    font-size: 2.5rem;
  }
  
  .text-2xl {
    font-size: 1.5rem;
  }
}
</style>
