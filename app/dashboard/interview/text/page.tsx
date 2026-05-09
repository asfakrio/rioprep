"use client";

import { useState, useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { getQuestionsByCategory, getCategoryById } from '@/lib/interviewQuestions'
import { generateInterviewFeedback, InterviewData } from '@/lib/feedbackService'
import { saveFeedbackToSupabase } from '@/lib/supabaseFeedback'

export default function TextInterview() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: string }>({})
  const [isInterviewActive, setIsInterviewActive] = useState(false)
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false)
  const [interviewData, setInterviewData] = useState({
    category: '',
    difficulty: '',
    techStack: '',
    jobRole: ''
  })

  useEffect(() => {
    // Get interview data from URL params
    const category = searchParams.get('category') || 'technical'
    const difficulty = searchParams.get('difficulty') || 'medium'
    const techStack = searchParams.get('techStack') || 'JavaScript'
    const jobRole = searchParams.get('jobRole') || 'Software Engineer'

    setInterviewData({ category, difficulty, techStack, jobRole })
    setIsInterviewActive(true)
  }, [searchParams])

  const getCurrentQuestions = () => {
    return getQuestionsByCategory(interviewData.category, interviewData.difficulty)
  }

  const currentQuestions = getCurrentQuestions()
  const currentQuestion = currentQuestions[currentQuestionIndex]

  const handleAnswerChange = (answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: answer
    }))
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleEndInterview = async () => {
    console.log('🎯 Text interview ended, starting feedback generation')
    setIsGeneratingFeedback(true)
    
    try {
      // Prepare interview data for feedback generation
      const interviewDataForFeedback: InterviewData = {
        category: interviewData.category,
        difficulty: interviewData.difficulty,
        techStack: interviewData.techStack,
        jobRole: interviewData.jobRole,
        questions: currentQuestions.map(q => q.question),
        answers: Object.values(answers)
      }

      console.log('📝 Prepared interview data for feedback:', interviewDataForFeedback)
      console.log('📊 Questions count:', interviewDataForFeedback.questions.length)
      console.log('💬 Answers count:', interviewDataForFeedback.answers.length)

      // Generate feedback using AI
      console.log('🤖 Calling AI feedback generation...')
      const feedback = await generateInterviewFeedback(interviewDataForFeedback)

      console.log('📊 Generated feedback:', feedback)
      console.log('📊 Feedback structure check:', {
        hasCategory: !!feedback.category,
        hasScores: !!feedback.scores,
        hasOverallScore: !!feedback.scores?.overall,
        hasStrengths: !!feedback.strengths,
        hasWeaknesses: !!feedback.weaknesses,
        hasImprovements: !!feedback.improvements,
        hasTranscript: !!feedback.transcript,
        hasCreatedAt: !!feedback.createdAt
      })

      // Save feedback to Supabase
      console.log('💾 Saving feedback to Supabase...')
      // Note: saveFeedbackToSupabase now expects SupabaseFeedback format
      // The API route handles the conversion from Feedback to SupabaseFeedback
      const saveResult = await saveFeedbackToSupabase(feedback as any)
      
      console.log('📡 Save result from text interview:', saveResult)
      
      if (saveResult.success) {
        const feedbackId = saveResult.data?.id
        console.log('✅ Feedback saved successfully!')
        console.log('🆔 Feedback ID from save result:', feedbackId)
        console.log('🔗 Redirecting to:', `/dashboard/feedback/${feedbackId}`)
        
        // Redirect to feedback page
        router.push(`/dashboard/feedback/${feedbackId}`)
      } else {
        console.error('❌ Failed to save feedback:', saveResult.error)
        router.push('/dashboard')
      }
    } catch (error) {
      console.error('Error generating feedback:', error)
      router.push('/dashboard')
    } finally {
      setIsGeneratingFeedback(false)
    }
  }

  const getCategoryLabel = (category: string) => {
    const categoryData = getCategoryById(category)
    return categoryData?.name || 'Interview'
  }

  if (!isInterviewActive) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-gray-400">Loading interview...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard/interview/mode" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7m0 0l-7 7-7m0 0a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
              </svg>
              <span>Back to Mode Selection</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <h2 className="text-lg font-light">{getCategoryLabel(interviewData.category)}</h2>
                <p className="text-sm text-gray-400">
                  {interviewData.difficulty} • {interviewData.techStack}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
            <span>Question {currentQuestionIndex + 1} of {currentQuestions.length}</span>
            <span>{Math.round(((currentQuestionIndex + 1) / currentQuestions.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-6">
          <div className="mb-6">
            <h3 className="text-2xl font-light mb-4">
              {currentQuestion?.question}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full">
                {getCategoryLabel(interviewData.category)}
              </span>
              <span className="px-3 py-1 bg-gray-700 border border-gray-600 rounded-full">
                {interviewData.difficulty}
              </span>
            </div>
          </div>

          {/* Answer Input */}
          <div className="space-y-4">
            <label className="block text-sm font-light text-gray-300">
              Your Answer
            </label>
            
            <textarea
              value={answers[currentQuestionIndex] || ''}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
              rows={8}
            />
            
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">
                {answers[currentQuestionIndex]?.length || 0} characters
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Previous</span>
            </span>
          </button>

          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-400">
              {currentQuestionIndex + 1} / {currentQuestions.length}
            </div>
            
            {currentQuestionIndex === currentQuestions.length - 1 ? (
              <button
                onClick={handleEndInterview}
                disabled={isGeneratingFeedback}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center space-x-2">
                  {isGeneratingFeedback ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Generating Feedback...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>End Interview</span>
                    </>
                  )}
                </span>
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-lg font-medium hover:from-purple-600 hover:to-purple-800 transition-all"
              >
                <span className="flex items-center space-x-2">
                  <span>Next</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
