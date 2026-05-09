"use client";

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getFeedbackById } from '@/lib/supabaseFeedback'
import { SupabaseFeedback } from '@/lib/supabaseFeedback'

export default function FeedbackPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [feedback, setFeedback] = useState<SupabaseFeedback | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    console.log('🔍 Feedback page loading with ID:', params.id)
    loadFeedback()
  }, [params.id])

  const loadFeedback = async () => {
    try {
      setLoading(true)
      console.log('📥 Loading feedback for ID:', params.id)
      const data = await getFeedbackById(params.id)
      
      if (!data) {
        console.log('❌ Feedback not found for ID:', params.id)
        setError('Feedback not found')
        return
      }

      console.log('✅ Feedback loaded successfully:', data)
      setFeedback(data)
    } catch (err) {
      console.error('Error loading feedback:', err)
      setError('Failed to load feedback')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getScoreTextColor = (score: number) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading feedback...</p>
        </div>
      </div>
    )
  }

  if (error || !feedback) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500/20 border border-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <p className="text-red-400 mb-4">{error || 'Feedback not found'}</p>
          <Link href="/dashboard" className="text-purple-400 hover:text-purple-300">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-light mb-2">Interview Feedback</h1>
              <div className="flex items-center space-x-4 text-gray-400">
                <span className="capitalize">{feedback.interview_type} Interview</span>
                <span>•</span>
                <span>Medium</span>
                <span>•</span>
                <span>Unknown</span>
                <span>•</span>
                <span>Unknown</span>
              </div>
            </div>
            <Link href="/dashboard" className="text-purple-400 hover:text-purple-300">
              Back to Dashboard
            </Link>
          </div>
          <p className="text-gray-500 text-sm">
            {new Date(feedback.created_at || '').toLocaleDateString()} at {new Date(feedback.created_at || '').toLocaleTimeString()}
          </p>
        </div>

        {/* Overall Score */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-light mb-4">Overall Score</h2>
            <div className="relative inline-flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border-8 border-gray-700"></div>
              <div 
                className="absolute w-32 h-32 rounded-full border-8 border-purple-500 border-t-transparent border-r-transparent border-b-transparent"
                style={{
                  transform: `rotate(${(feedback.overall_score / 100) * 360 - 90}deg)`,
                  transition: 'transform 1s ease-out'
                }}
              ></div>
              <div className="absolute text-center">
                <span className={`text-4xl font-bold ${getScoreTextColor(feedback.overall_score)}`}>
                  {feedback.overall_score}
                </span>
                <p className="text-gray-400 text-sm">out of 100</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4">Communication</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1 bg-gray-700 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${getScoreColor(feedback.communication_score)}`}
                  style={{ width: `${feedback.communication_score}%` }}
                ></div>
              </div>
              <span className={`text-lg font-medium ${getScoreTextColor(feedback.communication_score)}`}>
                {feedback.communication_score}
              </span>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4">Technical Knowledge</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1 bg-gray-700 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${getScoreColor(feedback.technical_knowledge_score)}`}
                  style={{ width: `${feedback.technical_knowledge_score}%` }}
                ></div>
              </div>
              <span className={`text-lg font-medium ${getScoreTextColor(feedback.technical_knowledge_score)}`}>
                {feedback.technical_knowledge_score}
              </span>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4">Confidence</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1 bg-gray-700 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${getScoreColor(feedback.confidence_score)}`}
                  style={{ width: `${feedback.confidence_score}%` }}
                ></div>
              </div>
              <span className={`text-lg font-medium ${getScoreTextColor(feedback.confidence_score)}`}>
                {feedback.confidence_score}
              </span>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4">Problem Solving</h3>
            <div className="flex items-center space-x-4">
              <div className="flex-1 bg-gray-700 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full ${getScoreColor(feedback.problem_solving_score)}`}
                  style={{ width: `${feedback.problem_solving_score}%` }}
                ></div>
              </div>
              <span className={`text-lg font-medium ${getScoreTextColor(feedback.problem_solving_score)}`}>
                {feedback.problem_solving_score}
              </span>
            </div>
          </div>
        </div>

        {/* AI Feedback */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4 text-green-400">Strengths</h3>
            <ul className="space-y-2">
              {feedback.strengths.map((strength: string, index: number) => (
                <li key={index} className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-300">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4 text-red-400">Areas to Improve</h3>
            <ul className="space-y-2">
              {feedback.weaknesses.map((weakness: string, index: number) => (
                <li key={index} className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4a2 2 0 110-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-gray-300">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4 text-yellow-400">Improvements</h3>
            <ul className="space-y-2">
              {feedback.improvement_suggestions.map((improvement: string, index: number) => (
                <li key={index} className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9 7m0 0a5.002 5.002 0 019.996 0l-7 7m0 0a5.002 5.002 0 019.996 0z" />
                  </svg>
                  <span className="text-gray-300">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-light mb-4 text-purple-400">Next Steps</h3>
            <ul className="space-y-2">
              {feedback.improvements.map((step: string, index: number) => (
                <li key={index} className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-gray-300">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interview Transcript */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-light mb-4">Interview Transcript</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {feedback.transcript.split('\n').map((line: string, index: number) => (
              <div key={index} className="space-y-2">
                <div className="bg-gray-800 rounded-lg p-3">
                  <p className="text-gray-300">{line}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
