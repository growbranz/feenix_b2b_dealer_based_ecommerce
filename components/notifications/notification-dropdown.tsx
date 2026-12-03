"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  getNotifications,
  markAsRead,
  markAllRead,
  getUnreadCount,
} from "@/lib/notifications/actions"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Bell, ExternalLink } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

interface NotificationDropdownProps {
  userId: string
}

export function NotificationDropdown({ userId }: NotificationDropdownProps) {
  const [open, setOpen] = React.useState(false)
  const [notifications, setNotifications] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(false)
  const [unreadCount, setUnreadCount] = React.useState(0)
  const supabase = createClient()
  const refreshCountRef = React.useRef<(() => Promise<void>) | null>(null)

  const refreshCount = React.useCallback(async () => {
    try {
      const count = await getUnreadCount(userId)
      setUnreadCount(count)
    } catch (e) {
      console.warn("Failed to fetch unread count", e)
    }
  }, [userId])

  refreshCountRef.current = refreshCount

  async function loadNotifications() {
    setLoading(true)
    try {
      const result = await getNotifications({
        limit: 5,
        isRead: false,
        archived: false,
      })
      setNotifications(result.data)
    } catch (error) {
      console.error("Failed to load notifications:", error)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    refreshCount()
  }, [refreshCount])

  React.useEffect(() => {
    if (open) {
      loadNotifications()
    }
  }, [open])

  React.useEffect(() => {
    const channel = supabase
      .channel(`notifications-dropdown:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userId}`,
        },
        (payload: any) => {
          refreshCountRef.current?.()
          if (payload.eventType === "INSERT") {
            if (!payload.new.is_read && !payload.new.archived_at) {
              setNotifications((prev) => {
                if (prev.some((x) => x.id === payload.new.id)) return prev
                return [payload.new, ...prev].slice(0, 5)
              })
            }
          } else if (payload.eventType === "UPDATE") {
            setNotifications((prev) => prev.map((x) => (x.id === payload.new.id ? { ...x, ...payload.new } : x)))
          } else if (payload.eventType === "DELETE") {
            setNotifications((prev) => prev.filter((x) => x.id !== payload.old.id))
          }
        }
      )
      .subscribe((status) => {
        if (status === 'CLOSED' || status === 'TIMED_OUT') {
          console.error('Subscription error for notifications dropdown:', status)
        }
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId])

  async function handleMarkRead(id: string) {
    await markAsRead(id)
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    refreshCountRef.current?.()
  }

  async function handleMarkAllRead() {
    await markAllRead()
    setNotifications([])
    refreshCountRef.current?.()
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-80 p-0"
        sideOffset={8}
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-slate-500" />
            <span className="font-semibold text-sm">Notifications</span>
            {unreadCount > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={handleMarkAllRead}
            >
              Mark all read
            </Button>
          )}
        </div>

        <ScrollArea className="h-80">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-sm text-slate-500">Loading...</div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
              <Bell className="h-8 w-8 text-slate-300 mb-2" />
              <p className="text-sm text-slate-500">No unread notifications</p>
            </div>
          ) : (
            <div className="p-2 space-y-1">
              {notifications.map((notification) => (
                <div key={notification.id} className="relative">
                  <div
                    className="p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                    onClick={() => {
                      handleMarkRead(notification.id)
                      if (notification.link) {
                        window.location.href = notification.link
                      }
                    }}
                  >
                    <div className="flex gap-3">
                      <div className="mt-0.5 shrink-0">
                        <div className="h-2 w-2 rounded-full bg-orange-500" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-slate-900 line-clamp-1">
                          {notification.title}
                        </p>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1.5">
                          {new Date(notification.created_at).toLocaleString("en-IN", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link
            href="/admin/notifications"
            className="flex items-center justify-center gap-2 py-2 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
            onClick={() => setOpen(false)}
          >
            View all notifications
            <ExternalLink className="h-3 w-3" />
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
