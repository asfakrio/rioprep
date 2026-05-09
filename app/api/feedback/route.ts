import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { saveFeedbackToSupabase, SupabaseFeedback } from '@/lib/supabaseFeedback'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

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

export async function POST(request: NextRequest) {
  try {
    console.log('🔍 API route: Starting feedback generation')
    
    const body = await request.json()
    console.log('📝 API route: Received interview data:', body)
    
    const { category, difficulty, techStack, jobRole, questions, answers, transcript } = body as InterviewData
    
    console.log('📊 API route: Extracted data:', { 
      category, 
      difficulty, 
      techStack, 
      jobRole, 
      questionsCount: questions.length, 
      answersCount: answers.length, 
      hasTranscript: !!transcript 
    })

    const prompt = `
You are an expert interview evaluator. Analyze this ${category} interview for a ${jobRole} position.

Interview Details:
- Category: ${category}
- Difficulty: ${difficulty}
- Tech Stack: ${techStack}
- Job Role: ${jobRole}

Questions and Answers:
${questions.map((q, i) => `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i] || 'No answer provided'}`).join('\n\n')}

${transcript ? `Voice Transcript:\n${transcript}` : ''}

Please provide:
1. Scores (0-100):
   - Overall score
   - Communication score
   - Technical knowledge score  
   - Confidence score
   - Problem solving score

2. Written feedback:
   - 3-5 key strengths
   - 3-5 areas for improvement
   - 3-5 specific next steps

Format your response as JSON:
{
  "scores": {
    "overall": 85,
    "communication": 80,
    "technicalKnowledge": 90,
    "confidence": 75,
    "problemSolving": 85
  },
  "strengths": ["Strong technical knowledge", "Clear communication"],
  "weaknesses": ["Needs more practice with algorithms"],
  "improvements": ["Practice more coding challenges"],
  "nextSteps": ["Study data structures", "Practice system design"]
}
`

    console.log('🤖 API route: Calling OpenAI with prompt length:', prompt.length)
    
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert interview evaluator providing detailed feedback on interview performance."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1500,
    })

    console.log('📡 API route: OpenAI response received')
    
    const content = response.choices[0]?.message?.content
    if (!content) {
      console.error('❌ API route: No content in OpenAI response')
      throw new Error('No response from OpenAI')
    }

    console.log('📄 API route: Raw OpenAI content:', content)
    
    // Parse JSON response
    const aiFeedback = JSON.parse(content)
    console.log('✅ API route: Parsed AI feedback:', aiFeedback)

    const finalFeedback: Feedback = {
      category,
      difficulty,
      techStack,
      jobRole,
      scores: aiFeedback.scores,
      strengths: aiFeedback.strengths,
      weaknesses: aiFeedback.weaknesses,
      improvements: aiFeedback.improvements,
      nextSteps: aiFeedback.nextSteps,
      transcript: transcript || answers.join('\n'),
      questions,
      answers,
      createdAt: new Date().toISOString()
    }
    
    console.log('🎯 API route: Final feedback object:', finalFeedback)
    console.log('📊 API route: Feedback scores breakdown:', finalFeedback.scores)
    console.log('📝 API route: Feedback arrays:', {
      strengths_count: finalFeedback.strengths?.length || 0,
      weaknesses_count: finalFeedback.weaknesses?.length || 0,
      improvements_count: finalFeedback.improvements?.length || 0,
      nextSteps_count: finalFeedback.nextSteps?.length || 0
    })
    
    // Convert to Supabase format and save
    const supabaseFeedback: SupabaseFeedback = {
      user_id: 'anonymous', // TODO: Get from auth
      interview_type: finalFeedback.category,
      transcript: finalFeedback.transcript,
      overall_score: finalFeedback.scores.overall,
      communication_score: finalFeedback.scores.communication,
      technical_knowledge_score: finalFeedback.scores.technicalKnowledge,
      confidence_score: finalFeedback.scores.confidence,
      problem_solving_score: finalFeedback.scores.problemSolving,
      strengths: finalFeedback.strengths,
      weaknesses: finalFeedback.weaknesses,
      improvements: finalFeedback.improvements,
      created_at: finalFeedback.createdAt
    }
    
    console.log('💾 API route: Converting to Supabase format:', {
      user_id: supabaseFeedback.user_id,
      interview_type: supabaseFeedback.interview_type,
      transcript_length: supabaseFeedback.transcript?.length || 0,
      overall_score: supabaseFeedback.overall_score,
      communication_score: supabaseFeedback.communication_score,
      technical_knowledge_score: supabaseFeedback.technical_knowledge_score,
      confidence_score: supabaseFeedback.confidence_score,
      problem_solving_score: supabaseFeedback.problem_solving_score,
      strengths_array: supabaseFeedback.strengths,
      weaknesses_array: supabaseFeedback.weaknesses,
      improvements_array: supabaseFeedback.improvements,
      created_at: supabaseFeedback.created_at
    })
    
    console.log('💾 API route: Calling saveFeedbackToSupabase...')
    const saveResult = await saveFeedbackToSupabase(supabaseFeedback)
    
    console.log('📡 API route: Save result from Supabase:', saveResult)
    
    if (saveResult.success) {
      console.log('✅ API route: Feedback saved successfully!')
      console.log('🆔 API route: Generated feedback ID:', saveResult.data?.id)
      console.log('🔗 API route: Redirect URL should be:', `/dashboard/feedback/${saveResult.data?.id}`)
      
      const response = { 
        success: true, 
        feedbackId: saveResult.data?.id,
        feedback: finalFeedback 
      }
      
      console.log('📤 API route: Sending response to client:', response)
      return NextResponse.json(response)
    } else {
      console.error('❌ API route: Failed to save feedback:', saveResult.error)
      
      const errorResponse = { 
        success: false, 
        error: saveResult.error || 'Failed to save feedback' 
      }
      
      console.log('📤 API route: Sending error response to client:', errorResponse)
      return NextResponse.json(errorResponse, { status: 500 })
    }
  } catch (error) {
    console.error('❌ API route: Error generating feedback:', error)
    
    // Return fallback feedback
    const fallbackFeedback: Feedback = {
      category: 'unknown',
      difficulty: 'medium',
      techStack: 'unknown',
      jobRole: 'unknown',
      scores: {
        overall: 75,
        communication: 75,
        technicalKnowledge: 75,
        confidence: 75,
        problemSolving: 75
      },
      strengths: ['Completed the interview'],
      weaknesses: ['AI feedback generation failed'],
      improvements: ['Try again with better answers'],
      nextSteps: ['Practice more interview questions'],
      transcript: 'No transcript available',
      questions: [],
      answers: [],
      createdAt: new Date().toISOString()
    }
    
    console.log('🔄 API route: Returning fallback feedback:', fallbackFeedback)
    return NextResponse.json(fallbackFeedback, { status: 500 })
  }
}
