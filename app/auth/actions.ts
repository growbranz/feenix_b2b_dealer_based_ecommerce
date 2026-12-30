'use server'

import { createServerClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import type { LoginCredentials, AuthResponse } from '@/lib/auth/auth.types'
import { notifyDealerRegistered } from '@/lib/notifications/dealer-product-notifications'

/**
 * Server action for registration (bypasses email confirmation)
 */
export async function registerAction(formData: {
  email: string
  password: string
  fullName: string
  businessName: string
  phone: string
}): Promise<AuthResponse> {
  try {
    // Use admin client to bypass email confirmation
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: formData.email,
      password: formData.password,
      email_confirm: true,
      user_metadata: {
        full_name: formData.fullName,
        business_name: formData.businessName,
        phone: formData.phone,
      },
    })

    if (error) {
      return {
        success: false,
        error: getErrorMessage(error.message),
      }
    }

    // Manually create/update profile with dealer_status
    if (data.user) {
      const { error: profileError } = await supabaseAdmin
        .from('profiles')
        .upsert({
          id: data.user.id,
          role: 'DEALER',
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          business_name: formData.businessName,
          dealer_status: 'PENDING',
          is_active: false,
        }, {
          onConflict: 'id'
        })

      if (profileError) {
        console.error('Profile creation error:', profileError)
        // Don't fail registration if profile creation fails, trigger might handle it
      } else {
        // Notify admins about new dealer registration
        try {
          await notifyDealerRegistered(data.user.id, formData.businessName)
        } catch (notificationError) {
          console.error('Failed to send dealer registration notification:', notificationError)
          // Don't fail registration if notification fails
        }
      }
    }

    return {
      success: true,
      message: 'Registration successful',
      data: data.user,
    }
  } catch (error) {
    return {
      success: false,
      error: 'An unexpected error occurred during registration',
    }
  }
}

/**
 * Server action for login
 * Accepts email or phone number as identifier
 */
export async function loginAction(credentials: LoginCredentials): Promise<AuthResponse> {
  try {
    const supabase = await createServerClient()
    let email = credentials.identifier

    // Check if identifier is a phone number (10 digits)
    const cleanPhone = credentials.identifier.replace(/[^0-9]/g, '')
    if (cleanPhone.length === 10) {
      // Lookup email from profiles table using phone number
      const { data: profile, error: profileError } = await supabaseAdmin
        .from('profiles')
        .select('email')
        .eq('phone', cleanPhone)
        .maybeSingle()

      if (profileError || !profile) {
        return {
          success: false,
          error: 'No account found with this phone number',
        }
      }

      email = profile.email
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: credentials.password,
    })

    if (error) {
      return {
        success: false,
        error: getErrorMessage(error.message),
      }
    }

    // Fetch user profile to determine redirect
    const { data: profile } = await supabase
      .from('profiles')
      .select('role, dealer_status')
      .eq('id', data.user.id)
      .single()

    return {
      success: true,
      message: 'Login successful',
      data: profile,
    }
  } catch (error) {
    return {
      success: false,
      error: 'An unexpected error occurred during login',
    }
  }
}

/**
 * Server action for logout
 */
export async function logoutAction(): Promise<AuthResponse> {
  try {
    const supabase = await createServerClient()
    const { error } = await supabase.auth.signOut()

    if (error) {
      return {
        success: false,
        error: getErrorMessage(error.message),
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
}

/**
 * Server action for password reset
 */
export async function resetPasswordAction(email: string): Promise<AuthResponse> {
  try {
    const supabase = await createServerClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/reset-password`,
    })

    if (error) {
      return {
        success: false,
        error: getErrorMessage(error.message),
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
}

/**
 * Server action for updating password (requires authenticated session)
 */
export async function updatePasswordAction(password: string): Promise<AuthResponse> {
  try {
    const supabase = await createServerClient()
    const { error } = await supabase.auth.updateUser({
      password,
    })

    if (error) {
      return {
        success: false,
        error: getErrorMessage(error.message),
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
}

/**
 * Server action for updating password by email (for password reset, no auth required)
 */
export async function updatePasswordByEmailAction(email: string, password: string): Promise<AuthResponse> {
  try {
    // Use admin client to update password without authentication
    const { data: users, error: listError } = await supabaseAdmin.auth.admin.listUsers()
    
    if (listError) {
      return {
        success: false,
        error: 'Failed to find user',
      }
    }

    const user = users.users.find((u: any) => u.email === email)
    
    if (!user) {
      return {
        success: false,
        error: 'User not found',
      }
    }

    const { error } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
      password,
    })

    if (error) {
      return {
        success: false,
        error: getErrorMessage(error.message),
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
}

/**
 * Server action to get current user
 */
export async function getCurrentUserAction() {
  try {
    const supabase = await createServerClient()
    const { data: { user }, error } = await supabase.auth.getUser()

    if (error) {
      return null
    }

    return user
  } catch (error) {
    return null
  }
}

/**
 * Server action to get current profile
 */
export async function getCurrentProfileAction(userId: string) {
  try {
    const supabase = await createServerClient()
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      return null
    }

    return data
  } catch (error) {
    return null
  }
}

/**
 * Server action to find user email by phone number
 * Used for phone-based password reset
 */
export async function findEmailByPhoneAction(phone: string): Promise<{ success: boolean; email?: string; error?: string }> {
  try {
    // Clean phone number - keep only last 10 digits
    const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10)

    console.log('[findEmailByPhoneAction] Looking for phone:', cleanPhone)

    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('email, phone')
      .eq('phone', cleanPhone)
      .order('created_at', { ascending: false })
      .limit(1)

    if (error) {
      console.error('[findEmailByPhoneAction] Database error:', error)
      return {
        success: false,
        error: 'Database error occurred',
      }
    }

    if (!data || data.length === 0) {
      console.log('[findEmailByPhoneAction] No profiles found for phone:', cleanPhone)
      return {
        success: false,
        error: 'If an account exists with this phone number, you will receive an OTP.',
      }
    }

    const profile = data[0]
    console.log('[findEmailByPhoneAction] Phone matched, email:', profile.email)
    return {
      success: true,
      email: profile.email,
    }
  } catch (error) {
    console.error('[findEmailByPhoneAction] Unexpected error:', error)
    return {
      success: false,
      error: 'An unexpected error occurred',
    }
  }
}

/**
 * Server action to update password by phone number
 * For phone-based password reset
 */
export async function updatePasswordByPhoneAction(phone: string, password: string): Promise<AuthResponse> {
  try {
    // First find the email associated with the phone
    const findResult = await findEmailByPhoneAction(phone)

    if (!findResult.success || !findResult.email) {
      return {
        success: false,
        error: 'Unable to verify phone number. Please try again.',
      }
    }

    // Use the email to update password
    return await updatePasswordByEmailAction(findResult.email, password)
  } catch (error) {
    return {
      success: false,
      error: 'An unexpected error occurred while updating password',
    }
  }
}

/**
 * Server action to check if phone or email already exists in profiles
 * Used to prevent sending OTP for already registered users
 */
export async function checkPhoneOrEmailExistsAction(phone: string, email: string): Promise<{ success: boolean; exists: boolean; error?: string; field?: string }> {
  try {
    // Clean phone number - keep only last 10 digits
    const cleanPhone = phone.replace(/[^0-9]/g, '').slice(-10)

    console.log('[checkPhoneOrEmailExistsAction] Checking phone:', cleanPhone, 'email:', email)

    // Check if phone exists
    const { data: phoneData, error: phoneError } = await supabaseAdmin
      .from('profiles')
      .select('phone')
      .eq('phone', cleanPhone)
      .limit(1)

    if (phoneError) {
      console.error('[checkPhoneOrEmailExistsAction] Phone check error:', phoneError)
      return {
        success: false,
        exists: false,
        error: 'Database error occurred',
      }
    }

    if (phoneData && phoneData.length > 0) {
      console.log('[checkPhoneOrEmailExistsAction] Phone already exists')
      return {
        success: true,
        exists: true,
        field: 'phone',
      }
    }

    // Check if email exists
    const { data: emailData, error: emailError } = await supabaseAdmin
      .from('profiles')
      .select('email')
      .eq('email', email)
      .limit(1)

    if (emailError) {
      console.error('[checkPhoneOrEmailExistsAction] Email check error:', emailError)
      return {
        success: false,
        exists: false,
        error: 'Database error occurred',
      }
    }

    if (emailData && emailData.length > 0) {
      console.log('[checkPhoneOrEmailExistsAction] Email already exists')
      return {
        success: true,
        exists: true,
        field: 'email',
      }
    }

    console.log('[checkPhoneOrEmailExistsAction] Phone and email are available')
    return {
      success: true,
      exists: false,
    }
  } catch (error) {
    console.error('[checkPhoneOrEmailExistsAction] Unexpected error:', error)
    return {
      success: false,
      exists: false,
      error: 'An unexpected error occurred',
    }
  }
}

/**
 * Convert Supabase error messages to user-friendly messages
 */
function getErrorMessage(message: string): string {
  const errorMessages: Record<string, string> = {
    'Invalid login credentials': 'Invalid email or phone or password',
    'User already registered': 'An account with this email already exists',
    'Password should be at least 6 characters': 'Password must be at least 6 characters',
    'Invalid email': 'Please enter a valid email address',
    'Session expired': 'Your session has expired. Please login again',
    'Network request failed': 'Network error. Please check your connection',
  }

  return errorMessages[message] || message
}
