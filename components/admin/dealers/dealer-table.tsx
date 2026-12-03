"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { AdminDealer } from "./data"
import { businessTypeColors } from "./data"
import { DealerStatusBadge } from "./status-badge"
import { MoreHorizontal, ArrowUpDown, ArrowUp, ArrowDown, Building2, Mail, MapPin, User, LayoutGrid, List, Eye, Edit, Check, X, Ban, RefreshCw, Trash2 } from "lucide-react"

export type SortKey = "business_name" | "owner_name" | "business_type" | "city" | "state" | "status"
export type DealerAction = "view" | "edit" | "approve" | "reject" | "suspend" | "activate" | "delete"
export type ViewMode = "grid" | "list"

interface DealerTableProps {
  dealers: AdminDealer[]
  sortKey: SortKey
  sortDirection: "asc" | "desc"
  onSort: (key: SortKey) => void
  onAction: (action: DealerAction, dealer: AdminDealer) => void
}

const columns: { key: SortKey; label: string; className?: string }[] = [
  { key: "business_name", label: "Business" },
  { key: "owner_name", label: "Owner" },
  { key: "business_type", label: "Type" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "status", label: "Status" },
]

function SortIcon({ active, direction }: { active: boolean; direction: "asc" | "desc" }) {
  if (!active) return <ArrowUpDown className="ml-2 h-3.5 w-3.5 text-slate-400" />
  return direction === "asc" ? (
    <ArrowUp className="ml-2 h-3.5 w-3.5 text-blue-600" />
  ) : (
    <ArrowDown className="ml-2 h-3.5 w-3.5 text-blue-600" />
  )
}

function ActionDropdown({ dealer, onAction }: { dealer: AdminDealer; onAction: (action: DealerAction, dealer: AdminDealer) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 rounded-xl border-slate-200 shadow-lg">
        <DropdownMenuItem
          onSelect={() => onAction("view", dealer)}
          className="cursor-pointer group"
        >
          <Eye className="h-4 w-4 mr-2 text-slate-400 group-hover:text-blue-600 transition-colors" />
          <span className="group-hover:text-slate-900">View Details</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => onAction("edit", dealer)}
          className="cursor-pointer group"
        >
          <Edit className="h-4 w-4 mr-2 text-slate-400 group-hover:text-blue-600 transition-colors" />
          <span className="group-hover:text-slate-900">Edit Profile</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1" />
        {dealer.status === "PENDING" && (
          <>
            <DropdownMenuItem
              onSelect={() => onAction("approve", dealer)}
              className="cursor-pointer group"
            >
              <Check className="h-4 w-4 mr-2 text-emerald-500" />
              <span className="group-hover:text-slate-900">Approve Dealer</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => onAction("reject", dealer)}
              className="cursor-pointer group"
            >
              <X className="h-4 w-4 mr-2 text-rose-500" />
              <span className="group-hover:text-slate-900">Reject Dealer</span>
            </DropdownMenuItem>
          </>
        )}
        {dealer.status === "VERIFIED" && (
          <DropdownMenuItem
            onSelect={() => onAction("suspend", dealer)}
            className="cursor-pointer group"
          >
            <Ban className="h-4 w-4 mr-2 text-amber-500" />
            <span className="group-hover:text-slate-900">Suspend Dealer</span>
          </DropdownMenuItem>
        )}
        {(dealer.status === "SUSPENDED" || dealer.status === "REJECTED") && (
          <DropdownMenuItem
            onSelect={() => onAction("activate", dealer)}
            className="cursor-pointer group"
          >
            <RefreshCw className="h-4 w-4 mr-2 text-emerald-500" />
            <span className="group-hover:text-slate-900">Activate Dealer</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator className="my-1" />
        <DropdownMenuItem
          onSelect={() => onAction("delete", dealer)}
          className="cursor-pointer group text-rose-600 focus:text-rose-600"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          <span>Delete Dealer</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DealerTable({
  dealers,
  sortKey,
  sortDirection,
  onSort,
  onAction,
}: DealerTableProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("list")

  if (dealers.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-white text-slate-500">
        <Building2 className="h-12 w-12 text-slate-300 mb-3" />
        <p className="text-sm font-medium">No dealers found</p>
        <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* View Toggle */}
      <div className="flex items-center justify-end gap-2">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("grid")}
            className={cn(
              "h-8 w-8 p-0 rounded-md transition-all",
              viewMode === "grid" ? "bg-white shadow-sm text-slate-900" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode("list")}
            className={cn(
              "h-8 w-8 p-0 rounded-md transition-all",
              viewMode === "list" ? "bg-white shadow-sm text-slate-900" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {dealers.map((dealer, index) => (
              <motion.div
                key={dealer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 hover:border-slate-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-slate-100/50 opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                          {dealer.business_name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                          <User className="h-3 w-3" />
                          <span className="truncate">{dealer.owner_name}</span>
                        </div>
                      </div>
                      <ActionDropdown dealer={dealer} onAction={onAction} />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-3.5 w-3.5 text-slate-400" />
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                            businessTypeColors[dealer.business_type]
                          )}
                        >
                          {dealer.business_type}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        <span>{dealer.city}, {dealer.state}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        <span className="truncate">{dealer.email}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <DealerStatusBadge status={dealer.status} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      <button
                        onClick={() => onSort(column.key)}
                        className="flex items-center outline-none transition-colors hover:text-blue-600"
                      >
                        {column.label}
                        <SortIcon active={sortKey === column.key} direction={sortDirection} />
                      </button>
                    </th>
                  ))}
                  <th className="px-4 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {dealers.map((dealer, index) => (
                  <motion.tr
                    key={dealer.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/60"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">
                      {dealer.business_name}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{dealer.owner_name}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                          businessTypeColors[dealer.business_type]
                        )}
                      >
                        {dealer.business_type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600">{dealer.city}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{dealer.state}</td>
                    <td className="px-4 py-3">
                      <DealerStatusBadge status={dealer.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <ActionDropdown dealer={dealer} onAction={onAction} />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
