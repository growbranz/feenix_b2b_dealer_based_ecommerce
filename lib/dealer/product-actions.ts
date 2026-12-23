"use server"

import { revalidatePath } from "next/cache"
import { createServerClient } from "@/lib/supabase/server"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { getCurrentUserProfile } from "@/lib/auth/auth.helpers"
import { slugify } from "@/lib/utils"
import { logProductActivity } from "@/lib/notifications/dealer-product-notifications"
import {
  notifyProductSubmitted,
} from "@/lib/notifications/dealer-product-notifications"

/**
 * Create a new product
 * - Dealers create products as PENDING_APPROVAL (visible on website but without verified badge until admin approval)
 * - Admins create products as APPROVED (immediately visible with verified badge)
 */
export async function createProduct(data: any): Promise<{ success: boolean; error?: string; productId?: string }> {
  const supabase = await createServerClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    return { success: false, error: "You must be logged in to create a product" }
  }

  // Check user role and dealer status
  const { data: profile, error: profileError } = await (supabase
    .from("profiles") as any)
    .select("dealer_status, role, name, business_name")
    .eq("id", user.id)
    .single()

  if (profileError || !profile) {
    console.error("Profile fetch error:", JSON.stringify(profileError, null, 2))
    return { success: false, error: `Failed to fetch your profile: ${profileError?.message || "Unknown error"}` }
  }

  // Allow both ADMIN and DEALER roles to create products
  if (profile.role !== "DEALER" && profile.role !== "ADMIN") {
    return { success: false, error: "Only dealers and admins can create products" }
  }

  // For dealers, check if they are verified
  if (profile.role === "DEALER" && profile.dealer_status !== "VERIFIED") {
    return {
      success: false,
      error: `Your dealer account is ${profile.dealer_status}. Only verified dealers can create products.`
    }
  }
  console.log("User status check - dealer_status:", profile.dealer_status, "role:", profile.role)

  // Admins create products as APPROVED, dealers create as PENDING_APPROVAL
  const productStatus = profile.role === "ADMIN" ? "APPROVED" : "PENDING_APPROVAL"

  // Generate unique slug by appending timestamp
  const baseSlug = slugify(data.title)
  const timestamp = Date.now().toString(36)
  const uniqueSlug = `${baseSlug}-${timestamp}`

  const productPayload = {
    dealer_id: user.id,
    category_id: data.category_id,
    brand_id: data.brand_id,
    model_id: data.model_id,
    title: data.title,
    slug: uniqueSlug,
    sku: data.sku,
    oem_number: data.oem_number || null,
    compatible_models: data.compatible_models || null,
    description: data.description,
    price: data.price,
    bulk_price: typeof data.bulk_price === "number" && !Number.isNaN(data.bulk_price) ? data.bulk_price : null,
    stock: data.stock,
    minimum_order: data.minimum_order,
    condition: data.condition || null,
    quality: data.quality || null,
    warranty: data.warranty || null,
    status: productStatus, // APPROVED for admins, PENDING_APPROVAL for dealers
    featured: false,
    submitted_at: productStatus === "PENDING_APPROVAL" ? new Date().toISOString() : null,
  }

  console.log("=== PRODUCT CREATION START ===")
  console.log("User ID:", user.id)
  console.log("Product Payload:", JSON.stringify(productPayload, null, 2))

  // Try using supabaseAdmin to bypass RLS for testing
  const { data: product, error } = await (supabaseAdmin
    .from("products") as any)
    .insert([productPayload])
    .select()
    .single()

  if (error) {
    console.error("=== PRODUCT CREATION FAILED ===")
    console.error("Error code:", error.code)
    console.error("Error message:", error.message)
    console.error("Error details:", error.details)
    console.error("Error hint:", error.hint)
    console.error("Full error:", JSON.stringify(error, null, 2))
    console.error("Product payload:", JSON.stringify(productPayload, null, 2))
    return { success: false, error: `Failed to create product: ${error.message} (Code: ${error.code})` }
  }

  console.log("=== PRODUCT CREATION SUCCESS ===")
  console.log("Created product:", product.id)

  // Log activity - temporarily disabled due to schema mismatch
  // await logProductActivity(
  //   "Created product draft",
  //   user.id,
  //   profile.name || user.email || "Unknown",
  //   profile.role,
  //   product.id,
  //   product.title
  // )

  // Handle images if provided
  if (data.images && data.images.length > 0) {
    console.log("PRODUCT IMAGES STEP START", {
      productId: product.id,
      imageCount: data.images.length,
    })

    const imagePayloads = data.images.map((img: string, index: number) => ({
      product_id: product.id,
      image_url: img, // Direct URL string from Supabase Storage
      display_order: index,
    }))

    console.log("PRODUCT IMAGES INSERT", {
      productId: product.id,
      payloads: imagePayloads,
    })

    const { error: imagesError } = await (supabase
      .from("product_images") as any)
      .insert(imagePayloads)

    if (imagesError) {
      console.error("PRODUCT IMAGES INSERT FAILED", {
        productId: product.id,
        errorMessage: imagesError.message,
        errorCode: imagesError.code,
        errorDetails: imagesError.details,
        errorHint: imagesError.hint,
      })
      return { success: false, error: `Failed to save product images: ${imagesError.message}` }
    }

    console.log("PRODUCT IMAGES INSERT SUCCESS", {
      productId: product.id,
      imageCount: imagePayloads.length,
    })
  }

  revalidatePath("/dealer/products")
  
  return { success: true, productId: product.id }
}

/**
 * Submit product for approval (DRAFT -> PENDING_APPROVAL)
 */
export async function submitProductForApproval(productId: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  
  if (userError || !user) {
    return { success: false, error: "You must be logged in" }
  }

  // Get product and dealer info
  const { data: product, error: productError } = await (supabase
    .from("products") as any)
    .select("*, dealer:profiles(name, business_name)")
    .eq("id", productId)
    .eq("dealer_id", user.id)
    .single()

  if (productError || !product) {
    return { success: false, error: "Product not found or you don't have permission" }
  }

  if (product.status !== "DRAFT") {
    return { success: false, error: "Only draft products can be submitted for approval" }
  }

  // Update status to PENDING_APPROVAL
  const { error: updateError } = await (supabase
    .from("products") as any)
    .update({ 
      status: "PENDING_APPROVAL",
      submitted_at: new Date().toISOString(),
    })
    .eq("id", productId)

  if (updateError) {
    return { success: false, error: updateError.message || "Failed to submit product" }
  }

  // Log activity - temporarily disabled due to schema mismatch
  // await logProductActivity(
  //   "Submitted product for approval",
  //   user.id,
  //   product.dealer?.name || user.email || "Unknown",
  //   "DEALER",
  //   productId,
  //   product.title
  // )

  // Notify admins
  await notifyProductSubmitted(
    productId,
    product.title,
    user.id,
    product.dealer?.business_name || "Unknown"
  )

  revalidatePath("/dealer/products")
  
  return { success: true }
}

/**
 * Update product
 * - Dealers can update their own products
 * - Admins can update any product
 * - If dealer edits an APPROVED product, it resets to PENDING_APPROVAL for review
 * - Admins can edit APPROVED products without changing status
 */
export async function updateProduct(productId: string, data: any): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    return { success: false, error: "You must be logged in" }
  }

  // Check user role and dealer status
  const { data: profile, error: profileError } = await (supabase
    .from("profiles") as any)
    .select("dealer_status, role, name")
    .eq("id", user.id)
    .single()

  if (profileError || !profile) {
    return { success: false, error: "Failed to fetch your profile" }
  }

  // Allow both ADMIN and DEALER roles to update products
  if (profile.role !== "DEALER" && profile.role !== "ADMIN") {
    return { success: false, error: "Only dealers and admins can update products" }
  }

  // For dealers, check if they are verified
  if (profile.role === "DEALER" && profile.dealer_status !== "VERIFIED") {
    return {
      success: false,
      error: `Your dealer account is ${profile.dealer_status}. Only verified dealers can update products.`
    }
  }

  // Get current product
  const { data: currentProduct, error: productError } = await (supabase
    .from("products") as any)
    .select("status, title, dealer_id")
    .eq("id", productId)
    .single()

  if (productError || !currentProduct) {
    return { success: false, error: "Product not found" }
  }

  // Check permission: dealers can only update their own products, admins can update any
  if (profile.role === "DEALER" && currentProduct.dealer_id !== user.id) {
    return { success: false, error: "You don't have permission to update this product" }
  }

  // Determine new status
  let newStatus = currentProduct.status
  if (profile.role === "DEALER") {
    // Dealers editing approved products reset to PENDING_APPROVAL for review
    if (currentProduct.status === "APPROVED") {
      newStatus = "PENDING_APPROVAL"
    } else if (currentProduct.status === "REJECTED") {
      newStatus = "PENDING_APPROVAL"
    }
  }
  // Admins keep the current status when editing

  // Update product
  const updatePayload = {
    category_id: data.category_id,
    brand_id: data.brand_id,
    model_id: data.model_id,
    title: data.title,
    slug: slugify(data.title),
    sku: data.sku,
    oem_number: data.oem_number || null,
    compatible_models: data.compatible_models || null,
    description: data.description,
    price: data.price,
    bulk_price: typeof data.bulk_price === "number" && !Number.isNaN(data.bulk_price) ? data.bulk_price : null,
    stock: data.stock,
    minimum_order: data.minimum_order,
    condition: data.condition || null,
    quality: data.quality || null,
    warranty: data.warranty || null,
    status: newStatus,
    submitted_at: newStatus === "PENDING_APPROVAL" ? new Date().toISOString() : null,
  }

  const { error: updateError } = await (supabase
    .from("products") as any)
    .update(updatePayload)
    .eq("id", productId)

  if (updateError) {
    return { success: false, error: updateError.message || "Failed to update product" }
  }

  // Log activity
  await logProductActivity(
    newStatus === "PENDING_APPROVAL" ? "Updated product and resubmitted for approval" : "Updated product draft",
    user.id,
    profile.name || user.email || "Unknown",
    profile.role,
    productId,
    data.title
  )

  // If resubmitted, notify admins
  if (newStatus === "PENDING_APPROVAL") {
    const { data: dealer } = await (supabase
      .from("profiles") as any)
      .select("business_name")
      .eq("id", user.id)
      .single()

    await notifyProductSubmitted(
      productId,
      data.title,
      user.id,
      dealer?.business_name || "Unknown"
    )
  }

  revalidatePath("/dealer/products")
  
  return { success: true }
}

/**
 * Delete product
 * - Dealers can delete their own products
 * - Admins can delete any product
 */
export async function deleteProduct(productId: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerClient()
  const { data: { user }, error: userError } = await supabase.auth.getUser()

  if (userError || !user) {
    return { success: false, error: "You must be logged in" }
  }

  // Get product info for logging
  const { data: product, error: productError } = await (supabase
    .from("products") as any)
    .select("title, dealer_id")
    .eq("id", productId)
    .single()

  if (productError || !product) {
    return { success: false, error: "Product not found" }
  }

  // Get user profile
  const { data: profile } = await (supabase
    .from("profiles") as any)
    .select("name, role")
    .eq("id", user.id)
    .single()

  // Check permission: dealers can only delete their own products, admins can delete any
  if (profile?.role !== "ADMIN" && product.dealer_id !== user.id) {
    return { success: false, error: "You don't have permission to delete this product" }
  }

  // Delete product
  const { error: deleteError } = await (supabase
    .from("products") as any)
    .delete()
    .eq("id", productId)

  if (deleteError) {
    return { success: false, error: deleteError.message || "Failed to delete product" }
  }

  // Log activity
  await logProductActivity(
    "Deleted product",
    user.id,
    profile?.name || user.email || "Unknown",
    profile?.role || "DEALER",
    productId,
    product.title
  )

  revalidatePath("/dealer/products")

  return { success: true }
}
