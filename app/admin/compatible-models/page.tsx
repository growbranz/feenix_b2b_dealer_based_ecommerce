"use client"

import * as React from "react"
import { CompatibleModelsManagement } from "@/components/admin/compatible-models/compatible-models-management"
import type { CompatibleModel } from "@/types"

export default function CompatibleModelsPage() {
  const [models, setModels] = React.useState<CompatibleModel[]>([])
  const [isLoading, setIsLoading] = React.useState(true)

  const fetchModels = async () => {
    try {
      const response = await fetch("/api/admin/compatible-models")
      const result = await response.json()
      if (result.success) {
        setModels(result.models)
      }
    } catch (error) {
      console.error("Error fetching models:", error)
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    fetchModels()
  }, [])

  const handleRefresh = () => {
    fetchModels()
  }

  if (isLoading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <CompatibleModelsManagement models={models} onRefresh={handleRefresh} />
    </div>
  )
}
