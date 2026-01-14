// Validation utility functions

export const validateEmail = (email: string): string | null => {
  if (!email) return 'Email is required'
  if (email.length > 255) return 'Email is too long'

  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
  if (!emailRegex.test(email)) return 'Invalid email format'

  return null
}

export const validateUsername = (username: string): string | null => {
  if (!username) return 'Username is required'
  if (username.length < 3) return 'Username must be at least 3 characters'
  if (username.length > 100) return 'Username is too long'

  const usernameRegex = /^[a-zA-Z0-9_-]+$/
  if (!usernameRegex.test(username)) {
    return 'Username can only contain letters, numbers, underscores, and hyphens'
  }

  return null
}

export const validatePassword = (password: string): string | null => {
  if (!password) return 'Password is required'
  if (password.length < 8) return 'Password must be at least 8 characters'
  if (password.length > 72) return 'Password is too long'

  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasDigit = /[0-9]/.test(password)
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)

  if (!hasUppercase) return 'Password must contain at least one uppercase letter'
  if (!hasLowercase) return 'Password must contain at least one lowercase letter'
  if (!hasDigit) return 'Password must contain at least one digit'
  if (!hasSpecial) return 'Password must contain at least one special character'

  return null
}

export const calculatePasswordStrength = (password: string): 'weak' | 'medium' | 'strong' => {
  let strength = 0

  if (password.length >= 8) strength++
  if (password.length >= 12) strength++
  if (/[a-z]/.test(password)) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[0-9]/.test(password)) strength++
  if (/[^a-zA-Z0-9]/.test(password)) strength++

  if (strength < 4) return 'weak'
  if (strength < 6) return 'medium'
  return 'strong'
}
