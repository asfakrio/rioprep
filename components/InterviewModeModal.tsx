"use client";

import { useRouter } from 'next/navigation'

interface InterviewModeModalProps {
  isOpen: boolean
  onClose: () => void
  category: string
  categoryLabel: string
  difficulty?: string
  techStack?: string
  jobRole?: string
}

export default function InterviewModeModal({
  isOpen,
  onClose,
  category,
  categoryLabel,
  difficulty = 'medium',
  techStack = 'JavaScript',
  jobRole = 'Software Engineer'
}: InterviewModeModalProps) {
  const router = useRouter()

  const handleVoiceInterview = () => {
    // Start Vapi voice assistant with category-specific prompts
    router.push(`/dashboard/interview/voice?category=${category}&difficulty=${difficulty}&techStack=${techStack}&jobRole=${jobRole}`)
    onClose()
  }

  const handleTextInterview = () => {
    // Open text-based interview page with category-specific questions
    router.push(`/dashboard/interview/text?category=${category}&difficulty=${difficulty}&techStack=${techStack}&jobRole=${jobRole}`)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-2xl w-full mx-4">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-light mb-2">
            Choose Interview Mode
          </h2>
          <p className="text-gray-400">
            {categoryLabel} • {difficulty} • {techStack}
          </p>
        </div>

        {/* Mode Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Voice Interview */}
          <button
            onClick={handleVoiceInterview}
            className="group bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-all transform hover:scale-105 text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 017-7m0 0v3a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
                </svg>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            
            <h3 className="text-lg font-medium mb-2">Voice Interview</h3>
            <p className="text-gray-400 text-sm mb-3">
              Real-time conversation with AI interviewer. Practice your speaking skills and confidence.
            </p>
            
            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>Voice conversation</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>Real-time feedback</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>Speaking practice</span>
              </div>
            </div>
          </button>

          {/* Text Interview */}
          <button
            onClick={handleTextInterview}
            className="group bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-all transform hover:scale-105 text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            
            <h3 className="text-lg font-medium mb-2">Text Interview</h3>
            <p className="text-gray-400 text-sm mb-3">
              Answer questions by typing. Perfect for detailed responses and reviewing your answers.
            </p>
            
            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>Written responses</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>Question review</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>Answer editing</span>
              </div>
            </div>
          </button>
        </div>

        {/* Close Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
