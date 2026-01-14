import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authService } from '../services/auth/authService'
import type { User, SignUpData, SignInData } from '../types/auth'

interface AuthContextType {
  user: User | null
  loading: boolean
  signUp: (data: SignUpData) => Promise<void>
  signIn: (data: SignInData) => Promise<void>
  signOut: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage and fetch profile on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token')
      if (token) {
        authService.setAuthToken(token)
        try {
          const user = await authService.getProfile()
          setUser(user)
        } catch (error) {
          // Token is invalid or expired
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          authService.removeAuthToken()
        }
      }
      setLoading(false)
    }

    initAuth()
  }, [])

  const signUp = async (data: SignUpData) => {
    const response = await authService.signUp(data)

    // Store tokens
    localStorage.setItem('access_token', response.access_token)
    localStorage.setItem('refresh_token', response.refresh_token)

    // Set auth header
    authService.setAuthToken(response.access_token)

    // Set user
    setUser(response.user)
  }

  const signIn = async (data: SignInData) => {
    const response = await authService.signIn(data)

    // Store tokens
    localStorage.setItem('access_token', response.access_token)
    localStorage.setItem('refresh_token', response.refresh_token)

    // Set auth header
    authService.setAuthToken(response.access_token)

    // Set user
    setUser(response.user)
  }

  const signOut = () => {
    // Clear tokens
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')

    // Remove auth header
    authService.removeAuthToken()

    // Clear user
    setUser(null)
  }

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
