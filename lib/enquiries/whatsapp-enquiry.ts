"use server"

import { revalidatePath } from "next/cache"
import { createServerClient, createServiceRoleClient } from "@/lib/supabase/server"
import { getCurrentUserProfile } from "@/lib/auth/auth.helpers"

export interface CreateWhatsAppEnquiryInput {
  productId: string
  productTitle: string
  productSku: string
  productPrice: number
  guestName?: string
  guestPhone?: string
}

export interface CreateWhatsAppEnquiryResult {
  success: boolean
  error?: string
  enquiryId?: string
}

/**
 * Create an enquiry record when a customer clicks the WhatsApp button
 * This allows dealers to track WhatsApp enquiries in their panel
 */
export async function createWhatsAppEnquiry(input: CreateWhatsAppEnquiryInput): Promise<CreateWhatsAppEnquiryResult> {
  try {
    // Get product details first
    const supabase = await createServerClient()
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id, dealer_id, title, status")
      .eq("id", input.productId)
      .single()

    if (productError || !product) {
      return { success: false, error: "Product not found" }
    }

    // Get current authenticated user
    const userProfile = await getCurrentUserProfile()
    const isGuest = !userProfile?.profile?.id
    const buyerId = userProfile?.profile?.id || null

    // If logged in, prevent self-enquiry
    if (!isGuest && (product as any).dealer_id === buyerId) {
      return { success: true } // Don't track self-enquiries, but still allow WhatsApp
    }

    // Check if product is active
    if ((product as any).status !== "APPROVED" && (product as any).status !== "PENDING_APPROVAL") {
      return { success: false, error: "This product is not available" }
    }

    // For logged-in users, check for existing WhatsApp enquiry (last 24 hours)
    if (!isGuest && buyerId) {
      const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      const { data: existingEnquiry } = await supabase
        .from("enquiries")
        .select("id, status")
        .eq("buyer_id", buyerId)
        .eq("product_id", input.productId)
        .eq("source", "whatsapp")
        .gte("created_at", oneDayAgo)
        .maybeSingle()

      if (existingEnquiry) {
        console.log("WhatsApp enquiry already exists, skipping")
        return { success: true, enquiryId: (existingEnquiry as any).id }
      }
    }

    // Build remarks
    let remarks = `WhatsApp enquiry for ${input.productTitle} (SKU: ${input.productSku}) - Price: ₹${input.productPrice}`

    // Insert the enquiry with source="whatsapp"
    // For guests, buyer_id will be null and guest_name/guest_phone will be set
    // Use service role client to bypass RLS for guest inserts
    const serviceRoleClient = createServiceRoleClient()

    const { data: enquiry, error: insertError } = await serviceRoleClient
      .from("enquiries")
      .insert({
        buyer_id: buyerId, // null for guests
        seller_id: (product as any).dealer_id,
        product_id: input.productId,
        quantity: 1, // Default quantity for WhatsApp enquiries
        remarks,
        status: "PENDING",
        priority: "HIGH", // WhatsApp enquiries are high priority
        source: "whatsapp", // Mark as WhatsApp enquiry
        guest_name: isGuest ? input.guestName : null,
        guest_phone: isGuest ? input.guestPhone : null,
      } as any)
      .select("id")
      .single() as any

    if (insertError) {
      console.error("Error creating WhatsApp enquiry:", insertError)
      // Still return success so WhatsApp can open even if DB insert fails
      return { success: true }
    }

    console.log("WhatsApp enquiry created successfully:", enquiry?.id, isGuest ? "(guest)" : "(logged in)")
    revalidatePath("/dealer/my-enquiries")
    revalidatePath("/dealer/enquiries")

    return {
      success: true,
      enquiryId: enquiry?.id
    }

  } catch (error) {
    console.error("Unexpected error in createWhatsAppEnquiry:", error)
    // Still return success so WhatsApp can open even if there's an error
    return { success: true }
  }
}
