"use client";

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import CustomVoiceInterview from '@/components/CustomVoiceInterview'

export default function VoiceInterview() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [isModalOpen, setIsModalOpen] = useState(true)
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
  }, [searchParams])

  const handleCloseInterview = () => {
    setIsModalOpen(false)
    router.push('/dashboard')
  }

  // Generate category-specific prompt for Vapi
  const getCategoryPrompt = (category: string, difficulty: string, techStack: string, jobRole: string) => {
    switch (category) {
      case 'technical':
        return `You are conducting a technical interview for a ${jobRole} position. Focus on ${difficulty} difficulty questions related to ${techStack}. Ask specific technical questions immediately - no generic introductions. Cover topics like data structures, algorithms, system design, and ${techStack} specific concepts. Provide a realistic technical interview experience.`
      
      case 'behavioral':
        return `You are conducting a behavioral interview for a ${jobRole} position. Ask situational and behavioral questions that assess teamwork, problem-solving, leadership, and cultural fit. Use the STAR method framework. Focus on ${difficulty} level questions relevant to ${techStack} industry roles.`
      
      case 'custom':
        return `You are conducting a custom interview for a ${jobRole} position. This is a ${difficulty} difficulty interview focused on ${techStack}. Ask relevant questions that would be typical for this role and technology stack. Provide a comprehensive interview experience.`
      
      default:
        return `You are conducting an interview for a ${jobRole} position. Ask relevant questions based on the ${category} category and ${difficulty} difficulty level.`
    }
  }

  const interviewPrompt = getCategoryPrompt(
    interviewData.category,
    interviewData.difficulty,
    interviewData.techStack,
    interviewData.jobRole
  )

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <CustomVoiceInterview
          isOpen={isModalOpen}
          onClose={handleCloseInterview}
          category={interviewData.category}
          difficulty={interviewData.difficulty}
          techStack={interviewData.techStack}
          jobRole={interviewData.jobRole}
          interviewPrompt={interviewPrompt}
        />
      </div>
    </div>
  )
}
