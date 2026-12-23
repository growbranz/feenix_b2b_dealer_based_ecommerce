"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MessageSquare, Heart, Share2 } from "lucide-react"
import { useState, useEffect } from "react"
import { createWhatsAppEnquiry } from "@/lib/enquiries/whatsapp-enquiry"
import { createClient } from "@/lib/supabase/client"

interface ProductActionsProps {
  product: any
  isOutOfStock: boolean
  isApproved: boolean
}

export function ProductActions({ product, isOutOfStock, isApproved }: ProductActionsProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showGuestDialog, setShowGuestDialog] = useState(false)
  const [guestName, setGuestName] = useState("")
  const [guestPhone, setGuestPhone] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check if user is logged in when component mounts
  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      setIsLoggedIn(!!session)
    }
    checkAuth()
  }, [])

  const handleWhatsAppEnquiry = async () => {
    // Check auth status again
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()
    const loggedIn = !!session

    if (!loggedIn) {
      // Show guest dialog for non-logged-in users
      setShowGuestDialog(true)
      return
    }

    // Logged in user - proceed directly
    await submitWhatsAppEnquiry({})
  }

  const submitWhatsAppEnquiry = async (guestInfo: { name?: string; phone?: string }) => {
    setIsSubmitting(true)
    try {
      // Create enquiry record in database for dealer tracking via API
      const response = await fetch(`/api/products/${product.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          productTitle: product.title || "Product",
          productSku: product.sku || "SKU",
          productPrice: product.price || 0,
          guestName: guestInfo.name,
          guestPhone: guestInfo.phone,
        }),
      })

      const result = await response.json()
      console.log('WhatsApp enquiry result:', result)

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
      setShowGuestDialog(false)
    }
  }

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (guestName.trim() && guestPhone.trim().length >= 10) {
      submitWhatsAppEnquiry({ name: guestName, phone: guestPhone })
    }
  }

  return (
    <>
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

      {/* Guest Enquiry Dialog */}
      <Dialog open={showGuestDialog} onOpenChange={setShowGuestDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Your Contact Details</DialogTitle>
            <DialogDescription>
              Please provide your name and phone number so the seller can contact you about this enquiry.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleGuestSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="guestName">Your Name *</Label>
                <Input
                  id="guestName"
                  placeholder="Enter your name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="guestPhone">Phone Number *</Label>
                <Input
                  id="guestPhone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  required
                  minLength={10}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowGuestDialog(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !guestName.trim() || guestPhone.length < 10}
                className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600"
              >
                {isSubmitting ? "Opening WhatsApp..." : "Continue to WhatsApp"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
