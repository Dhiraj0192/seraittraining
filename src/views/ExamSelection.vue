<template>
  <div class="exam-selection-container">
    <!-- Header -->
    <div class="exam-header">
      <div class="exam-header-content">
        <button @click="$router.go(-1)" class="back-btn">
          <i class="pi pi-arrow-left"></i>
          Back to Course
        </button>
        <div class="course-info">
          <h1 class="course-title">{{ courseName }}</h1>
          <p class="course-subtitle">Choose your exam type to get started</p>
        </div>
      </div>
    </div>

    <!-- Exam Type Selection -->
    <div class="exam-content">
      <div class="selection-grid">
        <!-- Quiz Only Option -->
        <div v-if="availableExamTypes.includes('quiz')" class="exam-option quiz-option" @click="startQuizExam">
          <div class="option-header">
            <div class="option-icon quiz-icon">
              <i class="pi pi-question-circle"></i>
            </div>
            <h2 class="option-title">Quiz Assessment</h2>
          </div>
          
          <div class="option-content">
            <p class="option-description">
              Test your knowledge with multiple choice questions and get instant feedback on your understanding.
            </p>
            
            <div class="option-features">
              <div class="feature-item">
                <i class="pi pi-check-circle feature-icon"></i>
                <span>Multiple Choice Questions</span>
              </div>
              <div class="feature-item">
                <i class="pi pi-clock feature-icon"></i>
                <span>Timed Assessment</span>
              </div>
              <div class="feature-item">
                <i class="pi pi-chart-bar feature-icon"></i>
                <span>Detailed Analytics</span>
              </div>
              <div class="feature-item">
                <i class="pi pi-star feature-icon"></i>
                <span>Score-based Rewards</span>
              </div>
            </div>
            
            <div class="option-stats">
              <div class="stat-item">
                <div class="stat-value">{{ examConfig.scoring.passingScore }}%</div>
                <div class="stat-label">Pass Score</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ examConfig.questionWeights.easy + examConfig.questionWeights.medium + examConfig.questionWeights.hard }}</div>
                <div class="stat-label">Max Points</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ Math.max(...Object.values(examConfig.scoring.discountTiers)) }}%</div>
                <div class="stat-label">Max Discount</div>
              </div>
            </div>
          </div>
          
          <button class="start-btn quiz-btn">
            <i class="pi pi-play"></i>
            Start Quiz Assessment
          </button>
        </div>

        <!-- Typing Test Only Option -->
        <div v-if="availableExamTypes.includes('typing')" class="exam-option typing-option" @click="startTypingTest">
          <div class="option-header">
            <div class="option-icon typing-icon">
              <i class="pi pi-desktop"></i>
            </div>
            <h2 class="option-title">Typing Speed Test</h2>
          </div>
          
          <div class="option-content">
            <p class="option-description">
              Measure your typing speed and accuracy with professional texts and get detailed performance metrics.
            </p>
            
            <div class="option-features">
              <div class="feature-item">
                <i class="pi pi-gauge feature-icon"></i>
                <span>WPM Calculation</span>
              </div>
              <div class="feature-item">
                <i class="pi pi-target feature-icon"></i>
                <span>Accuracy Tracking</span>
              </div>
              <div class="feature-item">
                <i class="pi pi-chart-line feature-icon"></i>
                <span>Real-time Feedback</span>
              </div>
              <div class="feature-item">
                <i class="pi pi-trophy feature-icon"></i>
                <span>Performance Analysis</span>
              </div>
            </div>
            
            <div class="option-stats">
              <div class="stat-item">
                <div class="stat-value">{{ examConfig.typingRequirements?.minWpm || 30 }}</div>
                <div class="stat-label">Target WPM</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">{{ examConfig.typingRequirements?.minAccuracy || 90 }}%</div>
                <div class="stat-label">Target Accuracy</div>
              </div>
              <div class="stat-item">
                <div class="stat-value">5%</div>
                <div class="stat-label">Discount</div>
              </div>
            </div>
          </div>
          
          <button class="start-btn typing-btn">
            <i class="pi pi-play"></i>
            Start Typing Test
          </button>
        </div>

        <!-- Combined Exam Option has been removed -->
      </div>

      <!-- Admin Configuration Preview -->
      <div class="admin-preview" v-if="showAdminPreview">
        <div class="preview-card">
          <h3 class="preview-title">
            <i class="pi pi-cog"></i>
            Course Exam Configuration
          </h3>
          
          <div class="config-grid">
            <div class="config-section">
              <h4>Available Exam Types</h4>
              <div class="config-item">
                <span>Active Types</span>
                <span class="config-value">{{ availableExamTypes.join(', ') }}</span>
              </div>
            </div>
            
            <div class="config-section">
              <h4>Scoring System</h4>
              <div class="config-item">
                <span>Easy Questions</span>
                <span class="config-value">{{ examConfig.questionWeights.easy }}pts each</span>
              </div>
              <div class="config-item">
                <span>Medium Questions</span>
                <span class="config-value">{{ examConfig.questionWeights.medium }}pts each</span>
              </div>
              <div class="config-item">
                <span>Hard Questions</span>
                <span class="config-value">{{ examConfig.questionWeights.hard }}pts each</span>
              </div>
            </div>
            
            <div class="config-section">
              <h4>Discount Tiers</h4>
              <div v-for="(discount, scoreRange) in examConfig.scoring.discountTiers" :key="scoreRange" class="config-item">
                <span>{{ scoreRange.replace('score', '') }}%</span>
                <span class="config-value">{{ discount }}% discount</span>
              </div>
            </div>
            
            <div class="config-section">
              <h4>Requirements</h4>
              <div class="config-item">
                <span>Minimum Score</span>
                <span class="config-value">{{ examConfig.scoring.passingScore }}%</span>
              </div>
              <div v-if="examConfig.typingRequirements" class="config-item">
                <span>Typing Speed</span>
                <span class="config-value">{{ examConfig.typingRequirements.minWpm }} WPM</span>
              </div>
              <div v-if="examConfig.typingRequirements" class="config-item">
                <span>Typing Accuracy</span>
                <span class="config-value">{{ examConfig.typingRequirements.minAccuracy }}%</span>
              </div>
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
import { getExamConfig, getAvailableExamTypes, calculateDiscount } from '@/data/examConfigs.js'

const route = useRoute()
const router = useRouter()

const courseName = route.query.course || 'General Course'
const showAdminPreview = ref(true)

// Get course-specific configuration
const examConfig = computed(() => getExamConfig(courseName))
const availableExamTypes = computed(() => getAvailableExamTypes(courseName))

// Navigation Methods
function startQuizExam() {
  router.push({
    name: 'QuizExam',
    query: {
      course: courseName,
      type: 'quiz',
      level: 'beginner'
    }
  })
}

function startTypingTest() {
  router.push({
    name: 'TypingExam',
    query: {
      course: courseName,
      type: 'typing',
      level: 'beginner'
    }
  })
}

// Combined exam function has been removed
</script>

<style scoped>
.exam-selection-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  color: #1e293b;
  padding-top: 80px; /* Add padding to account for the main site's navbar */
}

.exam-header {
  background: white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  position: relative;
  /* top: 60px; Position below the main navigation */
  z-index: 20;
  border-bottom: 2px solid rgba(63, 163, 225, 0.2);
}

.exam-header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: white;
  border: 2px solid #3fa3e1;
  border-radius: 12px;
  color: #3fa3e1;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.back-btn:hover {
  background: rgba(63, 163, 225, 0.1);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.course-title {
  font-size: 2rem;
  font-weight: 700;
  color: #4fba32; /* Brand green */
  margin: 0;
  position: relative;
  display: inline-block;
  background: linear-gradient(90deg, #4fba32, #3fa3e1, #4fba32);
  background-size: 200% auto;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient 5s ease infinite;
}

.course-subtitle {
  color: #3fa3e1; /* Brand blue */
  margin: 0.5rem 0 0 0;
  font-size: 1.1rem;
  font-weight: 500;
}

.exam-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.selection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2.5rem;
  margin-bottom: 3rem;
}

/* Animation delays for each option */
.exam-options .exam-option:nth-child(1) {
  animation-delay: 0s;
}

.exam-options .exam-option:nth-child(2) {
  animation-delay: 0.2s;
}

.exam-options .exam-option:nth-child(3) {
  animation-delay: 0.4s;
}

.exam-option {
  background: white;
  border-radius: 24px;
  padding: 2.5rem;
  border: 2px solid #e2e8f0;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  animation: fadeInUp 0.6s ease-out forwards;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
}

.exam-option:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 30px rgba(0, 0, 0, 0.1);
  border-color: rgba(79, 186, 50, 0.3);
  animation: pulse 1.5s infinite;
}

.exam-option::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #4fba32, #3fa3e1);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.exam-option:hover::before {
  opacity: 1;
}

.quiz-option::before {
  background: linear-gradient(90deg, #4fba32, #3fa3e1);
}

.typing-option::before {
  background: linear-gradient(90deg, #f59e0b, #3fa3e1);
}

.combined-option::before {
  background: linear-gradient(90deg, #4fba32, #f59e0b);
}

.option-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f1f5f9;
}

.option-icon {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border: 4px solid white;
}

.quiz-icon {
  background: linear-gradient(135deg, #4fba32, #3fa3e1);
  color: white;
}

.typing-icon {
  background: linear-gradient(135deg, #f59e0b, #e0802c);
  color: white;
}

.combined-icon {
  background: linear-gradient(135deg, #4fba32, #f59e0b);
  color: white;
}

.option-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

.option-description {
  color: #334155;
  margin-bottom: 2rem;
  line-height: 1.6;
  font-size: 1.05rem;
}

.option-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  color: #374151;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  transition: all 0.2s ease;
  border: 1px solid #f1f5f9;
  background-color: #f8fafc;
}

.feature-item:hover {
  background-color: #ffffff;
  border-color: #e2e8f0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transform: translateY(-2px);
}

.feature-icon {
  color: #4fba32; /* Brand green */
  font-size: 1.25rem;
  background-color: rgba(79, 186, 50, 0.1);
  width: 2.25rem;
  height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  flex-shrink: 0;
}

.option-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  padding: 0;
}

.stat-item {
  text-align: center;
  padding: 1rem;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.stat-value {
  font-size: 2.25rem;
  font-weight: 800;
  color: #4fba32; /* Brand green */
  display: block;
  position: relative;
  padding-bottom: 0.5rem;
}

.stat-value::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 3px;
  background: linear-gradient(to right, #4fba32, #3fa3e1);
  border-radius: 3px;
}

.typing-option .stat-value {
  color: #3fa3e1;
}

.combined-option .stat-value {
  color: #3fa3e1;
}

.typing-option .stat-value::after {
  background: linear-gradient(to right, #3fa3e1, #4fba32);
}

.stat-label {
  font-size: 0.95rem;
  color: #475569;
  margin-top: 0.75rem;
  font-weight: 600;
}

.start-btn {
  width: 100%;
  padding: 1.1rem;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: white;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.quiz-btn {
  background: linear-gradient(135deg, #4fba32, #45a52c);
  box-shadow: 0 4px 12px rgba(79, 186, 50, 0.3);
}

.typing-btn {
  background: linear-gradient(135deg, #3fa3e1, #3796d1);
  box-shadow: 0 4px 12px rgba(63, 163, 225, 0.3);
}

.combined-btn {
  background: linear-gradient(135deg, #4fba32, #3fa3e1);
  box-shadow: 0 4px 12px rgba(79, 186, 50, 0.2), 0 4px 12px rgba(63, 163, 225, 0.2);
}

.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.admin-preview {
  background: #ffffff;
  border-radius: 24px;
  padding: 2.5rem;
  border: 2px solid #e2e8f0;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.6s;
  opacity: 0;
  margin-top: 1rem;
  margin-bottom: 2rem;
}

.admin-preview h4 {
  color: #4fba32;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 2rem 0 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f1f5f9;
  position: relative;
}

.admin-preview h4::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 50px;
  height: 2px;
  background: linear-gradient(to right, #4fba32, #3fa3e1);
}

.preview-card {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
}

.preview-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #3fa3e1;
  padding-bottom: 1rem;
  border-bottom: 3px solid #f8fafc;
  margin-bottom: 1.5rem;
}

.config-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.config-section h4 {
  color: #4fba32; /* Brand green */
  margin-bottom: 1.25rem;
  font-size: 1.1rem;
  font-weight: 700;
}

.config-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e2e8f0;
  color: #334155; /* Dark gray for better visibility */
  margin-bottom: 0.5rem;
}

.config-value {
  color: #3fa3e1; /* Brand blue */
  font-weight: 600;
  font-weight: 600;
}

/* Animation keyframes */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  50% {
    transform: scale(1.02);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
}

@keyframes gradient {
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

/* Responsive Design */
@media (max-width: 768px) {
  .selection-grid {
    grid-template-columns: 1fr;
  }
  
  .exam-header-content {
    flex-direction: column;
    text-align: center;
  }
  
  .option-features {
    grid-template-columns: 1fr;
  }
  
  .config-grid {
    grid-template-columns: 1fr;
  }
}
</style>
