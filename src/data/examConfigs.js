// Course-specific exam configurations
export const courseExamConfigs = {
  "Diploma in Computer": {
    examTypes: ["quiz", "typing", "combined"],
    requirements: {
      quiz: true,
      typing: true
    },
    scoring: {
      passingScore: 60,
      discountTiers: {
        60: 5,   // 60-69%: 5% discount
        70: 9,   // 70-79%: 9% discount
        80: 10,  // 80-89%: 10% discount
        90: 12,  // 90-97%: 12% discount
        98: 15   // 98-100%: 15% discount
      }
    },
    questionWeights: {
      easy: 2,
      medium: 5,
      hard: 10
    },
    typingRequirements: {
      minWpm: 25,
      minAccuracy: 85
    }
  },
  "Foundation of Web Development": {
    examTypes: ["quiz", "typing", "combined"],
    requirements: {
      quiz: true,
      typing: true
    },
    scoring: {
      passingScore: 70,
      discountTiers: {
        70: 5,   // 70-79%: 5% discount
        80: 8,   // 80-89%: 8% discount
        90: 12,  // 90-97%: 12% discount
        98: 15   // 98-100%: 15% discount
      }
    },
    questionWeights: {
      easy: 3,
      medium: 6,
      hard: 12
    },
    typingRequirements: {
      minWpm: 35,
      minAccuracy: 90
    }
  },
  "Full Stack Web Development": {
    examTypes: ["quiz", "typing", "combined"],
    requirements: {
      quiz: true,
      typing: true
    },
    scoring: {
      passingScore: 75,
      discountTiers: {
        75: 5,   // 75-79%: 5% discount
        80: 8,   // 80-89%: 8% discount
        90: 12,  // 90-97%: 12% discount
        98: 18   // 98-100%: 18% discount
      }
    },
    questionWeights: {
      easy: 2,
      medium: 5,
      hard: 15
    },
    typingRequirements: {
      minWpm: 40,
      minAccuracy: 92
    }
  },
  "Professional Digital Marketing": {
    examTypes: ["quiz"],
    requirements: {
      quiz: true,
      typing: false
    },
    scoring: {
      passingScore: 65,
      discountTiers: {
        65: 5,   // 65-74%: 5% discount
        75: 8,   // 75-84%: 8% discount
        85: 12,  // 85-94%: 12% discount
        95: 15   // 95-100%: 15% discount
      }
    },
    questionWeights: {
      easy: 3,
      medium: 7,
      hard: 12
    },
    typingRequirements: null
  },
  "Professional Graphics Design": {
    examTypes: ["quiz"],
    requirements: {
      quiz: true,
      typing: false
    },
    scoring: {
      passingScore: 70,
      discountTiers: {
        70: 5,   // 70-79%: 5% discount
        80: 9,   // 80-89%: 9% discount
        90: 12,  // 90-97%: 12% discount
        98: 15   // 98-100%: 15% discount
      }
    },
    questionWeights: {
      easy: 2,
      medium: 6,
      hard: 10
    },
    typingRequirements: null
  },
  "Data Analysis With Python": {
    examTypes: ["quiz", "typing", "combined"],
    requirements: {
      quiz: true,
      typing: true
    },
    scoring: {
      passingScore: 80,
      discountTiers: {
        80: 5,   // 80-84%: 5% discount
        85: 8,   // 85-89%: 8% discount
        90: 12,  // 90-97%: 12% discount
        98: 20   // 98-100%: 20% discount
      }
    },
    questionWeights: {
      easy: 3,
      medium: 7,
      hard: 15
    },
    typingRequirements: {
      minWpm: 45,
      minAccuracy: 95
    }
  },
  "Foundation of AI with Python": {
    examTypes: ["quiz", "typing", "combined"],
    requirements: {
      quiz: true,
      typing: true
    },
    scoring: {
      passingScore: 85,
      discountTiers: {
        85: 5,   // 85-89%: 5% discount
        90: 10,  // 90-94%: 10% discount
        95: 15,  // 95-97%: 15% discount
        98: 25   // 98-100%: 25% discount
      }
    },
    questionWeights: {
      easy: 2,
      medium: 6,
      hard: 18
    },
    typingRequirements: {
      minWpm: 50,
      minAccuracy: 95
    }
  },
  "Basic Digital Marketing": {
    examTypes: ["quiz"],
    requirements: {
      quiz: true,
      typing: false
    },
    scoring: {
      passingScore: 60,
      discountTiers: {
        60: 5,   // 60-69%: 5% discount
        70: 8,   // 70-79%: 8% discount
        80: 10,  // 80-89%: 10% discount
        90: 12   // 90-100%: 12% discount
      }
    },
    questionWeights: {
      easy: 4,
      medium: 6,
      hard: 10
    },
    typingRequirements: null
  },
  "Python Programming": {
    examTypes: ["quiz", "typing", "combined"],
    requirements: {
      quiz: true,
      typing: true
    },
    scoring: {
      passingScore: 75,
      discountTiers: {
        75: 5,   // 75-79%: 5% discount
        80: 8,   // 80-89%: 8% discount
        90: 12,  // 90-97%: 12% discount
        98: 18   // 98-100%: 18% discount
      }
    },
    questionWeights: {
      easy: 3,
      medium: 7,
      hard: 15
    },
    typingRequirements: {
      minWpm: 40,
      minAccuracy: 90
    }
  },
  "Social Media Marketing": {
    examTypes: ["quiz"],
    requirements: {
      quiz: true,
      typing: false
    },
    scoring: {
      passingScore: 65,
      discountTiers: {
        65: 5,   // 65-74%: 5% discount
        75: 8,   // 75-84%: 8% discount
        85: 10,  // 85-94%: 10% discount
        95: 12   // 95-100%: 12% discount
      }
    },
    questionWeights: {
      easy: 3,
      medium: 6,
      hard: 9
    },
    typingRequirements: null
  }
};

// Default configuration for courses not specified above
export const defaultExamConfig = {
  examTypes: ["quiz"],
  requirements: {
    quiz: true,
    typing: false
  },
  scoring: {
    passingScore: 70,
    discountTiers: {
      70: 5,   // 70-79%: 5% discount
      80: 8,   // 80-89%: 8% discount
      90: 12,  // 90-97%: 12% discount
      98: 15   // 98-100%: 15% discount
    }
  },
  questionWeights: {
    easy: 3,
    medium: 5,
    hard: 10
  },
  typingRequirements: null
};

// Helper function to get exam config for a course
export function getExamConfig(courseName) {
  return courseExamConfigs[courseName] || defaultExamConfig;
}

// Helper function to calculate discount based on score
export function calculateDiscount(score, courseName) {
  const config = getExamConfig(courseName);
  const tiers = config.scoring.discountTiers;
  
  // Find the appropriate discount tier
  const tierKeys = Object.keys(tiers)
    .map(k => parseInt(k))
    .sort((a, b) => b - a); // Sort descending
  
  for (const tier of tierKeys) {
    if (score >= tier) {
      return tiers[tier];
    }
  }
  
  return 0; // No discount if below passing score
}

// Helper function to get available exam types for a course
export function getAvailableExamTypes(courseName) {
  const config = getExamConfig(courseName);
  return config.examTypes;
}

// Helper function to check if course requires typing test
export function requiresTypingTest(courseName) {
  const config = getExamConfig(courseName);
  return config.requirements.typing;
}

// Helper function to check if course requires quiz
export function requiresQuiz(courseName) {
  const config = getExamConfig(courseName);
  return config.requirements.quiz;
}
