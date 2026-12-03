"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts"
import {
  getMonthlyDealerRegistrations,
  getProductApprovalData,
  getOrdersOverviewData,
} from "@/lib/admin/dashboard-service"
import { ADMIN_CHART_COLORS } from "./data"
import { useEffect, useState } from "react"

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "0.75rem",
  color: "hsl(var(--card-foreground))",
}

const colors = [
  ADMIN_CHART_COLORS.primary,
  ADMIN_CHART_COLORS.tertiary,
  ADMIN_CHART_COLORS.quaternary,
]

export function AdminCharts() {
  const [monthlyRegistrations, setMonthlyRegistrations] = useState<any[]>([])
  const [productApproval, setProductApproval] = useState<any[]>([])
  const [ordersOverview, setOrdersOverview] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadChartData() {
      try {
        const [registrations, approval, orders] = await Promise.all([
          getMonthlyDealerRegistrations(),
          getProductApprovalData(),
          getOrdersOverviewData(),
        ])
        setMonthlyRegistrations(registrations)
        setProductApproval(approval)
        setOrdersOverview(orders)
      } catch (error) {
        console.error("Error loading chart data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadChartData()
  }, [])

  if (loading) {
    return (
      <section className="grid gap-6 xl:grid-cols-3">
        {[...Array(3)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
            className={index === 2 ? "xl:col-span-3" : "xl:col-span-2"}
          >
            <Card className="h-[380px] rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="pb-2">
                <div className="h-6 w-40 bg-slate-100 rounded animate-pulse" />
              </CardHeader>
              <CardContent className="h-[calc(100%-4rem)]">
                <div className="h-full bg-slate-100 rounded animate-pulse" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>
    )
  }

  return (
    <section className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
        className="lg:col-span-2 xl:col-span-2"
      >
        <Card className="h-[320px] sm:h-[360px] lg:h-[380px] rounded-2xl border-slate-200 shadow-sm bg-gradient-to-br from-white to-slate-50">
          <CardHeader className="pb-2 sm:pb-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <CardTitle className="text-sm sm:text-base font-semibold">Monthly Dealer Registrations</CardTitle>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">New dealer signups over time</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-emerald-50 border border-emerald-100">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] sm:text-xs font-medium text-emerald-700">Total: {monthlyRegistrations.reduce((sum, item) => sum + (item.registrations || 0), 0)}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[calc(100%-4rem)] sm:h-[calc(100%-5rem)]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlyRegistrations}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="registrationsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10, fontWeight: 500 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.75rem",
                    color: "hsl(var(--card-foreground))",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  }}
                  cursor={{ fill: "rgba(16, 185, 129, 0.1)" }}
                />
                <Area
                  type="monotone"
                  dataKey="registrations"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fill="url(#registrationsGradient)"
                  name="Registrations"
                  animationDuration={800}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <Card className="h-[320px] sm:h-[360px] lg:h-[380px] rounded-2xl border-slate-200 shadow-sm bg-gradient-to-br from-white to-slate-50">
          <CardHeader className="pb-2 sm:pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-sm sm:text-base font-semibold">Product Approval</CardTitle>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">Distribution by status</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[calc(100%-4rem)] sm:h-[calc(100%-5rem)]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  <linearGradient id="activeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="inactiveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={1} />
                    <stop offset="100%" stopColor="#d97706" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="rejectedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <Pie
                  data={productApproval}
                  cx="50%"
                  cy="42%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={6}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {productApproval.map((entry, index) => {
                    const gradientId = index === 0 ? "activeGradient" : index === 1 ? "inactiveGradient" : "rejectedGradient"
                    return <Cell key={`cell-${entry.name}`} fill={`url(#${gradientId})`} />
                  })}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.75rem",
                    color: "hsl(var(--card-foreground))",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={40}
                  iconType="circle"
                  formatter={(value, entry) => {
                    const color = entry.color
                    return (
                      <span className="text-xs sm:text-sm font-medium" style={{ color }}>
                        {value} ({(entry as any).payload?.value || 0})
                      </span>
                    )
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="lg:col-span-2 xl:col-span-3"
      >
        <Card className="h-[300px] sm:h-[340px] lg:h-[360px] rounded-2xl border-slate-200 shadow-sm bg-gradient-to-br from-white to-slate-50">
          <CardHeader className="pb-2 sm:pb-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <CardTitle className="text-sm sm:text-base font-semibold">Orders Overview</CardTitle>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">Monthly order trends</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-blue-50 border border-blue-100">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="text-[10px] sm:text-xs font-medium text-blue-700">Total: {ordersOverview.reduce((sum, item) => sum + (item.orders || 0), 0)}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[calc(100%-4rem)] sm:h-[calc(100%-5rem)]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ordersOverview} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.3} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10, fontWeight: 500 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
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
                <Bar
                  dataKey="orders"
                  fill="url(#ordersGradient)"
                  radius={[6, 6, 0, 0]}
                  name="Orders"
                  animationDuration={800}
                  animationEasing="ease-out"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
