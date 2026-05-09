// AI Interview Feedback Service - Client Side
// OpenAI calls are now handled server-side in API route

export interface InterviewData {
  category: string
  difficulty: string
  techStack: string
  jobRole: string
  questions: string[]
  answers: string[]
  transcript?: string
}

export interface FeedbackScores {
  overall: number
  communication: number
  technicalKnowledge: number
  confidence: number
  problemSolving: number
}

export interface Feedback {
  id?: string
  userId?: string
  category: string
  difficulty: string
  techStack: string
  jobRole: string
  scores: FeedbackScores
  strengths: string[]
  weaknesses: string[]
  improvements: string[]
  nextSteps: string[]
  transcript: string
  questions: string[]
  answers: string[]
  createdAt: string
}

export async function generateInterviewFeedback(
  interviewData: InterviewData
): Promise<Feedback> {
  console.log('🔍 Client: Starting feedback generation with data:', interviewData)
  
  const { category, difficulty, techStack, jobRole, questions, answers, transcript } = interviewData
  console.log('📝 Client: Extracted data:', { category, difficulty, techStack, jobRole, questionsCount: questions.length, answersCount: answers.length, hasTranscript: !!transcript })

  try {
    console.log('🌐 Client: Calling API route for feedback generation')
    
    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(interviewData),
    })

    console.log('📡 Client: API response received:', response.status, response.statusText)

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    const apiResponse = await response.json()
    console.log('✅ Client: API response received:', apiResponse)
    console.log('📊 Client: API response structure:', {
      success: apiResponse.success,
      feedbackId: apiResponse.feedbackId,
      feedbackIdType: typeof apiResponse.feedbackId,
      hasFeedback: !!apiResponse.feedback,
      feedbackKeys: apiResponse.feedback ? Object.keys(apiResponse.feedback) : null
    })
    
    if (!apiResponse.success) {
      console.error('❌ Client: API returned error:', apiResponse.error)
      throw new Error(apiResponse.error || 'API request failed')
    }
    
    console.log('🎯 Client: Extracting feedback from response...')
    const feedback = apiResponse.feedback
    console.log('📝 Client: Extracted feedback:', feedback)
    
    return feedback
  } catch (error) {
    console.error('❌ Client: Error generating feedback:', error)
    
    // Fallback feedback
    return {
      category,
      difficulty,
      techStack,
      jobRole,
      scores: {
        overall: 75,
        communication: 75,
        technicalKnowledge: 75,
        confidence: 75,
        problemSolving: 75
      },
      strengths: ['Completed the interview'],
      weaknesses: ['AI feedback generation failed'],
      improvements: ['Practice more interview questions'],
      nextSteps: ['Study data structures', 'Practice system design'],
      transcript: transcript || answers.join('\n'),
      questions,
      answers,
      createdAt: new Date().toISOString()
    }
  }
}
