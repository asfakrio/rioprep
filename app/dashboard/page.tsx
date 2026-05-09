"use client";

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase/client'
import InterviewModeModal from '@/components/InterviewModeModal'
import { interviewCategories } from '@/lib/interviewQuestions'

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('')

  // Temporarily disable auth redirect - users can access dashboard without authentication
  // TODO: Re-enable proper auth protection later
  // useEffect(() => {
  //   if (!loading && !user) {
  //     router.push('/auth/login')
  //   }
  // }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
        <InterviewModeModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          category={selectedCategory}
          categoryLabel={interviewCategories.find(cat => cat.id === selectedCategory)?.name || ''}
          difficulty="medium"
          techStack="JavaScript"
          jobRole="Software Engineer"
        />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-gray-900/95 backdrop-blur-sm border-r border-gray-800 transition-transform duration-300 lg:relative lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-xl font-light tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                PrepMate
              </span>
            </h2>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-6">
            <ul className="space-y-4">
              <li>
                <Link href="/dashboard" className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1 1v10a1 1 0 001 1h3m-6 0h6" />
                  </svg>
                  <span>Dashboard</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/interviews" className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span>Interviews</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/analytics" className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Analytics</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/settings" className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c-.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426-1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  </svg>
                  <span>Settings</span>
                </Link>
              </li>
            </ul>
          </nav>

          {/* User Section */}
          <div className="p-6 border-t border-gray-800">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-700 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {user.email?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {user.email?.split('@')[0]}
                </p>
                <p className="text-xs text-gray-400">
                  {user.email}
                </p>
              </div>
            </div>
            <button 
              onClick={handleSignOut}
              className="w-full bg-gray-800 text-white py-2 rounded-lg font-medium hover:bg-gray-700 transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-900/95 backdrop-blur-sm border border-gray-800 rounded-lg"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        <div className="p-6 lg:p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-light tracking-tight mb-2">
              Welcome back, <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">{user.email?.split('@')[0]}</span>
            </h1>
            <p className="text-gray-400">
              Ready to practice your interview skills?
            </p>
          </div>

          {/* Create Interview Button */}
          <div className="mb-8">
            <Link 
              href="/dashboard/create-interview" 
              className="inline-block w-full lg:w-auto bg-gradient-to-r from-purple-500 to-purple-700 text-white px-8 py-4 rounded-xl font-medium hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
                <span>Create New Interview</span>
              </span>
            </Link>
          </div>

          {/* Interview Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Technical Interview */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-light">Technical Interview</h3>
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Practice coding and technical questions
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Last: 2 days ago</span>
                <button 
                  onClick={() => {
                    setSelectedCategory('technical')
                    setModalOpen(true)
                  }}
                  className="text-purple-400 hover:text-purple-300 text-sm"
                >
                  Start →
                </button>
              </div>
            </div>

            {/* Behavioral Interview */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-light">Behavioral Interview</h3>
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Practice situational and behavioral questions
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Last: 1 week ago</span>
                <button 
                  onClick={() => {
                    setSelectedCategory('behavioral')
                    setModalOpen(true)
                  }}
                  className="text-purple-400 hover:text-purple-300 text-sm"
                >
                  Start →
                </button>
              </div>
            </div>

            {/* Custom Interview */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-light">Custom Interview</h3>
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0 4a2 2 0 110-4m0 0v9a5.002 5.002 0 013.994 0l7 7-7 7m0 0a5.002 5.002 0 013.994 0z" />
                </svg>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Create your own custom interview
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Not started</span>
                <button 
                  onClick={() => {
                    setSelectedCategory('custom')
                    setModalOpen(true)
                  }}
                  className="text-purple-400 hover:text-purple-300 text-sm"
                >
                  Start →
                </button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-light mb-2">Total Sessions</h3>
              <p className="text-3xl font-bold text-purple-400">12</p>
              <p className="text-xs text-gray-500 mt-1">+3 this week</p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-light mb-2">Average Score</h3>
              <p className="text-3xl font-bold text-green-400">85%</p>
              <p className="text-xs text-gray-500 mt-1">+5% improvement</p>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-light mb-2">Practice Hours</h3>
              <p className="text-3xl font-bold text-blue-400">24.5</p>
              <p className="text-xs text-gray-500 mt-1">This month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Interview Mode Modal */}
      <InterviewModeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        category={selectedCategory}
        categoryLabel={interviewCategories.find(cat => cat.id === selectedCategory)?.name || ''}
        difficulty="medium"
        techStack="JavaScript"
        jobRole="Software Engineer"
      />
    </div>
  )
}
