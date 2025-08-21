<template>
  <div class="combined-exam-container">
    <!-- Quiz Phase -->
    <div v-if="currentPhase === 'quiz'" class="quiz-phase">
      <div class="phase-header">
        <div class="phase-info">
          <h1 class="phase-title">Phase 1: Knowledge Assessment</h1>
          <p class="phase-subtitle">Complete the quiz to proceed to typing test</p>
        </div>
        <div class="phase-progress">
          <div class="progress-steps">
            <div class="step active">
              <div class="step-number">1</div>
              <div class="step-label">Quiz</div>
            </div>
            <div class="step-line"></div>
            <div class="step">
              <div class="step-number">2</div>
              <div class="step-label">Typing</div>
            </div>
            <div class="step-line"></div>
            <div class="step">
              <div class="step-number">3</div>
              <div class="step-label">Results</div>
            </div>
          </div>
        </div>
      </div>
      
      <QuizSection 
        :courseName="courseName"
        :examConfig="examConfig"
        @completed="handleQuizCompletion"
        @back="goBack"
      />
    </div>

    <!-- Typing Phase -->
    <div v-else-if="currentPhase === 'typing'" class="typing-phase">
      <div class="phase-header">
        <div class="phase-info">
          <h1 class="phase-title">Phase 2: Typing Speed Test</h1>
          <p class="phase-subtitle">Test your typing speed and accuracy</p>
        </div>
        <div class="phase-progress">
          <div class="progress-steps">
            <div class="step completed">
              <div class="step-number">✓</div>
              <div class="step-label">Quiz</div>
            </div>
            <div class="step-line completed"></div>
            <div class="step active">
              <div class="step-number">2</div>
              <div class="step-label">Typing</div>
            </div>
            <div class="step-line"></div>
            <div class="step">
              <div class="step-number">3</div>
              <div class="step-label">Results</div>
            </div>
          </div>
        </div>
      </div>
      
      <FullPageTypingTest 
        :threshold="typingThreshold"
        @result="handleTypingResult"
        @back="goBackToQuiz"
      />
    </div>

    <!-- Results Phase -->
    <div v-else-if="currentPhase === 'results'" class="results-phase">
      <div class="phase-header">
        <div class="phase-info">
          <h1 class="phase-title">Complete Assessment Results</h1>
          <p class="phase-subtitle">Your comprehensive performance analysis</p>
        </div>
        <div class="phase-progress">
          <div class="progress-steps">
            <div class="step completed">
              <div class="step-number">✓</div>
              <div class="step-label">Quiz</div>
            </div>
            <div class="step-line completed"></div>
            <div class="step completed">
              <div class="step-number">✓</div>
              <div class="step-label">Typing</div>
            </div>
            <div class="step-line completed"></div>
            <div class="step active">
              <div class="step-number">3</div>
              <div class="step-label">Results</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="results-content">
        <div class="results-grid">
          <!-- Overall Performance -->
          <div class="performance-card overall">
            <div class="card-header">
              <div class="card-icon">
                <i class="pi pi-chart-pie"></i>
              </div>
              <h3 class="card-title">Overall Performance</h3>
            </div>
            
            <div class="overall-score">
              <div class="score-circle">
                <svg viewBox="0 0 200 200" class="circle-svg">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#374151" stroke-width="12"/>
                  <circle cx="100" cy="100" r="80" fill="none" 
                          :stroke="overallScoreColor" 
                          stroke-width="12" 
                          stroke-linecap="round"
                          :stroke-dasharray="scoreCircumference"
                          :stroke-dashoffset="overallScoreOffset"
                          transform="rotate(-90 100 100)"/>
                </svg>
                <div class="score-content">
                  <div class="score-value">{{ overallScore }}%</div>
                  <div class="score-label">Final Score</div>
                </div>
              </div>
              
              <div class="performance-grade" :class="performanceGrade.class">
                <div class="grade-icon">{{ performanceGrade.icon }}</div>
                <div class="grade-text">{{ performanceGrade.text }}</div>
              </div>
            </div>
          </div>

          <!-- Quiz Results -->
          <div class="performance-card quiz-results">
            <div class="card-header">
              <div class="card-icon quiz">
                <i class="pi pi-question-circle"></i>
              </div>
              <h3 class="card-title">Quiz Assessment</h3>
            </div>
            
            <div class="quiz-stats">
              <div class="stat-item">
                <div class="stat-label">Score</div>
                <div class="stat-value">{{ quizResults.score }}%</div>
              </div>
              <div class="stat-item">
                <div class="stat-label">Status</div>
                <div class="stat-value" :class="quizResults.passed ? 'text-green-600' : 'text-red-600'">
                  {{ quizResults.passed ? 'Passed' : 'Failed' }}
                </div>
              </div>
              <div class="stat-item">
                <div class="stat-label">Correct</div>
                <div class="stat-value">{{ quizResults.correct }}/{{ quizResults.total }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-label">Time</div>
                <div class="stat-value">{{ quizResults.timeUsed }}</div>
              </div>
            </div>
            
            <div class="difficulty-breakdown">
              <div class="difficulty-item easy">
                <div class="difficulty-info">
                  <span class="difficulty-label">Easy</span>
                  <span class="difficulty-score">{{ quizResults.byDifficulty.easy.correct }}/{{ quizResults.byDifficulty.easy.total }}</span>
                </div>
                <div class="difficulty-bar">
                  <div class="bar-fill" :style="{ width: quizResults.byDifficulty.easy.total > 0 ? (quizResults.byDifficulty.easy.correct / quizResults.byDifficulty.easy.total) * 100 + '%' : '0%' }"></div>
                </div>
              </div>
              <div class="difficulty-item medium">
                <div class="difficulty-info">
                  <span class="difficulty-label">Medium</span>
                  <span class="difficulty-score">{{ quizResults.byDifficulty.medium.correct }}/{{ quizResults.byDifficulty.medium.total }}</span>
                </div>
                <div class="difficulty-bar">
                  <div class="bar-fill" :style="{ width: quizResults.byDifficulty.medium.total > 0 ? (quizResults.byDifficulty.medium.correct / quizResults.byDifficulty.medium.total) * 100 + '%' : '0%' }"></div>
                </div>
              </div>
              <div class="difficulty-item hard">
                <div class="difficulty-info">
                  <span class="difficulty-label">Hard</span>
                  <span class="difficulty-score">{{ quizResults.byDifficulty.hard.correct }}/{{ quizResults.byDifficulty.hard.total }}</span>
                </div>
                <div class="difficulty-bar">
                  <div class="bar-fill" :style="{ width: quizResults.byDifficulty.hard.total > 0 ? (quizResults.byDifficulty.hard.correct / quizResults.byDifficulty.hard.total) * 100 + '%' : '0%' }"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Typing Results -->
          <div class="performance-card typing-results">
            <div class="card-header">
              <div class="card-icon typing">
                <i class="pi pi-desktop"></i>
              </div>
              <h3 class="card-title">Typing Assessment</h3>
            </div>
            
            <div class="typing-stats">
              <div class="stat-item">
                <div class="stat-label">WPM</div>
                <div class="stat-value">{{ typingResults.wpm }}</div>
              </div>
              <div class="stat-item">
                <div class="stat-label">Accuracy</div>
                <div class="stat-value">{{ typingResults.accuracy }}%</div>
              </div>
              <div class="stat-item">
                <div class="stat-label">Status</div>
                <div class="stat-value" :class="typingResults.passed ? 'text-green-600' : 'text-red-600'">
                  {{ typingResults.passed ? 'Passed' : 'Failed' }}
                </div>
              </div>
            </div>
            
            <div class="typing-analysis">
              <div class="analysis-item">
                <div class="analysis-label">Speed Target</div>
                <div class="analysis-status" :class="{ 'met': typingResults.wpm >= typingThreshold.wpm, 'not-met': typingResults.wpm < typingThreshold.wpm }">
                  {{ typingResults.wpm >= typingThreshold.wpm ? '✓' : '✗' }} {{ typingThreshold.wpm }} WPM
                </div>
              </div>
              <div class="analysis-item">
                <div class="analysis-label">Accuracy Target</div>
                <div class="analysis-status" :class="{ 'met': typingResults.accuracy >= typingThreshold.accuracy, 'not-met': typingResults.accuracy < typingThreshold.accuracy }">
                  {{ typingResults.accuracy >= typingThreshold.accuracy ? '✓' : '✗' }} {{ typingThreshold.accuracy }}%
                </div>
              </div>
            </div>
          </div>

          <!-- Rewards & Discounts -->
          <div class="performance-card rewards" :class="{ 'has-rewards': totalDiscount > 0 }">
            <div class="card-header">
              <div class="card-icon rewards">
                <i class="pi pi-gift"></i>
              </div>
              <h3 class="card-title">Rewards & Discounts</h3>
            </div>
            
            <div class="rewards-content">
              <div class="total-discount">
                <div class="discount-value">{{ totalDiscount }}% OFF</div>
                <div class="discount-label">Total Course Discount</div>
              </div>
              
              <div class="discount-breakdown">
                <div class="breakdown-item">
                  <span class="breakdown-label">Quiz Performance</span>
                  <span class="breakdown-value">{{ quizDiscount }}%</span>
                </div>
                <div class="breakdown-item">
                  <span class="breakdown-label">Typing Performance</span>
                  <span class="breakdown-value">{{ typingDiscount }}%</span>
                </div>
                <div class="breakdown-item">
                  <span class="breakdown-label">Completion Bonus</span>
                  <span class="breakdown-value">{{ completionBonus }}%</span>
                </div>
              </div>
              
              <div class="savings-info">
                <div class="original-price">
                  <span class="price-label">Original Price</span>
                  <span class="price-value">Rs. {{ originalPrice }}</span>
                </div>
                <div class="discounted-price">
                  <span class="price-label">Your Price</span>
                  <span class="price-value">Rs. {{ discountedPrice }}</span>
                </div>
                <div class="savings">
                  <span class="savings-text">You Save: Rs. {{ savings }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Assessment Status & Discussion -->
        <div class="assessment-summary">
          <div class="summary-card" :class="overallPassed ? 'passed' : 'failed'">
            <div class="summary-header">
              <div class="summary-icon">
                <i :class="overallPassed ? 'pi pi-check-circle' : 'pi pi-times-circle'"></i>
              </div>
              <h3 class="summary-title">
                {{ overallPassed ? 'Assessment Passed!' : 'Assessment Failed' }}
              </h3>
            </div>
            
            <div class="summary-content">
              <div class="assessment-requirements">
                <h4>Requirements Analysis:</h4>
                <div class="requirement-item">
                  <div class="requirement-label">Quiz Assessment</div>
                  <div class="requirement-status" :class="quizResults.passed ? 'passed' : 'failed'">
                    <i :class="quizResults.passed ? 'pi pi-check' : 'pi pi-times'"></i>
                    {{ quizResults.passed ? 'Passed' : 'Failed' }} ({{ quizResults.score }}% - Required: {{ examConfig.scoring.passingScore }}%)
                  </div>
                </div>
                <div class="requirement-item">
                  <div class="requirement-label">Typing Assessment</div>
                  <div class="requirement-status" :class="typingResults.passed ? 'passed' : 'failed'">
                    <i :class="typingResults.passed ? 'pi pi-check' : 'pi pi-times'"></i>
                    {{ typingResults.passed ? 'Passed' : 'Failed' }} ({{ typingResults.wpm }} WPM, {{ typingResults.accuracy }}% - Required: {{ typingThreshold.wpm }} WPM, {{ typingThreshold.accuracy }}%)
                  </div>
                </div>
              </div>
              
              <div class="performance-discussion">
                <h4>Performance Discussion:</h4>
                <div class="discussion-text">
                  <p v-if="overallPassed" class="success-message">
                    🎉 <strong>Congratulations!</strong> You have successfully completed both assessments. 
                    Your quiz performance of {{ quizResults.score }}% demonstrates strong theoretical knowledge, 
                    and your typing skills of {{ typingResults.wpm }} WPM with {{ typingResults.accuracy }}% accuracy 
                    show excellent practical abilities.
                  </p>
                  
                  <p v-else class="improvement-message">
                    <strong>Areas for Improvement:</strong>
                    <span v-if="!quizResults.passed">
                      Your quiz score of {{ quizResults.score }}% is below the required {{ examConfig.scoring.passingScore }}%. 
                      Focus on reviewing course materials, especially {{ getWeakAreas() }}.
                    </span>
                    <span v-if="!typingResults.passed">
                      Your typing performance ({{ typingResults.wpm }} WPM, {{ typingResults.accuracy }}% accuracy) 
                      needs improvement. Practice typing to reach {{ typingThreshold.wpm }} WPM with {{ typingThreshold.accuracy }}% accuracy.
                    </span>
                  </p>
                  
                  <div class="next-steps">
                    <h5>Next Steps:</h5>
                    <ul>
                      <li v-if="overallPassed">
                        ✅ You're eligible for enrollment with {{ totalDiscount }}% discount
                      </li>
                      <li v-if="overallPassed">
                        ✅ Your performance qualifies you for advanced learning modules
                      </li>
                      <li v-if="!overallPassed">
                        📚 Review study materials and practice weak areas
                      </li>
                      <li v-if="!overallPassed">
                        🔄 Retake the assessment when you're ready
                      </li>
                      <li v-if="!typingResults.passed">
                        ⌨️ Practice typing using online tools to improve speed and accuracy
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="results-actions">
          <button @click="retryExam" class="action-btn retry">
            <i class="pi pi-refresh"></i>
            Retry Complete Exam
          </button>
          <button @click="showAnswerReview" class="action-btn details">
            <i class="pi pi-eye"></i>
            Review Answers
          </button>
          <button @click="proceedToEnrollment" class="action-btn enroll" :class="{ 'has-discount': totalDiscount > 0, 'disabled': !overallPassed }" :disabled="!overallPassed">
            <i class="pi pi-shopping-cart"></i>
            {{ overallPassed ? (totalDiscount > 0 ? `Enroll with ${totalDiscount}% OFF` : 'Enroll in Course') : 'Complete Assessment to Enroll' }}
          </button>
        </div>
        
        <!-- Answer Review Modal -->
        <div v-if="showReviewModal" class="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4" @click="closeReviewModal">
          <div class="bg-white rounded-2xl p-6 max-w-4xl max-h-[90vh] overflow-y-auto w-full" @click.stop>
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-2xl font-bold text-gray-800">Quiz Answer Review</h2>
              <button @click="closeReviewModal" class="text-gray-400 hover:text-gray-600 text-2xl font-bold">&times;</button>
            </div>
            
            <div class="space-y-6">
              <div v-for="(question, index) in reviewQuestions" :key="index" class="border rounded-lg p-4">
                <div class="flex items-start gap-3 mb-3">
                  <div class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" 
                       :class="question.isCorrect ? 'bg-green-500' : 'bg-red-500'">
                    {{ index + 1 }}
                  </div>
                  <div class="flex-1">
                    <h3 class="font-semibold text-gray-800 mb-3">{{ question.question }}</h3>
                    
                    <div class="space-y-2">
                      <div v-for="(option, optionIndex) in question.options" :key="optionIndex" 
                           class="p-3 rounded-lg border" 
                           :class="{
                             'bg-green-100 border-green-300': optionIndex === question.correctAnswer,
                             'bg-red-100 border-red-300': optionIndex === question.userAnswer && optionIndex !== question.correctAnswer,
                             'bg-gray-50 border-gray-200': optionIndex !== question.correctAnswer && optionIndex !== question.userAnswer
                           }">
                        <div class="flex items-center gap-2">
                          <i v-if="optionIndex === question.correctAnswer" class="pi pi-check text-green-600"></i>
                          <i v-else-if="optionIndex === question.userAnswer" class="pi pi-times text-red-600"></i>
                          <span class="text-gray-800">{{ option }}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div class="mt-3 flex items-center gap-4 text-sm">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            :class="{
                              'bg-green-100 text-green-800': question.difficulty === 'easy',
                              'bg-yellow-100 text-yellow-800': question.difficulty === 'medium',
                              'bg-red-100 text-red-800': question.difficulty === 'hard'
                            }">
                        {{ question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1) }}
                      </span>
                      <span class="text-gray-600">
                        Points: {{ getQuestionPoints(question.difficulty) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-6 flex justify-end gap-3">
              <button @click="closeReviewModal" class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                Close
              </button>
              <button @click="retryExam" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Retry Exam
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import QuizSection from '@/components/courses/EnhancedQuizSection.vue'
import FullPageTypingTest from '@/components/courses/FullPageTypingTest.vue'
import { getExamConfig } from '@/data/examConfigs.js'

const route = useRoute()
const router = useRouter()

const courseName = route.query.course || 'General Course'
const level = route.query.level || 'beginner'

// Get course-specific configuration
const examConfig = computed(() => getExamConfig(courseName))

// Phase Management
const currentPhase = ref('quiz') // 'quiz', 'typing', 'results'

// Review Modal
const showReviewModal = ref(false)
const reviewQuestions = ref([])

// Results Storage
const quizResults = ref({
  score: 0,
  correct: 0,
  total: 0,
  timeUsed: '',
  passed: false,
  byDifficulty: {
    easy: { correct: 0, total: 0 },
    medium: { correct: 0, total: 0 },
    hard: { correct: 0, total: 0 }
  },
  questions: [] // Store detailed question data for review
})

const typingResults = ref({
  wpm: 0,
  accuracy: 0,
  consistency: 0,
  passed: false
})

// Admin Configuration - Use examConfig for course-specific settings
const adminConfig = computed(() => ({
  excellentDiscount: Math.max(...Object.values(examConfig.value.scoring.discountTiers)),
  goodDiscount: Object.values(examConfig.value.scoring.discountTiers)[1] || 15,
  passDiscount: Math.min(...Object.values(examConfig.value.scoring.discountTiers)),
  completionBonus: 5,
  minPassScore: examConfig.value.scoring.passingScore,
  minTypingSpeed: examConfig.value.typingRequirements?.minWpm || 30,
  minTypingAccuracy: examConfig.value.typingRequirements?.minAccuracy || 90
}))

// Course Pricing
const originalPrice = ref(15000)

// Typing Test Thresholds
const typingThreshold = computed(() => {
  return examConfig.value.typingRequirements || { wpm: 30, accuracy: 90 }
})

// Computed Properties
const overallScore = computed(() => {
  if (currentPhase.value !== 'results') return 0
  // Weighted scoring: Quiz 60%, Typing 40%
  return Math.round((quizResults.value.score * 0.6) + (typingResults.value.passed ? 40 : 0))
})

const overallPassed = computed(() => {
  return quizResults.value.passed && typingResults.value.passed
})

const performanceGrade = computed(() => {
  const score = overallScore.value
  if (score >= 90) return { class: 'excellent', icon: '🏆', text: 'Excellent' }
  if (score >= 80) return { class: 'good', icon: '🎯', text: 'Good' }
  if (score >= 70) return { class: 'pass', icon: '👍', text: 'Pass' }
  return { class: 'fail', icon: '📚', text: 'Needs Improvement' }
})

const quizDiscount = computed(() => {
  const score = quizResults.value.score
  const tiers = examConfig.value.scoring.discountTiers
  
  // Find the appropriate tier based on score
  for (const [scoreRange, discount] of Object.entries(tiers)) {
    const minScore = parseInt(scoreRange.replace('score', ''))
    if (score >= minScore) {
      return discount
    }
  }
  return 0
})

const typingDiscount = computed(() => {
  if (typingResults.value.passed) return 5 // 5% for typing test pass
  return 0
})

const completionBonus = computed(() => {
  if (currentPhase.value === 'results' && overallPassed.value) return 5 // 5% completion bonus
  return 0
})

const totalDiscount = computed(() => {
  const maxDiscount = Math.max(...Object.values(examConfig.value.scoring.discountTiers))
  const combinedDiscount = quizDiscount.value + typingDiscount.value + completionBonus.value
  return Math.min(combinedDiscount, maxDiscount + 10) // Max discount + 10% for combined exam
})

const discountedPrice = computed(() => {
  return Math.round(originalPrice.value * (1 - totalDiscount.value / 100))
})

const savings = computed(() => {
  return originalPrice.value - discountedPrice.value
})

const overallScoreColor = computed(() => {
  const score = overallScore.value
  if (score >= 90) return '#10b981'
  if (score >= 80) return '#3b82f6'
  if (score >= 70) return '#f59e0b'
  return '#ef4444'
})

const scoreCircumference = computed(() => 2 * Math.PI * 80)
const overallScoreOffset = computed(() => {
  const progress = overallScore.value / 100
  return scoreCircumference.value * (1 - progress)
})

// Methods
function handleQuizCompletion(results) {
  console.log('Quiz completion results:', results) // Debug log
  quizResults.value = {
    ...results,
    passed: results.score >= examConfig.value.scoring.passingScore,
    questions: results.questions || [] // Ensure questions are stored
  }
  currentPhase.value = 'typing'
}

function handleTypingResult(passed, results = {}) {
  typingResults.value = {
    wpm: results.wpm || 0,
    accuracy: results.accuracy || 0,
    consistency: results.consistency || 0,
    passed: passed
  }
  currentPhase.value = 'results'
}

function getWeakAreas() {
  const areas = []
  const easy = quizResults.value.byDifficulty.easy
  const medium = quizResults.value.byDifficulty.medium
  const hard = quizResults.value.byDifficulty.hard
  
  if (easy.total > 0 && easy.correct / easy.total < 0.8) {
    areas.push('basic concepts')
  }
  if (medium.total > 0 && medium.correct / medium.total < 0.7) {
    areas.push('intermediate topics')
  }
  if (hard.total > 0 && hard.correct / hard.total < 0.6) {
    areas.push('advanced concepts')
  }
  return areas.length > 0 ? areas.join(', ') : 'all areas'
}

function goBack() {
  router.go(-1)
}

function goBackToQuiz() {
  currentPhase.value = 'quiz'
}

function retryExam() {
  currentPhase.value = 'quiz'
  showReviewModal.value = false
  reviewQuestions.value = []
  quizResults.value = {
    score: 0,
    correct: 0,
    total: 0,
    timeUsed: '',
    passed: false,
    byDifficulty: {
      easy: { correct: 0, total: 0 },
      medium: { correct: 0, total: 0 },
      hard: { correct: 0, total: 0 }
    },
    questions: []
  }
  typingResults.value = {
    wpm: 0,
    accuracy: 0,
    consistency: 0,
    passed: false
  }
}

// Review Answers functionality
function showAnswerReview() {
  if (quizResults.value.questions && quizResults.value.questions.length > 0) {
    reviewQuestions.value = quizResults.value.questions
    showReviewModal.value = true
  } else {
    console.warn('No quiz questions available for review')
  }
}

function closeReviewModal() {
  showReviewModal.value = false
}

function getQuestionPoints(difficulty) {
  const points = {
    easy: 1,
    medium: 2,
    hard: 3
  }
  return points[difficulty] || 1
}

function viewDetails() {
  // Implementation for detailed analysis
  console.log('View detailed analysis')
}

function proceedToEnrollment() {
  if (overallPassed.value) {
    // Redirect to contact page with discount info
    router.push({
      name: 'Contact',
      query: {
        course: courseName,
        discount: totalDiscount.value,
        type: 'combined',
        quizScore: quizResults.value.score,
        typingPassed: typingResults.value.passed,
        overallScore: overallScore.value
      }
    })
  }
}
</script>

<style scoped>
.combined-exam-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: white;
}

.phase-header {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
}

.phase-info {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  margin-bottom: 2rem;
}

.phase-title {
  font-size: 2rem;
  font-weight: 700;
  color: #8b5cf6;
  margin: 0 0 0.5rem 0;
}

.phase-subtitle {
  color: #94a3b8;
  font-size: 1.1rem;
  margin: 0;
}

.progress-steps {
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 600px;
  margin: 0 auto;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.step-number {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #94a3b8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.step.active .step-number {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
}

.step.completed .step-number {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
}

.step-label {
  font-size: 0.9rem;
  color: #94a3b8;
  font-weight: 600;
}

.step.active .step-label {
  color: #8b5cf6;
}

.step.completed .step-label {
  color: #10b981;
}

.step-line {
  flex: 1;
  height: 2px;
  background: rgba(255, 255, 255, 0.1);
  margin: 0 2rem;
  position: relative;
  top: -25px;
}

.step-line.completed {
  background: linear-gradient(90deg, #10b981, #059669);
}

.quiz-phase, .typing-phase {
  min-height: calc(100vh - 140px);
}

.results-phase {
  min-height: calc(100vh - 140px);
  padding: 2rem;
}

.results-content {
  max-width: 1200px;
  margin: 0 auto;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.performance-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.performance-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.card-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.card-icon.quiz {
  background: linear-gradient(135deg, #10b981, #059669);
}

.card-icon.typing {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.card-icon.rewards {
  background: linear-gradient(135deg, #ec4899, #db2777);
}

.card-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

.overall-score {
  text-align: center;
}

.score-circle {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto 2rem;
}

.circle-svg {
  width: 100%;
  height: 100%;
}

.score-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.score-value {
  font-size: 3rem;
  font-weight: 700;
  color: #8b5cf6;
}

.score-label {
  color: #94a3b8;
  font-size: 1rem;
}

.performance-grade {
  padding: 1rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
}

.performance-grade.excellent {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.performance-grade.good {
  background: rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.performance-grade.pass {
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
}

.performance-grade.fail {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.grade-icon {
  font-size: 1.5rem;
}

.quiz-stats, .typing-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.stat-item {
  text-align: center;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}

.stat-label {
  color: #94a3b8;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #10b981;
}

.difficulty-breakdown {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.difficulty-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.difficulty-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.difficulty-label {
  color: #94a3b8;
  font-size: 0.9rem;
}

.difficulty-score {
  color: #10b981;
  font-weight: 600;
}

.difficulty-bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #10b981, #059669);
  transition: width 0.3s ease;
}

.typing-analysis {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.analysis-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.analysis-label {
  color: #94a3b8;
  font-size: 0.9rem;
}

.analysis-status {
  font-weight: 600;
  font-size: 0.9rem;
}

.analysis-status.met {
  color: #10b981;
}

.analysis-status.not-met {
  color: #ef4444;
}

.rewards.has-rewards {
  background: rgba(236, 72, 153, 0.1);
  border-color: rgba(236, 72, 153, 0.3);
}

.rewards-content {
  text-align: center;
}

.total-discount {
  margin-bottom: 2rem;
}

.discount-value {
  font-size: 3rem;
  font-weight: 700;
  color: #ec4899;
  margin-bottom: 0.5rem;
}

.discount-label {
  color: #94a3b8;
  font-size: 1rem;
}

.discount-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.breakdown-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.breakdown-label {
  color: #94a3b8;
  font-size: 0.9rem;
}

.breakdown-value {
  color: #ec4899;
  font-weight: 600;
}

.savings-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.original-price, .discounted-price {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-label {
  color: #94a3b8;
}

.price-value {
  font-weight: 700;
  color: #e2e8f0;
}

.discounted-price .price-value {
  color: #10b981;
  font-size: 1.2rem;
}

.savings {
  text-align: center;
  padding: 1rem;
  background: rgba(16, 185, 129, 0.1);
  border-radius: 8px;
}

.savings-text {
  color: #10b981;
  font-weight: 700;
  font-size: 1.1rem;
}

.assessment-summary {
  max-width: 1200px;
  margin: 0 auto 3rem;
}

.summary-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.summary-card.passed {
  border-color: rgba(16, 185, 129, 0.3);
  background: rgba(16, 185, 129, 0.1);
}

.summary-card.failed {
  border-color: rgba(239, 68, 68, 0.3);
  background: rgba(239, 68, 68, 0.1);
}

.summary-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.summary-icon {
  font-size: 2rem;
  color: #10b981;
}

.summary-card.failed .summary-icon {
  color: #ef4444;
}

.summary-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

.assessment-requirements {
  margin-bottom: 2rem;
}

.assessment-requirements h4 {
  color: #d1d5db;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.requirement-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.requirement-label {
  font-weight: 600;
  color: white;
}

.requirement-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.requirement-status.passed {
  color: #10b981;
}

.requirement-status.failed {
  color: #ef4444;
}

.performance-discussion {
  margin-top: 2rem;
}

.performance-discussion h4 {
  color: #d1d5db;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.discussion-text {
  color: #e5e7eb;
  line-height: 1.6;
}

.success-message {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.improvement-message {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.next-steps {
  margin-top: 1.5rem;
}

.next-steps h5 {
  color: #d1d5db;
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.next-steps ul {
  list-style: none;
  padding: 0;
}

.next-steps li {
  padding: 0.5rem 0;
  color: #e5e7eb;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.results-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.retry {
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
}

.action-btn.details {
  background: rgba(59, 130, 246, 0.2);
  color: #3b82f6;
}

.action-btn.enroll {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
}

.action-btn.enroll.has-discount {
  background: linear-gradient(135deg, #ec4899, #db2777);
}

.action-btn.enroll.disabled {
  background: #6b7280;
  cursor: not-allowed;
  opacity: 0.6;
}

.action-btn.enroll.disabled:hover {
  background: #6b7280;
  transform: none;
  box-shadow: none;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

/* Responsive Design */
@media (max-width: 768px) {
  .results-grid {
    grid-template-columns: 1fr;
  }
  
  .progress-steps {
    flex-direction: column;
    gap: 1rem;
  }
  
  .step-line {
    display: none;
  }
  
  .quiz-stats, .typing-stats {
    grid-template-columns: 1fr;
  }
  
  .results-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
