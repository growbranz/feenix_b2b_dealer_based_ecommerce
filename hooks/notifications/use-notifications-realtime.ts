"use client"

import * as React from "react"
import { createClient } from "@/lib/supabase/client"
import { getUnreadCount } from "@/lib/notifications/actions"

const supabase = createClient()

interface UseNotificationsRealtimeOptions {
  onInsert?: (notification: any) => void
  onUpdate?: (notification: any) => void
  onDelete?: (notification: any) => void
}

export function useNotificationsRealtime(userId: string | null | undefined, options: UseNotificationsRealtimeOptions = {}, channelPrefix: string = "notifications") {
  const [unreadCount, setUnreadCount] = React.useState(0)
  const optionsRef = React.useRef(options)
  const refreshCountRef = React.useRef<(() => Promise<void>) | null>(null)
  const channelId = React.useRef(`${channelPrefix}:${userId}:${Math.random().toString(36).slice(2, 9)}`)

  // Update the ref when options change
  React.useEffect(() => {
    optionsRef.current = options
  }, [options])

  const refreshCount = React.useCallback(async () => {
    if (!userId) return
    try {
      const count = await getUnreadCount(userId)
      setUnreadCount(count)
    } catch (e) {
      console.warn("Failed to fetch unread count", e)
    }
  }, [userId])

  refreshCountRef.current = refreshCount

  React.useEffect(() => {
    if (!userId) return
    refreshCount()

    const channel = supabase
      .channel(channelId.current)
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
          if (payload.eventType === "INSERT") optionsRef.current.onInsert?.(payload.new)
          if (payload.eventType === "UPDATE") optionsRef.current.onUpdate?.(payload.new)
          if (payload.eventType === "DELETE") optionsRef.current.onDelete?.(payload.old)
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [userId])

  return { unreadCount, refreshCount }
}
