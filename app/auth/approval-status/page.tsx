'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/contexts/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, XCircle, AlertTriangle, Phone, Mail, ShoppingBag, LogOut, Loader2, CheckCircle2, ArrowRight, Wrench, Smartphone, Cpu, Zap, Settings, Hammer, RefreshCw } from 'lucide-react'

type DealerStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED'

export default function ApprovalStatusPage() {
  const router = useRouter()
  const { user, logout, refresh } = useAuth()
  const [status, setStatus] = useState<DealerStatus | null>(null)
  const [rejectionReason, setRejectionReason] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [checkingStatus, setCheckingStatus] = useState(false)

  // Admin contact info - can be moved to settings table later
  const adminContact = {
    email: 'feenixrepair@gmail.com',
    phone: '8608991445',
  }

  useEffect(() => {
    async function fetchDealerStatus() {
      if (!user) {
        router.push('/auth/login')
        return
      }

      try {
        const supabase = createClient()

        // Refresh session to get latest data
        await supabase.auth.refreshSession()

        const { data: profile } = await supabase
          .from('profiles')
          .select('dealer_status, rejection_reason')
          .eq('id', user.id)
          .single()

        if (profile) {
          setStatus((profile as any).dealer_status)
          setRejectionReason((profile as any).rejection_reason)

          // If already verified, redirect to dealer dashboard
          if ((profile as any).dealer_status === 'VERIFIED') {
            router.push('/dealer')
          }
        }
      } catch (error) {
        console.error('Failed to fetch dealer status:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDealerStatus()
  }, [user, router])

  const handleLogout = async () => {
    await logout()
    router.push('/auth/login')
  }

  const handleBrowseProducts = () => {
    router.push('/products')
  }

  const handleCheckStatus = async () => {
    setCheckingStatus(true)
    try {
      if (!user) return

      const supabase = createClient()

      // Refresh the session to get the latest data
      await supabase.auth.refreshSession()

      // Also refresh auth context to update profile
      await refresh()

      const { data: profile } = await supabase
        .from('profiles')
        .select('dealer_status, rejection_reason')
        .eq('id', user.id)
        .single()

      if (profile) {
        const newStatus = (profile as any).dealer_status
        setStatus(newStatus)
        setRejectionReason((profile as any).rejection_reason)

        // If verified, redirect to dealer dashboard
        if (newStatus === 'VERIFIED') {
          // Add a small delay to ensure database consistency and auth context update
          await new Promise(resolve => setTimeout(resolve, 1000))
          router.push('/dealer')
        }
      }
    } catch (error) {
      console.error('Failed to check dealer status:', error)
    } finally {
      setCheckingStatus(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 font-medium"
          >
            Checking your account status...
          </motion.p>
        </motion.div>
      </div>
    )
  }

  const statusConfig = {
    PENDING: {
      icon: Clock,
      iconColor: 'text-amber-500',
      bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50',
      borderColor: 'border-amber-200',
      title: 'Account Awaiting Approval',
      description: 'Your dealer account is currently under review by our admin team. You will be notified once your account is verified.',
      actionText: 'Browse Products',
      actionIcon: ShoppingBag,
      progressColor: 'bg-amber-500',
    },
    REJECTED: {
      icon: XCircle,
      iconColor: 'text-red-500',
      bgColor: 'bg-gradient-to-br from-red-50 to-rose-50',
      borderColor: 'border-red-200',
      title: 'Registration Rejected',
      description: rejectionReason
        ? `Your registration was rejected for the following reason: ${rejectionReason}`
        : 'Your registration was rejected by our admin team.',
      actionText: 'Browse Products',
      actionIcon: ShoppingBag,
      progressColor: 'bg-red-500',
    },
    SUSPENDED: {
      icon: AlertTriangle,
      iconColor: 'text-orange-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-amber-50',
      borderColor: 'border-orange-200',
      title: 'Account Suspended',
      description: 'Your dealer account has been temporarily suspended. Please contact our admin team for more information.',
      actionText: 'Browse Products',
      actionIcon: ShoppingBag,
      progressColor: 'bg-orange-500',
    },
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.PENDING
  const StatusIcon = config?.icon || Clock

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Blobs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 left-1/2 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />

        {/* Repair-themed Floating Icons */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-32 left-20 opacity-10"
        >
          <Wrench className="h-24 w-24 text-blue-600" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-64 right-32 opacity-10"
        >
          <Smartphone className="h-32 w-32 text-purple-600" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, -360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-40 left-40 opacity-10"
        >
          <Cpu className="h-28 w-28 text-indigo-600" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-32 right-24 opacity-10"
        >
          <Settings className="h-24 w-24 text-blue-600" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-48 left-1/3 opacity-10"
        >
          <Hammer className="h-20 w-20 text-purple-600" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 18, 0],
            x: [0, -18, 0],
            rotate: [360, 0],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-80 right-1/4 opacity-10"
        >
          <Zap className="h-20 w-20 text-indigo-600" />
        </motion.div>

        {/* Small Floating Dots */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30 - Math.random() * 20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl w-full"
        >
          <Card className="shadow-2xl border-0 overflow-hidden backdrop-blur-xl bg-white/90">
            <CardContent className="p-8 md:p-12 space-y-8">
              {/* Icon with Animation */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.2,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                className={`flex justify-center mb-6`}
              >
                <div className={`relative`}>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className={`inline-flex h-28 w-28 items-center justify-center rounded-full ${config.bgColor} ${config.borderColor} border-4 shadow-lg`}
                  >
                    <StatusIcon className={`h-14 w-14 ${config.iconColor}`} />
                  </motion.div>
                  {status === 'PENDING' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute -top-2 -right-2 h-8 w-8 bg-amber-500 rounded-full flex items-center justify-center"
                    >
                      <Clock className="h-4 w-4 text-white" />
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Title and Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center space-y-4"
              >
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  {config.title}
                </h1>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {config.description}
                </p>
              </motion.div>

              {/* Check Status Button for PENDING */}
              {status === 'PENDING' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex justify-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={handleCheckStatus}
                      disabled={checkingStatus}
                      className="h-12 px-8 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all border-0 font-semibold"
                    >
                      {checkingStatus ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          Checking...
                        </>
                      ) : (
                        <>
                          <RefreshCw className="h-5 w-5 mr-2" />
                          Check Status Again
                        </>
                      )}
                    </Button>
                  </motion.div>
                </motion.div>
              )}

              {/* Progress Bar for PENDING */}
              {status === 'PENDING' && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: '100%' }}
                  transition={{ delay: 0.4 }}
                  className="space-y-2"
                >
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '60%' }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className={`h-full ${config.progressColor} rounded-full`}
                    />
                  </div>
                  <p className="text-sm text-slate-500 text-center">
                    Review in progress
                  </p>
                </motion.div>
              )}

              {/* Admin Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className={`rounded-2xl p-6 border ${config.borderColor} ${config.bgColor}`}
              >
                <h3 className="font-semibold text-slate-900 text-center mb-4 text-lg">Need Help? Contact Admin</h3>
                
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="flex items-center gap-4 bg-white/50 p-4 rounded-xl cursor-pointer hover:bg-white/80 transition-colors"
                  >
                    <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Email</p>
                      <a 
                        href={`mailto:${adminContact.email}`}
                        className="font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                      >
                        {adminContact.email}
                      </a>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400" />
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="flex items-center gap-4 bg-white/50 p-4 rounded-xl cursor-pointer hover:bg-white/80 transition-colors"
                  >
                    <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-md">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Phone</p>
                      <a 
                        href={`tel:${adminContact.phone}`}
                        className="font-semibold text-slate-800 hover:text-green-600 transition-colors"
                      >
                        {adminContact.phone}
                      </a>
                    </div>
                    <ArrowRight className="h-5 w-5 text-slate-400" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-3 pt-4"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleBrowseProducts}
                    className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all border-0 text-lg font-semibold"
                  >
                    <config.actionIcon className="h-5 w-5 mr-2" />
                    {config.actionText}
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full h-14 rounded-2xl border-2 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all text-lg font-semibold"
                  >
                    <LogOut className="h-5 w-5 mr-2" />
                    Logout
                  </Button>
                </motion.div>
              </motion.div>

              {/* Additional Info for PENDING status */}
              {status === 'PENDING' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-center text-sm text-slate-500 pt-4 border-t border-slate-200"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="h-4 w-4" />
                    <p>Typically approved within 24-48 hours during business days</p>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
