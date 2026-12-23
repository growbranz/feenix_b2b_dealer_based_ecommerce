"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { AdminBreadcrumb } from "./admin-breadcrumb"
import { AdminUserMenu } from "./admin-user-menu"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import { GlobalSearch } from "@/components/website/global-search"
import type { Profile } from "@/types"
import { Menu } from "lucide-react"

interface AdminNavbarProps {
  profile: Profile | null
  onMenuClick: () => void
  className?: string
}

export function AdminNavbar({
  profile,
  onMenuClick,
  className,
}: AdminNavbarProps) {
  return (
    <header
      className={cn(
        "flex h-16 w-full items-center justify-between gap-4 border-b border-slate-200 bg-white/70 px-4 backdrop-blur-xl md:px-6",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <AdminBreadcrumb />
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="hidden w-full max-w-xs sm:block">
          <GlobalSearch />
        </div>

        {profile?.id && <NotificationDropdown userId={profile.id} />}

        <AdminUserMenu profile={profile} />
      </div>
    </header>
  )
}
