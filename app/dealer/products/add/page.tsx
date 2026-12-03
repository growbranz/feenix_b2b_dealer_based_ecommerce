"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { slugify } from "@/lib/utils"
import { AddProductForm } from "@/components/dealer/add-product-form"
import { createProduct } from "@/lib/dealer/product-actions"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle } from "lucide-react"

interface Option {
  id: string
  name: string
}

export default function AddProductPage() {
  const router = useRouter()
  const [options, setOptions] = React.useState<{ categories: Option[]; brands: Option[]; models: Option[] }>({
    categories: [],
    brands: [],
    models: [],
  })
  const [isLoading, setIsLoading] = React.useState(true)
  const [showSuccessDialog, setShowSuccessDialog] = React.useState(false)
  const [showErrorDialog, setShowErrorDialog] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")

  React.useEffect(() => {
    const supabase = createClient()
    async function loadOptions() {
      const [categories, brands, models] = await Promise.all([
        supabase.from("categories").select("id, name").eq("status", "APPROVED"),
        supabase.from("brands").select("id, name").eq("status", "APPROVED"),
        supabase.from("models").select("id, name").eq("status", "APPROVED"),
      ])

      if (categories.error) console.error("Error loading categories:", categories.error)
      if (brands.error) console.error("Error loading brands:", brands.error)
      if (models.error) console.error("Error loading models:", models.error)

      setOptions({
        categories: categories.data || [],
        brands: brands.data || [],
        models: models.data || [],
      })
      setIsLoading(false)
    }
    loadOptions()
  }, [])

  const handleSubmit = async (data: any) => {
    try {
      const result = await createProduct(data)

      if (!result.success) {
        throw new Error(result.error || "Failed to create product")
      }

      setShowSuccessDialog(true)
    } catch (error: any) {
      console.error("Submit error:", error)
      setErrorMessage(error?.message || "Failed to create product")
      setShowErrorDialog(true)
    }
  }

  const handleSuccessConfirm = () => {
    setShowSuccessDialog(false)
    router.push("/dealer/products")
    router.refresh()
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <>
      <div className="mx-auto max-w-4xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
          <p className="mt-2 text-muted-foreground">
            Fill in the details to add a new product. Products are created as drafts and can be submitted for approval.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <AddProductForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            categories={options.categories}
            brands={options.brands}
            models={options.models}
            isLoading={isLoading}
          />
        </motion.div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-2xl font-bold text-green-900">Product Created Successfully!</DialogTitle>
              <DialogDescription className="mt-2 text-base text-slate-600">
                Your product has been submitted for review. It will be visible on the website once approved by the admin.
              </DialogDescription>
            </div>
          </DialogHeader>
          <DialogFooter className="flex justify-center">
            <Button
              onClick={handleSuccessConfirm}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              Go to Products
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={showErrorDialog} onOpenChange={setShowErrorDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
              <DialogTitle className="text-2xl font-bold text-red-900">Error Creating Product</DialogTitle>
              <DialogDescription className="mt-2 text-base text-slate-600">
                {errorMessage}
              </DialogDescription>
            </div>
          </DialogHeader>
          <DialogFooter className="flex justify-center">
            <Button
              onClick={() => setShowErrorDialog(false)}
              variant="outline"
              className="w-full"
            >
              Try Again
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
