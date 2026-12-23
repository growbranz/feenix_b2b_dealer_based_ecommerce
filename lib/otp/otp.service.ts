import { supabaseAdmin } from '@/lib/supabase/admin'
import { sendEmail } from '@/lib/email/service'
import { getSMSService } from '@/lib/sms/sms.service'
import type { OTPType } from '@/types'

export type { OTPType }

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
 * Check if identifier is a phone number (10 digits)
 */
function isPhoneNumber(identifier: string): boolean {
  const clean = identifier.replace(/[^0-9]/g, '')
  return clean.length === 10
}

/**
 * Clean phone number to 10 digits
 */
function cleanPhoneNumber(phone: string): string {
  return phone.replace(/[^0-9]/g, '').slice(-10)
}

/**
 * Generate and store OTP code
 * For phone OTPs, generates locally and sends via Quick SMS
 * For email OTPs, generates locally and sends via email
 */
export async function generateOTP(options: OTPGenerateOptions): Promise<OTPResponse> {
  try {
    const { identifier, type, expiryMinutes = 10, metadata = {} } = options

    // Determine if this is a phone or email OTP
    const isPhone = isPhoneNumber(identifier)
    const isPhoneOTP = type === 'phone_verification' || type === 'phone_password_reset'

    // Validate: phone OTPs must use phone numbers, email OTPs must use emails
    if (isPhoneOTP && !isPhone) {
      return {
        success: false,
        error: 'Phone OTP requires a valid 10-digit mobile number',
      }
    }

    if (!isPhoneOTP && isPhone) {
      return {
        success: false,
        error: 'Email OTP requires a valid email address',
      }
    }

    // Set expiry to 5 minutes for all OTPs (both email and phone)
    const finalExpiryMinutes = 5
    const expiresAt = new Date(Date.now() + finalExpiryMinutes * 60 * 1000).toISOString()

    // Delete any existing unverified OTP for this identifier and type
    await db
      .from('otp_codes')
      .delete()
      .eq('identifier', identifier)
      .eq('type', type)
      .is('verified_at', null)

    // Generate OTP locally for both email and phone
    const code = generateOTPCode()
    let requestId: string | null = null
    let deliveryStatus = 'pending'

    // For phone OTPs, send via Quick SMS
    if (isPhoneOTP) {
      try {
        const smsService = getSMSService()

        console.log('[OTP Service] SMS service configured:', smsService.isConfigured())

        if (!smsService.isConfigured()) {
          return {
            success: false,
            error: 'SMS service not configured. Please contact support.',
          }
        }

        const cleanMobile = cleanPhoneNumber(identifier)
        const message = `Your verification code is ${code} for Feenix Repair. Valid for 5 minutes.`
        console.log('[OTP Service] Sending SMS to:', cleanMobile)
        const sendResult = await smsService.sendSMS(cleanMobile, message)

        console.log('[OTP Service] SMS send result:', JSON.stringify(sendResult))

        if (!sendResult.success) {
          return {
            success: false,
            error: sendResult.error || 'Failed to send OTP via SMS',
          }
        }

        requestId = sendResult.requestId || null
        deliveryStatus = 'delivered'

        // Log OTP in debug mode
        if (process.env.DEBUG_OTP === 'true') {
          console.log(`[OTP DEBUG - ${type}] OTP generated for: ${identifier}`)
          console.log(`[OTP DEBUG - ${type}] Your verification code is: ${code}`)
        }
      } catch (error) {
        console.error('SMS error:', error)
        return {
          success: false,
          error: 'Failed to send OTP via SMS. Please try again.',
        }
      }
    }

    // Insert OTP record to database
    const { error: insertError } = await db.from('otp_codes').insert({
      identifier,
      code: code,
      type,
      expires_at: expiresAt,
      metadata,
      fast2sms_request_id: requestId,
      max_attempts: 5, // Set to 5 as per requirements
    })

    if (insertError) {
      console.error('Error inserting OTP:', insertError)
      return {
        success: false,
        error: 'Failed to generate OTP code',
      }
    }

    // Send OTP via email for email OTPs
    if (!isPhoneOTP) {
      console.log(`[OTP Service] Sending email OTP to: ${identifier}`)
      const emailResult = await sendOTPEmail(identifier, code, type)
      console.log(`[OTP Service] Email send result:`, JSON.stringify(emailResult))
      if (!emailResult.success) {
        console.error('Failed to send OTP email:', emailResult.error)
        // In non-production with DEBUG_OTP enabled, log debugging info without exposing actual OTP
        if (process.env.NODE_ENV !== 'production' && process.env.DEBUG_OTP === 'true') {
          console.log(`[OTP DEBUG - ${type}] OTP generated for: ${identifier}`)
          console.log(`[OTP DEBUG - ${type}] Email sending failed, check SMTP configuration`)
        }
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
 * For both phone and email OTPs, uses local verification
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

    // Increment attempts before verification
    await db
      .from('otp_codes')
      .update({ attempts: otpRecord.attempts + 1 })
      .eq('id', otpRecord.id)

    // Local verification for both email and phone OTPs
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
 * For both phone and email OTPs, generates new code
 */
export async function resendOTP(options: OTPGenerateOptions): Promise<OTPResponse> {
  try {
    const { identifier, type } = options

    // Check if there's a recent OTP sent (within 60 second cooldown)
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

    // Generate new OTP for both email and phone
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
