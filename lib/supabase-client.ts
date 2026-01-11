import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// API endpoints for Edge Functions
export const API_ENDPOINTS = {
  profile: `${supabaseUrl}/functions/v1/profile-management`,
  accounts: `${supabaseUrl}/functions/v1/accounts-management`,
  bills: `${supabaseUrl}/functions/v1/bill-payment`,
  investments: `${supabaseUrl}/functions/v1/investment-management`
}

// Helper function to make authenticated API calls
export const makeAuthenticatedRequest = async (
  endpoint: string, 
  options: RequestInit = {}
) => {
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session) {
    throw new Error('User not authenticated')
  }

  const response = await fetch(endpoint, {
    ...options,
    headers: {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
      ...options.headers
    }
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'API request failed')
  }

  return response.json()
}