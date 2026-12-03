import { getActiveCompatibleModels } from "@/lib/compatible-models/public"

export async function GET() {
  try {
    const models = await getActiveCompatibleModels()
    return Response.json({ success: true, models })
  } catch (error: any) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
