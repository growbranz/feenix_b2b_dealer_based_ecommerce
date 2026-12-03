"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { adminQuickActions } from "./data"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function QuickActions() {
  return (
    <section className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {adminQuickActions.map((action, index) => {
        const Icon = action.icon
        return (
          <motion.div
            key={action.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.15 + index * 0.05,
              ease: [0.4, 0, 0.2, 1],
            }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
          >
            <Link href={action.href} className="group block h-full">
              <Card className="relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 shadow-sm transition-all hover:shadow-xl hover:border-slate-300">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 opacity-0 transition-opacity group-hover:opacity-100" />
                <CardContent className="relative flex flex-col justify-between p-4 sm:p-6">
                  <div className="mb-3 sm:mb-4 flex items-start justify-between">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={cn(
                        "flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border-2",
                        action.color
                      )}
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </motion.div>
                    <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400 transition-all group-hover:scale-110 group-hover:text-slate-600" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">
                      {action.title}
                    </h3>
                    <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {action.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        )
      })}
    </section>
  )
}
