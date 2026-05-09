"use client";

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { startVapiCall, endVapiCall, toggleMute, isMuted, addVapiEventListener, removeVapiEventListener, initializeVapi, vapiInstance, isInitializing } from '@/lib/vapi'
import { generateInterviewFeedback, InterviewData } from '@/lib/feedbackService'
import { saveFeedbackToSupabase } from '@/lib/supabaseFeedback'

interface CustomVoiceInterviewProps {
  isOpen: boolean
  onClose: () => void
  category: string
  difficulty: string
  techStack: string
  jobRole: string
  interviewPrompt?: string
}

export default function CustomVoiceInterview({
  isOpen,
  onClose,
  category,
  difficulty,
  techStack,
  jobRole,
  interviewPrompt
}: CustomVoiceInterviewProps) {
  const router = useRouter()
  const [isCallActive, setIsCallActive] = useState(false)
  const [isMutedState, setIsMutedState] = useState(false)
  const [isAISpeaking, setIsAISpeaking] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected' | 'disconnected'>('idle')
  const [isLoadingVapi, setIsLoadingVapi] = useState(false)
  const [vapiError, setVapiError] = useState<string | null>(null)
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false)
  const [transcript, setTranscript] = useState<string[]>([])
  const [questions, setQuestions] = useState<string[]>([])
  const [answers, setAnswers] = useState<string[]>([])

  const callTimerRef = useRef<NodeJS.Timeout | null>(null)
  const waveformCanvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    if (isOpen) {
      // Initialize Vapi when modal opens
      setIsLoadingVapi(true)
      setVapiError(null)
      
      initializeVapi()
        .then(() => {
          console.log('Vapi initialized successfully with latest SDK')
          setIsLoadingVapi(false)
          
          // Add event listeners for transcript and conversation
          addVapiEventListener('message', (message) => {
            console.log('🎤 Vapi message received:', message)
            if (message.type === 'transcript') {
              setTranscript(prev => [...prev, message.content])
            } else if (message.type === 'function-call') {
              // Extract questions from function calls
              if (message.function?.name === 'ask_question') {
                const question = message.function?.arguments?.question
                if (question) {
                  setQuestions(prev => [...prev, question])
                  console.log('❓ Question captured:', question)
                }
              }
            }
          })
          
          addVapiEventListener('speech-start', () => {
            console.log('🎙 AI started speaking')
            setIsAISpeaking(true)
            setIsListening(false)
          })
          
          addVapiEventListener('speech-end', () => {
            console.log('🎤 AI stopped speaking')
            setIsAISpeaking(false)
            setIsListening(true)
          })
        })
        .catch((error) => {
          console.error('Vapi initialization failed:', error)
          setVapiError('Failed to initialize voice system')
          setIsLoadingVapi(false)
        })
    }

    return () => {
      if (callTimerRef.current) {
        clearInterval(callTimerRef.current)
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      
      // Remove event listeners
      if (vapiInstance) {
        removeVapiEventListener('message')
        removeVapiEventListener('speech-start')
        removeVapiEventListener('speech-end')
      }
    }
  }, [isOpen])

  useEffect(() => {
    // Start call timer when connected
    if (connectionStatus === 'connected') {
      callTimerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1)
      }, 1000)
    } else {
      if (callTimerRef.current) {
        clearInterval(callTimerRef.current)
        callTimerRef.current = null
      }
    }

    return () => {
      if (callTimerRef.current) {
        clearInterval(callTimerRef.current)
      }
    }
  }, [connectionStatus])

  useEffect(() => {
    // Animate waveform when microphone is active
    if (isListening) {
      animateWaveform()
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
        animationRef.current = null
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isListening])

  const animateWaveform = () => {
    const canvas = waveformCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    ctx.clearRect(0, 0, width, height)

    // Create waveform animation
    const bars = 20
    const barWidth = width / bars
    
    for (let i = 0; i < bars; i++) {
      const barHeight = Math.random() * height * 0.8 + height * 0.1
      const x = i * barWidth
      const y = (height - barHeight) / 2
      
      ctx.fillStyle = '#8b5cf6'
      ctx.fillRect(x, y, barWidth - 2, barHeight)
    }

    animationRef.current = requestAnimationFrame(animateWaveform)
  }

  const handleStartInterview = async () => {
    if (isLoadingVapi) {
      console.log('Vapi is still initializing...')
      return
    }
    
    if (vapiError) {
      console.error('Cannot start call due to Vapi error:', vapiError)
      return
    }
    
    setConnectionStatus('connecting')
    setIsCallActive(true)
    
    try {
      const result = await startVapiCall(undefined, interviewPrompt)
      
      if (result.success) {
        setConnectionStatus('connected')
        setIsAISpeaking(true)
        setIsListening(false)
        
        // Simulate AI speaking then listening
        setTimeout(() => {
          setIsAISpeaking(false)
          setIsListening(true)
        }, 3000)
      } else {
        setConnectionStatus('disconnected')
        setIsCallActive(false)
        console.error('Failed to start call:', result.error)
        setVapiError(typeof result.error === 'string' ? result.error : 'Failed to start voice call')
      }
    } catch (error) {
      setConnectionStatus('disconnected')
      setIsCallActive(false)
      console.error('Error starting interview:', error)
      setVapiError('Failed to start voice interview')
    }
  }

  const handleEndCall = async () => {
    await endVapiCall()
    setIsCallActive(false)
    setConnectionStatus('idle')
    setIsAISpeaking(false)
    setIsListening(false)
    setCallDuration(0)
    
    // Generate feedback for voice interview
    await generateVoiceFeedback()
    
    onClose()
  }

  const generateVoiceFeedback = async () => {
    console.log('🎯 Voice interview ended, starting feedback generation')
    console.log('📝 Current transcript state:', transcript)
    console.log('❓ Current questions state:', questions)
    console.log('💬 Current answers state:', answers)
    
    setIsGeneratingFeedback(true)
    
    try {
      // Prepare interview data for feedback generation
      const interviewDataForFeedback: InterviewData = {
        category,
        difficulty,
        techStack,
        jobRole,
        questions: questions.length > 0 ? questions : ['Voice interview completed'],
        answers: answers.length > 0 ? answers : transcript,
        transcript: transcript.join('\n')
      }

      console.log('📝 Prepared voice interview data for feedback:', interviewDataForFeedback)

      // Generate feedback using AI
      console.log('🤖 Calling AI feedback generation for voice interview...')
      const feedback = await generateInterviewFeedback(interviewDataForFeedback)

      console.log('📊 Generated voice feedback:', feedback)
      console.log('📊 Voice feedback structure check:', {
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
      console.log('💾 Saving voice feedback to Supabase...')
      const saveResult = await saveFeedbackToSupabase(feedback as any)
      
      console.log('📡 Voice save result:', saveResult)
      
      if (saveResult.success) {
        const feedbackId = saveResult.data?.id
        console.log('✅ Voice feedback saved successfully!')
        console.log('🆔 Voice feedback ID:', feedbackId)
        console.log('🔗 Redirecting to:', `/dashboard/feedback/${feedbackId}`)
        
        // Redirect to feedback page
        router.push(`/dashboard/feedback/${feedbackId}`)
      } else {
        console.error('❌ Failed to save voice feedback:', saveResult.error)
      }
    } catch (error) {
      console.error('Error generating voice feedback:', error)
    } finally {
      setIsGeneratingFeedback(false)
    }
  }

  const handleToggleMute = () => {
    toggleMute()
    setIsMutedState(!isMutedState)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="w-full h-full flex flex-col items-center justify-center px-6">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 border-b border-gray-800/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={handleEndCall}
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Exit Interview</span>
              </button>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <h2 className="text-lg font-light capitalize">{category} Interview</h2>
                  <p className="text-sm text-gray-400">
                    {difficulty} • {techStack}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interview Area */}
        <main className="flex-1 flex flex-col items-center justify-center">
          {/* AI Status */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                isAISpeaking 
                  ? 'bg-purple-500/30 border-2 border-purple-500 animate-pulse' 
                  : isListening
                  ? 'bg-blue-500/30 border-2 border-blue-500 animate-pulse'
                  : 'bg-gray-800 border-2 border-gray-700'
              }`}>
                <svg className="w-12 h-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            
            <h3 className="text-3xl font-light mb-2">
              {isLoadingVapi ? 'Initializing voice system...' :
               vapiError ? 'Voice system error' :
               isAISpeaking ? 'AI Interviewer is speaking...' : 
               isListening ? 'Listening to your response...' : 
               connectionStatus === 'connecting' ? 'Connecting...' :
               connectionStatus === 'connected' ? 'Interview in progress' :
               'Ready to start interview'}
            </h3>
            <p className="text-gray-400 text-lg">
              {isLoadingVapi ? 'Please wait while we set up the voice system' :
               vapiError ? vapiError :
               connectionStatus === 'connected' ? 'Voice interview active' : 
               connectionStatus === 'connecting' ? 'Establishing connection...' : 
               'Click Start Interview to begin'}
            </p>
          </div>

          {/* Waveform Animation */}
          <div className="w-full max-w-3xl mb-12">
            <canvas
              ref={waveformCanvasRef}
              width={900}
              height={120}
              className="w-full h-32"
            />
          </div>

          {/* Call Timer */}
          <div className="text-center mb-12">
            <div className="text-5xl font-light text-purple-400">
              {formatTime(callDuration)}
            </div>
            <p className="text-sm text-gray-400 mt-2">Interview Duration</p>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center space-x-8">
            <button
              onClick={handleToggleMute}
              disabled={!isCallActive}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                isMutedState 
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-400'
                  : 'bg-gray-800 hover:bg-gray-700 text-white'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMutedState ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.586 15H4.414A2 2 0 00-2.172 0l-.586 1.414A2 2 0 00-.586 1.414v6.828a2 2 0 001.172 2.172l.586-1.414A2 2 0 001.172 2.172z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a2 2 0 00-1.942-1.942L12 15.536a2 2 0 001.942 1.942L8.464 6.522a2 2 0 00-1.942-1.942z" />
                )}
              </svg>
            </button>

            {!isCallActive ? (
              <button
                onClick={handleStartInterview}
                disabled={isLoadingVapi || !!vapiError}
                className={`w-24 h-24 rounded-full flex items-center justify-center transition-all transform hover:scale-105 ${
                  isLoadingVapi
                    ? 'bg-gray-600 cursor-not-allowed'
                    : vapiError
                    ? 'bg-red-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800'
                }`}
              >
                {isLoadingVapi ? (
                  <div className="w-12 h-12 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                ) : vapiError ? (
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                ) : (
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 017-7m0 0v3a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
                  </svg>
                )}
              </button>
            ) : (
              <button
                onClick={handleEndCall}
                className="w-24 h-24 rounded-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 flex items-center justify-center transition-all transform hover:scale-105"
              >
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}

            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                connectionStatus === 'connected' ? 'bg-green-500' : 
                connectionStatus === 'connecting' ? 'bg-yellow-500 animate-pulse' : 
                'bg-gray-500'
              }`}></div>
              <span className="text-sm text-gray-400">
                {connectionStatus === 'connected' ? 'Connected' : 
                 connectionStatus === 'connecting' ? 'Connecting...' : 
                 'Disconnected'}
              </span>
            </div>
          </div>
        </main>

        {/* Status Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center space-x-4 bg-gray-900/80 backdrop-blur-sm px-6 py-3 rounded-full">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                isAISpeaking ? 'bg-purple-500 animate-pulse' : 'bg-gray-500'
              }`}></div>
              <span className="text-sm text-gray-400">
                {isAISpeaking ? 'AI Speaking' : 'AI Silent'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                isListening ? 'bg-blue-500 animate-pulse' : 'bg-gray-500'
              }`}></div>
              <span className="text-sm text-gray-400">
                {isListening ? 'Listening' : 'Not Listening'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${
                isMutedState ? 'bg-red-500' : 'bg-green-500'
              }`}></div>
              <span className="text-sm text-gray-400">
                {isMutedState ? 'Muted' : 'Unmuted'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
