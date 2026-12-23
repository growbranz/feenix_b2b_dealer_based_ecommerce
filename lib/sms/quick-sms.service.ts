/**
 * Fast2SMS Quick SMS Service
 * Handles sending SMS messages via Fast2SMS Quick SMS API
 * All operations are server-side only - never expose API keys to client
 */

export interface QuickSMSConfig {
  apiKey: string
  testMode?: boolean
}

export interface SendSMSResponse {
  success: boolean
  error?: string
  requestId?: string
  message?: string
}

/**
 * Fast2SMS Quick SMS Service
 * Uses Quick SMS API for sending SMS messages
 */
export class QuickSMSService {
  private config: QuickSMSConfig
  private readonly baseUrl = 'https://www.fast2sms.com/dev/bulkV2'

  constructor(config: QuickSMSConfig) {
    this.config = {
      ...config,
    }

    // Validate configuration
    if (!this.config.apiKey) {
      throw new Error('Fast2SMS API key is required')
    }
  }

  /**
   * Send SMS message to a mobile number
   * @param mobile - 10-digit Indian mobile number
   * @param message - The message content
   * @returns Response with request ID
   */
  async sendSMS(mobile: string, message: string): Promise<SendSMSResponse> {
    try {
      // Clean mobile number (remove +91, 91 prefix, spaces)
      const cleanMobile = mobile.replace(/[^0-9]/g, '').slice(-10)

      console.log('[Fast2SMS] Sending SMS to:', cleanMobile)
      console.log('[Fast2SMS] Test mode:', this.config.testMode)

      if (cleanMobile.length !== 10) {
        return {
          success: false,
          error: 'Invalid mobile number. Must be 10 digits.',
        }
      }

      // In test mode, return success without calling API
      if (this.config.testMode) {
        console.log('[Fast2SMS] SMS sent in test mode (no API call)')
        return {
          success: true,
          requestId: `test_${Date.now()}`,
          message: 'SMS sent successfully (test mode)',
        }
      }

      // Call Fast2SMS Quick SMS API
      console.log('[Fast2SMS] Calling API endpoint:', this.baseUrl)
      const response = await fetch(`${this.baseUrl}`, {
        method: 'POST',
        headers: {
          'authorization': this.config.apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          route: 'q',
          message: message,
          numbers: cleanMobile,
        }),
      })

      console.log('[Fast2SMS] API response status:', response.status)
      const data = await response.json()
      console.log('[Fast2SMS] API response data:', JSON.stringify(data))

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
          error: data.message || 'Failed to send SMS. Please try again.',
        }
      }

      if (data.return === true) {
        return {
          success: true,
          requestId: data.request_id,
          message: data.message || 'SMS sent successfully',
        }
      }

      return {
        success: false,
        error: data.message || 'Failed to send SMS',
      }
    } catch (error) {
      console.error('Fast2SMS sendSMS error:', error)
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
    return !!this.config.apiKey
  }

  /**
   * Get test mode status
   */
  isTestMode(): boolean {
    return this.config.testMode === true
  }
}

/**
 * Singleton instance of Quick SMS service
 * Initialized with environment variables
 */
let quickSmsInstance: QuickSMSService | null = null

export function getQuickSMSService(): QuickSMSService {
  if (!quickSmsInstance) {
    const apiKey = process.env.FAST2SMS_API_KEY

    if (!apiKey) {
      throw new Error(
        'Fast2SMS credentials not configured. Please set FAST2SMS_API_KEY environment variable.'
      )
    }

    quickSmsInstance = new QuickSMSService({
      apiKey,
      testMode: process.env.FAST2SMS_TEST_MODE === 'true',
    })
  }

  return quickSmsInstance
}

/**
 * Reset the singleton instance (useful for testing)
 */
export function resetQuickSMSService(): void {
  quickSmsInstance = null
}
