<template>
  <div class="quiz-exam-container">
    <!-- Quiz Started -->
    <div v-if="quizStarted && !quizFinished" class="quiz-fullscreen">
      <!-- Header -->
      <div class="quiz-header">
        <div class="quiz-header-content">
          <div class="quiz-info">
            <h1 class="quiz-title">{{ courseName }} - Quiz Assessment</h1>
            <p class="quiz-subtitle">Answer {{ questions.length }} questions to test your knowledge</p>
          </div>
          
         
        </div>
      </div>

      <!-- Question Content -->
      <div class="quiz-content">
        <div class="question-container">
          <div class="question-card">
            <!-- Question Header -->
            <div class="question-header">
              <div class="question-number">
                Question {{ currentQuestionIndex + 1 }}
              </div>
              <!-- timing progress -->
               <div class="quiz-stats">
            <div class="timer-container">
              <div class="timer-circle">
                <svg class="timer-svg" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#374151" stroke-width="8"/>
                  <circle cx="50" cy="50" r="45" fill="none" 
                          :stroke="timerColor" 
                          stroke-width="8" 
                          stroke-linecap="round"
                          :stroke-dasharray="timerCircumference"
                          :stroke-dashoffset="timerOffset"
                          transform="rotate(-90 50 50)"/>
                </svg>
                <div class="timer-text">
                  <span class="timer-value">{{ formattedTime }}</span>
                  
                </div>
              </div>
              <div class="progress-info">
              <div class="progress-bar-container">
                <div class="progress-bar" :style="{ width: progressPercent + '%' }"></div>
              </div>
              <span class="progress-text">{{ currentQuestionIndex + 1 }} / {{ questions.length }}</span>
            </div>
            </div>
            
            
          </div>
              <div class="question-difficulty" :class="currentQuestion.difficulty">
                <i class="pi pi-star"></i>
                {{ currentQuestion.difficulty }}
              </div>
            </div>

            <!-- Question Text -->
            <div class="question-text">
              {{ currentQuestion.question }}
            </div>

            <!-- Options -->
            <div class="options-container">
              <div
                v-for="(option, index) in currentQuestion.options"
                :key="index"
                class="option-item"
                :class="{ 'selected': selectedAnswer === index }"
                @click="selectAnswer(index)"
              >
                <div class="option-marker">{{ String.fromCharCode(65 + index) }}</div>
                <div class="option-text">{{ option }}</div>
              </div>
            </div>

            <!-- Navigation -->
            <div class="question-navigation">
              <button
                @click="previousQuestion"
                :disabled="currentQuestionIndex === 0"
                class="nav-btn prev-btn"
              >
                <i class="pi pi-chevron-left"></i>
                Previous
              </button>
              
              <div class="question-dots">
                <div
                  v-for="(question, index) in questions"
                  :key="index"
                  class="question-dot"
                  :class="{
                    'current': index === currentQuestionIndex,
                    'answered': userAnswers[index] !== undefined,
                    'unanswered': userAnswers[index] === undefined
                  }"
                  @click="goToQuestion(index)"
                >
                  {{ index + 1 }}
                </div>
              </div>
              
              <button
                @click="nextQuestion"
                class="nav-btn next-btn"
                :disabled="currentQuestionIndex === questions.length - 1 && !canFinish"
              >
                <span v-if="currentQuestionIndex === questions.length - 1">
                  <i class="pi pi-check"></i>
                  Finish Quiz
                </span>
                <span v-else>
                  Next
                  <i class="pi pi-chevron-right"></i>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Start Screen -->
    <div v-else-if="!quizStarted && !quizFinished" class="start-screen">
      <div class="start-card">
        <div class="start-header">
          <div class="start-icon">
            <i class="pi pi-question-circle"></i>
          </div>
          <h2 class="start-title">Quiz Assessment</h2>
          <div class="course-badge">{{ courseName }}</div>
        </div>

        <div class="quiz-overview">
          <div class="overview-grid">
            <div class="overview-item">
              <div class="overview-icon">
                <i class="pi pi-list"></i>
              </div>
              <div class="overview-content">
                <div class="overview-value">{{ questions.length }}</div>
                <div class="overview-label">Questions</div>
              </div>
            </div>
            <div class="overview-item">
              <div class="overview-icon">
                <i class="pi pi-clock"></i>
              </div>
              <div class="overview-content">
                <div class="overview-value">{{ timeLimit }}</div>
                <div class="overview-label">Minutes</div>
              </div>
            </div>
            <div class="overview-item">
              <div class="overview-icon">
                <i class="pi pi-target"></i>
              </div>
              <div class="overview-content">
                <div class="overview-value">{{ passingScore }}%</div>
                <div class="overview-label">Pass Score</div>
              </div>
            </div>
          </div>
        </div>

        <div class="difficulty-breakdown">
          <h3>Question Difficulty</h3>
          <div class="difficulty-grid">
            <div class="difficulty-item easy">
              <div class="difficulty-count">{{ difficultyCount.easy }}</div>
              <div class="difficulty-label">Easy Questions</div>
              <div class="difficulty-reward">{{ adminConfig.easyReward }}% each</div>
            </div>
            <div class="difficulty-item medium">
              <div class="difficulty-count">{{ difficultyCount.medium }}</div>
              <div class="difficulty-label">Medium Questions</div>
              <div class="difficulty-reward">{{ adminConfig.mediumReward }}% each</div>
            </div>
            <div class="difficulty-item hard">
              <div class="difficulty-count">{{ difficultyCount.hard }}</div>
              <div class="difficulty-label">Hard Questions</div>
              <div class="difficulty-reward">{{ adminConfig.hardReward }}% each</div>
            </div>
          </div>
        </div>

        <div class="start-actions">
          <button @click="$router.go(-1)" class="back-btn">
            <i class="pi pi-arrow-left"></i>
            Back to Selection
          </button>
          <button @click="startQuiz" class="start-quiz-btn">
            <i class="pi pi-play"></i>
            Start Quiz
          </button>
        </div>
      </div>
    </div>

    <!-- Results Screen -->
    <div v-else-if="quizFinished" class="results-screen">
      <div class="results-card">
        <div class="results-header">
          <div class="results-icon" :class="{ 'passed': passed, 'failed': !passed }">
            {{ passed ? '🎉' : '📚' }}
          </div>
          <h2 class="results-title">Quiz Complete!</h2>
          <br>
          <p class="results-subtitle">{{ passed ? 'Congratulations! You passed!' : 'Keep studying and try again!' }}</p>
        </div>

        <!-- Score Circle -->
        <div class="score-circle">
          <svg viewBox="0 0 200 200" class="circle-svg">
            <circle cx="100" cy="100" r="80" fill="none" stroke="#374151" stroke-width="12"/>
            <circle cx="100" cy="100" r="80" fill="none" 
                    :stroke="scoreColor" 
                    stroke-width="12" 
                    stroke-linecap="round"
                    :stroke-dasharray="scoreCircumference"
                    :stroke-dashoffset="scoreOffset"
                    transform="rotate(-90 100 100)"/>
          </svg>
          <div class="score-content">
            <div class="score-value">{{ finalScore }}%</div>
            <div class="score-label">Final Score</div>
          </div>
        </div>

        <!-- Performance Breakdown -->
        <div class="performance-grid">
          <div class="performance-item">
            <div class="performance-icon easy">
              <i class="pi pi-star"></i>
            </div>
            <div class="performance-content">
              <div class="performance-value">{{ performanceStats.easy.correct }}/{{ performanceStats.easy.total }}</div>
              <div class="performance-label">Easy Questions</div>
              <div class="performance-reward">+{{ performanceStats.easy.earned }}% earned</div>
            </div>
          </div>
          <div class="performance-item">
            <div class="performance-icon medium">
              <i class="pi pi-star"></i>
            </div>
            <div class="performance-content">
              <div class="performance-value">{{ performanceStats.medium.correct }}/{{ performanceStats.medium.total }}</div>
              <div class="performance-label">Medium Questions</div>
              <div class="performance-reward">+{{ performanceStats.medium.earned }}% earned</div>
            </div>
          </div>
          <div class="performance-item">
            <div class="performance-icon hard">
              <i class="pi pi-star"></i>
            </div>
            <div class="performance-content">
              <div class="performance-value">{{ performanceStats.hard.correct }}/{{ performanceStats.hard.total }}</div>
              <div class="performance-label">Hard Questions</div>
              <div class="performance-reward">+{{ performanceStats.hard.earned }}% earned</div>
            </div>
          </div>
        </div>

        <!-- Discount Information -->
        <div class="discount-card" :class="{ 'has-discount': earnedDiscount > 0 }">
          <div class="discount-header">
            <i class="pi pi-gift"></i>
            <h3>Course Discount</h3>
          </div>
          <div v-if="earnedDiscount > 0" class="discount-content">
            <div class="discount-value">{{ earnedDiscount }}% OFF</div>
            <div class="discount-description">
              Congratulations! You've earned a {{ earnedDiscount }}% discount on the course enrollment.
            </div>
          </div>
          <div v-else class="discount-content">
            <div class="discount-value">No Discount</div>
            <div class="discount-description">
              Score {{ adminConfig.minPassScore }}% or higher to earn course discounts.
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="results-actions">
          <button @click="retryQuiz" class="retry-btn">
            <i class="pi pi-refresh"></i>
            Retry Quiz
          </button>
          <button @click="viewAnswers" class="review-btn">
            <i class="pi pi-eye"></i>
            Review Answers
          </button>
          <button @click="goToEnrollment" class="enroll-btn" :class="{ 'discounted': earnedDiscount > 0 }">
            <i class="pi pi-shopping-cart"></i>
            {{ earnedDiscount > 0 ? `Enroll with ${earnedDiscount}% OFF` : 'Enroll in Course' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const courseName = route.query.course || 'General Course'

// Quiz State
const quizStarted = ref(false)
const quizFinished = ref(false)
const currentQuestionIndex = ref(0)
const selectedAnswer = ref(null)
const userAnswers = ref({})
const timeLeft = ref(0)
const timeLimit = ref(15) // minutes
const passingScore = ref(70)
const timer = ref(null)

// Admin Configuration
const adminConfig = ref({
  easyReward: 2,
  mediumReward: 5,
  hardReward: 10,
  excellentDiscount: 15,
  goodDiscount: 10,
  passDiscount: 5,
  minPassScore: 70
})

// Sample Questions with Difficulty
const questions = ref([
  {
    question: "What is the primary purpose of HTML in web development?",
    options: ["To style web pages", "To create the structure of web pages", "To add interactivity", "To manage databases"],
    correct: 1,
    difficulty: "easy"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    options: ["background-color", "font-color", "text-color", "color"],
    correct: 3,
    difficulty: "easy"
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Advanced Programming Interface", "Application Protocol Interface", "Advanced Protocol Interface"],
    correct: 0,
    difficulty: "easy"
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Undefined"],
    correct: 2,
    difficulty: "medium"
  },
  {
    question: "What is the purpose of the 'this' keyword in JavaScript?",
    options: ["To create a new object", "To refer to the current object", "To define a function", "To declare a variable"],
    correct: 1,
    difficulty: "medium"
  },
  {
    question: "Which HTTP method is used to update existing data on a server?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correct: 2,
    difficulty: "medium"
  },
  {
    question: "What is the Big O notation for the worst-case time complexity of QuickSort?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(2^n)"],
    correct: 2,
    difficulty: "hard"
  },
  {
    question: "Which design pattern is used to create a single instance of a class?",
    options: ["Factory Pattern", "Observer Pattern", "Singleton Pattern", "Strategy Pattern"],
    correct: 2,
    difficulty: "hard"
  },
  {
    question: "What is the difference between synchronous and asynchronous programming?",
    options: ["No difference", "Synchronous blocks execution, asynchronous doesn't", "Asynchronous blocks execution, synchronous doesn't", "Both block execution"],
    correct: 1,
    difficulty: "hard"
  },
  {
    question: "Which of the following best describes REST API principles?",
    options: ["Stateful, Complex", "Stateless, Simple", "Stateful, Simple", "Stateless, Complex"],
    correct: 1,
    difficulty: "medium"
  }
])

// Computed Properties
const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])

const difficultyCount = computed(() => {
  const counts = { easy: 0, medium: 0, hard: 0 }
  questions.value.forEach(q => counts[q.difficulty]++)
  return counts
})

const progressPercent = computed(() => {
  return Math.round(((currentQuestionIndex.value + 1) / questions.value.length) * 100)
})

const formattedTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60)
  const seconds = timeLeft.value % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
})

const timerCircumference = computed(() => 2 * Math.PI * 45)
const timerOffset = computed(() => {
  const progress = timeLeft.value / (timeLimit.value * 60)
  return timerCircumference.value * (1 - progress)
})

const timerColor = computed(() => {
  const progress = timeLeft.value / (timeLimit.value * 60)
  if (progress > 0.5) return '#4fba32' // Brand green
  if (progress > 0.25) return '#f59e0b'
  return '#ef4444'
})

const canFinish = computed(() => {
  return Object.keys(userAnswers.value).length === questions.value.length
})

const finalScore = computed(() => {
  if (!quizFinished.value) return 0
  
  let totalEarned = 0
  const stats = performanceStats.value
  
  totalEarned += stats.easy.earned
  totalEarned += stats.medium.earned
  totalEarned += stats.hard.earned
  
  return Math.round(totalEarned)
})

const performanceStats = computed(() => {
  const stats = {
    easy: { correct: 0, total: 0, earned: 0 },
    medium: { correct: 0, total: 0, earned: 0 },
    hard: { correct: 0, total: 0, earned: 0 }
  }
  
  questions.value.forEach((question, index) => {
    const difficulty = question.difficulty
    stats[difficulty].total++
    
    if (userAnswers.value[index] === question.correct) {
      stats[difficulty].correct++
      stats[difficulty].earned += adminConfig.value[`${difficulty}Reward`]
    }
  })
  
  return stats
})

const passed = computed(() => finalScore.value >= passingScore.value)

const earnedDiscount = computed(() => {
  if (finalScore.value >= 90) return adminConfig.value.excellentDiscount
  if (finalScore.value >= 80) return adminConfig.value.goodDiscount
  if (finalScore.value >= 70) return adminConfig.value.passDiscount
  return 0
})

const scoreColor = computed(() => {
  if (finalScore.value >= 90) return '#4fba32' // Brand green
  if (finalScore.value >= 80) return '#3fa3e1' // Brand blue
  if (finalScore.value >= 70) return '#f59e0b'
  return '#ef4444'
})

const scoreCircumference = computed(() => 2 * Math.PI * 80)
const scoreOffset = computed(() => {
  const progress = finalScore.value / 100
  return scoreCircumference.value * (1 - progress)
})

// Methods
function startQuiz() {
  quizStarted.value = true
  timeLeft.value = timeLimit.value * 60
  startTimer()
}

function startTimer() {
  timer.value = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      finishQuiz()
    }
  }, 1000)
}

function selectAnswer(answerIndex) {
  selectedAnswer.value = answerIndex
  userAnswers.value[currentQuestionIndex.value] = answerIndex
}

function nextQuestion() {
  if (currentQuestionIndex.value < questions.value.length - 1) {
    currentQuestionIndex.value++
    selectedAnswer.value = userAnswers.value[currentQuestionIndex.value] || null
  } else {
    finishQuiz()
  }
}

function previousQuestion() {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
    selectedAnswer.value = userAnswers.value[currentQuestionIndex.value] || null
  }
}

function goToQuestion(index) {
  currentQuestionIndex.value = index
  selectedAnswer.value = userAnswers.value[index] || null
}

function finishQuiz() {
  if (timer.value) {
    clearInterval(timer.value)
  }
  quizFinished.value = true
}

function retryQuiz() {
  quizStarted.value = false
  quizFinished.value = false
  currentQuestionIndex.value = 0
  selectedAnswer.value = null
  userAnswers.value = {}
  timeLeft.value = 0
  if (timer.value) {
    clearInterval(timer.value)
  }
}

function viewAnswers() {
  // Implementation for answer review
  console.log('View answers clicked')
}

function goToEnrollment() {
  router.push({
    name: 'Contact',
    query: {
      course: courseName,
      discount: earnedDiscount.value,
      score: finalScore.value
    }
  })
}

onMounted(() => {
  // Initialize selected answer if returning to question
  selectedAnswer.value = userAnswers.value[currentQuestionIndex.value] || null
})

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style scoped>
.quiz-exam-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%); /* Enhanced gradient for better visibility */
  color: #1e293b;
  font-family: 'Inter', system-ui, sans-serif;
  letter-spacing: 0.01em;
  padding-top: 80px; /* Add padding to account for the main site's navbar */
  position: relative;
}

.quiz-exam-container::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 20% 20%, rgba(79, 186, 50, 0.03) 0%, transparent 20%),
    radial-gradient(circle at 80% 80%, rgba(63, 163, 225, 0.03) 0%, transparent 20%);
  pointer-events: none;
}

.quiz-fullscreen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
}

.quiz-header {
  background: white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem 1rem;
  position: relative; /* Changed from sticky to fixed for consistent positioning */
  
  z-index: 10; /* Higher z-index to ensure it's above content */
  border-bottom: 2px solid rgba(63, 163, 225, 0.3);
}

.quiz-header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quiz-title {
  font-size: 2rem;
  font-weight: 800;
  color: #4fba32; /* Brand green for better brand identity */
  margin: 0;
  letter-spacing: 0.01em;
  position: relative;
  z-index: 15;
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
}

.quiz-subtitle {
  color: #3fa3e1; /* Brand blue for better consistency */
  margin: 0.25rem 0 0 0;
  font-size: 1.2rem;
  font-weight: 600;
  position: relative;
  z-index: 15;
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  text-shadow: 0 0.5px 0.5px rgba(0, 0, 0, 0.05);
}

.quiz-stats {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.timer-container {
  position: relative;
}

.timer-circle {
  width: 80px;
  height: 80px;
  position: relative;
}

.timer-svg {
  width: 100%;
  height: 100%;
}

.timer-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.timer-value {
  display: block;
  font-size: 1rem;
  font-weight: 700;
  color: #4fba32; /* Brand green color */
}

.timer-label {
  font-size: 0.7rem;
  color: #4b5563; /* Darker text for better readability */
}

.progress-bar-container {
  width: 200px;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #4fba32, #3fa3e1); /* Brand gradient */
  transition: width 0.3s ease;
}

.progress-text {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #374151; /* Darker text for better readability */
  font-weight: 500;
}

.quiz-content {
  flex: 1;
  display: flex;
  /* align-items: flex-start; Changed from center to allow proper scrolling */
  justify-content: center;
  padding: 2rem;
 
}

.question-container {
  max-width: 85%;
  /* width: 100%; */
  
}

.question-card {
  background: white;
  border-radius: 24px;
  padding: 3rem;
  border: 2px solid rgba(63, 163, 225, 0.3);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  margin-top: 1px; 
  margin-bottom: 50px;
  width: 100%;

}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.question-number {
  font-size: 1.4rem;
  font-weight: 700;
  color: #4fba32; /* Brand green */
  background: rgba(79, 186, 50, 0.1);
  padding: 0.5rem 1.2rem;
  border-radius: 12px;
  display: inline-block;
  border: 2px solid rgba(79, 186, 50, 0.2);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.question-difficulty {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  border-radius: 20px;
  font-size: 1rem;
  font-weight: 700;
  text-transform: capitalize;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.question-difficulty.easy {
  background: linear-gradient(135deg, rgba(79, 186, 50, 0.25), rgba(79, 186, 50, 0.15));
  color: #4fba32; /* Brand green */
}

.question-difficulty.medium {
  background: linear-gradient(135deg, rgba(63, 163, 225, 0.25), rgba(63, 163, 225, 0.15));
  color: #3fa3e1; /* Brand blue */
}

.question-difficulty.hard {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(239, 68, 68, 0.15));
  color: #ef4444; /* Keep red for hard difficulty */
}

.question-text {
  font-size: 1.5rem;
  line-height: 1.6;
  color: #1f2937; /* Dark gray color for better readability */
  font-weight: 700;
  margin: 2rem 0;
  padding: 0.7rem;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
}

.options-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 3rem;
}

.option-item {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 0.7rem;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  margin-bottom: 1rem;
  position: relative;
  overflow: hidden;
}

.option-item:hover {
  background: #f9fafb;
  border-color: #4fba32;
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-3px);
}

.option-item.selected {
  background: rgba(79, 186, 50, 0.08);
  border-color: #4fba32; /* Brand green */
  box-shadow: 0 0 0 3px rgba(79, 186, 50, 0.25);
}

.option-item.selected::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 40px 40px 0;
  border-color: transparent #4fba32 transparent transparent;
}

.option-marker {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.1rem;
  color: #4fba32; /* Brand green */
  flex-shrink: 0;
  border: 2px solid #e2e8f0;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.option-item:hover .option-marker {
  transform: scale(1.05);
  box-shadow: 0 4px 8px rgba(79, 186, 50, 0.2);
}

.option-item.selected .option-marker {
  background: #4fba32; /* Brand green */
  color: white;
  border-color: white;
  box-shadow: 0 0 0 4px rgba(79, 186, 50, 0.3);
}

.option-text {
  flex: 1;
  font-size: 1.2rem;
  color: #334155; /* Slate gray - good for readability */
  font-weight: 600;
  line-height: 1.6;
  padding-left: 0.5rem;
}

.question-navigation {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 1rem 1rem;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
  min-width: 100px;
  justify-content: center;
}

.prev-btn {
  background: white;
  color: #3fa3e1; /* Brand blue instead of light gray */
  border: 1px solid #3fa3e1;
}

.prev-btn:hover:not(:disabled) {
  background: rgba(63, 163, 225, 0.1);
  box-shadow: 0 4px 12px rgba(63, 163, 225, 0.2);
}

.next-btn {
  background: linear-gradient(135deg, #4fba32, #3fa3e1); /* Brand gradient */
  color: white;
  border: 1px solid transparent;
}

.next-btn:hover:not(:disabled) {
  box-shadow: 0 4px 15px rgba(79, 186, 50, 0.3);
}

.nav-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.question-dots {
  display: flex;
  gap: 0.2rem;
  flex-wrap: wrap;
  justify-content: center;
  background: rgba(255, 255, 255, 0.8);
  padding: .5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid #e2e8f0;
}

.question-dot {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.question-dot.current {
  background: #4fba32; /* Brand green instead of generic green */
  color: white;
  transform: scale(1.1);
  box-shadow: 0 3px 8px rgba(79, 186, 50, 0.4);
  border: 2px solid white;
}

.question-dot.answered {
  background: rgba(79, 186, 50, 0.2);
  color: #4fba32; /* Brand green */
  border: 2px solid #4fba32;
}

.question-dot.unanswered {
  background: white;
  color: #64748b;
  border: 2px solid #e2e8f0;
}

.start-screen {
  min-height: calc(100vh - 80px); /* Adjust height to account for the padding-top on container */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative; /* Ensure proper stacking context */
  z-index: 1; /* Lower than the main navigation */
}

.start-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(63, 163, 225, 0.3);
  max-width: 600px;
  width: 100%;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.start-header {
  margin-bottom: 2rem;
}

.start-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #10b981, #059669);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 1rem;
}

.start-title {
  font-size: 2.75rem;
  font-weight: 900;
  color: #4fba32; /* Using solid brand color for better visibility */
  margin: 0.75rem 0 1.25rem 0;
  letter-spacing: 0.01em;
  position: relative;
  display: inline-block;
  padding: 0.25rem 1.5rem;
  border-bottom: 3px solid #3fa3e1;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.05);
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
}

.start-subtitle {
  color: #1f2937; /* Darker text for better visibility */
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.course-badge {
  background: linear-gradient(135deg, #4fba32, #3fa3e1);
  color: white;
  font-size: 1.6rem;
  font-weight: 800;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  display: inline-block;
  margin: 1rem 0 2rem 0;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  letter-spacing: 0.02em;
  border: 2px solid rgba(255, 255, 255, 0.5);
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.3);
}

.quiz-overview {
  margin-bottom: 2rem;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.overview-item {
  background: rgba(255, 255, 255, 0.05);
  padding: 2rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.overview-icon {
  width: 40px;
  height: 40px;
  background: #10b981;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.overview-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #10b981;
}

.overview-label {
  color: #94a3b8;
  font-size: 0.9rem;
}

.difficulty-breakdown {
  margin-bottom: 2rem;
}

.difficulty-breakdown h3 {
  color: #111827;
  margin-bottom: 1rem;
  font-size: 1.5rem;
  font-weight: 700;
}

.difficulty-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.difficulty-item {
  padding: 1.25rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.95);
}

.difficulty-item.easy {
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.4);
}

.difficulty-item.medium {
  background: rgba(245, 158, 11, 0.15);
  border: 1px solid rgba(245, 158, 11, 0.4);
}

.difficulty-item.hard {
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.4);
}

.difficulty-count {
  font-size: 1.75rem;
  font-weight: 800;
  color: #111827;
}

.difficulty-label {
  color: #1f2937;
  font-size: 1rem;
  margin: 0.5rem 0;
  font-weight: 600;
}

.difficulty-reward {
  color: #0d9488;
  font-size: 0.9rem;
  font-weight: 700;
}

.start-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 12px;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.3s ease;
}

.start-quiz-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #10b981, #059669);
  border: none;
  border-radius: 12px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
}

.back-btn:hover, .start-quiz-btn:hover {
  transform: translateY(-2px);
}

.results-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: #f0f9ff; /* Light blue tinted background for better contrast */
  position: relative;
  z-index: 5;
  padding-top: 100px; /* Extra padding at top to avoid nav overlap */
}

.results-card {
  background: #ffffff;
  border-radius: 24px;
  padding: 3rem;
  border: 2px solid #4fba32;
  max-width: 800px;
  width: 100%;
  text-align: center;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 10;
}

.results-header {
  margin-bottom: 2rem;
}

.results-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.results-title {
  font-size: 2rem;
  font-weight: 700;
  color: #4fba32; /* Using solid brand color for better visibility */
  margin-bottom: 0.75rem;
  padding: 0.25rem 1.5rem;
  display: inline-block;
  position: relative;
  border-bottom: 3px solid #3fa3e1;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.results-subtitle {
  color: #1f2937;
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  padding: 0.5rem 1rem;
  background: #f1f5f9;
  border-radius: 8px;
  display: inline-block;
}

.score-circle {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto 3rem;
  filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.1));
}

.circle-svg {
  width: 100%;
  height: 100%;
  animation: pulse 3s infinite ease-in-out;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.03); }
  100% { transform: scale(1); }
}

.score-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.score-value {
  font-size: 2.5rem;
  font-weight: 900;
  color: #4fba32;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.05);
  /* Add a highlight effect for the score */
  background-color: rgba(79, 186, 50, 0.1);
  padding: 0.1rem 1rem;
  border-radius: 8px;
  display: inline-block;
  border: 2px solid rgba(79, 186, 50, 0.15);
}

.score-label {
  color: #334155;
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 0.25rem;
}

.performance-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.performance-item {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 16px;
  border: 2px solid #4fba32;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.performance-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.performance-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.25rem;
  font-size: 1.5rem;
  color: white;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.performance-icon.easy {
  background: linear-gradient(135deg, #10b981, #059669);
}

.performance-icon.medium {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.performance-icon.hard {
  background: linear-gradient(135deg, #ef4444, #b91c1c);
}

.performance-value {
  font-size: 1.8rem;
  font-weight: 800;
  color: #1e293b;
}

.performance-label {
  color: #475569;
  font-size: 1rem;
  font-weight: 600;
  margin: 0.75rem 0;
}

.performance-reward {
  color: #4fba32;
  font-size: 1rem;
  font-weight: 700;
  padding: 0.35rem 0.75rem;
  background: rgba(79, 186, 50, 0.1);
  border-radius: 4px;
  display: inline-block;
}

.discount-card {
  background: #ffffff;
  padding: 2rem;
  border-radius: 16px;
  margin-bottom: 2rem;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.discount-card.has-discount {
  background: linear-gradient(135deg, rgba(79, 186, 50, 0.1), rgba(63, 163, 225, 0.1));
  border: 2px solid #4fba32;
  box-shadow: 0 8px 24px rgba(79, 186, 50, 0.15);
}

.discount-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.discount-header h3 {
  color: #111827;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.discount-header i {
  font-size: 1.75rem;
  color: #4fba32;
}

.discount-value {
  font-size: 2rem;
  font-weight: 800;
  color: #4fba32; /* Solid color instead of gradient for better visibility */
  margin-bottom: 0.75rem;
  display: inline-block;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 0.25rem 1rem;
  background-color: rgba(79, 186, 50, 0.1);
  border-radius: 8px;
  border: 2px solid rgba(79, 186, 50, 0.2);
}

.discount-description {
  color: #475569;
  font-size: 1.1rem;
  font-weight: 500;
  line-height: 1.5;
  padding: 0.5rem 1rem;
  background: #f8fafc;
  border-radius: 6px;
  display: inline-block;
}

.results-actions {
  display: flex;
  gap: 1.25rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.retry-btn, .review-btn, .enroll-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2.25rem;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.retry-btn:hover, .review-btn:hover, .enroll-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.retry-btn {
  background: #ffffff;
  color: #f59e0b;
  border: 2px solid #f59e0b;
}

.review-btn {
  background: #ffffff;
  color: #3fa3e1;
  border: 2px solid #3fa3e1;
}

.enroll-btn {
  background: linear-gradient(135deg, #4fba32, #3fa3e1);
  color: white;
  border: 2px solid transparent;
}

.enroll-btn.discounted {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.results-actions button:hover {
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .quiz-header-content {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .quiz-stats {
    flex-direction: column;
    gap: 1rem;
  }
  
  .overview-grid, .difficulty-grid, .performance-grid {
    grid-template-columns: 1fr;
  }
  
  .question-navigation {
    flex-direction: column;
    gap: 1rem;
  }
  
  .start-actions, .results-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .quiz-content {
    padding: 1rem;
    padding-top: 110px;
  }
  
  .question-card {
    padding: 1.5rem;
  }
  
  .option-item {
    padding: 1.2rem;
  }
  
  .question-text {
    font-size: 1.3rem;
    padding: 1rem;
  }
  
  .question-dots {
    padding: 0.75rem;
  }
  
  .question-dot {
    width: 35px;
    height: 35px;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .quiz-title {
    font-size: 1.6rem;
  }
  
  .quiz-subtitle {
    font-size: 1rem;
  }
  
  .option-marker {
    width: 40px;
    height: 40px;
  }
  
  .option-text {
    font-size: 1.1rem;
  }
  
  .nav-btn {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
    min-width: 120px;
  }
}
</style>
