/**
 * Fast2SMS Smart OTP Service
 * Handles OTP operations using Fast2SMS Smart OTP API
 * All operations are server-side only - never expose API keys to client
 */

export interface Fast2SMSConfig {
  apiKey: string
  otpId: string
  testMode?: boolean
}

export interface SendOTPResponse {
  success: boolean
  error?: string
  requestId?: string
  message?: string
}

export interface VerifyOTPResponse {
  success: boolean
  error?: string
  message?: string
}

export interface ResendOTPResponse {
  success: boolean
  error?: string
  requestId?: string
  message?: string
}

/**
 * Fast2SMS SMS Service
 * Uses official Smart OTP API for OTP generation, verification, and resend
 */
export class Fast2SMSService {
  private config: Fast2SMSConfig
  private readonly baseUrl = 'https://www.fast2sms.com/dev/otp'

  constructor(config: Fast2SMSConfig) {
    // Safety check: Prevent test mode in production
    const isProduction = process.env.NODE_ENV === 'production'
    const requestedTestMode = config.testMode === true || process.env.FAST2SMS_TEST_MODE === 'true'

    if (isProduction && requestedTestMode) {
      throw new Error('Fast2SMS test mode cannot be enabled in production. Set FAST2SMS_TEST_MODE=false')
    }

    this.config = {
      testMode: !isProduction && requestedTestMode,
      ...config,
    }

    // Validate configuration
    if (!this.config.apiKey) {
      throw new Error('Fast2SMS API key is required')
    }
    if (!this.config.otpId) {
      throw new Error('Fast2SMS OTP ID is required')
    }
  }

  /**
   * Send OTP to a mobile number
   * @param mobile - 10-digit Indian mobile number
   * @param expiryMinutes - OTP expiry time in minutes (1-10080, default 5)
   * @param otpLength - OTP length in digits (4-10, default 6)
   * @returns Response with request ID
   */
  async sendOTP(
    mobile: string,
    expiryMinutes: number = 5,
    otpLength: number = 6
  ): Promise<SendOTPResponse> {
    try {
      // Clean mobile number (remove +91, 91 prefix, spaces)
      const cleanMobile = mobile.replace(/[^0-9]/g, '').slice(-10)

      if (cleanMobile.length !== 10) {
        return {
          success: false,
          error: 'Invalid mobile number. Must be 10 digits.',
        }
      }

      // In test mode, return success without calling API
      if (this.config.testMode) {
        return {
          success: true,
          requestId: `test_${Date.now()}`,
          message: 'OTP sent successfully (test mode)',
        }
      }

      // Call Fast2SMS Send OTP API
      const response = await fetch(`${this.baseUrl}/send`, {
        method: 'POST',
        headers: {
          'authorization': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: cleanMobile,
          otp_id: this.config.otpId,
          otp_expiry: expiryMinutes,
          otp_length: otpLength,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        // Handle specific error cases
        if (response.status === 401) {
          return {
            success: false,
            error: 'Invalid API key. Please check your Fast2SMS configuration.',
          }
        }
        if (response.status === 400) {
          return {
            success: false,
            error: data.message || 'Invalid request parameters.',
          }
        }
        return {
          success: false,
          error: data.message || 'Failed to send OTP. Please try again.',
        }
      }

      if (data.return === true) {
        return {
          success: true,
          requestId: data.request_id,
          message: data.message || 'OTP sent successfully',
        }
      }

      return {
        success: false,
        error: data.message || 'Failed to send OTP',
      }
    } catch (error) {
      console.error('Fast2SMS sendOTP error:', error)
      return {
        success: false,
        error: 'Network error. Please check your connection and try again.',
      }
    }
  }

  /**
   * Verify OTP for a mobile number
   * @param mobile - 10-digit Indian mobile number
   * @param otp - The OTP code entered by user
   * @returns Verification result
   */
  async verifyOTP(mobile: string, otp: string): Promise<VerifyOTPResponse> {
    try {
      // Clean mobile number
      const cleanMobile = mobile.replace(/[^0-9]/g, '').slice(-10)

      if (cleanMobile.length !== 10) {
        return {
          success: false,
          error: 'Invalid mobile number.',
        }
      }

      if (!otp || otp.length < 4) {
        return {
          success: false,
          error: 'Invalid OTP code.',
        }
      }

      // In test mode, use a known test OTP for consistent testing
      // The test OTP is '123456' - this should be documented in testing guidelines
      if (this.config.testMode) {
        const TEST_OTP = '123456'
        if (otp === TEST_OTP) {
          return {
            success: true,
            message: 'OTP verified successfully (test mode)',
          }
        }
        return {
          success: false,
          error: `Invalid OTP code. In test mode, use: ${TEST_OTP}`,
        }
      }

      // Call Fast2SMS Verify OTP API
      const response = await fetch(`${this.baseUrl}/verify`, {
        method: 'POST',
        headers: {
          'authorization': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: cleanMobile,
          otp: otp,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 401) {
          return {
            success: false,
            error: 'Invalid API key.',
          }
        }
        if (response.status === 400) {
          // Handle specific verification errors
          if (data.message?.includes('expired')) {
            return {
              success: false,
              error: 'OTP has expired. Please request a new OTP.',
            }
          }
          if (data.message?.includes('attempts')) {
            return {
              success: false,
              error: 'Maximum verification attempts exceeded. Please request a new OTP.',
            }
          }
          return {
            success: false,
            error: data.message || 'Invalid OTP code.',
          }
        }
        if (response.status === 404) {
          return {
            success: false,
            error: 'OTP not found or already verified. Please request a new OTP.',
          }
        }
        return {
          success: false,
          error: data.message || 'Failed to verify OTP',
        }
      }

      if (data.return === true) {
        return {
          success: true,
          message: data.message || 'OTP verified successfully',
        }
      }

      return {
        success: false,
        error: data.message || 'Invalid OTP code',
      }
    } catch (error) {
      console.error('Fast2SMS verifyOTP error:', error)
      return {
        success: false,
        error: 'Network error. Please check your connection and try again.',
      }
    }
  }

  /**
   * Resend the last OTP sent to a mobile number
   * Uses Fast2SMS Resend OTP API - sends the same code
   * @param mobile - 10-digit Indian mobile number
   * @returns Response with request ID
   */
  async resendOTP(mobile: string): Promise<ResendOTPResponse> {
    try {
      // Clean mobile number
      const cleanMobile = mobile.replace(/[^0-9]/g, '').slice(-10)

      if (cleanMobile.length !== 10) {
        return {
          success: false,
          error: 'Invalid mobile number.',
        }
      }

      // In test mode, return success without calling API
      if (this.config.testMode) {
        return {
          success: true,
          requestId: `test_resend_${Date.now()}`,
          message: 'OTP resent successfully (test mode)',
        }
      }

      // Call Fast2SMS Resend OTP API
      const response = await fetch(`${this.baseUrl}/resend`, {
        method: 'POST',
        headers: {
          'authorization': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: cleanMobile,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 401) {
          return {
            success: false,
            error: 'Invalid API key.',
          }
        }
        if (response.status === 400) {
          // Handle specific resend errors
          if (data.message?.includes('window')) {
            return {
              success: false,
              error: 'Resend not available. Please wait before requesting again.',
            }
          }
          if (data.message?.includes('limit')) {
            return {
              success: false,
              error: 'Maximum resend attempts reached. Please request a new OTP.',
            }
          }
          return {
            success: false,
            error: data.message || 'Failed to resend OTP',
          }
        }
        if (response.status === 404) {
          return {
            success: false,
            error: 'No OTP found to resend. Please request a new OTP.',
          }
        }
        return {
          success: false,
          error: data.message || 'Failed to resend OTP',
        }
      }

      if (data.return === true) {
        return {
          success: true,
          requestId: data.request_id,
          message: data.message || 'OTP resent successfully',
        }
      }

      return {
        success: false,
        error: data.message || 'Failed to resend OTP',
      }
    } catch (error) {
      console.error('Fast2SMS resendOTP error:', error)
      return {
        success: false,
        error: 'Network error. Please check your connection and try again.',
      }
    }
  }

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return !!(this.config.apiKey && this.config.otpId)
  }

  /**
   * Get test mode status
   */
  isTestMode(): boolean {
    return this.config.testMode === true
  }
}

/**
 * Singleton instance of Fast2SMS service
 * Initialized with environment variables
 */
let fast2smsInstance: Fast2SMSService | null = null

export function getFast2SMSService(): Fast2SMSService {
  if (!fast2smsInstance) {
    const apiKey = process.env.FAST2SMS_API_KEY
    const otpId = process.env.FAST2SMS_OTP_ID

    if (!apiKey || !otpId) {
      throw new Error(
        'Fast2SMS credentials not configured. Please set FAST2SMS_API_KEY and FAST2SMS_OTP_ID environment variables.'
      )
    }

    fast2smsInstance = new Fast2SMSService({
      apiKey,
      otpId,
      testMode: process.env.FAST2SMS_TEST_MODE === 'true',
    })
  }

  return fast2smsInstance
}

/**
 * Reset the singleton instance (useful for testing)
 */
export function resetFast2SMSService(): void {
  fast2smsInstance = null
}
