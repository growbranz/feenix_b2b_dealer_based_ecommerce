import { NextRequest, NextResponse } from "next/server"
import { toggleCompatibleModelStatus } from "@/lib/admin/compatible-models-service"

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  try {
    const result = await toggleCompatibleModelStatus(id, body.is_active)
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
