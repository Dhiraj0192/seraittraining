<template>
  <div class="typing-test-container ">
    <!-- Header -->
    <div class="typing-header">
      <div class="typing-header-content">
        <div class="typing-info">
          <h1 class="typing-title">⚡ Professional Typing Test</h1>
          <p class="typing-subtitle">Test your typing speed and accuracy</p>
        </div>
        
        <div class="typing-stats-header">
          <div class="stat-item">
            <div class="stat-label">Target WPM</div>
            <div class="stat-value">{{ threshold.wpm }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Target Accuracy</div>
            <div class="stat-value">{{ threshold.accuracy }}%</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="typing-content">
      <!-- Start Screen -->
      <div v-if="!testStarted && !finished" class="start-screen">
        <div class="start-card">
          <div class="start-icon">⌨️</div>
          <h2 class="start-title">Ready to Test Your Typing Skills?</h2>
          <p class="start-description">
            Type the given text as quickly and accurately as possible. 
            The test will begin as soon as you start typing.
          </p>
          
          <div class="requirements">
            <h3>Requirements to Pass:</h3>
            <div class="requirement-grid">
              <div class="requirement-item">
                <div class="requirement-icon">🚀</div>
                <div class="requirement-text">
                  <div class="requirement-title">{{ threshold.wpm }} WPM</div>
                  <div class="requirement-subtitle">Minimum Speed</div>
                </div>
              </div>
              <div class="requirement-item">
                <div class="requirement-icon">🎯</div>
                <div class="requirement-text">
                  <div class="requirement-title">{{ threshold.accuracy }}%</div>
                  <div class="requirement-subtitle">Minimum Accuracy</div>
                </div>
              </div>
            </div>
          </div>
          
          <button @click="initializeTest" class="start-typing-btn">
            Start Typing Test
          </button>
        </div>
      </div>

      <!-- Test Interface -->
      <div v-else-if="testStarted && !finished" class="test-interface">
        <!-- Progress Bar -->
        <div class="progress-container">
          <div class="progress-bar-bg">
            <div class="progress-bar" :style="{ width: progress + '%' }"></div>
          </div>
          <div class="progress-text">{{ progress }}% Complete</div>
        </div>

        <!-- Text Display with Cursor Effect -->
        <div class="text-display">
          <!-- SERA-themed background will be visible through container -->
          <div class="keyboard-icon"></div>
          
          <div class="text-content">
            <span v-for="(char, index) in testText" 
                  :key="index"
                  :class="getCharClass(index)"
                  class="char"
                  :style="{ 'margin-right': char === ' ' ? '0.35em' : '0' }">{{ char === ' ' ? '\u00A0' : char }}</span>
          </div>
        </div>

        <!-- Typing Input -->
        <div class="input-container">
          <textarea v-model="userInput" 
                    @input="handleInput"
                    @keydown="handleKeyDown"
                    ref="typingInput"
                    class="typing-input"
                    placeholder="Click here and start typing..."
                    rows="4"
                    autofocus></textarea>
          
        </div>

        <!-- Live Stats -->
        <div class="live-stats">
          <div class="stat-card">
            <div class="stat-icon" :class="{'pulse': currentWpm > threshold.wpm}">
              <i class="pi pi-bolt"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value" :class="{'highlight': currentWpm >= threshold.wpm}">{{ currentWpm }}</div>
              <div class="stat-label">WPM</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" :class="{'pulse': currentAccuracy > threshold.accuracy}">
              <i class="pi pi-chart-bar"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value" :class="{'highlight': currentAccuracy >= threshold.accuracy}">{{ currentAccuracy }}%</div>
              <div class="stat-label">Accuracy</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <i class="pi pi-clock"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ formattedTime }}</div>
              <div class="stat-label">Time</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <i class="pi pi-check-circle"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ correctChars }}</div>
              <div class="stat-label">Correct</div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="test-actions">
          <button @click="finishTest" class="finish-btn">
            <i class="pi pi-check-circle mr-2"></i>
            Finish Test
          </button>
          <button @click="resetTest" class="reset-btn">
            <i class="pi pi-refresh mr-2"></i>
            Reset Test
          </button>
        </div>
      </div>

      <!-- Results Screen -->
      <div v-else-if="finished" class="results-screen">
        <div class="results-card">
          <div class="results-header">
            <div class="results-icon">{{ passed ? '🎉' : '📚' }}</div>
            <h2 class="results-title">Typing Test Complete!</h2>
            <p class="results-subtitle">{{ passed ? 'Congratulations! You passed!' : 'Keep practicing!' }}</p>
          </div>

          <!-- Performance Circle -->
          <div class="performance-circle">
            <svg viewBox="0 0 200 200" class="circle-svg">
              <!-- WPM Circle -->
              <circle cx="100" cy="100" r="80" fill="none" stroke="#374151" stroke-width="8"/>
              <circle cx="100" cy="100" r="80" fill="none" 
                      :stroke="wpmColor" 
                      stroke-width="8" 
                      stroke-linecap="round"
                      :stroke-dasharray="wpmCircumference"
                      :stroke-dashoffset="wpmOffset"
                      transform="rotate(-90 100 100)"/>
              
              <!-- Accuracy Circle -->
              <circle cx="100" cy="100" r="60" fill="none" stroke="#374151" stroke-width="6"/>
              <circle cx="100" cy="100" r="60" fill="none" 
                      :stroke="accuracyColor" 
                      stroke-width="6" 
                      stroke-linecap="round"
                      :stroke-dasharray="accuracyCircumference"
                      :stroke-dashoffset="accuracyOffset"
                      transform="rotate(-90 100 100)"/>
            </svg>
            
            <div class="circle-content">
              <div class="main-stat">
                <div class="main-stat-value">{{ finalWpm }}</div>
                <div class="main-stat-label">WPM</div>
              </div>
              <div class="sub-stat">
                <div class="sub-stat-value">{{ finalAccuracy }}%</div>
                <div class="sub-stat-label">Accuracy</div>
              </div>
            </div>
          </div>

          <!-- Detailed Stats -->
          <div class="detailed-stats">
            <div class="stat-group">
              <h3>Speed Performance</h3>
              <div class="stat-row">
                <span class="stat-name">Words Per Minute</span>
                <span class="stat-value">{{ finalWpm }} WPM</span>
              </div>
              <div class="stat-row">
                <span class="stat-name">Characters Per Minute</span>
                <span class="stat-value">{{ Math.round(finalWpm * 5) }} CPM</span>
              </div>
              <div class="stat-row">
                <span class="stat-name">Raw WPM</span>
                <span class="stat-value">{{ rawWpm }} WPM</span>
              </div>
            </div>
            
            <div class="stat-group">
              <h3>Accuracy Analysis</h3>
              <div class="stat-row">
                <span class="stat-name">Overall Accuracy</span>
                <span class="stat-value">{{ finalAccuracy }}%</span>
              </div>
              <div class="stat-row">
                <span class="stat-name">Correct Characters</span>
                <span class="stat-value">{{ correctChars }}</span>
              </div>
              <div class="stat-row">
                <span class="stat-name">Errors Made</span>
                <span class="stat-value">{{ errors }}</span>
              </div>
            </div>
            
            <div class="stat-group">
              <h3>Time & Consistency</h3>
              <div class="stat-row">
                <span class="stat-name">Total Time</span>
                <span class="stat-value">{{ formattedTime }}</span>
              </div>
              <div class="stat-row">
                <span class="stat-name">Consistency</span>
                <span class="stat-value">{{ consistency }}%</span>
              </div>
              <div class="stat-row">
                <span class="stat-name">Completion</span>
                <span class="stat-value">{{ Math.round((correctChars / testText.length) * 100) }}%</span>
              </div>
            </div>
          </div>

          <!-- Pass/Fail Status -->
          <div class="status-card" :class="{ 'passed': passed, 'failed': !passed }">
            <div class="status-icon">{{ passed ? '✅' : '❌' }}</div>
            <div class="status-content">
              <h3 class="status-title">{{ passed ? 'Test Passed!' : 'Test Failed' }}</h3>
              <p class="status-description">
                {{ passed ? 'You met all the requirements!' : 'Keep practicing to improve your skills!' }}
              </p>
              <div class="requirements-check">
                <div class="requirement-check" :class="{ 'met': finalWpm >= threshold.wpm }">
                  <span class="check-icon">{{ finalWpm >= threshold.wpm ? '✅' : '❌' }}</span>
                  <span>Speed: {{ finalWpm }} / {{ threshold.wpm }} WPM</span>
                </div>
                <div class="requirement-check" :class="{ 'met': finalAccuracy >= threshold.accuracy }">
                  <span class="check-icon">{{ finalAccuracy >= threshold.accuracy ? '✅' : '❌' }}</span>
                  <span>Accuracy: {{ finalAccuracy }}% / {{ threshold.accuracy }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="results-actions">
            <button @click="retryTest" class="retry-btn">
              🔄 Try Again
            </button>
            <button @click="emitResult(passed)" class="continue-btn" :class="{ 'passed': passed }">
              {{ passed ? '✅ Continue' : '❌ Go Back' }}
            </button>
            <button @click="$emit('back')" class="back-btn">
              ← Back to Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  threshold: {
    type: Object,
    default: () => ({ wpm: 30, accuracy: 90 })
  }
})

const emit = defineEmits(['result', 'back'])

// Professional typing texts
const typingTexts = [
  'The advancement of technology has fundamentally transformed the way we communicate and interact with information in our daily lives.',
  'Professional development requires continuous learning, adaptability, and the ability to embrace new challenges with confidence and determination.',
  'Effective communication skills are essential for success in any career, enabling individuals to collaborate efficiently and build meaningful relationships.',
  'Data analysis and interpretation have become crucial skills in the modern workplace, driving informed decision-making processes.',
  'Innovation and creativity are the driving forces behind successful businesses that adapt to changing market conditions and consumer demands.',
  'Project management methodologies help organizations streamline processes, improve efficiency, and deliver results within specified timeframes.',
  'Digital literacy encompasses the ability to use technology effectively, critically evaluate online information, and maintain cybersecurity awareness.',
  'Leadership development involves cultivating emotional intelligence, strategic thinking, and the ability to inspire and motivate team members.',
  'Quality assurance processes ensure that products and services meet established standards and exceed customer expectations consistently.',
  'Environmental sustainability has become a critical consideration for businesses seeking to reduce their ecological footprint and promote responsible practices.'
]

// State variables
const testStarted = ref(false)
const finished = ref(false)
const testText = ref('')
const userInput = ref('')
const startTime = ref(null)
const elapsed = ref(0)
const currentCharIndex = ref(0)
const errors = ref(0)
const correctChars = ref(0)
const totalKeystrokes = ref(0)
const timer = ref(null)
const typingInput = ref(null)
const charStatuses = ref([])

// Initialize test
function initializeTest() {
  testText.value = typingTexts[Math.floor(Math.random() * typingTexts.length)]
  charStatuses.value = Array(testText.value.length).fill('pending')
  testStarted.value = true
  nextTick(() => {
    typingInput.value?.focus()
  })
}

// Input handling
function handleInput() {
  if (!startTime.value) {
    startTime.value = Date.now()
    startTimer()
  }
  
  const inputLength = userInput.value.length
  const currentChar = testText.value[currentCharIndex.value]
  const typedChar = userInput.value[currentCharIndex.value]
  
  // Update character status
  for (let i = 0; i < inputLength; i++) {
    if (i < testText.value.length) {
      if (userInput.value[i] === testText.value[i]) {
        charStatuses.value[i] = 'correct'
      } else {
        charStatuses.value[i] = 'incorrect'
      }
    }
  }
  
  // Update counters
  totalKeystrokes.value++
  if (typedChar === currentChar) {
    correctChars.value++
  } else {
    errors.value++
  }
  
  currentCharIndex.value = Math.min(inputLength, testText.value.length)
  
  // Auto-finish when complete
  if (inputLength >= testText.value.length) {
    finishTest()
  }
}

function handleKeyDown(event) {
  // Prevent certain keys that might interfere
  if (event.key === 'Tab') {
    event.preventDefault()
  }
}

function startTimer() {
  timer.value = setInterval(() => {
    elapsed.value = Math.floor((Date.now() - startTime.value) / 1000)
  }, 1000)
}

function finishTest() {
  if (timer.value) {
    clearInterval(timer.value)
    timer.value = null
  }
  
  elapsed.value = Math.max(1, Math.floor((Date.now() - startTime.value) / 1000))
  finished.value = true
  
  // Calculate final stats
  calculateFinalStats()
}

function calculateFinalStats() {
  // Ensure we have valid data
  if (!elapsed.value || !userInput.value.length) return
  
  // Recalculate all stats for final results
  let correct = 0
  let incorrect = 0
  
  for (let i = 0; i < userInput.value.length; i++) {
    if (i < testText.value.length) {
      if (userInput.value[i] === testText.value[i]) {
        correct++
      } else {
        incorrect++
      }
    }
  }
  
  correctChars.value = correct
  errors.value = incorrect
  totalKeystrokes.value = userInput.value.length
}

function resetTest() {
  testStarted.value = false
  finished.value = false
  userInput.value = ''
  startTime.value = null
  elapsed.value = 0
  currentCharIndex.value = 0
  errors.value = 0
  correctChars.value = 0
  totalKeystrokes.value = 0
  charStatuses.value = []
  
  if (timer.value) {
    clearInterval(timer.value)
    timer.value = null
  }
}

function retryTest() {
  resetTest()
  initializeTest()
}

function emitResult(passed) {
  emit('result', passed)
}

// Computed properties
const formattedTime = computed(() => {
  const min = Math.floor(elapsed.value / 60).toString().padStart(2, '0')
  const sec = (elapsed.value % 60).toString().padStart(2, '0')
  return `${min}:${sec}`
})

const currentWpm = computed(() => {
  if (!elapsed.value || !testStarted.value) return 0
  const words = correctChars.value / 5
  return Math.round((words / (elapsed.value / 60)) || 0)
})

const currentAccuracy = computed(() => {
  if (!totalKeystrokes.value) return 100
  return Math.round(((totalKeystrokes.value - errors.value) / totalKeystrokes.value) * 100)
})

const progress = computed(() => {
  if (!testText.value.length) return 0
  return Math.round((currentCharIndex.value / testText.value.length) * 100)
})

const finalWpm = computed(() => {
  if (!elapsed.value || !finished.value) return 0
  const words = correctChars.value / 5
  return Math.round((words / (elapsed.value / 60)) || 0)
})

const finalAccuracy = computed(() => {
  if (!totalKeystrokes.value || !finished.value) return 100
  return Math.round(((totalKeystrokes.value - errors.value) / totalKeystrokes.value) * 100)
})

const rawWpm = computed(() => {
  if (!elapsed.value || !finished.value) return 0
  const words = totalKeystrokes.value / 5
  return Math.round((words / (elapsed.value / 60)) || 0)
})

const consistency = computed(() => {
  if (!finished.value || elapsed.value < 5) return 0
  return Math.max(0, 100 - (errors.value * 2))
})

const passed = computed(() => {
  return finalWpm.value >= props.threshold.wpm && finalAccuracy.value >= props.threshold.accuracy
})

// Circle animations
const wpmCircumference = computed(() => 2 * Math.PI * 80)
const accuracyCircumference = computed(() => 2 * Math.PI * 60)

const wpmOffset = computed(() => {
  const progress = Math.min(finalWpm.value / props.threshold.wpm, 1)
  return wpmCircumference.value * (1 - progress)
})

const accuracyOffset = computed(() => {
  const progress = finalAccuracy.value / 100
  return accuracyCircumference.value * (1 - progress)
})

const wpmColor = computed(() => {
  return finalWpm.value >= props.threshold.wpm ? '#10B981' : '#EF4444'
})

const accuracyColor = computed(() => {
  return finalAccuracy.value >= props.threshold.accuracy ? '#3B82F6' : '#F59E0B'
})

// Character styling
function getCharClass(index) {
  if (index >= userInput.value.length) return 'char-pending'
  if (index === currentCharIndex.value && testStarted.value && !finished.value) return 'char-current'
  return charStatuses.value[index] === 'correct' ? 'char-correct' : 'char-incorrect'
}

onUnmounted(() => {
  if (timer.value) {
    clearInterval(timer.value)
  }
})
</script>

<style scoped>
.typing-test-container {
  width: 123%;

  background: linear-gradient(135deg, #10192f 0%, #162c49 100%);
  color: white;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  position: relative;
  overflow: hidden;
  margin-bottom: 1rem;
  border-radius: 15px;
}

/* Add SERA-themed overlay */
/* .typing-test-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('/images/sera.svg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: 50%;
  opacity: 0.04;
  pointer-events: none;
  z-index: 0;
} */

.typing-header {
  background: rgba(255, 255, 255, 0.95);
  
  border-bottom: 1px solid #e2e8f0;
  padding: 1.25rem 2rem;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.typing-header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.typing-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #4fba32; /* SERAIT brand green */
  margin: 0;
  letter-spacing: -0.01em;
}

.typing-subtitle {
  color: #64748b;
  margin: 0.35rem 0 0 0;
  font-size: 1.1rem;
  font-weight: 500;
}

.typing-stats-header {
  display: flex;
  /* gap: 2rem; */
}

.typing-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  min-height: calc(100vh - 120px);
  
}

.start-screen {
  
  width: 100%;
  
}

.start-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 3rem 2.5rem;
  text-align: center;
  border: 1px solid #e2e8f0;
  /* box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08); */
  
  /* margin: 0 auto; */
  position: relative;
}

.start-icon {
  font-size: 4.5rem;
  margin-bottom: 2rem;
  display: inline-block;
  background: linear-gradient(135deg, #4fba32, #3fa3e1);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.start-title {
  font-size: 2.75rem;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.start-description {
  font-size: 1.25rem;
  color: #64748b;
  margin-bottom: 2.5rem;
  line-height: 1.7;
  max-width: 85%;
  margin-left: auto;
  margin-right: auto;
}

.requirements {
  margin-bottom: 2.5rem;
  background-color: #f8fafc;
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid #e2e8f0;
}

.requirements h3 {
  color: #3fa3e1; /* SERAIT brand blue */
  margin-bottom: 1.25rem;
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  position: relative;
  display: inline-block;
}

.requirements h3:after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background: linear-gradient(to right, #4fba32, #3fa3e1);
  border-radius: 3px;
}

.requirement-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
  margin-top: 1.5rem;
}

.requirement-item {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.75rem;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.requirement-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  border-color: rgba(79, 186, 50, 0.3);
}

.requirement-icon {
  font-size: 2.25rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(79, 186, 50, 0.1);
  border-radius: 50%;
  flex-shrink: 0;
}

.requirement-title {
  font-size: 1.75rem;
  font-weight: 800;
  color: #4fba32; /* SERAIT brand green */
  margin-bottom: 0.25rem;
  letter-spacing: -0.01em;
}

.requirement-subtitle {
  font-size: 1rem;
  color: #64748b;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.start-typing-btn {
  background: linear-gradient(135deg, #4fba32 0%, #3fa3e1 100%); /* SERAIT brand colors */
  color: #ffffff;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(79, 186, 50, 0.3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  display: block;
}

.start-typing-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(79, 186, 50, 0.4);
  background: linear-gradient(135deg, #3fa3e1 0%, #4fba32 100%); /* Reverse gradient on hover */
}

.test-interface {
  max-width: 1000px;
  width: 100%;
  animation: fadeIn 0.5s ease-out;
}

.progress-container {
  position: relative;
  margin-bottom: 2.5rem;
  padding: 0 0.25rem;
}

.progress-bar-bg {
  width: 100%;
  height: 8px;
  background: rgba(30, 32, 40, 0.8);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
}

.progress-bar {
  height: 100%;
  background: rgba(160, 228, 184, 0.7);
  transition: width 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
}

.progress-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 100%; }
}

.progress-text {
  position: absolute;
  top: -26px;
  right: 5px;
  color: #4ade80;
  font-size: 0.9rem;
  font-weight: 600;
  text-shadow: 0 0 8px rgba(74, 222, 128, 0.4);
  background: rgba(0, 0, 0, 0.2);
  padding: 2px 8px;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.text-display {
  background: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(63, 163, 225, 0.2); /* SERAIT blue with low opacity */
  box-shadow: 0 10px 25px rgba(79, 186, 50, 0.1); /* SERAIT green with low opacity */
  position: relative;
  min-height: 200px;
  overflow: hidden;
  transition: all 0.3s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-display:hover {
  box-shadow: 0 15px 35px rgba(63, 163, 225, 0.15); /* SERAIT blue with higher opacity */
  transform: translateY(-2px);
  border-color: rgba(79, 186, 50, 0.3); /* SERAIT green with higher opacity on hover */
}

/* Keyboard illustration */
.keyboard-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0.05;
  width: 80%;
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 0;
}

.keyboard-svg {
  width: 70%;
  max-width: 400px;
}

.text-content {
  font-size: 1.5rem;
  line-height: 1.8;
  font-family: 'Inter', 'JetBrains Mono', 'Fira Code', sans-serif;
  letter-spacing: 0.03em;
  position: relative;
  z-index: 1;
  padding: 2rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(63, 163, 225, 0.2); /* SERAIT blue with low opacity */
  box-shadow: 0 10px 20px rgba(79, 186, 50, 0.1); /* SERAIT green shadow */
  transition: all 0.3s ease;
  margin: 0 auto;
  max-width: 95%;
  word-spacing: 0.35em; /* Add proper word spacing */
}

.char {
  transition: all 0.1s ease;
  padding: 2px 1px;
  border-radius: 2px;
  margin: 0;
  display: inline-block;
  position: relative;
  height: 1.6em;
  font-weight: 400;
}

/* Add proper word spacing */
.char:empty {
  opacity: 0;
  width: 0.35em; /* Space width */
}

.char-correct {
  color: #4fba32; /* SERAIT green */
  background: transparent;
  font-weight: 500;
}

.char-incorrect {
  color: #e03131; /* Red color for errors */
  background: rgba(224, 49, 49, 0.1); /* Very light red background */
  border-radius: 3px;
  position: relative;
}

.char-incorrect::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #e03131; /* Red underline */
}

.char-current {
  background: transparent;
  border-left: 2px solid #3fa3e1; /* SERAIT blue */
  margin-left: -1px;
  animation: blinkCaret 1s step-end infinite;
}

@keyframes blinkCaret {
  from, to { border-left-color: transparent; }
  50% { border-left-color: #3fa3e1; /* SERAIT blue */ }
}

.char-pending {
  color: #475569; /* Dark slate gray for better readability on white */
}

@keyframes blink {
  0%, 50% { 
    border-color: #3b82f6; 
    box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
  }
  51%, 100% { 
    border-color: transparent; 
    box-shadow: 0 0 0 rgba(59, 130, 246, 0);
  }
}

@keyframes errorPulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.input-container {
  margin-bottom: 2.5rem;
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.typing-input {
  width: 100%;
  background: rgba(18, 36, 54, 0.7);
  border: 1px solid rgba(76, 175, 80, 0.15);
  border-radius: 8px;
  padding: 1.25rem;
  font-size: 1.2rem;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  color: white;
  caret-color: #4CAF50;
  resize: none;
  outline: none;
  transition: all 0.3s ease;
  height: 100px;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.15);
  letter-spacing: 0.03em;
  line-height: 1.6;
}

.typing-input:focus {
  border-color: rgba(76, 175, 80, 0.4);
  box-shadow: 0 0 0 1px rgba(76, 175, 80, 0.2), inset 0 2px 10px rgba(0, 0, 0, 0.15);
}

.input-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.input-instructions {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 1.1rem;
  opacity: 0.8;
  background-color: rgba(15, 23, 42, 0.3);
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  backdrop-filter: blur(5px);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.live-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.stat-card {
  background: #ffffff;
  border-radius: 8px;
  padding: 1.25rem;
  text-align: center;
  border: 1px solid rgba(63, 163, 225, 0.3); /* SERAIT blue - more visible */
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(79, 186, 50, 0.1); /* SERAIT green */
  position: relative;
  overflow: hidden;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(79, 186, 50, 0.15); /* SERAIT green */
  background: #f8f9fa;
  border-color: rgba(63, 163, 225, 0.5); /* More visible on hover */
}

.highlight {
  color: #4fba32 !important; /* SERAIT green - more visible */
  font-weight: 700;
}

.pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

/* Stat item styles */
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #ffffff;
  border-radius: 12px;
  padding: 1rem;
  margin: 0 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(79, 186, 50, 0.08); /* SERAIT green shadow */
  border: 1px solid rgba(63, 163, 225, 0.15); /* SERAIT blue border */
}

.stat-label {
  color: #4fba32; /* SERAIT green */
  font-size: 1rem;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.stat-value {
  color: #333333; /* Dark text for visibility */
  font-weight: 700;
  font-size: 1.5rem;
}

/* Typing info style */
.typing-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.5rem;
}

.stat-icon {
  font-size: 2rem;
}

/* Results stat value */
.results .stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #3fa3e1; /* SERAIT blue */
}

/* Stat card label */
.stat-card .stat-label {
  font-size: 1rem;
  color: #4fba32; /* SERAIT green */
  margin-top: 0.25rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.test-actions {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin-top: 2rem;
  padding: 0.5rem;
}

.finish-btn, .reset-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 160px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.finish-btn {
  background: #4CAF50;
  color: white;
}

.reset-btn {
  background: rgba(30, 48, 80, 0.7);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.finish-btn:hover, .reset-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.finish-btn:hover {
  background: linear-gradient(135deg, #0d9668, #047857);
}

.reset-btn:hover {
  background: rgba(255, 255, 255, 0.25);
}

.results-screen {
  max-width: 800px;
  width: 100%;
}

.results-card {
  background: #ffffff;
  border-radius: 24px;
  padding: 3rem;
  border: 1px solid rgba(63, 163, 225, 0.15); /* SERAIT blue */
  box-shadow: 0 15px 40px rgba(79, 186, 50, 0.1); /* SERAIT green shadow */
  text-align: center;
}

.results-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.results-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #4fba32; /* SERAIT green */
  margin-bottom: 1rem;
  font-family: 'Inter', sans-serif;
  letter-spacing: -0.02em;
}

.results-subtitle {
  font-size: 1.2rem;
  color: #3fa3e1; /* SERAIT blue */
  margin-bottom: 2rem;
  font-weight: 500;
}

.performance-circle {
  position: relative;
  width: 200px;
  height: 200px;
  margin: 0 auto 3rem;
}

.circle-svg {
  width: 100%;
  height: 100%;
}

.circle-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.main-stat-value {
  font-size: 2.8rem;
  font-weight: 700;
  color: #4fba32; /* SERAIT green */
}

.main-stat-label {
  font-size: 1.1rem;
  color: #4b5563; /* Darker for better visibility */
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.sub-stat-value {
  font-size: 1.4rem;
  font-weight: 600;
  color: #3fa3e1; /* SERAIT blue */
}

.sub-stat-label {
  font-size: 0.9rem;
  color: #4b5563; /* Darker for better visibility */
  font-weight: 500;
}

.detailed-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
}

.stat-group {
  background: #ffffff;
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(63, 163, 225, 0.3); /* SERAIT blue border - more visible */
  text-align: left;
  box-shadow: 0 4px 12px rgba(79, 186, 50, 0.1); /* SERAIT green shadow - more visible */
}

.stat-group h3 {
  color: #4fba32; /* SERAIT green */
  margin-bottom: 1rem;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.stat-name {
  color: #4fba32; /* SERAIT green */
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-row .stat-value {
  color: #3fa3e1; /* SERAIT blue */
  font-weight: 700;
  font-size: 1.1rem;
}

.status-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.15);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.status-card.passed {
  background: rgba(79, 186, 50, 0.08); /* SERAIT green - more visible */
  border-color: rgba(79, 186, 50, 0.4);
}

.status-card.failed {
  background: rgba(239, 68, 68, 0.08); /* More visible */
  border-color: rgba(239, 68, 68, 0.4);
}

.status-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.status-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #111827; /* Darker for better visibility */
  margin-bottom: 0.5rem;
}

.status-description {
  color: #374151; /* Darker gray for better readability */
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
}

.requirements-check {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.requirement-check {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: rgba(0, 0, 0, 0.03);
  border-radius: 8px;
  font-size: 1rem;
  color: #4b5563;
  font-weight: 500;
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.requirement-check.met {
  color: #4fba32; /* SERAIT green */
  background: rgba(79, 186, 50, 0.05);
  border-color: rgba(79, 186, 50, 0.2);
}

.results-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.retry-btn, .continue-btn, .back-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.retry-btn {
  background: #f8f9fa;
  color: #3fa3e1; /* SERAIT blue */
  border: 1px solid rgba(63, 163, 225, 0.3);
}

.continue-btn {
  background: #f8f9fa;
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.3);
}

.continue-btn.passed {
  background: linear-gradient(135deg, #4fba32, #38a169); /* SERAIT green to darker green */
  color: white;
  border: none;
  box-shadow: 0 4px 15px rgba(79, 186, 50, 0.3);
}

.back-btn {
  background: #f8f9fa;
  color: #64748b;
  border: 1px solid rgba(100, 116, 139, 0.3);
}

.retry-btn:hover, .continue-btn:hover, .back-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
}

/* Responsive Design */
@media (max-width: 768px) {
  .typing-header-content {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .typing-stats-header {
    flex-direction: column;
    gap: 1rem;
  }
  
  .requirement-grid {
    grid-template-columns: 1fr;
  }
  
  .live-stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .stat-card {
    padding: 1rem;
  }
  
  .detailed-stats {
    grid-template-columns: 1fr;
  }
  
  .results-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .test-actions {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
  
  .finish-btn, .reset-btn {
    width: 100%;
    max-width: 280px;
  }
  
  .requirements-check {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .live-stats {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .stat-card {
    padding: 1rem;
  }
  
  .text-display {
    padding: 1.5rem;
    min-height: 240px;
  }
  
  .text-content {
    font-size: 1.25rem;
    line-height: 1.8;
  }
  
  .typing-input {
    font-size: 1.2rem;
    padding: 1.25rem;
  }
}
</style>
