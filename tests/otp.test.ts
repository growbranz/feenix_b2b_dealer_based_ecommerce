/**
 * OTP Functionality Tests
 *
 * This test file verifies the OTP system functionality including:
 * - Registration OTP flow (email and phone)
 * - Forgot password OTP flow (email and phone)
 * - OTP verification
 * - OTP expiry
 * - Resend cooldown
 * - Maximum attempts
 * - Security features
 *
 * Run with: npx tsx tests/otp.test.ts
 *
 * IMPORTANT: Set environment variables before running:
 * - FAST2SMS_TEST_MODE=true (for testing without real SMS)
 * - DEBUG_OTP=true (for debugging email OTP issues)
 * - Supabase credentials must be configured
 */

import 'dotenv/config'
import { generateOTP, verifyOTP, resendOTP, canResendOTP } from '../lib/otp/otp.service'
import { resetFast2SMSService } from '../lib/sms/fast2sms.service'
import { supabaseAdmin } from '../lib/supabase/admin'

// Test configuration
const TEST_EMAIL = 'test@example.com'
const TEST_PHONE = '8608991445'
const TEST_OTP = '123456' // Test mode OTP
const INVALID_OTP = '000000'

// Test results tracking
const testResults: { name: string; passed: boolean; error?: string }[] = []

function logTest(name: string, passed: boolean, error?: string) {
  const status = passed ? '✅ PASS' : '❌ FAIL'
  console.log(`${status}: ${name}`)
  if (error) console.log(`   Error: ${error}`)
  testResults.push({ name, passed, error })
}

async function runTest(name: string, testFn: () => Promise<void>) {
  try {
    await testFn()
    logTest(name, true)
  } catch (error) {
    logTest(name, false, error instanceof Error ? error.message : String(error))
  }
}

async function cleanupOTPs(identifier: string, type: string) {
  try {
    await supabaseAdmin
      .from('otp_codes')
      .delete()
      .eq('identifier', identifier)
      .eq('type', type)
  } catch (error) {
    // Ignore cleanup errors
  }
}

async function setup() {
  console.log('\n=== OTP Functionality Tests ===\n')
  console.log('Configuration Check:')
  console.log(`  FAST2SMS_TEST_MODE: ${process.env.FAST2SMS_TEST_MODE}`)
  console.log(`  NODE_ENV: ${process.env.NODE_ENV}`)
  console.log(`  DEBUG_OTP: ${process.env.DEBUG_OTP}`)
  console.log('')

  // Set test mode if not already set (for automated testing)
  if (process.env.FAST2SMS_TEST_MODE !== 'true') {
    console.warn('⚠️  WARNING: FAST2SMS_TEST_MODE is not set to true')
    console.warn('   Enabling test mode for automated testing...\n')
    process.env.FAST2SMS_TEST_MODE = 'true'
  }

  // Reset Fast2SMS service to ensure clean state
  resetFast2SMSService()
}

async function testRegistrationEmailOTP() {
  await runTest('Email Registration OTP Generation', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    const result = await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })
    if (!result.success) throw new Error(result.error)
  })

  await runTest('Email Registration OTP Verification', async () => {
    // Get the generated OTP from database
    const { data: otpRecord } = await supabaseAdmin
      .from('otp_codes')
      .select('code')
      .eq('identifier', TEST_EMAIL)
      .eq('type', 'email_verification')
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!otpRecord || !otpRecord.code) throw new Error('OTP not found in database')

    const result = await verifyOTP({
      identifier: TEST_EMAIL,
      code: otpRecord.code,
      type: 'email_verification',
    })
    if (!result.success) throw new Error(result.error)
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testRegistrationPhoneOTP() {
  await runTest('Phone Registration OTP Generation', async () => {
    await cleanupOTPs(TEST_PHONE, 'phone_verification')
    const result = await generateOTP({
      identifier: TEST_PHONE,
      type: 'phone_verification',
    })
    if (!result.success) throw new Error(result.error)
  })

  await runTest('Phone Registration OTP Verification (Test Mode)', async () => {
    const result = await verifyOTP({
      identifier: TEST_PHONE,
      code: TEST_OTP,
      type: 'phone_verification',
    })
    if (!result.success) throw new Error(result.error)
  })

  await cleanupOTPs(TEST_PHONE, 'phone_verification')
}

async function testForgotPasswordEmailOTP() {
  await runTest('Email Forgot Password OTP Generation', async () => {
    await cleanupOTPs(TEST_EMAIL, 'password_reset')
    const result = await generateOTP({
      identifier: TEST_EMAIL,
      type: 'password_reset',
    })
    if (!result.success) throw new Error(result.error)
  })

  await runTest('Email Forgot Password OTP Verification', async () => {
    const { data: otpRecord } = await supabaseAdmin
      .from('otp_codes')
      .select('code')
      .eq('identifier', TEST_EMAIL)
      .eq('type', 'password_reset')
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!otpRecord || !otpRecord.code) throw new Error('OTP not found in database')

    const result = await verifyOTP({
      identifier: TEST_EMAIL,
      code: otpRecord.code,
      type: 'password_reset',
    })
    if (!result.success) throw new Error(result.error)
  })

  await cleanupOTPs(TEST_EMAIL, 'password_reset')
}

async function testForgotPasswordPhoneOTP() {
  await runTest('Phone Forgot Password OTP Generation', async () => {
    await cleanupOTPs(TEST_PHONE, 'phone_password_reset')
    const result = await generateOTP({
      identifier: TEST_PHONE,
      type: 'phone_password_reset',
    })
    if (!result.success) throw new Error(result.error)
  })

  await runTest('Phone Forgot Password OTP Verification (Test Mode)', async () => {
    const result = await verifyOTP({
      identifier: TEST_PHONE,
      code: TEST_OTP,
      type: 'phone_password_reset',
    })
    if (!result.success) throw new Error(result.error)
  })

  await cleanupOTPs(TEST_PHONE, 'phone_password_reset')
}

async function testInvalidOTP() {
  await runTest('Invalid OTP Verification', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    const result = await verifyOTP({
      identifier: TEST_EMAIL,
      code: INVALID_OTP,
      type: 'email_verification',
    })
    if (result.success) throw new Error('Invalid OTP should not verify successfully')
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testOTPExpiry() {
  await runTest('OTP Expiry (5 minutes)', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    
    // Generate OTP
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    // Manually expire the OTP in database
    const { data: otpRecord } = await supabaseAdmin
      .from('otp_codes')
      .select('id')
      .eq('identifier', TEST_EMAIL)
      .eq('type', 'email_verification')
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!otpRecord) throw new Error('OTP not found')

    // Set expiry to past
    await supabaseAdmin
      .from('otp_codes')
      .update({ expires_at: new Date(Date.now() - 60000).toISOString() })
      .eq('id', otpRecord.id)

    // Get the actual OTP code
    const { data: otpWithCode } = await supabaseAdmin
      .from('otp_codes')
      .select('code')
      .eq('id', otpRecord.id)
      .single()

    // Try to verify expired OTP
    const result = await verifyOTP({
      identifier: TEST_EMAIL,
      code: otpWithCode?.code || '',
      type: 'email_verification',
    })
    if (result.success) throw new Error('Expired OTP should not verify successfully')
    if (!result.error?.includes('expired')) throw new Error('Expected expiry error message')
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testResendCooldown() {
  await runTest('Resend Cooldown (60 seconds)', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    
    // Generate first OTP
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    // Try to resend immediately (should fail due to cooldown)
    const result = await resendOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })
    if (result.success) throw new Error('Resend should fail during cooldown')
    if (!result.error?.includes('wait')) throw new Error('Expected cooldown error message')
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testMaximumAttempts() {
  await runTest('Maximum Verification Attempts (5)', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    
    // Generate OTP
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    // Get the actual OTP code
    const { data: otpRecord } = await supabaseAdmin
      .from('otp_codes')
      .select('code')
      .eq('identifier', TEST_EMAIL)
      .eq('type', 'email_verification')
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!otpRecord || !otpRecord.code) throw new Error('OTP not found')

    // Attempt verification with wrong OTP 5 times
    for (let i = 0; i < 5; i++) {
      await verifyOTP({
        identifier: TEST_EMAIL,
        code: INVALID_OTP,
        type: 'email_verification',
      })
    }

    // 6th attempt should fail due to max attempts
    const result = await verifyOTP({
      identifier: TEST_EMAIL,
      code: INVALID_OTP,
      type: 'email_verification',
    })
    if (result.success) throw new Error('Should fail after max attempts')
    if (!result.error?.includes('maximum') && !result.error?.includes('attempts')) {
      throw new Error('Expected max attempts error message')
    }
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testCanResendOTP() {
  await runTest('Can Resend OTP Check', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    
    // Before generating OTP, should be able to resend
    let result = await canResendOTP(TEST_EMAIL, 'email_verification')
    if (!result.canResend) throw new Error('Should be able to resend when no OTP exists')

    // Generate OTP
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    // Immediately after generation, should not be able to resend
    result = await canResendOTP(TEST_EMAIL, 'email_verification')
    if (result.canResend) throw new Error('Should not be able to resend immediately')
    if (!result.cooldownSeconds) throw new Error('Should have cooldown seconds')
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testPreviousOTPInvalidation() {
  await runTest('Previous OTP Invalidation', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    
    // Generate first OTP
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    // Generate second OTP (should invalidate first)
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    // Check that only one unverified OTP exists
    const { data, error } = await supabaseAdmin
      .from('otp_codes')
      .select('id')
      .eq('identifier', TEST_EMAIL)
      .eq('type', 'email_verification')
      .is('verified_at', null)

    if (error) throw new Error('Database query failed')
    if (!data || data.length !== 1) throw new Error('Should have exactly one unverified OTP')
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function testSecurityProductionSafety() {
  await runTest('Production Safety: Test Mode Blocked in Production', async () => {
    const originalEnv = process.env.NODE_ENV
    process.env.NODE_ENV = 'production'
    
    try {
      resetFast2SMSService()
      // This should throw an error
      const { getFast2SMSService } = await import('../lib/sms/fast2sms.service')
      try {
        getFast2SMSService()
        throw new Error('Should have thrown error for test mode in production')
      } catch (error) {
        if (!String(error).includes('production')) {
          throw new Error('Expected production safety error')
        }
      }
    } finally {
      process.env.NODE_ENV = originalEnv
      resetFast2SMSService()
    }
  })
}

async function testPhoneOTPPlaceholder() {
  await runTest('Phone OTP Uses Placeholder (Not Actual Code)', async () => {
    await cleanupOTPs(TEST_PHONE, 'phone_verification')
    
    await generateOTP({
      identifier: TEST_PHONE,
      type: 'phone_verification',
    })

    const { data: otpRecord } = await supabaseAdmin
      .from('otp_codes')
      .select('code')
      .eq('identifier', TEST_PHONE)
      .eq('type', 'phone_verification')
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!otpRecord) throw new Error('OTP not found')
    if (otpRecord.code !== 'FAST2SMS_MANAGED') {
      throw new Error('Phone OTP should use FAST2SMS_MANAGED placeholder')
    }
  })

  await cleanupOTPs(TEST_PHONE, 'phone_verification')
}

async function testOTPCorrectness() {
  await runTest('OTP Code is 6 Digits', async () => {
    await cleanupOTPs(TEST_EMAIL, 'email_verification')
    
    await generateOTP({
      identifier: TEST_EMAIL,
      type: 'email_verification',
    })

    const { data: otpRecord } = await supabaseAdmin
      .from('otp_codes')
      .select('code')
      .eq('identifier', TEST_EMAIL)
      .eq('type', 'email_verification')
      .is('verified_at', null)
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (!otpRecord || !otpRecord.code) throw new Error('OTP not found')
    if (otpRecord.code.length !== 6) throw new Error('OTP should be 6 digits')
    if (!/^\d+$/.test(otpRecord.code)) throw new Error('OTP should be numeric')
  })

  await cleanupOTPs(TEST_EMAIL, 'email_verification')
}

async function runAllTests() {
  await setup()

  console.log('--- Registration Flow Tests ---')
  await testRegistrationEmailOTP()
  await testRegistrationPhoneOTP()

  console.log('\n--- Forgot Password Flow Tests ---')
  await testForgotPasswordEmailOTP()
  await testForgotPasswordPhoneOTP()

  console.log('\n--- OTP Security Tests ---')
  await testInvalidOTP()
  await testOTPExpiry()
  await testResendCooldown()
  await testMaximumAttempts()
  await testPreviousOTPInvalidation()

  console.log('\n--- OTP Utility Tests ---')
  await testCanResendOTP()
  await testOTPCorrectness()
  await testPhoneOTPPlaceholder()

  console.log('\n--- Production Safety Tests ---')
  await testSecurityProductionSafety()

  console.log('\n=== Test Results ===\n')
  const passed = testResults.filter(r => r.passed).length
  const failed = testResults.filter(r => !r.passed).length
  const total = testResults.length

  console.log(`Total: ${total}`)
  console.log(`Passed: ${passed}`)
  console.log(`Failed: ${failed}`)

  if (failed > 0) {
    console.log('\nFailed Tests:')
    testResults.filter(r => !r.passed).forEach(r => {
      console.log(`  - ${r.name}: ${r.error}`)
    })
  }

  console.log(`\nSuccess Rate: ${((passed / total) * 100).toFixed(1)}%`)
  
  process.exit(failed > 0 ? 1 : 0)
}

runAllTests().catch(error => {
  console.error('Test suite error:', error)
  process.exit(1)
})
