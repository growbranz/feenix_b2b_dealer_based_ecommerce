import { createWhatsAppEnquiry } from "@/lib/enquiries/whatsapp-enquiry"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log('API: Received WhatsApp enquiry request:', body)
    const result = await createWhatsAppEnquiry(body)
    console.log('API: WhatsApp enquiry result:', result)
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error in WhatsApp enquiry route:", error)
    return NextResponse.json({ success: false, error: "Failed to create enquiry" }, { status: 500 })
  }
}
