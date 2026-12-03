"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Search, ChevronDown, Filter } from "lucide-react"

interface DealerFiltersProps {
  search: string
  status: string
  state: string
  businessType: string
  statusOptions: { value: string; label: string }[]
  stateOptions: { value: string; label: string }[]
  businessTypeOptions: { value: string; label: string }[]
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
  onStateChange: (value: string) => void
  onBusinessTypeChange: (value: string) => void
  className?: string
}

function FilterSelect({
  value,
  onChange,
  options,
  icon,
}: {
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  icon?: React.ReactNode
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-10 sm:h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 sm:px-4 pr-10 text-sm font-medium text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 shadow-sm"
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  )
}

export function DealerFilters({
  search,
  status,
  state,
  businessType,
  statusOptions,
  stateOptions,
  businessTypeOptions,
  onSearchChange,
  onStatusChange,
  onStateChange,
  onBusinessTypeChange,
  className,
}: DealerFiltersProps) {
  return (
    <div className={cn(
      "flex flex-col gap-3 sm:gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-3 sm:p-5 shadow-sm",
      className
    )}>
      <div className="flex flex-col gap-2 sm:gap-3 md:flex-row md:items-center">
        <div className="relative flex-1 max-w-lg w-full">
          <Search className="absolute left-3 sm:left-4 top-1/2 h-4 w-4 sm:h-5 sm:w-5 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            placeholder="Search by business, owner, city..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-10 sm:h-11 rounded-xl border-slate-200 bg-white pl-10 sm:pl-11 text-sm font-medium placeholder:text-slate-400 shadow-sm transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:gap-3 sm:grid-cols-3">
        <FilterSelect
          value={status}
          onChange={onStatusChange}
          options={statusOptions}
        />
        <FilterSelect
          value={state}
          onChange={onStateChange}
          options={stateOptions}
        />
        <FilterSelect
          value={businessType}
          onChange={onBusinessTypeChange}
          options={businessTypeOptions}
        />
      </div>
    </div>
  )
}
