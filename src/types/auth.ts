// Authentication types

export interface User {
  id: string
  email: string
  username: string
  first_name?: string
  last_name?: string
  phone_number?: string
  is_active: boolean
  is_verified: boolean
  is_admin: boolean
  created_at: string
  updated_at: string
  last_login_at?: string
}

export interface AuthResponse {
  user: User
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
}

export interface SignUpData {
  email: string
  username: string
  password: string
  password_confirm: string
  first_name?: string
  last_name?: string
  phone_number?: string
}

export interface SignInData {
  login: string
  password: string
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
  errors?: Record<string, string>
  code?: string
}
