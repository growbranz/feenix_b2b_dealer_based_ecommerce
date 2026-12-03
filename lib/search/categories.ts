"use server"

import { createServerClient } from "@/lib/supabase/server"

export async function getSearchCategories() {
  const supabase = await createServerClient()
  
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug")
    .eq("status", "APPROVED")
    .order("name")

  return categories || []
}
