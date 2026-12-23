'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, ArrowLeft, RefreshCw, ShieldCheck, MessageSquare } from 'lucide-react'
import { generateOTPAction, verifyOTPAction, canResendOTPAction } from '@/lib/otp/otp.actions'
import { registerAction } from '@/app/auth/actions'

export default function VerifyOTPPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [verificationMethod, setVerificationMethod] = useState<'email' | 'phone'>(
    (searchParams.get('verificationMethod') as 'email' | 'phone') || 'email'
  )
  const [identifier, setIdentifier] = useState(searchParams.get('identifier') || '')
  const [fullName, setFullName] = useState(searchParams.get('fullName') || '')
  const [businessName, setBusinessName] = useState(searchParams.get('businessName') || '')
  const [email, setEmail] = useState(searchParams.get('email') || '')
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
    if (!identifier || !fullName || !businessName || !email || !phone || !password) {
      router.push('/auth/register')
    }
  }, [identifier, fullName, businessName, email, phone, password, router])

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
      const otpType = verificationMethod === 'phone' ? 'phone_verification' : 'email_verification'
      const result = await canResendOTPAction(identifier, otpType)
      if (!result.canResend) {
        setCanResend(false)
        setCooldownSeconds(result.cooldownSeconds || 60)
      }
    }

    if (identifier) {
      checkResendStatus()
    }
  }, [identifier, verificationMethod])

  const handleResendOTP = async () => {
    if (!canResend) return

    setIsResending(true)
    setSubmitError(null)

    const otpType = verificationMethod === 'phone' ? 'phone_verification' : 'email_verification'
    const response = await generateOTPAction(identifier, otpType)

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
    const otpType = verificationMethod === 'phone' ? 'phone_verification' : 'email_verification'
    const verifyResponse = await verifyOTPAction(identifier, otp, otpType)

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
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-4">
        {/* Animated Background Blobs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 -left-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md relative z-10"
        >
          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
            <CardHeader className="text-center pb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
              >
                <ShieldCheck className="w-12 h-12 text-white" />
              </motion.div>
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Registration Successful!
              </CardTitle>
              <CardDescription className="text-base text-slate-600">
                Your dealer account has been created and is pending admin approval.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                <p className="text-center text-sm text-green-700">
                  Please sign in to check your approval status.
                </p>
              </div>
              <Button
                onClick={() => router.push('/auth/login')}
                className="w-full h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 transition-all"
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
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-4">
      {/* Animated Background Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 -left-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl">
          <CardHeader className="pb-6">
            <button
              onClick={handleBack}
              className="flex items-center text-sm text-slate-600 hover:text-slate-900 mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Registration
            </button>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <MessageSquare className="w-10 h-10 text-white" />
            </motion.div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {verificationMethod === 'phone' ? 'Verify Your Phone' : 'Verify Your Email'}
            </CardTitle>
            <CardDescription className="text-base text-slate-600">
              Enter the 6-digit code sent to <span className="font-semibold text-slate-900">{identifier}</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-base font-semibold">OTP Code</Label>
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
                  className={`text-center text-2xl tracking-widest h-14 rounded-xl border-2 ${errors.otp ? 'border-red-300 bg-red-50' : 'border-slate-200 focus:border-blue-500'}`}
                  maxLength={6}
                />
                {errors.otp && (
                  <p className="text-sm text-red-500">{errors.otp}</p>
                )}
              </div>

              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 border-2 border-red-200 rounded-xl"
                >
                  <p className="text-sm text-red-600">{submitError}</p>
                </motion.div>
              )}

              <Button
                type="submit"
                className="w-full h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30 transition-all"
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
                <p className="text-sm text-slate-600 mb-2">Didn't receive the code?</p>
                {canResend ? (
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={isResending}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center mx-auto transition-colors"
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
                  <p className="text-sm text-slate-500">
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
