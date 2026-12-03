"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react"

export interface DashboardCardProps {
  title: string
  value: string | number
  description?: string
  icon?: LucideIcon
  iconGradient?: "blue" | "green" | "orange" | "red" | "purple" | "indigo"
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

const iconGradients = {
  blue: "from-blue-500 to-blue-600",
  green: "from-emerald-500 to-emerald-600",
  orange: "from-orange-500 to-orange-600",
  red: "from-rose-500 to-rose-600",
  purple: "from-purple-500 to-purple-600",
  indigo: "from-indigo-500 to-indigo-600",
}

const cardGradients = {
  blue: "from-blue-50/50 to-transparent",
  green: "from-emerald-50/50 to-transparent",
  orange: "from-orange-50/50 to-transparent",
  red: "from-rose-50/50 to-transparent",
  purple: "from-purple-50/50 to-transparent",
  indigo: "from-indigo-50/50 to-transparent",
}

export function DashboardCard({
  title,
  value,
  description,
  icon: Icon,
  iconGradient = "blue",
  trend,
  className
}: DashboardCardProps) {
  const gradientColors = {
    blue: { bg: "from-blue-500 to-blue-600", badge: "bg-blue-50 border-blue-200 text-blue-700", iconBg: "bg-blue-500/10 text-blue-600" },
    green: { bg: "from-emerald-500 to-emerald-600", badge: "bg-emerald-50 border-emerald-200 text-emerald-700", iconBg: "bg-emerald-500/10 text-emerald-600" },
    orange: { bg: "from-orange-500 to-orange-600", badge: "bg-orange-50 border-orange-200 text-orange-700", iconBg: "bg-orange-500/10 text-orange-600" },
    red: { bg: "from-rose-500 to-rose-600", badge: "bg-rose-50 border-rose-200 text-rose-700", iconBg: "bg-rose-500/10 text-rose-600" },
    purple: { bg: "from-purple-500 to-purple-600", badge: "bg-purple-50 border-purple-200 text-purple-700", iconBg: "bg-purple-500/10 text-purple-600" },
    indigo: { bg: "from-indigo-500 to-indigo-600", badge: "bg-indigo-50 border-indigo-200 text-indigo-700", iconBg: "bg-indigo-500/10 text-indigo-600" },
  }

  const colors = gradientColors[iconGradient]

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card
        className={cn(
          "group h-full rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 hover:border-slate-300",
          className
        )}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <div className="flex-1">
            <CardTitle className="text-sm font-semibold text-slate-700">{title}</CardTitle>
            {description && (
              <p className="text-xs text-slate-500 mt-0.5">{description}</p>
            )}
          </div>
          {Icon && (
            <div className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl border",
              colors.iconBg
            )}>
              <Icon className="h-5 w-5" />
            </div>
          )}
        </CardHeader>
        <CardContent className="pt-0">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-slate-900"
          >
            {value}
          </motion.div>
          {trend && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className={cn(
                "mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border",
                trend.isPositive ? colors.badge : trend.isPositive === false ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-slate-50 border-slate-200 text-slate-600"
              )}
            >
              {trend.isPositive ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : trend.isPositive === false ? (
                <ArrowDownRight className="h-3.5 w-3.5" />
              ) : null}
              {trend.isPositive ? "+" : trend.isPositive === false ? "" : ""}
              {trend.value}% from last month
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
