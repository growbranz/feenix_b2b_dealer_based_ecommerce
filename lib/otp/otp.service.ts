import { supabaseAdmin } from '@/lib/supabase/admin'
import { sendEmail } from '@/lib/email/service'

export type OTPType = 'email_verification' | 'password_reset'

export interface OTPGenerateOptions {
  identifier: string // email or phone
  type: OTPType
  expiryMinutes?: number
  metadata?: Record<string, any>
}

export interface OTPVerifyOptions {
  identifier: string
  code: string
  type: OTPType
}

export interface OTPResponse {
  success: boolean
  error?: string
  data?: any
}

const db = supabaseAdmin as any

/**
 * Generate a 6-digit OTP code
 */
function generateOTPCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

/**
 * Generate and store OTP code
 */
export async function generateOTP(options: OTPGenerateOptions): Promise<OTPResponse> {
  try {
    const { identifier, type, expiryMinutes = 10, metadata = {} } = options

    // Generate 6-digit OTP
    const code = generateOTPCode()
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000).toISOString()

    // Delete any existing unverified OTP for this identifier and type
    await db
      .from('otp_codes')
      .delete()
      .eq('identifier', identifier)
      .eq('type', type)
      .is('verified_at', null)

    // Insert new OTP
    const { error: insertError } = await db.from('otp_codes').insert({
      identifier,
      code,
      type,
      expires_at: expiresAt,
      metadata,
    })

    if (insertError) {
      console.error('Error inserting OTP:', insertError)
      return {
        success: false,
        error: 'Failed to generate OTP code',
      }
    }

    // Send OTP via email
    if (type === 'email_verification' || type === 'password_reset') {
      const emailResult = await sendOTPEmail(identifier, code, type)
      if (!emailResult.success) {
        console.error('Failed to send OTP email:', emailResult.error)
        // Log OTP to console for testing when email fails
        console.log(`[OTP - ${type}] Your verification code is: ${code}`)
        console.log(`[OTP - ${type}] For email: ${identifier}`)
        // Don't fail OTP generation if email fails, log it only
      }
    }

    return {
      success: true,
      data: { expiresAt },
    }
  } catch (error) {
    console.error('Error generating OTP:', error)
    return {
      success: false,
      error: 'An unexpected error occurred',
    }
  }
}

/**
 * Verify OTP code
 */
export async function verifyOTP(options: OTPVerifyOptions): Promise<OTPResponse> {
  try {
    const { identifier, code, type } = options

    // Get the most recent unverified OTP for this identifier and type
    const { data: otpRecord, error: fetchError } = await db
      .from('otp_codes')
      .select('*')
      .eq('identifier', identifier)
      .eq('type', type)
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (fetchError || !otpRecord) {
      return {
        success: false,
        error: 'Invalid or expired OTP code',
      }
    }

    // Check if OTP has expired
    if (new Date(otpRecord.expires_at) < new Date()) {
      return {
        success: false,
        error: 'OTP code has expired',
      }
    }

    // Check if max attempts reached
    if (otpRecord.attempts >= otpRecord.max_attempts) {
      return {
        success: false,
        error: 'Maximum verification attempts exceeded. Please request a new OTP.',
      }
    }

    // Increment attempts
    await db
      .from('otp_codes')
      .update({ attempts: otpRecord.attempts + 1 })
      .eq('id', otpRecord.id)

    // Verify code
    if (otpRecord.code !== code) {
      return {
        success: false,
        error: 'Invalid OTP code',
      }
    }

    // Mark as verified
    await db
      .from('otp_codes')
      .update({ verified_at: new Date().toISOString() })
      .eq('id', otpRecord.id)

    return {
      success: true,
      data: { verified: true },
    }
  } catch (error) {
    console.error('Error verifying OTP:', error)
    return {
      success: false,
      error: 'An unexpected error occurred',
    }
  }
}

/**
 * Resend OTP (with cooldown check)
 */
export async function resendOTP(options: OTPGenerateOptions): Promise<OTPResponse> {
  try {
    const { identifier, type } = options

    // Check if there's a recent OTP sent (within 1 minute cooldown)
    const { data: recentOTP } = await db
      .from('otp_codes')
      .select('*')
      .eq('identifier', identifier)
      .eq('type', type)
      .is('verified_at', null)
      .gte('created_at', new Date(Date.now() - 60 * 1000).toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (recentOTP) {
      return {
        success: false,
        error: 'Please wait before requesting another OTP code',
      }
    }

    // Generate new OTP
    return await generateOTP(options)
  } catch (error) {
    console.error('Error resending OTP:', error)
    return {
      success: false,
      error: 'An unexpected error occurred',
    }
  }
}

/**
 * Check if can resend OTP (for UI countdown timer)
 */
export async function canResendOTP(identifier: string, type: OTPType): Promise<{ canResend: boolean; cooldownSeconds?: number }> {
  try {
    const { data: recentOTP } = await db
      .from('otp_codes')
      .select('created_at')
      .eq('identifier', identifier)
      .eq('type', type)
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!recentOTP) {
      return { canResend: true }
    }

    const createdAt = new Date(recentOTP.created_at)
    const cooldownMs = 60 * 1000 // 1 minute cooldown
    const elapsedMs = Date.now() - createdAt.getTime()
    const remainingMs = cooldownMs - elapsedMs

    if (remainingMs > 0) {
      return {
        canResend: false,
        cooldownSeconds: Math.ceil(remainingMs / 1000),
      }
    }

    return { canResend: true }
  } catch (error) {
    console.error('Error checking resend status:', error)
    return { canResend: true }
  }
}

/**
 * Send OTP email
 */
async function sendOTPEmail(email: string, code: string, type: OTPType): Promise<{ success: boolean; error?: string }> {
  try {
    const template = type === 'email_verification' ? 'otp-verification' : 'otp-password-reset'

    const result = await sendEmail({
      to: email,
      template,
      data: {
        otp: code,
        email,
      },
    })

    return result
  } catch (error) {
    console.error('Error sending OTP email:', error)
    return {
      success: false,
      error: 'Failed to send OTP email',
    }
  }
}

/**
 * Clean up expired OTP codes (call this periodically)
 */
export async function cleanupExpiredOTPs(): Promise<void> {
  try {
    await db.rpc('cleanup_expired_otp_codes')
  } catch (error) {
    console.error('Error cleaning up expired OTPs:', error)
  }
}
