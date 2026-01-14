import { api } from '../api'
import type { AuthResponse, SignUpData, SignInData, User, ApiResponse } from '../../types/auth'

export const authService = {
  // Sign up
  signUp: async (data: SignUpData): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>('/api/v1/auth/signup', data)
    return response.data.data!
  },

  // Sign in
  signIn: async (data: SignInData): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>('/api/v1/auth/signin', data)
    return response.data.data!
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await api.get<ApiResponse<{ user: User }>>('/api/v1/auth/me')
    return response.data.data!.user
  },

  // Set auth token in headers
  setAuthToken: (token: string) => {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  },

  // Remove auth token from headers
  removeAuthToken: () => {
    delete api.defaults.headers.common['Authorization']
  },
}
