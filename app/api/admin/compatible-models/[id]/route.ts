import { NextRequest, NextResponse } from "next/server"
import { updateCompatibleModel, deleteCompatibleModel, toggleCompatibleModelStatus } from "@/lib/admin/compatible-models-service"

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  try {
    if (body.is_active !== undefined) {
      const result = await toggleCompatibleModelStatus(id, body.is_active)
      return NextResponse.json(result)
    }

    const result = await updateCompatibleModel(id, body)
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const result = await deleteCompatibleModel(id)
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
