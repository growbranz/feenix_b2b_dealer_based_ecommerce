"use server"

import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdmin } from "@/lib/auth/auth.helpers"
import { revalidatePath } from "next/cache"
import type { CompatibleModel } from "@/types"

const db = supabaseAdmin as any

export interface CompatibleModelData {
  model_name: string
  universal_version_code: string
  high_brightness: boolean
  glass_quality: string
  is_active?: boolean
  display_order?: number
}

/**
 * Get all compatible models for admin
 */
export async function getCompatibleModels(): Promise<CompatibleModel[]> {
  try {
    await requireAdmin()
    
    const { data, error } = await db
      .from("compatible_models")
      .select("*")
      .order("display_order", { ascending: true })

    if (error) {
      console.error("Error fetching compatible models:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getCompatibleModels:", error)
    return []
  }
}

/**
 * Get active compatible models for website
 */
export async function getActiveCompatibleModels(): Promise<CompatibleModel[]> {
  try {
    const { data, error } = await db
      .from("compatible_models")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true })

    if (error) {
      console.error("Error fetching active compatible models:", error)
      return []
    }

    return data || []
  } catch (error) {
    console.error("Error in getActiveCompatibleModels:", error)
    return []
  }
}

/**
 * Create a new compatible model
 */
export async function createCompatibleModel(data: CompatibleModelData): Promise<{ success: boolean; error?: string; model?: CompatibleModel }> {
  try {
    const { user, profile } = await requireAdmin()
    
    const { data: model, error } = await db
      .from("compatible_models")
      .insert({
        ...data,
        created_by: user.id,
        updated_by: user.id,
      })
      .select()
      .single()

    if (error) {
      console.error("Error creating compatible model:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/")
    revalidatePath("/admin/compatible-models")

    return { success: true, model }
  } catch (error) {
    console.error("Error in createCompatibleModel:", error)
    return { success: false, error: "Failed to create compatible model" }
  }
}

/**
 * Update an existing compatible model
 */
export async function updateCompatibleModel(id: string, data: Partial<CompatibleModelData>): Promise<{ success: boolean; error?: string }> {
  try {
    const { user } = await requireAdmin()
    
    const { error } = await db
      .from("compatible_models")
      .update({
        ...data,
        updated_by: user.id,
      })
      .eq("id", id)

    if (error) {
      console.error("Error updating compatible model:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/")
    revalidatePath("/admin/compatible-models")

    return { success: true }
  } catch (error) {
    console.error("Error in updateCompatibleModel:", error)
    return { success: false, error: "Failed to update compatible model" }
  }
}

/**
 * Delete a compatible model
 */
export async function deleteCompatibleModel(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    await requireAdmin()
    
    const { error } = await db
      .from("compatible_models")
      .delete()
      .eq("id", id)

    if (error) {
      console.error("Error deleting compatible model:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/")
    revalidatePath("/admin/compatible-models")

    return { success: true }
  } catch (error) {
    console.error("Error in deleteCompatibleModel:", error)
    return { success: false, error: "Failed to delete compatible model" }
  }
}

/**
 * Toggle active status of a compatible model
 */
export async function toggleCompatibleModelStatus(id: string, isActive: boolean): Promise<{ success: boolean; error?: string }> {
  try {
    const { user } = await requireAdmin()
    
    const { error } = await db
      .from("compatible_models")
      .update({
        is_active: isActive,
        updated_by: user.id,
      })
      .eq("id", id)

    if (error) {
      console.error("Error toggling compatible model status:", error)
      return { success: false, error: error.message }
    }

    revalidatePath("/")
    revalidatePath("/admin/compatible-models")

    return { success: true }
  } catch (error) {
    console.error("Error in toggleCompatibleModelStatus:", error)
    return { success: false, error: "Failed to toggle status" }
  }
}

/**
 * Bulk import compatible models from CSV/Excel data
 */
export async function bulkImportCompatibleModels(models: CompatibleModelData[]): Promise<{ success: boolean; error?: string; imported: number; failed: number }> {
  try {
    const { user } = await requireAdmin()

    let imported = 0
    let failed = 0

    for (const model of models) {
      try {
        const { error } = await db
          .from("compatible_models")
          .insert({
            ...model,
            created_by: user.id,
            updated_by: user.id,
          })

        if (error) {
          failed++
          console.error("Error importing model:", model.model_name, error)
        } else {
          imported++
        }
      } catch (e) {
        failed++
        console.error("Error importing model:", model.model_name, e)
      }
    }

    revalidatePath("/")
    revalidatePath("/admin/compatible-models")

    return { success: true, imported, failed }
  } catch (error: any) {
    console.error("Error in bulkImportCompatibleModels:", error)
    return { success: false, error: error.message || "Failed to bulk import", imported: 0, failed: 0 }
  }
}
