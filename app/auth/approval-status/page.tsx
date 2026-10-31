'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAuth } from '@/contexts/AuthProvider'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, XCircle, AlertTriangle, Phone, Mail, ShoppingBag, LogOut } from 'lucide-react'

type DealerStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED'

export default function ApprovalStatusPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [status, setStatus] = useState<DealerStatus | null>(null)
  const [rejectionReason, setRejectionReason] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Admin contact info - can be moved to settings table later
  const adminContact = {
    email: 'admin@feenixrepair.com',
    phone: '+91 98765 43210',
  }

  useEffect(() => {
    async function fetchDealerStatus() {
      if (!user) {
        router.push('/auth/login')
        return
      }

      try {
        const supabase = createClient()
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    )
  }

  const statusConfig = {
    PENDING: {
      icon: Clock,
      iconColor: 'text-amber-500',
      bgColor: 'bg-amber-50',
      title: 'Account Awaiting Approval',
      description: 'Your dealer account is currently under review by our admin team. You will be notified once your account is verified.',
      actionText: 'Browse Products',
      actionIcon: ShoppingBag,
    },
    REJECTED: {
      icon: XCircle,
      iconColor: 'text-red-500',
      bgColor: 'bg-red-50',
      title: 'Registration Rejected',
      description: rejectionReason 
        ? `Your registration was rejected for the following reason: ${rejectionReason}`
        : 'Your registration was rejected by our admin team.',
      actionText: 'Browse Products',
      actionIcon: ShoppingBag,
    },
    SUSPENDED: {
      icon: AlertTriangle,
      iconColor: 'text-orange-500',
      bgColor: 'bg-orange-50',
      title: 'Account Suspended',
      description: 'Your dealer account has been temporarily suspended. Please contact our admin team for more information.',
      actionText: 'Browse Products',
      actionIcon: ShoppingBag,
    },
  }

  const config = statusConfig[status as keyof typeof statusConfig]
  const StatusIcon = config?.icon || Clock

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className={`inline-flex h-20 w-20 items-center justify-center rounded-full ${config.bgColor} mx-auto mb-4`}
            >
              <StatusIcon className={`h-10 w-10 ${config.iconColor}`} />
            </motion.div>
            <CardTitle className="text-2xl font-bold">{config.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-slate-600 text-center leading-relaxed">
              {config.description}
            </p>

            {/* Admin Contact Information */}
            <div className="bg-slate-50 rounded-xl p-6 space-y-4">
              <h3 className="font-semibold text-slate-900 text-center">Need Help? Contact Admin</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <a 
                      href={`mailto:${adminContact.email}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {adminContact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Phone className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <a 
                      href={`tel:${adminContact.phone}`}
                      className="font-medium text-green-600 hover:underline"
                    >
                      {adminContact.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <Button
                onClick={handleBrowseProducts}
                className="w-full h-12 rounded-full bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all border-0"
              >
                <config.actionIcon className="h-4 w-4 mr-2" />
                {config.actionText}
              </Button>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full h-12 rounded-full border-slate-300 text-slate-700 hover:bg-slate-50 transition-all"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>

            {/* Additional Info for PENDING status */}
            {status === 'PENDING' && (
              <div className="text-center text-sm text-slate-500 pt-4 border-t border-slate-200">
                <p>Typically approved within 24-48 hours during business days.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
