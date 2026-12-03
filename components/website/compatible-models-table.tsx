"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Check, X, Sparkles } from "lucide-react"
import type { CompatibleModel } from "@/types"

interface CompatibleModelsTableProps {
  models: CompatibleModel[]
}

export function CompatibleModelsTable({ models }: CompatibleModelsTableProps) {
  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold shadow-lg"
          >
            <Sparkles className="h-4 w-4" />
            <span>Compatible Models</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold text-slate-900"
          >
            LCD Display Price List
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 max-w-2xl mx-auto"
          >
            Browse our comprehensive price list for QZ CROWN Original Quality LCD displays with superior brightness and original display color
          </motion.p>
        </div>

        {/* Animated Table */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gradient-to-r from-slate-50 to-slate-100">
                  <TableHead className="font-semibold text-slate-700">Model</TableHead>
                  <TableHead className="font-semibold text-slate-700">Universal Code</TableHead>
                  <TableHead className="font-semibold text-slate-700">High Brightness</TableHead>
                  <TableHead className="font-semibold text-slate-700">Glass Quality</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {models.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-12">
                      No compatible models available
                    </TableCell>
                  </TableRow>
                ) : (
                  models.map((model, index) => (
                    <motion.tr
                      key={model.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className="group hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
                    >
                      <TableCell className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                        {model.model_name}
                      </TableCell>
                      <TableCell>
                        <motion.code
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-lg text-sm font-mono"
                        >
                          {model.universal_version_code}
                        </motion.code>
                      </TableCell>
                      <TableCell>
                        {model.high_brightness ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                            <Check className="mr-1 h-3 w-3" />
                            Yes
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="hover:bg-slate-200 transition-colors">
                            <X className="mr-1 h-3 w-3" />
                            No
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1.5 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 rounded-lg text-sm font-medium"
                        >
                          {model.glass_quality}
                        </motion.span>
                      </TableCell>
                    </motion.tr>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
