"use server"

import { revalidatePath } from "next/cache"
import { createServerClient } from "@/lib/supabase/server"
import { getCurrentUserProfile } from "@/lib/auth/auth.helpers"

export interface CreateWhatsAppEnquiryInput {
  productId: string
  productTitle: string
  productSku: string
  productPrice: number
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
    // Get current authenticated user
    const userProfile = await getCurrentUserProfile()
    if (!userProfile?.profile?.id) {
      // Even if not logged in, we can still track the enquiry with null buyer_id
      // But for now, let's just return success (enquiry still happens on WhatsApp)
      return { success: true }
    }

    const buyerId = userProfile.profile.id

    // Get product details to determine seller_id
    const supabase = await createServerClient()
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id, dealer_id, title, status")
      .eq("id", input.productId)
      .single()

    if (productError || !product) {
      return { success: false, error: "Product not found" }
    }

    // Prevent self-enquiry
    if ((product as any).dealer_id === buyerId) {
      return { success: true } // Don't track self-enquiries, but still allow WhatsApp
    }

    // Check if product is active
    if ((product as any).status !== "APPROVED" && (product as any).status !== "PENDING_APPROVAL") {
      return { success: false, error: "This product is not available" }
    }

    // Check for existing WhatsApp enquiry from this buyer for this product (last 24 hours)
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
      // Don't create duplicate WhatsApp enquiries within 24 hours
      return { success: true, enquiryId: (existingEnquiry as any).id }
    }

    // Insert the enquiry with source="whatsapp"
    const { data: enquiry, error: insertError } = await supabase
      .from("enquiries")
      .insert({
        buyer_id: buyerId,
        seller_id: (product as any).dealer_id,
        product_id: input.productId,
        quantity: 1, // Default quantity for WhatsApp enquiries
        remarks: `WhatsApp enquiry for ${input.productTitle} (SKU: ${input.productSku}) - Price: ₹${input.productPrice}`,
        status: "PENDING",
        priority: "HIGH", // WhatsApp enquiries are high priority
        source: "whatsapp", // Mark as WhatsApp enquiry
      } as any)
      .select("id")
      .single()

    if (insertError) {
      console.error("Error creating WhatsApp enquiry:", insertError)
      // Still return success so WhatsApp can open even if DB insert fails
      return { success: true }
    }

    revalidatePath("/dealer/my-enquiries")

    return {
      success: true,
      enquiryId: (enquiry as any)?.id
    }

  } catch (error) {
    console.error("Unexpected error in createWhatsAppEnquiry:", error)
    // Still return success so WhatsApp can open even if there's an error
    return { success: true }
  }
}
