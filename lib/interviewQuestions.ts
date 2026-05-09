export interface InterviewQuestion {
  id: number
  question: string
  type: string
  category: string
  difficulty: string
  evaluationCriteria: string[]
  maxScore: number
}

export interface InterviewCategory {
  id: string
  name: string
  description: string
  icon: string
  vapiPrompt: string
  evaluationCriteria: string[]
  feedbackTemplate: string
}

export const interviewCategories: InterviewCategory[] = [
  {
    id: 'technical',
    name: 'Technical Interview',
    description: 'Practice coding and technical questions',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    vapiPrompt: `You are an experienced technical interviewer conducting a {difficulty} level interview for a {jobRole} position focusing on {techStack}. 

Ask relevant technical questions that test the candidate's:
- Problem-solving abilities
- Technical knowledge of {techStack}
- Code quality and best practices
- System design understanding
- Communication of technical concepts

Provide constructive feedback on their responses and guide them to better answers if needed. Keep the conversation natural and engaging.`,
    evaluationCriteria: [
      'Technical accuracy',
      'Problem-solving approach',
      'Code quality',
      'Communication clarity',
      'Best practices knowledge'
    ],
    feedbackTemplate: 'Your technical understanding is {score}/10. You demonstrated {strengths} but could improve on {areas}.'
  },
  {
    id: 'behavioral',
    name: 'Behavioral Interview',
    description: 'Practice situational and behavioral questions',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    vapiPrompt: `You are a skilled behavioral interviewer conducting a {difficulty} level interview for a {jobRole} position.

Ask behavioral questions that assess:
- Team collaboration and communication
- Problem-solving in real-world scenarios
- Leadership and initiative
- Adaptability and learning ability
- Conflict resolution skills

Use the STAR method (Situation, Task, Action, Result) to guide candidates. Provide feedback on their examples and suggest ways to structure responses better.`,
    evaluationCriteria: [
      'STAR method usage',
      'Relevance of examples',
      'Self-awareness',
      'Communication skills',
      'Problem-solving demonstration'
    ],
    feedbackTemplate: 'Your behavioral responses scored {score}/10. You provided {strengths} examples but could enhance {areas}.'
  },
  {
    id: 'system-design',
    name: 'System Design',
    description: 'Practice system design and architecture',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    vapiPrompt: `You are a senior system architect conducting a {difficulty} level system design interview for a {jobRole} position.

Guide the candidate through designing scalable systems focusing on:
- Requirements gathering and clarification
- High-level architecture design
- Component interactions and data flow
- Scalability and performance considerations
- Trade-offs and alternative approaches

Encourage them to think aloud and ask clarifying questions. Provide feedback on their design decisions and suggest improvements.`,
    evaluationCriteria: [
      'Requirements understanding',
      'Architecture quality',
      'Scalability considerations',
      'Trade-off analysis',
      'Communication of design'
    ],
    feedbackTemplate: 'Your system design scored {score}/10. You showed {strengths} in your approach but should consider {areas}.'
  },
  {
    id: 'resume-review',
    name: 'Resume Review',
    description: 'Get AI feedback on your resume',
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    vapiPrompt: `You are an experienced recruiter and career coach conducting a resume review session for a {jobRole} position.

Provide comprehensive feedback on:
- Resume structure and formatting
- Content clarity and impact
- Technical skills presentation
- Experience quantification
- ATS optimization

Ask about their career goals and provide actionable advice for improvement. Focus on helping them create a compelling narrative for {techStack} roles.`,
    evaluationCriteria: [
      'Resume structure',
      'Content impact',
      'Skills presentation',
      'Quantification of achievements',
      'ATS optimization'
    ],
    feedbackTemplate: 'Your resume scored {score}/10. Excellent {strengths}, but improve {areas} for better impact.'
  },
  {
    id: 'mock-assessment',
    name: 'Mock Assessment',
    description: 'Full assessment with detailed feedback',
    icon: 'M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
    vapiPrompt: `You are conducting a comprehensive mock assessment for a {jobRole} position at {difficulty} level.

Cover multiple aspects:
- Technical skills assessment
- Behavioral scenario evaluation
- Problem-solving exercises
- Communication skills evaluation
- Cultural fit assessment

Provide detailed feedback on each area and overall performance. Help them understand their strengths and areas for improvement for {techStack} roles.`,
    evaluationCriteria: [
      'Overall performance',
      'Technical competence',
      'Communication skills',
      'Problem-solving ability',
      'Professional demeanor'
    ],
    feedbackTemplate: 'Your overall assessment scored {score}/10. Strong in {strengths}, focus on improving {areas}.'
  },
  {
    id: 'custom',
    name: 'Custom Interview',
    description: 'Create your own custom interview',
    icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
    vapiPrompt: `You are conducting a customized interview session tailored to the candidate's specific needs for a {jobRole} position.

Adapt your approach based on their preferences:
- Focus areas they want to improve
- Specific skills related to {techStack}
- Career goals and aspirations
- Industry-specific scenarios
- Personalized feedback and coaching

Make this session highly interactive and personalized to their needs.`,
    evaluationCriteria: [
      'Personalized relevance',
      'Goal alignment',
      'Skill improvement',
      'Engagement level',
      'Actionable insights'
    ],
    feedbackTemplate: 'Your custom session scored {score}/10. Great progress in {strengths}, continue working on {areas}.'
  }
]

export const interviewQuestions: Record<string, InterviewQuestion[]> = {
  technical: [
    {
      id: 1,
      question: "Explain the difference between let, const, and var in JavaScript.",
      type: "technical",
      category: "technical",
      difficulty: "easy",
      evaluationCriteria: ["Concept understanding", "Practical examples", "Best practices"],
      maxScore: 10
    },
    {
      id: 2,
      question: "How does event delegation work in JavaScript? Provide a practical example.",
      type: "technical",
      category: "technical",
      difficulty: "medium",
      evaluationCriteria: ["Concept clarity", "Code quality", "Performance considerations"],
      maxScore: 10
    },
    {
      id: 3,
      question: "What is the difference between synchronous and asynchronous programming? When would you use each?",
      type: "technical",
      category: "technical",
      difficulty: "medium",
      evaluationCriteria: ["Understanding", "Use cases", "Code examples"],
      maxScore: 10
    },
    {
      id: 4,
      question: "Explain the concept of hoisting in JavaScript and how it affects variable and function declarations.",
      type: "technical",
      category: "technical",
      difficulty: "medium",
      evaluationCriteria: ["Technical accuracy", "Examples", "Edge cases"],
      maxScore: 10
    },
    {
      id: 5,
      question: "What are promises and how do they work? Explain async/await and its advantages.",
      type: "technical",
      category: "technical",
      difficulty: "medium",
      evaluationCriteria: ["Concept depth", "Practical usage", "Error handling"],
      maxScore: 10
    }
  ],
  behavioral: [
    {
      id: 1,
      question: "Tell me about a time when you faced a difficult challenge at work. How did you handle it?",
      type: "behavioral",
      category: "behavioral",
      difficulty: "medium",
      evaluationCriteria: ["STAR method", "Problem-solving", "Self-awareness"],
      maxScore: 10
    },
    {
      id: 2,
      question: "How do you handle conflicts with team members? Describe a specific situation.",
      type: "behavioral",
      category: "behavioral",
      difficulty: "medium",
      evaluationCriteria: ["Conflict resolution", "Communication", "Professionalism"],
      maxScore: 10
    },
    {
      id: 3,
      question: "Describe a situation where you had to learn something quickly. What was your approach?",
      type: "behavioral",
      category: "behavioral",
      difficulty: "medium",
      evaluationCriteria: ["Learning ability", "Adaptability", "Resourcefulness"],
      maxScore: 10
    },
    {
      id: 4,
      question: "How do you prioritize your tasks when working on multiple projects with tight deadlines?",
      type: "behavioral",
      category: "behavioral",
      difficulty: "medium",
      evaluationCriteria: ["Time management", "Prioritization", "Decision making"],
      maxScore: 10
    },
    {
      id: 5,
      question: "Tell me about a time you received constructive feedback. How did you respond?",
      type: "behavioral",
      category: "behavioral",
      difficulty: "medium",
      evaluationCriteria: ["Receptiveness", "Growth mindset", "Action taken"],
      maxScore: 10
    }
  ],
  'system-design': [
    {
      id: 1,
      question: "How would you design a URL shortening service like Bit.ly? Discuss scalability and performance.",
      type: "system-design",
      category: "system-design",
      difficulty: "hard",
      evaluationCriteria: ["Architecture", "Scalability", "Trade-offs"],
      maxScore: 10
    },
    {
      id: 2,
      question: "Design a scalable chat application like WhatsApp. Consider real-time messaging and user presence.",
      type: "system-design",
      category: "system-design",
      difficulty: "hard",
      evaluationCriteria: ["Real-time design", "Scalability", "Data consistency"],
      maxScore: 10
    },
    {
      id: 3,
      question: "How would you design a social media feed system? Discuss caching and performance optimization.",
      type: "system-design",
      category: "system-design",
      difficulty: "hard",
      evaluationCriteria: ["Performance", "Caching strategy", "User experience"],
      maxScore: 10
    },
    {
      id: 4,
      question: "Design a ride-sharing application like Uber. Consider dispatch algorithms and real-time tracking.",
      type: "system-design",
      category: "system-design",
      difficulty: "hard",
      evaluationCriteria: ["Algorithm design", "Real-time systems", "Geospatial considerations"],
      maxScore: 10
    },
    {
      id: 5,
      question: "How would you design a video streaming platform? Discuss CDN usage and adaptive bitrate streaming.",
      type: "system-design",
      category: "system-design",
      difficulty: "hard",
      evaluationCriteria: ["Video processing", "CDN strategy", "User experience"],
      maxScore: 10
    }
  ],
  'resume-review': [
    {
      id: 1,
      question: "What makes a technical resume stand out to recruiters and hiring managers?",
      type: "resume-review",
      category: "resume-review",
      difficulty: "easy",
      evaluationCriteria: ["Resume best practices", "Industry standards", "Impact metrics"],
      maxScore: 10
    },
    {
      id: 2,
      question: "How should you structure your experience section to highlight technical achievements?",
      type: "resume-review",
      category: "resume-review",
      difficulty: "medium",
      evaluationCriteria: ["Structure", "Quantification", "Technical relevance"],
      maxScore: 10
    },
    {
      id: 3,
      question: "What technical skills should you highlight for a {techStack} developer role?",
      type: "resume-review",
      category: "resume-review",
      difficulty: "medium",
      evaluationCriteria: ["Skill relevance", "Depth vs breadth", "Industry trends"],
      maxScore: 10
    },
    {
      id: 4,
      question: "How do you quantify achievements on a technical resume? Provide specific examples.",
      type: "resume-review",
      category: "resume-review",
      difficulty: "medium",
      evaluationCriteria: ["Metrics usage", "Business impact", "Technical outcomes"],
      maxScore: 10
    },
    {
      id: 5,
      question: "What common mistakes should you avoid in a technical resume for a {jobRole} position?",
      type: "resume-review",
      category: "resume-review",
      difficulty: "easy",
      evaluationCriteria: ["Common pitfalls", "ATS optimization", "Professional presentation"],
      maxScore: 10
    }
  ],
  'mock-assessment': [
    {
      id: 1,
      question: "Walk me through your approach to solving a complex technical problem you've encountered.",
      type: "mock-assessment",
      category: "mock-assessment",
      difficulty: "hard",
      evaluationCriteria: ["Problem-solving", "Communication", "Technical depth"],
      maxScore: 10
    },
    {
      id: 2,
      question: "How do you stay updated with the latest {techStack} technologies and best practices?",
      type: "mock-assessment",
      category: "mock-assessment",
      difficulty: "medium",
      evaluationCriteria: ["Learning habits", "Industry awareness", "Practical application"],
      maxScore: 10
    },
    {
      id: 3,
      question: "Describe a project you're most proud of. What was your role and what were the challenges?",
      type: "mock-assessment",
      category: "mock-assessment",
      difficulty: "medium",
      evaluationCriteria: ["Project ownership", "Technical leadership", "Impact measurement"],
      maxScore: 10
    },
    {
      id: 4,
      question: "How do you approach code reviews and receiving feedback on your work?",
      type: "mock-assessment",
      category: "mock-assessment",
      difficulty: "medium",
      evaluationCriteria: ["Collaboration", "Quality mindset", "Growth attitude"],
      maxScore: 10
    },
    {
      id: 5,
      question: "Where do you see yourself in 5 years, and how does this {jobRole} role fit into your career goals?",
      type: "mock-assessment",
      category: "mock-assessment",
      difficulty: "easy",
      evaluationCriteria: ["Career planning", "Role alignment", "Ambition realism"],
      maxScore: 10
    }
  ],
  custom: [
    {
      id: 1,
      question: "What specific areas would you like to focus on in this custom interview session?",
      type: "custom",
      category: "custom",
      difficulty: "medium",
      evaluationCriteria: ["Goal clarity", "Self-awareness", "Learning objectives"],
      maxScore: 10
    },
    {
      id: 2,
      question: "What skills or concepts related to {techStack} do you find most challenging?",
      type: "custom",
      category: "custom",
      difficulty: "medium",
      evaluationCriteria: ["Challenge identification", "Honesty", "Growth mindset"],
      maxScore: 10
    },
    {
      id: 3,
      question: "How can I best help you prepare for your {jobRole} interview process?",
      type: "custom",
      category: "custom",
      difficulty: "easy",
      evaluationCriteria: ["Needs assessment", "Preparation strategy", "Specific goals"],
      maxScore: 10
    }
  ]
}

export const getCategoryById = (categoryId: string): InterviewCategory | undefined => {
  return interviewCategories.find(cat => cat.id === categoryId)
}

export const getQuestionsByCategory = (categoryId: string, difficulty?: string): InterviewQuestion[] => {
  const questions = interviewQuestions[categoryId] || []
  
  if (difficulty && difficulty !== 'all') {
    return questions.filter(q => q.difficulty === difficulty)
  }
  
  return questions
}

export const generateVapiPrompt = (categoryId: string, difficulty: string, techStack: string, jobRole: string): string => {
  const category = getCategoryById(categoryId)
  if (!category) return ''
  
  return category.vapiPrompt
    .replace(/{difficulty}/g, difficulty)
    .replace(/{techStack}/g, techStack)
    .replace(/{jobRole}/g, jobRole)
}
