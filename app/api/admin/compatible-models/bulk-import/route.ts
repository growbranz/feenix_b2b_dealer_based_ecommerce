import { NextRequest, NextResponse } from "next/server"
import { bulkImportCompatibleModels } from "@/lib/admin/compatible-models-service"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = await bulkImportCompatibleModels(body.models)
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
