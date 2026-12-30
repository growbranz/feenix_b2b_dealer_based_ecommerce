import { createClient } from '@/lib/supabase/client'
import type { LoginCredentials, AuthResponse } from './auth.types'

export const authService = {
  /**
   * Login user with email or phone number and password
   * If phone number is provided, it will lookup the associated email first via server action
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const supabase = createClient()
      let email = credentials.identifier

      // Check if identifier is a phone number (10 digits)
      const cleanPhone = credentials.identifier.replace(/[^0-9]/g, '')
      if (cleanPhone.length === 10) {
        // Call server action to lookup email from phone number
        const { findEmailByPhoneAction } = await import('@/app/auth/actions')
        const lookupResult = await findEmailByPhoneAction(cleanPhone)

        if (!lookupResult.success || !lookupResult.email) {
          return {
            success: false,
            error: lookupResult.error || 'No account found with this phone number',
          }
        }

        email = lookupResult.email
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: credentials.password,
      })

      if (error) {
        return {
          success: false,
          error: this.getErrorMessage(error.message),
        }
      }

      // Fetch user profile to get role and dealer_status
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role, dealer_status')
        .eq('id', data.user.id)
        .maybeSingle()

      if (profileError || !profile) {
        return {
          success: false,
          error: 'Failed to fetch user profile',
        }
      }

      const profileData = profile as { role: string; dealer_status?: string }

      return {
        success: true,
        message: 'Login successful',
        data: { ...data.user, role: profileData.role, dealer_status: profileData.dealer_status },
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred during login',
      }
    }
  },

  /**
   * Logout current user
   */
  async logout(): Promise<AuthResponse> {
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signOut()

      if (error) {
        return {
          success: false,
          error: this.getErrorMessage(error.message),
        }
      }

      return {
        success: true,
        message: 'Logout successful',
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred during logout',
      }
    }
  },

  /**
   * Send password reset email
   */
  async resetPassword(email: string): Promise<AuthResponse> {
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })

      if (error) {
        return {
          success: false,
          error: this.getErrorMessage(error.message),
        }
      }

      return {
        success: true,
        message: 'Password reset email sent',
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred while sending reset email',
      }
    }
  },

  /**
   * Update user password
   */
  async updatePassword(password: string): Promise<AuthResponse> {
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.updateUser({
        password,
      })

      if (error) {
        return {
          success: false,
          error: this.getErrorMessage(error.message),
        }
      }

      return {
        success: true,
        message: 'Password updated successfully',
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred while updating password',
      }
    }
  },

  /**
   * Refresh current session
   */
  async refreshSession(): Promise<AuthResponse> {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.refreshSession()

      if (error) {
        return {
          success: false,
          error: this.getErrorMessage(error.message),
        }
      }

      return {
        success: true,
        data: data.session,
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred while refreshing session',
      }
    }
  },

  /**
   * Get current user
   */
  async getCurrentUser() {
    try {
      const supabase = createClient()
      const { data: { user }, error } = await supabase.auth.getUser()

      if (error) {
        return null
      }

      return user
    } catch (error) {
      return null
    }
  },

  /**
   * Convert Supabase error messages to user-friendly messages
   */
  getErrorMessage(message: string): string {
    const errorMessages: Record<string, string> = {
      'Invalid login credentials': 'Invalid email or phone or password',
      'User already registered': 'An account with this email already exists',
      'Password should be at least 6 characters': 'Password must be at least 6 characters',
      'Invalid email': 'Please enter a valid email address',
      'Session expired': 'Your session has expired. Please login again',
      'Network request failed': 'Network error. Please check your connection',
    }

    return errorMessages[message] || message
  },
}
