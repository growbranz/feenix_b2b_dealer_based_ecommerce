'use server'

import { generateOTP, verifyOTP, resendOTP, canResendOTP } from './otp.service'
import type { OTPResponse } from './otp.service'
import type { OTPType } from '@/types'

/**
 * Server action to generate OTP
 */
export async function generateOTPAction(identifier: string, type: OTPType, metadata?: Record<string, any>): Promise<OTPResponse> {
  return await generateOTP({
    identifier,
    type,
    metadata,
  })
}

/**
 * Server action to verify OTP
 */
export async function verifyOTPAction(identifier: string, code: string, type: OTPType): Promise<OTPResponse> {
  return await verifyOTP({
    identifier,
    code,
    type,
  })
}

/**
 * Server action to resend OTP
 */
export async function resendOTPAction(identifier: string, type: OTPType, metadata?: Record<string, any>): Promise<OTPResponse> {
  return await resendOTP({
    identifier,
    type,
    metadata,
  })
}

/**
 * Server action to check if can resend OTP
 */
export async function canResendOTPAction(identifier: string, type: OTPType): Promise<{ canResend: boolean; cooldownSeconds?: number }> {
  return await canResendOTP(identifier, type)
}
