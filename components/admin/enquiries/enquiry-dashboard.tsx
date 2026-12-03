"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DashboardCard } from "@/components/shared/dashboard-card"
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog"
import { AdminDrawer } from "@/components/admin/shared/admin-drawer"
import { EnquiryDataTable } from "./enquiry-data-table"
import { Inbox, Clock, CheckCircle2, Send } from "lucide-react"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from "recharts"
import type { AdminEnquiry, AdminProfile } from "@/lib/admin/enquiries-service"
import {
  getAdminEnquiries,
  getAdminDealers,
  getQuotedEnquiryIds,
  getMonthlyEnquiries,
  getDealerResponseTimes,
  assignEnquirySeller,
  cancelEnquiry,
} from "@/lib/admin/enquiries-service"
import type { EnquiryStatus } from "@/lib/enquiry/data"

const statusStyles: Record<EnquiryStatus, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  ASSIGNED: "bg-violet-100 text-violet-700",
  ACCEPTED: "bg-emerald-100 text-emerald-700",
  REJECTED: "bg-rose-100 text-rose-700",
  COMPLETED: "bg-blue-100 text-blue-700",
}

export function EnquiryDashboard() {
  const [enquiries, setEnquiries] = React.useState<AdminEnquiry[]>([])
  const [dealers, setDealers] = React.useState<AdminProfile[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const [assigning, setAssigning] = React.useState<AdminEnquiry | null>(null)
  const [selectedDealers, setSelectedDealers] = React.useState<string[]>([])
  const [cancelId, setCancelId] = React.useState<string | null>(null)

  const [monthlyData, setMonthlyData] = React.useState<{ month: string; enquiries: number }[]>([])
  const [responseTimeData, setResponseTimeData] = React.useState<{ dealer: string; hours: number }[]>([])
  const [quotedCount, setQuotedCount] = React.useState(0)

  const loadData = React.useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const [fetchedEnquiries, fetchedDealers] = await Promise.all([getAdminEnquiries(), getAdminDealers()])
      setEnquiries(fetchedEnquiries)
      setDealers(fetchedDealers)

      const monthly = await getMonthlyEnquiries(fetchedEnquiries)
      setMonthlyData(monthly)

      const responseTimes = await getDealerResponseTimes(fetchedEnquiries)
      setResponseTimeData(responseTimes)

      const quotedIds = await getQuotedEnquiryIds(fetchedEnquiries.map((e) => e.id))
      setQuotedCount(quotedIds.size)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load enquiries")
    } finally {
      setIsLoading(false)
    }
  }, [])

  React.useEffect(() => {
    loadData()
  }, [loadData])

  const stats = React.useMemo(() => {
    return {
      total: enquiries.length,
      pending: enquiries.filter((e) => e.status === "PENDING").length,
      quoted: quotedCount,
      closed: enquiries.filter((e) => e.status === "COMPLETED").length,
    }
  }, [enquiries, quotedCount])

  const openAssign = (enquiry: AdminEnquiry) => {
    setAssigning(enquiry)
    setSelectedDealers([enquiry.seller?.id].filter(Boolean) as string[])
  }

  const closeAssign = () => {
    setAssigning(null)
    setSelectedDealers([])
  }

  const handleAssign = async () => {
    if (!assigning) return
    try {
      const sellerId = selectedDealers[0] || null
      await assignEnquirySeller(assigning.id, sellerId)
      closeAssign()
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to assign enquiry")
    }
  }

  const handleCancel = async () => {
    if (!cancelId) return
    try {
      await cancelEnquiry(cancelId)
      setCancelId(null)
      await loadData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to cancel enquiry")
    }
  }

  const toggleDealer = (id: string) => {
    setSelectedDealers((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [id]
    )
  }

  const hasResponseData = responseTimeData.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="space-y-6"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-8 shadow-lg">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative">
          <h1 className="text-3xl font-bold text-white sm:text-4xl bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent">
            Enquiries
          </h1>
          <p className="mt-2 text-sm text-blue-200/80 max-w-2xl">
            Review, assign, and manage customer enquiries. Track response times, monitor dealer performance, and ensure excellent customer service across the platform.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard title="Total Enquiries" value={isLoading ? "—" : stats.total.toString()} icon={Inbox} iconGradient="blue" />
        <DashboardCard title="Pending" value={isLoading ? "—" : stats.pending.toString()} icon={Clock} iconGradient="orange" />
        <DashboardCard title="Quoted" value={isLoading ? "—" : stats.quoted.toString()} icon={Send} iconGradient="green" />
        <DashboardCard title="Closed" value={isLoading ? "—" : stats.closed.toString()} icon={CheckCircle2} iconGradient="purple" />
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Monthly Enquiries</h3>
              <p className="text-sm text-slate-500">Enquiry volume over the last 6 months</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-100">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-xs font-medium text-blue-700">Total: {monthlyData.reduce((sum, item) => sum + item.enquiries, 0)}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 h-64">
            {isLoading ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">Loading...</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEnq" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.75rem",
                      color: "hsl(var(--card-foreground))",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    }}
                    cursor={{ fill: "rgba(59, 130, 246, 0.1)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="enquiries"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fill="url(#colorEnq)"
                    animationDuration={800}
                    animationEasing="ease-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Dealer Response Time</h3>
              <p className="text-sm text-slate-500">Average hours to first response</p>
            </div>
          </div>
          <div className="mt-4 h-64">
            {isLoading ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">Loading...</div>
            ) : !hasResponseData ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-sm text-slate-500">
                <p>No response time data available yet</p>
                <p className="text-xs text-slate-400">Dealer responses will appear once quotations are sent.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={responseTimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                  <XAxis
                    dataKey="dealer"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "0.75rem",
                      color: "hsl(var(--card-foreground))",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    }}
                    cursor={{ fill: "rgba(139, 92, 246, 0.1)" }}
                  />
                  <Bar
                    dataKey="hours"
                    fill="url(#responseGradient)"
                    radius={[6, 6, 0, 0]}
                    animationDuration={800}
                    animationEasing="ease-out"
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>
      </div>

      {isLoading ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 text-slate-500">
          <p className="text-sm font-medium">Loading enquiries...</p>
        </div>
      ) : (
        <EnquiryDataTable
          enquiries={enquiries}
          onAssign={openAssign}
          onCancel={setCancelId}
          statusStyles={statusStyles}
        />
      )}

      <AdminDrawer
        open={!!assigning}
        onClose={closeAssign}
        title={assigning ? `Assign ${assigning.id}` : "Assign Dealers"}
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={closeAssign}>Cancel</Button>
            <Button onClick={handleAssign}>Save Assignment</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-500">Select a dealer to assign this enquiry to.</p>
          {dealers.map((dealer) => (
            <label key={dealer.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
              <Checkbox checked={selectedDealers.includes(dealer.id)} onCheckedChange={() => toggleDealer(dealer.id)} />
              <span className="text-sm font-medium text-slate-700">{dealer.business_name || dealer.name}</span>
            </label>
          ))}
        </div>
      </AdminDrawer>

      <ConfirmationDialog
        open={!!cancelId}
        onOpenChange={(open) => { if (!open) setCancelId(null) }}
        title="Cancel Enquiry"
        description="Are you sure you want to cancel this enquiry?"
        confirmText="Cancel"
        onConfirm={handleCancel}
        variant="destructive"
      />
    </motion.div>
  )
}

export { statusStyles }
