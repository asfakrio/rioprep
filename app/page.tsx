"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Clean Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-light tracking-tight">
                <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                  PrepMate
                </span>
              </Link>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-center space-x-12">
                <a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm font-light">
                  Features
                </a>
                <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors text-sm font-light">
                  How it Works
                </a>
                {user ? (
                  <div className="flex items-center space-x-4">
                    <Link 
                      href="/dashboard" 
                      className="text-gray-400 hover:text-white transition-colors text-sm font-light"
                    >
                      Dashboard
                    </Link>
                    <button 
                      onClick={signOut}
                      className="text-gray-400 hover:text-white transition-colors text-sm font-light"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-4">
                    <Link 
                      href="/auth/login" 
                      className="text-gray-400 hover:text-white transition-colors text-sm font-light"
                    >
                      Login
                    </Link>
                    <Link 
                      href="/auth/signup" 
                      className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-6 py-2 rounded-full text-sm font-medium hover:from-purple-600 hover:to-purple-800 transition-all"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-400 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-sm">
            <div className="px-6 pt-4 pb-6 space-y-4">
              <a href="#features" className="block text-gray-400 hover:text-white text-sm font-light">
                Features
              </a>
              <a href="#how-it-works" className="block text-gray-400 hover:text-white text-sm font-light">
                How it Works
              </a>
              {user ? (
                <>
                  <Link 
                    href="/dashboard" 
                    className="block text-gray-400 hover:text-white text-sm font-light"
                  >
                    Dashboard
                  </Link>
                  <button 
                    onClick={signOut}
                    className="block text-gray-400 hover:text-white text-sm font-light text-left w-full"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    href="/auth/login" 
                    className="block text-gray-400 hover:text-white text-sm font-light"
                  >
                    Login
                  </Link>
                  <Link 
                    href="/auth/signup" 
                    className="block w-full bg-gradient-to-r from-purple-500 to-purple-700 text-white px-6 py-2 rounded-full text-sm font-medium text-center"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Large Centered Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-light tracking-tight">
                <span className="bg-gradient-to-r from-purple-300 via-purple-500 to-purple-700 bg-clip-text text-transparent">
                  Master Your
                </span>
                <br />
                <span className="text-white">Interview</span>
              </h1>
              <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
                AI-powered mock interviews that adapt to your responses. 
                Practice, refine, and perfect your interview skills with personalized feedback.
              </p>
            </div>
            
            <div className="pt-8">
              {user ? (
                <Link 
                  href="/dashboard" 
                  className="inline-block bg-gradient-to-r from-purple-500 to-purple-700 text-white px-10 py-4 rounded-full text-base font-medium hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <Link 
                  href="/auth/signup" 
                  className="inline-block bg-gradient-to-r from-purple-500 to-purple-700 text-white px-10 py-4 rounded-full text-base font-medium hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105"
                >
                  Start Practicing
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Simple Feature Cards */}
      <section id="features" className="py-32 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                Everything You Need
              </span>
            </h2>
            <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto">
              Focused features designed to help you succeed
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center mx-auto border border-purple-500/30">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-light">AI Questions</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Dynamic questions that adapt to your responses in real-time
                </p>
              </div>
            </div>
            
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center mx-auto border border-purple-500/30">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-light">Instant Feedback</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Real-time analysis with actionable insights to improve
                </p>
              </div>
            </div>
            
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center mx-auto border border-purple-500/30">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-light">Progress Tracking</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Monitor your improvement with detailed performance analytics
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="py-32 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl font-light tracking-tight">
              Ready to transform your interview skills?
            </h2>
            <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto">
              Join thousands who've mastered their interviews with PrepMate
            </p>
            <div className="pt-4">
              {user ? (
                <Link 
                  href="/dashboard" 
                  className="inline-block bg-gradient-to-r from-purple-500 to-purple-700 text-white px-10 py-4 rounded-full text-base font-medium hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <Link 
                  href="/auth/signup" 
                  className="inline-block bg-gradient-to-r from-purple-500 to-purple-700 text-white px-10 py-4 rounded-full text-base font-medium hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105"
                >
                  Start Your Journey
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-900 py-12 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-light tracking-tight">
                <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                  PrepMate
                </span>
              </h3>
              <p className="text-gray-500 text-sm mt-2">AI-powered interview preparation</p>
            </div>
            <div className="flex space-x-8">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-900 text-center">
            <p className="text-gray-600 text-sm">© 2024 PrepMate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
