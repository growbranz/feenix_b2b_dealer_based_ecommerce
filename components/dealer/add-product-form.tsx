"use client"

import * as React from "react"
import { useForm, FormProvider, Controller } from "react-hook-form"
import { Save, Send, Upload, Package, DollarSign, Box, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ImageGalleryUpload } from "./image-gallery-upload"

interface Option {
  id: string
  name: string
}

interface AddProductFormProps {
  onSubmit: (data: any) => Promise<void>
  onCancel: () => void
  categories?: Option[]
  brands?: Option[]
  models?: Option[]
  isLoading?: boolean
  initialValues?: any
  mode?: "add" | "edit"
  productId?: string
}

export function AddProductForm({
  onSubmit,
  onCancel,
  categories = [],
  brands = [],
  models = [],
  isLoading = false,
  initialValues,
  productId,
  mode = "add",
}: AddProductFormProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const initialDefaultValues = React.useMemo(
    () => ({
      category_id: "",
      brand_id: "",
      model_id: "",
      title: "",
      sku: "",
      oem_number: "",
      compatible_models: "",
      description: "",
      price: "",
      bulk_price: "",
      warranty: "",
      stock: "",
      minimum_order: 1,
      images: [],
    }),
    []
  )

  const methods = useForm<any>({
    defaultValues: initialValues || initialDefaultValues,
  })

  const hasReset = React.useRef(false)
  React.useEffect(() => {
    if (initialValues && !hasReset.current) {
      methods.reset(initialValues)
      hasReset.current = true
    }
  }, [initialValues, methods])

  const { watch } = methods
  const formValues = watch()

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true)
    try {
      await onSubmit(data)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleSubmit)} className="space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {mode === "edit" ? "Edit Product" : "Add New Product"}
          </h2>
          <p className="text-slate-600">Fill in the details below to {mode === "edit" ? "update" : "add"} your product</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column - Product Details */}
          <div className="space-y-6">
            {/* Product Information */}
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Package className="h-5 w-5 text-blue-600" />
                  Product Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="category_id" className="text-sm font-semibold">Category *</Label>
                    <Controller
                      control={methods.control}
                      name="category_id"
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={isLoading}
                        >
                          <SelectTrigger className="h-11">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-slate-200 shadow-lg">
                            {categories.map((c) => (
                              <SelectItem key={c.id} value={c.id}>
                                {c.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand_id" className="text-sm font-semibold">Brand *</Label>
                    <Controller
                      control={methods.control}
                      name="brand_id"
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={isLoading}
                        >
                          <SelectTrigger className="h-11">
                            <SelectValue placeholder="Select brand" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-slate-200 shadow-lg">
                            {brands.map((b) => (
                              <SelectItem key={b.id} value={b.id}>
                                {b.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="model_id" className="text-sm font-semibold">Model *</Label>
                    <Controller
                      control={methods.control}
                      name="model_id"
                      render={({ field }) => (
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={isLoading}
                        >
                          <SelectTrigger className="h-11">
                            <SelectValue placeholder="Select model" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-slate-200 shadow-lg">
                            {models.map((m) => (
                              <SelectItem key={m.id} value={m.id}>
                                {m.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sku" className="text-sm font-semibold">Model Number *</Label>
                    <Input {...methods.register("sku")} placeholder="Enter SKU" className="h-11" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm font-semibold">Product Name *</Label>
                  <Input {...methods.register("title")} placeholder="Enter product name" className="h-11" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="oem_number" className="text-sm font-semibold">OEM Number</Label>
                    <Input {...methods.register("oem_number")} placeholder="Enter OEM number" className="h-11" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="compatible_models" className="text-sm font-semibold">Compatible Models</Label>
                    <Input {...methods.register("compatible_models")} placeholder="e.g., iPhone 14, 14 Pro" className="h-11" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-semibold">Description *</Label>
                  <Textarea {...methods.register("description")} placeholder="Describe your product..." rows={4} className="resize-none" />
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-slate-200">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Pricing Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-sm font-semibold">Dealer Price (₹) *</Label>
                    <Input
                      {...methods.register("price")}
                      type="number"
                      placeholder="Enter price"
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bulk_price" className="text-sm font-semibold">Bulk Price (₹)</Label>
                    <Input
                      {...methods.register("bulk_price", { valueAsNumber: true })}
                      type="number"
                      placeholder="0.00"
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="warranty" className="text-sm font-semibold">Warranty</Label>
                  <Input {...methods.register("warranty")} placeholder="e.g., 6 Months" className="h-11" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Inventory & Images */}
          <div className="space-y-6">
            {/* Inventory */}
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-slate-200">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Box className="h-5 w-5 text-purple-600" />
                  Inventory
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stock" className="text-sm font-semibold">Stock Quantity *</Label>
                    <Input
                      {...methods.register("stock")}
                      type="number"
                      placeholder="Enter quantity"
                      min={0}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minimum_order" className="text-sm font-semibold">Minimum Order *</Label>
                    <Input
                      {...methods.register("minimum_order", { valueAsNumber: true })}
                      type="number"
                      placeholder="1"
                      min={1}
                      className="h-11"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Product Images */}
            <Card className="border-slate-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b border-slate-200">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Upload className="h-5 w-5 text-orange-600" />
                  Product Images
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ImageGalleryUpload
                  images={formValues.images}
                  onChange={(images) => methods.setValue("images", images)}
                  maxImages={5}
                  productId={mode === "edit" ? productId : undefined}
                />
              </CardContent>
            </Card>

            {/* Quick Summary */}
            <Card className="border-slate-200 shadow-lg bg-gradient-to-br from-slate-50 to-slate-100">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5 text-slate-600" />
                  Quick Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">Product:</span>
                    <span className="font-semibold text-slate-900">{formValues.title || "-"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">SKU:</span>
                    <span className="font-semibold text-slate-900">{formValues.sku || "-"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">Price:</span>
                    <span className="font-semibold text-green-600">₹{formValues.price || 0}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-200">
                    <span className="text-slate-600">Stock:</span>
                    <span className="font-semibold text-slate-900">{formValues.stock || 0}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate-600">Images:</span>
                    <span className="font-semibold text-slate-900">{formValues.images.length} uploaded</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="h-11 px-6"
            >
              Cancel
            </Button>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-11 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg"
          >
            <Send className="mr-2 h-4 w-4" />
            {isSubmitting
              ? mode === "edit" ? "Saving..." : "Publishing..."
              : mode === "edit" ? "Save Changes" : "Publish Product"}
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
