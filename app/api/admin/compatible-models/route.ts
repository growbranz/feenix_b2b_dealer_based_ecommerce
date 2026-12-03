import { NextRequest, NextResponse } from "next/server"
import { getCompatibleModels, createCompatibleModel } from "@/lib/admin/compatible-models-service"

export async function GET() {
  try {
    const models = await getCompatibleModels()
    return NextResponse.json({ success: true, models })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = await createCompatibleModel(body)
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
