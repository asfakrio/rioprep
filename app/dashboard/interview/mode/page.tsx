"use client";

import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function InterviewModeSelection() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const type = searchParams.get('type') || 'technical'
  const difficulty = searchParams.get('difficulty') || 'medium'
  const techStack = searchParams.get('techStack') || 'JavaScript'
  const jobRole = searchParams.get('jobRole') || 'Software Engineer'

  const getTypeLabel = (type: string) => {
    const labels = {
      technical: 'Technical Interview',
      behavioral: 'Behavioral Interview',
      'system-design': 'System Design',
      'resume-review': 'Resume Review'
    }
    return labels[type as keyof typeof labels] || 'Interview'
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7m0 0l-7 7-7m0 0a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
            </svg>
            <span>Back to Dashboard</span>
          </Link>
          
          <h1 className="text-3xl lg:text-4xl font-light tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Choose Interview Mode
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            {getTypeLabel(type)} • {difficulty} • {techStack}
          </p>
        </div>

        {/* Interview Mode Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Text Interview Mode */}
          <Link 
            href={`/dashboard/interview/text?type=${type}&difficulty=${difficulty}&techStack=${techStack}&jobRole=${jobRole}`}
            className="group relative bg-gray-900/50 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all transform hover:scale-105"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-purple-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-purple-500/20 transition-all">
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-2xl font-light mb-3">Text Interview</h2>
              <p className="text-gray-400 mb-6">
                Answer questions by typing. Perfect for detailed responses and reviewing your answers.
              </p>
              
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Written responses</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Question review</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Answer editing</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Voice Interview Mode */}
          <Link 
            href={`/dashboard/interview/voice?type=${type}&difficulty=${difficulty}&techStack=${techStack}&jobRole=${jobRole}`}
            className="group relative bg-gray-900/50 border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all transform hover:scale-105"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-purple-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 017-7m0 0v3a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
                  </svg>
                </div>
                <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center group-hover:bg-purple-500/20 transition-all">
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-2xl font-light mb-3">Voice Interview</h2>
              <p className="text-gray-400 mb-6">
                Real-time conversation with AI interviewer. Practice your speaking skills and confidence.
              </p>
              
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Voice conversation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Real-time feedback</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Speaking practice</span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Interview Details */}
        <div className="mt-12 bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-light mb-4">Interview Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Type</p>
              <p className="font-medium">{getTypeLabel(type)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Difficulty</p>
              <p className="font-medium">{difficulty}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Tech Stack</p>
              <p className="font-medium">{techStack}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Job Role</p>
              <p className="font-medium">{jobRole}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
