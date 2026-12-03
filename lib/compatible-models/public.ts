import { createServerClient } from "@/lib/supabase/server"
import type { CompatibleModel } from "@/types"

/**
 * Get active compatible models for public website
 */
export async function getActiveCompatibleModels(): Promise<CompatibleModel[]> {
  try {
    const supabase = await createServerClient()

    const { data, error } = await supabase
      .from("compatible_models")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true })

    if (error) {
      console.error("Error fetching compatible models:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getActiveCompatibleModels:", error)
    return []
  }
}
