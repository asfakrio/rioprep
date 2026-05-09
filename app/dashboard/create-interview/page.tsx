"use client";

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CreateInterview() {
  const [interviewType, setInterviewType] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [techStack, setTechStack] = useState('')
  const [jobRole, setJobRole] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  
  const router = useRouter()

  const interviewTypes = [
    { value: 'technical', label: 'Technical Interview', description: 'Coding and technical questions' },
    { value: 'behavioral', label: 'Behavioral Interview', description: 'Situational and behavioral questions' },
    { value: 'system-design', label: 'System Design', description: 'Architecture and system design' },
    { value: 'resume-review', label: 'Resume Review', description: 'Resume feedback and optimization' }
  ]

  const difficulties = ['Easy', 'Medium', 'Hard']
  const techStacks = ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'TypeScript', 'SQL', 'AWS']
  const jobRoles = ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer']

  const handleCreateInterview = async () => {
    if (!interviewType || !difficulty || !techStack || !jobRole) {
      alert('Please fill in all fields')
      return
    }

    setIsCreating(true)
    
    // Save interview data (in a real app, this would save to database)
    const interviewData = {
      type: interviewType,
      difficulty,
      techStack,
      jobRole,
      createdAt: new Date().toISOString()
    }
    
    console.log('Creating interview:', interviewData)
    
    // Simulate interview creation and redirect to mode selection page
    setTimeout(() => {
      setIsCreating(false)
      router.push(`/dashboard/interview/mode?type=${interviewType}&difficulty=${difficulty}&techStack=${techStack}&jobRole=${jobRole}`)
    }, 2000)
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
              Create Interview
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            Set up your personalized AI interview session
          </p>
        </div>

        {/* Form */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Interview Type & Difficulty */}
            <div className="space-y-8">
              {/* Interview Type */}
              <div>
                <label className="block text-sm font-light text-gray-300 mb-3">
                  Interview Type
                </label>
                <select
                  value={interviewType}
                  onChange={(e) => setInterviewType(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                >
                  <option value="">Select interview type</option>
                  {interviewTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {interviewType && (
                  <p className="text-xs text-gray-500 mt-2">
                    {interviewTypes.find(t => t.value === interviewType)?.description}
                  </p>
                )}
              </div>

              {/* Difficulty */}
              <div>
                <label className="block text-sm font-light text-gray-300 mb-3">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                >
                  <option value="">Select difficulty</option>
                  {difficulties.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right Column - Tech Stack & Job Role */}
            <div className="space-y-8">
              {/* Tech Stack */}
              <div>
                <label className="block text-sm font-light text-gray-300 mb-3">
                  Tech Stack
                </label>
                <select
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                >
                  <option value="">Select tech stack</option>
                  {techStacks.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>

              {/* Job Role */}
              <div>
                <label className="block text-sm font-light text-gray-300 mb-3">
                  Job Role
                </label>
                <select
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                >
                  <option value="">Select job role</option>
                  {jobRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Create Interview Button */}
          <div className="mt-8">
            <button
              onClick={handleCreateInterview}
              disabled={isCreating}
              className="w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-600 hover:to-purple-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCreating ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8-8 0v8h48a8 8 0 018 8 0z" />
                  </svg>
                  Creating Interview...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg className="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                  Start Interview
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
