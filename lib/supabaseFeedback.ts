// Supabase Feedback Service
import { supabase } from '@/lib/supabase/client'

export interface SupabaseFeedback {
  id?: string
  user_id?: string
  interview_type: string
  transcript: string
  overall_score: number
  communication_score: number
  technical_knowledge_score: number
  confidence_score: number
  problem_solving_score: number
  strengths: string[]
  weaknesses: string[]
  improvements: string[]
  created_at?: string
}

export async function saveFeedbackToSupabase(feedback: SupabaseFeedback): Promise<{ success: boolean; data?: { id: string }; error?: string }> {
  console.log('💾 Starting to save feedback to Supabase:', feedback)
  console.log('📊 Feedback object structure:', {
    user_id: feedback.user_id,
    interview_type: feedback.interview_type,
    transcript_length: feedback.transcript?.length || 0,
    overall_score: feedback.overall_score,
    communication_score: feedback.communication_score,
    technical_knowledge_score: feedback.technical_knowledge_score,
    confidence_score: feedback.confidence_score,
    problem_solving_score: feedback.problem_solving_score,
    strengths_count: feedback.strengths?.length || 0,
    weaknesses_count: feedback.weaknesses?.length || 0,
    improvements_count: feedback.improvements?.length || 0,
    created_at: feedback.created_at
  })
  
  try {
    console.log('🔍 Executing Supabase insert query...')
    
    const { data, error } = await supabase
      .from('interview_feedback')
      .insert({
        user_id: feedback.user_id,
        interview_type: feedback.interview_type,
        transcript: feedback.transcript,
        overall_score: feedback.overall_score,
        communication_score: feedback.communication_score,
        technical_knowledge_score: feedback.technical_knowledge_score,
        confidence_score: feedback.confidence_score,
        problem_solving_score: feedback.problem_solving_score,
        strengths: feedback.strengths,
        weaknesses: feedback.weaknesses,
        improvements: feedback.improvements,
        created_at: feedback.created_at
      })
      .select('id')
      .single()

    console.log('📡 Supabase insert response:', { data, error })

    if (error) {
      console.error('❌ Error saving feedback to Supabase:', error)
      console.error('❌ Supabase error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      })
      return { success: false, error: error.message }
    }

    if (!data || !data.id) {
      console.error('❌ No data or ID returned from Supabase insert:', data)
      return { success: false, error: 'No ID returned from Supabase' }
    }

    console.log('✅ Feedback saved to Supabase successfully!')
    console.log('🆔 Generated feedback ID:', data.id)
    console.log('🔗 Full redirect URL should be:', `/dashboard/feedback/${data.id}`)
    
    return { success: true, data: { id: data.id } }
  } catch (error) {
    console.error('Error saving feedback to Supabase:', error)
    return { success: false, error: 'Unknown error occurred' }
  }
}

export async function getFeedbackById(id: string): Promise<SupabaseFeedback | null> {
  console.log('🔍 Fetching feedback by ID:', id)
  console.log('🔍 ID type and value:', { id: id, idType: typeof id, idLength: id.length })
  
  try {
    console.log('🔍 Executing Supabase fetch query...')
    
    const { data, error } = await supabase
      .from('interview_feedback')
      .select('*')
      .eq('id', id)
      .single()

    console.log('📡 Supabase fetch response:', { data, error })

    if (error) {
      console.error('❌ Error fetching feedback from Supabase:', error)
      console.error('❌ Supabase fetch error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      })
      return null
    }

    if (!data) {
      console.log('❌ No feedback data found for ID:', id)
      console.log('❌ Query executed but returned null data')
      return null
    }

    console.log('✅ Retrieved feedback from Supabase successfully!')
    console.log('📊 Retrieved feedback data:', {
      id: data.id,
      user_id: data.user_id,
      interview_type: data.interview_type,
      transcript_length: data.transcript?.length || 0,
      overall_score: data.overall_score,
      communication_score: data.communication_score,
      technical_knowledge_score: data.technical_knowledge_score,
      confidence_score: data.confidence_score,
      problem_solving_score: data.problem_solving_score,
      strengths_count: data.strengths?.length || 0,
      weaknesses_count: data.weaknesses?.length || 0,
      improvements_count: data.improvements?.length || 0,
      created_at: data.created_at
    })
    
    return {
      id: data.id,
      user_id: data.user_id,
      interview_type: data.interview_type,
      transcript: data.transcript,
      overall_score: data.overall_score,
      communication_score: data.communication_score,
      technical_knowledge_score: data.technical_knowledge_score,
      confidence_score: data.confidence_score,
      problem_solving_score: data.problem_solving_score,
      strengths: data.strengths,
      weaknesses: data.weaknesses,
      improvements: data.improvements,
      created_at: data.created_at
    }
  } catch (error) {
    console.error('Error fetching feedback from Supabase:', error)
    return null
  }
}

export async function getUserFeedbackHistory(userId: string): Promise<SupabaseFeedback[]> {
  try {
    const { data, error } = await supabase
      .from('interview_feedback')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching feedback history from Supabase:', error)
      console.error('❌ Supabase history error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      })
      return []
    }

    console.log('✅ Retrieved feedback history:', data)
    return data || []
  } catch (error) {
    console.error('Error fetching feedback history from Supabase:', error)
    return []
  }
}
