"use client";

import { useState, useEffect, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function Interview() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: string }>({})
  const [isInterviewActive, setIsInterviewActive] = useState(false)
  const [interviewData, setInterviewData] = useState({
    type: '',
    difficulty: '',
    techStack: '',
    jobRole: ''
  })

  // Voice recognition state
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)
  const recognitionRef = useRef<any>(null)

  // Vapi state removed - using custom UI only

  // Mock interview questions based on type
  const mockQuestions = {
    technical: [
      {
        id: 1,
        question: "Explain the difference between let, const, and var in JavaScript.",
        type: "technical"
      },
      {
        id: 2,
        question: "How does event delegation work in JavaScript?",
        type: "technical"
      },
      {
        id: 3,
        question: "What is the difference between synchronous and asynchronous programming?",
        type: "technical"
      },
      {
        id: 4,
        question: "Explain the concept of hoisting in JavaScript.",
        type: "technical"
      },
      {
        id: 5,
        question: "What are promises and how do they work?",
        type: "technical"
      }
    ],
    behavioral: [
      {
        id: 1,
        question: "Tell me about a time when you faced a difficult challenge at work.",
        type: "behavioral"
      },
      {
        id: 2,
        question: "How do you handle conflicts with team members?",
        type: "behavioral"
      },
      {
        id: 3,
        question: "Describe a situation where you had to learn something quickly.",
        type: "behavioral"
      },
      {
        id: 4,
        question: "How do you prioritize your tasks when working on multiple projects?",
        type: "behavioral"
      },
      {
        id: 5,
        question: "Tell me about a time you received constructive feedback.",
        type: "behavioral"
      }
    ],
    "system-design": [
      {
        id: 1,
        question: "How would you design a URL shortening service like Bit.ly?",
        type: "system-design"
      },
      {
        id: 2,
        question: "Design a scalable chat application like WhatsApp.",
        type: "system-design"
      },
      {
        id: 3,
        question: "How would you design a social media feed system?",
        type: "system-design"
      },
      {
        id: 4,
        question: "Design a ride-sharing application like Uber.",
        type: "system-design"
      },
      {
        id: 5,
        question: "How would you design a video streaming platform?",
        type: "system-design"
      }
    ],
    "resume-review": [
      {
        id: 1,
        question: "What makes a technical resume stand out?",
        type: "resume-review"
      },
      {
        id: 2,
        question: "How should you structure your experience section?",
        type: "resume-review"
      },
      {
        id: 3,
        question: "What technical skills should you highlight?",
        type: "resume-review"
      },
      {
        id: 4,
        question: "How do you quantify achievements on a resume?",
        type: "resume-review"
      },
      {
        id: 5,
        question: "What common mistakes should you avoid in a technical resume?",
        type: "resume-review"
      }
    ]
  }

  useEffect(() => {
    // Get interview data from URL params or localStorage
    const type = searchParams.get('type') || 'technical'
    const difficulty = searchParams.get('difficulty') || 'medium'
    const techStack = searchParams.get('techStack') || 'JavaScript'
    const jobRole = searchParams.get('jobRole') || 'Software Engineer'

    setInterviewData({ type, difficulty, techStack, jobRole })
    setIsInterviewActive(true)

    // Vapi initialization removed - using custom UI only

    // Initialize speech recognition
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = true
      recognitionInstance.interimResults = true
      recognitionInstance.lang = 'en-US'

      recognitionInstance.onresult = (event: any) => {
        let finalTranscript = ''
        let interimTranscript = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i]
          if (result.isFinal) {
            finalTranscript += result[0].transcript
          } else {
            interimTranscript += result[0].transcript
          }
        }

        if (finalTranscript) {
          setTranscript(prev => prev + ' ' + finalTranscript)
        }
      }

      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        setIsListening(false)
        setIsRecording(false)
      }

      recognitionInstance.onend = () => {
        setIsListening(false)
        setIsRecording(false)
      }

      setRecognition(recognitionInstance)
      recognitionRef.current = recognitionInstance
    }
  }, [searchParams])

  const startRecording = () => {
    if (recognitionRef.current && !isListening) {
      recognitionRef.current.start()
      setIsListening(true)
      setIsRecording(true)
      setTranscript('')
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
      setIsRecording(false)
    }
  }

  const toggleRecording = () => {
    if (isListening) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  // Vapi functions removed - using custom UI only

  const getCurrentQuestions = () => {
    return mockQuestions[interviewData.type as keyof typeof mockQuestions] || mockQuestions.technical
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

  const handleEndInterview = () => {
    console.log('Interview completed:', {
      interviewData,
      answers,
      completedAt: new Date().toISOString()
    })
    router.push('/dashboard')
  }

  const getTypeLabel = (type: string) => {
    const labels = {
      technical: 'Technical Interview',
      behavioral: 'Behavioral Interview',
      'system-design': 'System Design',
      'resume-review': 'Resume Review'
    }
    return labels[type as keyof typeof labels] || 'Interview'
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
            <Link href="/dashboard" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7m0 0l-7 7-7m0 0a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
              </svg>
              <span>Exit Interview</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <h2 className="text-lg font-light">{getTypeLabel(interviewData.type)}</h2>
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
                {getTypeLabel(interviewData.type)}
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
            
            {/* Vapi controls removed - using custom UI only */}

            {/* Answer Textarea */}
            <div className="relative">
              <textarea
                value={answers[currentQuestionIndex] || transcript || ''}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Type your answer here or use voice interview..."
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                rows={6}
              />
              {transcript && (
                <div className="absolute bottom-2 right-2 text-xs text-purple-400">
                  Voice transcript: {transcript.slice(-50)}...
                </div>
              )}
            </div>
            
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">
                {(answers[currentQuestionIndex] || transcript)?.length || 0} characters
              </p>
              
              {transcript && (
                <button
                  onClick={() => {
                    handleAnswerChange(answers[currentQuestionIndex] + ' ' + transcript)
                    setTranscript('')
                  }}
                  className="text-xs text-purple-400 hover:text-purple-300"
                >
                  Add Transcript
                </button>
              )}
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
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-800 transition-all"
              >
                <span className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>End Interview</span>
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
