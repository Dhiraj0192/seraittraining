<template>
  <div class="typingtest-dark-bg">
    <div class="typingtest-center">
      <h2 class="typingtest-title">⚡ Advanced Typing Test</h2>
      <div class="typingtest-instruction">Type the text below as accurately and quickly as possible</div>
      
      <!-- Progress Bar -->
      <div class="progress-container">
        <div class="progress-bar" :style="{ width: progress + '%' }"></div>
        <div class="progress-text">{{ progress }}% Complete</div>
      </div>
      
      <!-- Text Display with Character-by-Character Feedback -->
      <div class="typingtest-text">
        <span
          v-for="(char, index) in testText"
          :key="index"
          :class="{
            'char-correct': charStatuses[index] === 'correct',
            'char-incorrect': charStatuses[index] === 'incorrect',
            'char-current': index === currentCharIndex && testStarted,
            'char-pending': charStatuses[index] === 'pending'
          }"
          class="char"
        >{{ char }}</span>
      </div>
      
      <textarea
        v-model="userInput"
        :disabled="finished"
        @input="onInput"
        @keydown="initializeCharStatuses"
        class="typingtest-input"
        rows="3"
        placeholder="Click here and start typing..."
        autofocus
        ref="inputRef"
      ></textarea>
      
      <!-- Enhanced Stats Display -->
      <div class="typingtest-stats">
        <div class="stat-item">
          <div class="stat-label">WPM</div>
          <div class="stat-value">{{ wpm }}</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">Raw WPM</div>
          <div class="stat-value">{{ rawWpm }}</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">Accuracy</div>
          <div class="stat-value">{{ accuracy }}%</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">Consistency</div>
          <div class="stat-value">{{ consistency }}%</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">Time</div>
          <div class="stat-value">{{ elapsed }}s</div>
        </div>
      </div>
      
      <!-- Results Section -->
      <div v-if="finished" class="typingtest-result">
        <div class="result-header">
          <h3>📊 Test Results</h3>
          <div v-if="passed" class="result-pass">🎉 Excellent! You passed the test!</div>
          <div v-else class="result-fail">❌ Keep practicing! You can do better!</div>
        </div>
        
        <div class="detailed-stats">
          <div class="stat-card">
            <div class="stat-card-title">Speed</div>
            <div class="stat-card-value">{{ wpm }} WPM</div>
            <div class="stat-card-subtitle">{{ rawWpm }} Raw WPM</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-title">Accuracy</div>
            <div class="stat-card-value">{{ accuracy }}%</div>
            <div class="stat-card-subtitle">{{ errors }} errors</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-title">Consistency</div>
            <div class="stat-card-value">{{ consistency }}%</div>
            <div class="stat-card-subtitle">{{ Math.round((correctChars / testText.length) * 100) }}% completed</div>
          </div>
        </div>
        
        <div class="action-buttons">
          <button @click="restart" class="typingtest-btn retry-btn">🔄 Try Again</button>
          <button v-if="passed" @click="emitResult(true)" class="typingtest-btn continue-btn">✅ Continue</button>
          <button v-else @click="emitResult(false)" class="typingtest-btn cancel-btn">❌ Cancel</button>
        </div>
      </div>
      
      <!-- Action Buttons for Active Test -->
      <div v-else class="typingtest-action">
        <button @click="finishTest" :disabled="!testStarted" class="typingtest-btn submit-btn">
          🚀 Finish Test
        </button>
        <button @click="restart" class="typingtest-btn restart-btn">🔄 Restart</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
const props = defineProps({
  threshold: {
    type: Object,
    default: () => ({ wpm: 30, accuracy: 90 })
  }
});
const emit = defineEmits(['result']);

const texts = [
  'The quick brown fox jumps over the lazy dog and demonstrates typing skills.',
  'Typing speed and accuracy are important skills for modern computer users.',
  'Practice makes perfect in programming and typing exercises every single day.',
  'Vue.js is a progressive JavaScript framework for building user interfaces.',
  'Consistent effort leads to great achievements in technology and programming.',
  'Web development requires patience, practice, and continuous learning mindset.',
  'JavaScript is the backbone of modern web development and interactive websites.',
  'HTML CSS and JavaScript work together to create beautiful responsive websites.',
  'Programming languages like Python JavaScript and Java are popular choices.',
  'Software development is a creative process that requires logical thinking.',
  'Database management systems store and organize data efficiently for applications.',
  'Machine learning algorithms can analyze patterns and make predictions accurately.',
  'Cloud computing provides scalable resources for modern business applications.',
  'Cybersecurity measures protect digital assets from various online threats.',
  'Mobile app development focuses on creating user-friendly experiences.',
  'Digital marketing strategies help businesses reach their target audiences effectively.',
  'Data analysis reveals insights that drive informed business decisions.',
  'User experience design prioritizes usability and accessibility in digital products.',
  'Artificial intelligence transforms how we interact with technology daily.',
  'Network administration ensures stable and secure connectivity for organizations.'
];
const testText = texts[Math.floor(Math.random() * texts.length)];
const userInput = ref('');
const startTime = ref(null);
const elapsed = ref(0);
const finished = ref(false);
const timer = ref(null);
const currentCharIndex = ref(0);
const errors = ref(0);
const correctChars = ref(0);
const totalKeystrokes = ref(0);
const testStarted = ref(false);

// Character status tracking
const charStatuses = ref([]);

// Initialize character statuses
function initializeCharStatuses() {
  if (charStatuses.value.length === 0) {
    charStatuses.value = Array(testText.length).fill('pending');
  }
}

function onInput() {
  if (!startTime.value) {
    startTime.value = Date.now();
    // ...existing code...
  }
  // ...existing code...

const consistency = computed(() => {
  if (!testStarted.value || elapsed.value < 5) return 0;
  // Simple consistency calculation based on typing rhythm
  return Math.max(0, 100 - (errors.value * 2));
});

const progress = computed(() => {
  return Math.round((currentCharIndex.value / testText.length) * 100);
});

const passed = computed(() => wpm.value >= props.threshold.wpm && accuracy.value >= props.threshold.accuracy);

function emitResult(val) {
  emit('result', val);
}

watch(finished, (val) => {
  if (!val && timer.value) clearInterval(timer.value);
});

// Initialize on component mount
initializeCharStatuses();
}
</script>

<style scoped>
.typingtest-dark-bg {
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);
  
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Roboto Mono', 'Fira Code', monospace;
}

.typingtest-center {
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 24px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.typingtest-title {
  color: #00ff88;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  text-align: center;
  text-shadow: 0 0 20px rgba(0, 255, 136, 0.5);
}

.typingtest-instruction {
  color: #b0b3b8;
  font-size: 1.2rem;
  margin-bottom: 24px;
  text-align: center;
  opacity: 0.9;
}

/* Progress Bar */
.progress-container {
  position: relative;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  height: 8px;
  margin-bottom: 24px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #00ff88, #00d4ff);
  transition: width 0.3s ease;
  border-radius: 10px;
}

.progress-text {
  position: absolute;
  top: -25px;
  right: 0;
  color: #00ff88;
  font-size: 0.9rem;
  font-weight: 600;
}

/* Character Display */
.typingtest-text {
  font-family: 'Roboto Mono', 'Fira Code', monospace;
  font-size: 1.8rem;
  line-height: 1.6;
  color: #e0e0e0;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  padding: 24px;
  margin-bottom: 24px;
  text-align: left;
  letter-spacing: 0.5px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  max-height: 200px;
  overflow-y: auto;
}

.char {
  position: relative;
  transition: all 0.2s ease;
}

.char-correct {
  color: #00ff88;
  background: rgba(0, 255, 136, 0.1);
}

.char-incorrect {
  color: #ff4757;
  background: rgba(255, 71, 87, 0.2);
}

.char-current {
  background: rgba(255, 255, 255, 0.3);
  animation: blink 1s infinite;
}

.char-pending {
  color: #666;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0.3; }
}

.typingtest-input {
  width: 100%;
  font-size: 1.4rem;
  font-family: 'Roboto Mono', 'Fira Code', monospace;
  background: rgba(0, 0, 0, 0.4);
  color: #00ff88;
  border: 2px solid rgba(0, 255, 136, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  outline: none;
  resize: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
}

.typingtest-input:focus {
  border-color: #00ff88;
  box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
}

.typingtest-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Enhanced Stats */
.typingtest-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-label {
  color: #b0b3b8;
  font-size: 0.9rem;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stat-value {
  color: #00ff88;
  font-size: 1.8rem;
  font-weight: 700;
}

/* Result Section */
.typingtest-result {
  text-align: center;
  margin-top: 24px;
}

.result-header h3 {
  color: #00ff88;
  font-size: 1.8rem;
  margin-bottom: 16px;
}

.result-pass {
  color: #00ff88;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 8px;
}

.result-fail {
  color: #ff4757;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(255, 71, 87, 0.1);
  border-radius: 8px;
}

.detailed-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-card-title {
  color: #b0b3b8;
  font-size: 1rem;
  margin-bottom: 8px;
}

.stat-card-value {
  color: #00ff88;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.stat-card-subtitle {
  color: #888;
  font-size: 0.9rem;
}

/* Buttons */
.action-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.typingtest-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  gap: 8px;
}

.typingtest-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.continue-btn {
  background: linear-gradient(135deg, #00ff88, #00d4ff);
  color: #0f0f23;
  border: none;
}

.retry-btn {
  background: linear-gradient(135deg, #ffa502, #ff6348);
  color: #ffffff;
  border: none;
}

.cancel-btn {
  background: rgba(255, 71, 87, 0.8);
  color: #ffffff;
  border: none;
}

.submit-btn {
  background: linear-gradient(135deg, #00ff88, #00d4ff);
  color: #0f0f23;
  border: none;
}

.restart-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.typingtest-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

/* Responsive Design */
@media (max-width: 768px) {
  .typingtest-center {
    padding: 20px 16px;
    margin: 16px;
  }
  
  .typingtest-title {
    font-size: 2rem;
  }
  
  .typingtest-text {
    font-size: 1.4rem;
    padding: 16px;
  }
  
  .typingtest-input {
    font-size: 1.2rem;
    padding: 16px;
  }
  
  .typingtest-stats {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .detailed-stats {
    grid-template-columns: 1fr;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .typingtest-btn {
    width: 100%;
    max-width: 300px;
  }
}

@media (max-width: 480px) {
  .typingtest-text {
    font-size: 1.2rem;
  }
  
  .typingtest-stats {
    grid-template-columns: 1fr;
  }
  
  .stat-value {
    font-size: 1.5rem;
  }
}
</style> 