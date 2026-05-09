// Vapi backend integration - no UI components
import Vapi from '@vapi-ai/web'

export let vapiInstance: Vapi | null = null
export let isInitializing = false
export let initializationPromise: Promise<Vapi> | null = null

export const initializeVapi = async (): Promise<Vapi> => {
  if (vapiInstance) {
    return vapiInstance
  }

  if (isInitializing && initializationPromise) {
    return initializationPromise
  }

  isInitializing = true

  initializationPromise = new Promise((resolve, reject) => {
    try {
      // Initialize Vapi instance with latest SDK pattern
      vapiInstance = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!)
      
      console.log('Vapi backend initialized - latest SDK pattern')
      isInitializing = false
      resolve(vapiInstance)
    } catch (error) {
      console.error('Error creating Vapi instance:', error)
      isInitializing = false
      reject(error)
    }
  })

  return initializationPromise
}

export const startVapiCall = async (assistantId?: string, interviewPrompt?: string) => {
  try {
    const instance = await initializeVapi()
    
    if (!instance) {
      console.error('Vapi not initialized')
      return { success: false, error: 'Vapi not initialized' }
    }
    
    const assistant = assistantId || process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID!
    
    // Start call without UI
    await instance.start(assistant, {
      // Pass custom prompt if provided
      variableValues: interviewPrompt ? {
        prompt: interviewPrompt
      } : undefined
    })
    console.log('Vapi call started with assistant:', assistant, interviewPrompt ? 'custom prompt' : 'default prompt')
    return { success: true }
  } catch (error) {
    console.error('Error starting Vapi call:', error)
    return { success: false, error }
  }
}

export const endVapiCall = async () => {
  try {
    if (vapiInstance) {
      await vapiInstance.stop()
      console.log('Vapi call ended')
    }
  } catch (error) {
    console.error('Error ending Vapi call:', error)
  }
}

export const toggleMute = () => {
  if (vapiInstance) {
    vapiInstance.setMuted(!vapiInstance.isMuted())
  }
}

export const isMuted = () => {
  return vapiInstance ? vapiInstance.isMuted() : false
}

export const addVapiEventListener = (event: 'call-start' | 'call-end' | 'speech-start' | 'speech-end', callback: () => void) => {
  if (vapiInstance) {
    vapiInstance.on(event, callback)
  }
}

export const removeVapiEventListener = (event: 'call-start' | 'call-end' | 'speech-start' | 'speech-end', callback: () => void) => {
  if (vapiInstance) {
    vapiInstance.off(event, callback)
  }
}
