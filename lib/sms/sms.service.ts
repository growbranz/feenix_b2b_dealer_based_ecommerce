/**
 * Generic SMS Service Interface
 * Provides abstraction layer for SMS providers
 * Currently implements Fast2SMS Quick SMS, but can be extended for other providers
 */

import { getQuickSMSService, type SendSMSResponse } from './quick-sms.service'

export interface SMSServiceConfig {
  provider: 'quick-sms' | 'twilio' | 'other'
  testMode?: boolean
}

/**
 * Generic SMS Service
 * Wraps Quick SMS service with a generic interface
 */
export class SMSService {
  private config: SMSServiceConfig

  constructor(config: SMSServiceConfig) {
    this.config = config
  }

  /**
   * Send SMS message to a mobile number
   */
  async sendSMS(mobile: string, message: string): Promise<SendSMSResponse> {
    if (this.config.provider === 'quick-sms') {
      const service = getQuickSMSService()
      return await service.sendSMS(mobile, message)
    }

    return {
      success: false,
      error: 'SMS provider not configured',
    }
  }

  /**
   * Check if service is configured
   */
  isConfigured(): boolean {
    if (this.config.provider === 'quick-sms') {
      try {
        const service = getQuickSMSService()
        return service.isConfigured()
      } catch {
        return false
      }
    }
    return false
  }

  /**
   * Get test mode status
   */
  isTestMode(): boolean {
    if (this.config.provider === 'quick-sms') {
      try {
        const service = getQuickSMSService()
        return service.isTestMode()
      } catch {
        return false
      }
    }
    return this.config.testMode === true
  }
}

/**
 * Singleton instance of SMS service
 */
let smsInstance: SMSService | null = null

export function getSMSService(): SMSService {
  if (!smsInstance) {
    smsInstance = new SMSService({
      provider: 'quick-sms',
      testMode: process.env.FAST2SMS_TEST_MODE === 'true',
    })
  }

  return smsInstance
}

/**
 * Reset the singleton instance (useful for testing)
 */
export function resetSMSService(): void {
  smsInstance = null
}
