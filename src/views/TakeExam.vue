<template>
  <div class="exam-container">
    <!-- Quiz Mode -->
    <div v-if="!showTypingTest" class="quiz-fullscreen">
      <!-- Header -->
      <div class="exam-header">
        <div class="exam-header-content">
          <div class="exam-info">
            <h1 class="exam-title">{{ courseName }} - Level {{ currentLevel }}</h1>
            <p class="exam-subtitle">{{ examMeta.description }}</p>
          </div>
          
          <!-- Timer & Progress -->
          <div class="exam-stats">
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
                  <span class="timer-label">Time Left</span>
                </div>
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
      </div>

      <!-- Quiz Content -->
      <div class="quiz-content">
        <!-- Start Screen -->
        <div v-if="!quizStarted && !quizFinished" class="start-screen">
          <div class="start-card">
            <div class="level-badge">Level {{ currentLevel }}</div>
            <h2 class="start-title">{{ courseName }}</h2>
            <p class="start-description">{{ examMeta.description }}</p>
            
            <div class="exam-features">
              <div class="feature-grid">
                <div class="feature-item">
                  <div class="feature-icon">⏱️</div>
                  <div class="feature-text">
                    <div class="feature-title">{{ examMeta.duration }}</div>
                    <div class="feature-subtitle">Duration</div>
                  </div>
                </div>
                <div class="feature-item">
                  <div class="feature-icon">📝</div>
                  <div class="feature-text">
                    <div class="feature-title">{{ availableQuestions.length }}</div>
                    <div class="feature-subtitle">Questions</div>
                  </div>
                </div>
                <div class="feature-item">
                  <div class="feature-icon">🎯</div>
                  <div class="feature-text">
                    <div class="feature-title">{{ examMeta.passPercent }}%</div>
                    <div class="feature-subtitle">Pass Score</div>
                  </div>
                </div>
                <div class="feature-item">
                  <div class="feature-icon">💰</div>
                  <div class="feature-text">
                    <div class="feature-title">{{ examMeta.discount }}%</div>
                    <div class="feature-subtitle">Discount</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- User Form -->
            <form @submit.prevent="startQuiz" class="user-form">
              <div class="form-group">
                <label>Full Name</label>
                <input v-model="user.name" type="text" required placeholder="Enter your full name">
              </div>
              <div class="form-group">
                <label>Email Address</label>
                <input v-model="user.email" type="email" required placeholder="Enter your email">
              </div>
              <div class="form-group">
                <label>Contact Number</label>
                <input v-model="user.contact" type="tel" required placeholder="Enter your phone number">
              </div>
              
              <button type="submit" class="start-btn">
                🚀 Start Level {{ currentLevel }} Exam
              </button>
            </form>
          </div>
        </div>

        <!-- Question Display -->
        <div v-else-if="quizStarted && !quizFinished && questions.length > 0" class="question-screen">
          <div class="question-card">
            <div class="question-header">
              <span class="question-number">Question {{ currentQuestionIndex + 1 }}</span>
              <div class="difficulty-badge" :class="currentQuestion.difficulty">
                {{ currentQuestion.difficulty }}
              </div>
            </div>
            
            <div class="question-content">
              <h3 class="question-text">{{ currentQuestion.question }}</h3>
              
              <div class="options-grid">
                <label v-for="(option, index) in currentQuestion.options" 
                       :key="index"
                       class="option-card"
                       :class="{ 'selected': userAnswers[currentQuestionIndex] === index }">
                  <input type="radio" 
                         :name="'q' + currentQuestionIndex" 
                         :value="index" 
                         v-model="userAnswers[currentQuestionIndex]">
                  <div class="option-content">
                    <div class="option-indicator">{{ String.fromCharCode(65 + index) }}</div>
                    <div class="option-text">{{ option }}</div>
                  </div>
                </label>
              </div>
            </div>

            <div class="question-navigation">
              <button @click="prevQuestion" 
                      :disabled="currentQuestionIndex === 0"
                      class="nav-btn prev-btn">
                <i class="icon">←</i> Previous
              </button>
              
              <div class="question-dots">
                <button v-for="(_, index) in questions" 
                        :key="index"
                        @click="goToQuestion(index)"
                        class="question-dot"
                        :class="{
                          'current': index === currentQuestionIndex,
                          'answered': userAnswers[index] !== null,
                          'unanswered': userAnswers[index] === null
                        }">
                  {{ index + 1 }}
                </button>
              </div>
              
              <button v-if="currentQuestionIndex < questions.length - 1"
                      @click="nextQuestion"
                      class="nav-btn next-btn">
                Next <i class="icon">→</i>
              </button>
              
              <button v-else @click="submitQuiz" class="nav-btn submit-btn">
                Submit Exam <i class="icon">✓</i>
              </button>
            </div>
          </div>
        </div>

        <!-- Results Screen -->
        <div v-else-if="quizFinished" class="results-screen">
          <div class="results-card">
            <div class="results-header">
              <div class="results-icon">{{ passed ? '🎉' : '📚' }}</div>
              <h2 class="results-title">Level {{ currentLevel }} Complete!</h2>
              <p class="results-subtitle">{{ passed ? 'Congratulations! You passed!' : 'Keep learning and try again!' }}</p>
            </div>

            <div class="score-display">
              <div class="score-circle">
                <svg viewBox="0 0 100 100" class="score-svg">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#374151" stroke-width="8"/>
                  <circle cx="50" cy="50" r="45" fill="none" 
                          :stroke="passed ? '#10B981' : '#F59E0B'" 
                          stroke-width="8" 
                          stroke-linecap="round"
                          :stroke-dasharray="scoreCircumference"
                          :stroke-dashoffset="scoreOffset"
                          transform="rotate(-90 50 50)"/>
                </svg>
                <div class="score-text">
                  <span class="score-value">{{ scorePercent }}%</span>
                  <span class="score-label">{{ score }}/{{ questions.length }}</span>
                </div>
              </div>
            </div>

            <div class="performance-stats">
              <div class="stat-item">
                <div class="stat-icon">⚡</div>
                <div class="stat-content">
                  <div class="stat-value">{{ Math.round((questions.length / (totalTime / 60)) * 100) / 100 }}</div>
                  <div class="stat-label">Questions/Min</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-icon">🎯</div>
                <div class="stat-content">
                  <div class="stat-value">{{ Math.round((score / questions.length) * 100) }}%</div>
                  <div class="stat-label">Accuracy</div>
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-icon">⏱️</div>
                <div class="stat-content">
                  <div class="stat-value">{{ Math.floor(totalTime / 60) }}m {{ totalTime % 60 }}s</div>
                  <div class="stat-label">Total Time</div>
                </div>
              </div>
            </div>

            <!-- Next Steps -->
            <div class="next-steps">
              <div v-if="passed && hasNextLevel" class="next-level-card">
                <h3>🚀 Ready for Next Level?</h3>
                <p>You've mastered Level {{ currentLevel }}. Challenge yourself with Level {{ currentLevel + 1 }}!</p>
                <button @click="goToNextLevel" class="next-level-btn">
                  Start Level {{ currentLevel + 1 }}
                </button>
              </div>
              
              <div v-else-if="passed && examMeta.requiresTypingTest && !typingTestPassed" class="typing-test-card">
                <h3>⚡ Typing Challenge</h3>
                <p>Complete the typing test to unlock your full discount!</p>
                <div class="typing-requirements">
                  <span>Required: {{ examMeta.typingTestThreshold.wpm }} WPM</span>
                  <span>Accuracy: {{ examMeta.typingTestThreshold.accuracy }}%</span>
                </div>
                <button @click="startTypingTest" class="typing-test-btn">
                  Start Typing Test
                </button>
              </div>
              
              <div v-else-if="passed && (!examMeta.requiresTypingTest || typingTestPassed)" class="success-card">
                <h3>🎁 Congratulations!</h3>
                <p>You've earned a special discount!</p>
                <div class="discount-badge">{{ examMeta.discount }}% OFF</div>
                <button @click="claimDiscount" class="claim-btn">
                  Claim Discount & Enroll
                </button>
              </div>
            </div>

            <div class="action-buttons">
              <button @click="reviewAnswers" class="review-btn">📊 Review Answers</button>
              <button @click="retakeExam" class="retry-btn">🔄 Retake Exam</button>
              <button @click="exitExam" class="exit-btn">← Back to Course</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Typing Test Mode -->
    <div v-else class="typing-test-fullscreen">
      <FullPageTypingTest 
        :threshold="examMeta.typingTestThreshold"
        @result="onTypingTestResult"
        @back="showTypingTest = false"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { quizzes } from '@/data/quizzes.js'
import FullPageTypingTest from '@/components/courses/FullPageTypingTest.vue'

const route = useRoute()
const router = useRouter()

const courseName = ref(route.query.course || 'Sample Course')
const currentLevel = ref(parseInt(route.query.level) || 1)
const showTypingTest = ref(false)

// User data
const user = ref({ name: '', email: '', contact: '' })

// Quiz state
const quizStarted = ref(false)
const quizFinished = ref(false)
const questions = ref([])
const userAnswers = ref([])
const score = ref(0)
const timer = ref(0)
const totalTime = ref(0)
const intervalId = ref(null)
const currentQuestionIndex = ref(0)
const typingTestPassed = ref(false)

// Level-based exam metadata
const examMetadata = {
  1: {
    description: 'Foundation level - Basic concepts and fundamentals',
    duration: '10 minutes',
    passPercent: 60,
    discount: 10,
    timeLimit: 600, // 10 minutes
    questionCount: 5,
    difficulty: 'beginner',
    requiresTypingTest: false
  },
  2: {
    description: 'Intermediate level - Applied knowledge and practical skills',
    duration: '15 minutes', 
    passPercent: 70,
    discount: 15,
    timeLimit: 900, // 15 minutes
    questionCount: 8,
    difficulty: 'intermediate',
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 30, accuracy: 90 }
  },
  3: {
    description: 'Advanced level - Complex scenarios and expert knowledge',
    duration: '20 minutes',
    passPercent: 80,
    discount: 20,
    timeLimit: 1200, // 20 minutes
    questionCount: 10,
    difficulty: 'advanced',
    requiresTypingTest: true,
    typingTestThreshold: { wpm: 40, accuracy: 95 }
  }
}

const examMeta = computed(() => examMetadata[currentLevel.value] || examMetadata[1])

// Get questions based on level and course
const availableQuestions = computed(() => {
  let courseQuestions = quizzes[courseName.value] || []
  
  // Add difficulty levels to questions
  courseQuestions = courseQuestions.map((q, index) => ({
    ...q,
    difficulty: index < 3 ? 'beginner' : index < 6 ? 'intermediate' : 'advanced'
  }))
  
  // Filter by level
  if (currentLevel.value === 1) {
    return courseQuestions.filter(q => q.difficulty === 'beginner').slice(0, examMeta.value.questionCount)
  } else if (currentLevel.value === 2) {
    return courseQuestions.filter(q => q.difficulty === 'intermediate').slice(0, examMeta.value.questionCount)
  } else {
    return courseQuestions.filter(q => q.difficulty === 'advanced').slice(0, examMeta.value.questionCount)
  }
})

const hasNextLevel = computed(() => currentLevel.value < 3)

// Timer computations
const formattedTime = computed(() => {
  const min = Math.floor(timer.value / 60).toString().padStart(2, '0')
  const sec = (timer.value % 60).toString().padStart(2, '0')
  return `${min}:${sec}`
})

const timerPercent = computed(() => timer.value / examMeta.value.timeLimit)
const timerCircumference = computed(() => 2 * Math.PI * 45)
const timerOffset = computed(() => {
  const progress = 1 - timerPercent.value
  return timerCircumference.value * progress
})

const timerColor = computed(() => {
  if (timerPercent.value > 0.5) return '#4fba32' // Brand green
  if (timerPercent.value > 0.2) return '#F59E0B' // Keep amber for mid-warning
  return '#EF4444' // Keep red for urgent warning
})

// Progress computations
const progressPercent = computed(() => 
  questions.value.length ? ((currentQuestionIndex.value + 1) / questions.value.length) * 100 : 0
)

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value] || {})

// Score computations
const scorePercent = computed(() => 
  questions.value.length ? Math.round((score.value / questions.value.length) * 100) : 0
)

const scoreCircumference = computed(() => 2 * Math.PI * 45)
const scoreOffset = computed(() => {
  const progress = scorePercent.value / 100
  return scoreCircumference.value * (1 - progress)
})

const passed = computed(() => scorePercent.value >= examMeta.value.passPercent)

// Functions
function startQuiz() {
  questions.value = shuffleArray([...availableQuestions.value])
  userAnswers.value = Array(questions.value.length).fill(null)
  score.value = 0
  timer.value = examMeta.value.timeLimit
  totalTime.value = 0
  quizStarted.value = true
  currentQuestionIndex.value = 0
  startTimer()
}

function startTimer() {
  intervalId.value = setInterval(() => {
    if (timer.value > 0) {
      timer.value--
      totalTime.value++
    } else {
      submitQuiz()
    }
  }, 1000)
}

function stopTimer() {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
}

function submitQuiz() {
  stopTimer()
  let sc = 0
  questions.value.forEach((q, idx) => {
    if (userAnswers.value[idx] === q.answer) sc++
  })
  score.value = sc
  totalTime.value = examMeta.value.timeLimit - timer.value
  quizFinished.value = true
  quizStarted.value = false
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

function nextQuestion() {
  if (currentQuestionIndex.value < questions.value.length - 1) {
    currentQuestionIndex.value++
  }
}

function prevQuestion() {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

function goToQuestion(index) {
  currentQuestionIndex.value = index
}

function goToNextLevel() {
  currentLevel.value++
  resetQuiz()
}

function startTypingTest() {
  showTypingTest.value = true
}

function onTypingTestResult(passed) {
  typingTestPassed.value = passed
  showTypingTest.value = false
}

function claimDiscount() {
  // Emit event to parent or navigate
  router.push({ path: '/courses/' + courseName.value.toLowerCase().replace(/\s+/g, '-') })
}

function reviewAnswers() {
  // Show detailed review
  console.log('Review answers')
}

function retakeExam() {
  resetQuiz()
}

function exitExam() {
  router.push('/courses')
}

function resetQuiz() {
  user.value = { name: '', email: '', contact: '' }
  quizStarted.value = false
  quizFinished.value = false
  questions.value = []
  userAnswers.value = []
  score.value = 0
  timer.value = 0
  totalTime.value = 0
  stopTimer()
  currentQuestionIndex.value = 0
  typingTestPassed.value = false
}

onMounted(() => {
  // Set page title
  document.title = `${courseName.value} - Level ${currentLevel.value} Exam`
})

onUnmounted(() => {
  stopTimer()
})
</script>

<style scoped>
.exam-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%);
  color: #111827;
  font-family: 'Inter', system-ui, sans-serif;
  letter-spacing: 0.01em;
}

.quiz-fullscreen {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.exam-header {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
}

.exam-header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

.exam-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #3fa3e1; /* Brand blue */
  margin: 0;
}

.exam-subtitle {
  color: #374151; /* Darker text for better readability */
  margin: 0.25rem 0 0 0;
  font-size: 0.9rem;
}

.exam-stats {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.timer-container {
  position: relative;
}

.timer-circle {
  position: relative;
  width: 80px;
  height: 80px;
}

.timer-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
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
  color: #3fa3e1; /* Brand blue */
}

.timer-label {
  display: block;
  font-size: 0.7rem;
  color: #4b5563; /* Darker text for better readability */
  margin-top: 0.25rem;
}

.progress-bar-container {
  width: 200px;
  height: 6px;
  background: #374151;
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.progress-text {
  color: #374151; /* Darker text for better readability */
  font-size: 0.9rem;
  margin-top: 0.5rem;
  font-weight: 500;
}

.quiz-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.start-screen {
  text-align: center;
  max-width: 600px;
  width: 100%;
}

.start-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(63, 163, 225, 0.3);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.level-badge {
  background: linear-gradient(135deg, #3fa3e1, #2a78ac);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 700;
  display: inline-block;
  margin-bottom: 1rem;
  box-shadow: 0 3px 8px rgba(63, 163, 225, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.3);
  letter-spacing: 0.5px;
}

.start-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #111827;
  margin-bottom: 1rem;
  text-shadow: 0 1px 0 rgba(0,0,0,0.05);
}

.start-description {
  font-size: 1.2rem;
  color: #1f2937;
  margin-bottom: 2rem;
  font-weight: 500;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  border: 1px solid rgba(63, 163, 225, 0.3);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.feature-icon {
  font-size: 2rem;
}

.feature-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #3fa3e1; /* Brand blue */
}

.feature-subtitle {
  font-size: 0.9rem;
  color: #1f2937; /* Darker text for better readability */
  font-weight: 500;
}

.user-form {
  text-align: left;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #e2e8f0;
}

.form-group input {
  width: 100%;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-group input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.start-btn {
  width: 100%;
  padding: 1.25rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
}

.question-screen {
  max-width: 900px;
  width: 100%;
}

.question-card {
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 2.5rem;
  border: 1px solid rgba(63, 163, 225, 0.3);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.question-number {
  font-size: 1.1rem;
  font-weight: 600;
  color: #3fa3e1; /* Brand blue */
}

.difficulty-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  letter-spacing: 0.5px;
}

.difficulty-badge.beginner {
  background: rgba(79, 186, 50, 0.25);
  color: #3d8a28; /* Darker brand green for better contrast */
  border: 1px solid rgba(79, 186, 50, 0.5);
}

.difficulty-badge.intermediate {
  background: rgba(63, 163, 225, 0.25);
  color: #2a78ac; /* Darker brand blue for better contrast */
  border: 1px solid rgba(63, 163, 225, 0.5);
}

.difficulty-badge.advanced {
  background: rgba(239, 68, 68, 0.25);
  color: #b91c1c; /* Darker red for better contrast */
  border: 1px solid rgba(239, 68, 68, 0.5);
}

.question-text {
  font-size: 1.35rem;
  font-weight: 700;
  color: #111827; /* Even darker text for maximum readability */
  margin-bottom: 2rem;
  line-height: 1.6;
  text-shadow: 0 0.5px 0 rgba(0,0,0,0.05);
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 3rem;
}

.option-card {
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid rgba(226, 232, 240, 0.9);
  border-radius: 16px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: block;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
}

.option-card:hover {
  background: rgba(255, 255, 255, 1);
  border-color: rgba(63, 163, 225, 0.7); /* Brand blue */
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.option-card.selected {
  background: rgba(63, 163, 225, 0.15); /* Brand blue */
  border-color: #3fa3e1; /* Brand blue */
  box-shadow: 0 0 0 2px rgba(63, 163, 225, 0.3);
}

.option-card input {
  display: none;
}

.option-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.option-indicator {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(229, 231, 235, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #2a78ac; /* Darker brand blue for better contrast */
  flex-shrink: 0;
  border: 1px solid rgba(203, 213, 225, 0.8);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.option-card.selected .option-indicator {
  background: #3fa3e1; /* Brand blue */
  color: white;
  border-color: #3fa3e1;
}

.option-text {
  color: #111827; /* Even darker text for maximum readability */
  font-size: 1.05rem;
  line-height: 1.5;
  font-weight: 600;
}

.question-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

.nav-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.prev-btn, .next-btn {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.prev-btn:hover, .next-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.submit-btn {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
}

.nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.question-dots {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.question-dot {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.05);
  color: #94a3b8;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.question-dot.current {
  border-color: #3b82f6;
  background: #3b82f6;
  color: white;
}

.question-dot.answered {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.question-dot.unanswered {
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
}

.results-screen {
  max-width: 800px;
  width: 100%;
}

.results-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
}

.results-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.results-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
}

.results-subtitle {
  font-size: 1.2rem;
  color: #94a3b8;
  margin-bottom: 2rem;
}

.score-display {
  margin-bottom: 3rem;
}

.score-circle {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 0 auto;
}

.score-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.score-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.score-value {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #60a5fa;
}

.score-label {
  display: block;
  font-size: 1rem;
  color: #94a3b8;
  margin-top: 0.5rem;
}

.performance-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-icon {
  font-size: 2rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #60a5fa;
}

.stat-label {
  font-size: 0.9rem;
  color: #94a3b8;
}

.next-steps {
  margin-bottom: 3rem;
}

.next-level-card, .typing-test-card, .success-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 2rem;
}

.next-level-card h3, .typing-test-card h3, .success-card h3 {
  color: white;
  margin-bottom: 1rem;
}

.next-level-btn, .typing-test-btn, .claim-btn {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.next-level-btn:hover, .typing-test-btn:hover, .claim-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.discount-badge {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 1.2rem;
  font-weight: 700;
  display: inline-block;
  margin: 1rem 0;
}

.typing-requirements {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin: 1rem 0;
}

.typing-requirements span {
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  color: #94a3b8;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.review-btn, .retry-btn, .exit-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.review-btn {
  background: rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.retry-btn {
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
}

.exit-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #94a3b8;
}

.review-btn:hover, .retry-btn:hover, .exit-btn:hover {
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .exam-header-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .exam-stats {
    flex-direction: column;
    align-items: center;
  }
  
  .feature-grid {
    grid-template-columns: 1fr;
  }
  
  .options-grid {
    grid-template-columns: 1fr;
  }
  
  .question-navigation {
    flex-direction: column;
    gap: 1rem;
  }
  
  .performance-stats {
    grid-template-columns: 1fr;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .start-card {
    padding: 2rem;
  }
  
  .question-card {
    padding: 1.5rem;
  }
  
  .results-card {
    padding: 2rem;
  }
}
</style>
