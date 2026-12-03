"use client"

import { Button } from "@/components/ui/button"
import { MessageSquare, Heart, Share2 } from "lucide-react"
import { useState } from "react"
import { createWhatsAppEnquiry } from "@/lib/enquiries/whatsapp-enquiry"

interface ProductActionsProps {
  product: any
  isOutOfStock: boolean
  isApproved: boolean
}

export function ProductActions({ product, isOutOfStock, isApproved }: ProductActionsProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleWhatsAppEnquiry = async () => {
    setIsSubmitting(true)
    try {
      // Create enquiry record in database for dealer tracking
      await createWhatsAppEnquiry({
        productId: product.id,
        productTitle: product.title || "Product",
        productSku: product.sku || "SKU",
        productPrice: product.price || 0,
      })

      // Open WhatsApp with personalized message
      const message = encodeURIComponent(
        `Hi, I'm interested in ${product.title || "this product"} (${product.sku || "SKU"}) priced at ₹${product.price?.toLocaleString("en-IN") || 0}. Please provide more details.`
      )
      if (product.dealer?.phone) {
        window.open(`https://wa.me/${product.dealer.phone.replace(/\D/g, "")}?text=${message}`, "_blank")
      }
    } catch (error) {
      console.error("Error creating WhatsApp enquiry:", error)
      // Still open WhatsApp even if DB tracking fails
      const message = encodeURIComponent(
        `Hi, I'm interested in ${product.title || "this product"} (${product.sku || "SKU"}) priced at ₹${product.price?.toLocaleString("en-IN") || 0}. Please provide more details.`
      )
      if (product.dealer?.phone) {
        window.open(`https://wa.me/${product.dealer.phone.replace(/\D/g, "")}?text=${message}`, "_blank")
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex gap-3">
      {product.dealer?.phone && (
        <Button
          size="lg"
          className="flex-1 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white shadow-lg shadow-green-500/25 transition-all"
          onClick={handleWhatsAppEnquiry}
          disabled={isOutOfStock || isSubmitting}
        >
          {isSubmitting ? (
            "Opening WhatsApp..."
          ) : (
            <>
              <MessageSquare className="h-4 w-4 mr-2" />
              WhatsApp Enquiry
            </>
          )}
        </Button>
      )}
      <Button size="lg" variant="outline" className="rounded-full border-slate-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all">
        <Heart className="h-4 w-4 text-slate-600" />
      </Button>
      <Button size="lg" variant="outline" className="rounded-full border-slate-200 hover:border-blue-200 hover:bg-blue-50/50 transition-all">
        <Share2 className="h-4 w-4 text-slate-600" />
      </Button>
    </div>
  )
}
