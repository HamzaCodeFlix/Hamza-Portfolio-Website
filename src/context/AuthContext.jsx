import { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isDemoMode } from '../lib/supabase'

const AuthContext = createContext({})

const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || import.meta.env.VITE_ADMIN_EMAIL || '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean)

const isAdminEmail = (email) => {
  if (!email || adminEmails.length === 0) return false
  return adminEmails.includes(email.toLowerCase())
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isDemoMode || !supabase) {
      setLoading(false)
      return
    }

    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setUser(session?.user ?? null)
      } catch (error) {
        console.error('Auth session error:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email, password) => {
    if (isDemoMode || !supabase) {
      return { error: { message: 'Supabase not connected. Please add your credentials to .env file' } }
    }
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      setUser(data.user)
      return { error: null, user: data.user, isAdmin: isAdminEmail(data.user?.email) }
    } catch (error) {
      return { error }
    }
  }

  const signOut = async () => {
    if (isDemoMode || !supabase) {
      setUser(null)
      return { error: null }
    }
    
    try {
      // Clear any stored session first
      localStorage.removeItem('supabase.auth.token')
      sessionStorage.removeItem('supabase.auth.token')
      
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      if (error) throw error
      setUser(null)
      return { error: null }
    } catch (error) {
      // Even if signOut fails, clear the user state
      setUser(null)
      return { error }
    }
  }

  const value = {
    user,
    loading,
    signIn,
    signOut,
    isAdmin: isAdminEmail(user?.email),
    adminEmailsConfigured: adminEmails.length > 0,
    isAdminEmail,
    isDemoMode,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}