'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, ArrowLeft, RefreshCw } from 'lucide-react'
import { generateOTPAction, verifyOTPAction, canResendOTPAction } from '@/lib/otp/otp.actions'
import { registerAction } from '@/app/auth/actions'

export default function VerifyOTPPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [email, setEmail] = useState(searchParams.get('email') || '')
  const [fullName, setFullName] = useState(searchParams.get('fullName') || '')
  const [businessName, setBusinessName] = useState(searchParams.get('businessName') || '')
  const [phone, setPhone] = useState(searchParams.get('phone') || '')
  const [password, setPassword] = useState(searchParams.get('password') || '')

  const [otp, setOtp] = useState('')
  const [errors, setErrors] = useState<{ otp?: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [cooldownSeconds, setCooldownSeconds] = useState(0)
  const [canResend, setCanResend] = useState(true)

  useEffect(() => {
    if (!email || !fullName || !businessName || !phone || !password) {
      router.push('/auth/register')
    }
  }, [email, fullName, businessName, phone, password, router])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (cooldownSeconds > 0) {
      interval = setInterval(() => {
        setCooldownSeconds((prev) => prev - 1)
      }, 1000)
    } else {
      setCanResend(true)
    }

    return () => clearInterval(interval)
  }, [cooldownSeconds])

  useEffect(() => {
    async function checkResendStatus() {
      const result = await canResendOTPAction(email, 'email_verification')
      if (!result.canResend) {
        setCanResend(false)
        setCooldownSeconds(result.cooldownSeconds || 60)
      }
    }

    if (email) {
      checkResendStatus()
    }
  }, [email])

  const handleResendOTP = async () => {
    if (!canResend) return

    setIsResending(true)
    setSubmitError(null)

    const response = await generateOTPAction(email, 'email_verification')

    if (response.success) {
      setCanResend(false)
      setCooldownSeconds(60)
    } else {
      setSubmitError(response.error || 'Failed to resend OTP')
    }

    setIsResending(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})
    setSubmitError(null)

    if (otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' })
      setIsSubmitting(false)
      return
    }

    // Verify OTP
    const verifyResponse = await verifyOTPAction(email, otp, 'email_verification')

    if (!verifyResponse.success) {
      setErrors({ otp: verifyResponse.error || 'Invalid OTP' })
      setIsSubmitting(false)
      return
    }

    // OTP verified, proceed with registration
    const registerResponse = await registerAction({
      email,
      password,
      fullName,
      businessName,
      phone,
    })

    if (registerResponse.success) {
      setSuccess(true)
    } else {
      setSubmitError(registerResponse.error || 'Registration failed')
    }

    setIsSubmitting(false)
  }

  const handleBack = () => {
    router.push('/auth/register')
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <CardTitle className="text-2xl font-bold">Registration Successful!</CardTitle>
              <CardDescription className="text-base">
                Your dealer account has been created and is pending admin approval.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-sm text-gray-600">
                Please sign in to check your approval status.
              </p>
              <Button
                onClick={() => router.push('/auth/login')}
                className="w-full h-12 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg"
              >
                Continue to Login
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-xl">
          <CardHeader className="pb-6">
            <button
              onClick={handleBack}
              className="flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Registration
            </button>
            <CardTitle className="text-2xl font-bold">Verify Your Email</CardTitle>
            <CardDescription className="text-base">
              Enter the 6-digit code sent to <span className="font-semibold text-gray-900">{email}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-base">OTP Code</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 6)
                    setOtp(value)
                    if (errors.otp) setErrors({})
                    if (submitError) setSubmitError(null)
                  }}
                  disabled={isSubmitting}
                  className={`text-center text-2xl tracking-widest h-14 ${errors.otp ? 'border-red-500' : ''}`}
                  maxLength={6}
                />
                {errors.otp && (
                  <p className="text-sm text-red-500">{errors.otp}</p>
                )}
              </div>

              {submitError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{submitError}</p>
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-12 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg"
                disabled={isSubmitting || otp.length !== 6}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Verify & Create Account'
                )}
              </Button>

              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Didn't receive the code?</p>
                {canResend ? (
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={isResending}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
                  >
                    {isResending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Resend OTP
                      </>
                    )}
                  </button>
                ) : (
                  <p className="text-sm text-gray-500">
                    Resend available in <span className="font-semibold">{cooldownSeconds}s</span>
                  </p>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
