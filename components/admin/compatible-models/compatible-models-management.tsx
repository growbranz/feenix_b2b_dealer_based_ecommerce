"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Upload, Search, Check, X } from "lucide-react"
import type { CompatibleModel } from "@/types"

interface CompatibleModelsManagementProps {
  models: CompatibleModel[]
  onRefresh: () => void
}

export function CompatibleModelsManagement({ models, onRefresh }: CompatibleModelsManagementProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = React.useState(false)
  const [editingModel, setEditingModel] = React.useState<CompatibleModel | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [formData, setFormData] = React.useState({
    model_name: "",
    universal_version_code: "",
    high_brightness: false,
    glass_quality: "",
    is_active: true,
    display_order: 0,
  })

  const filteredModels = React.useMemo(() => {
    if (!searchQuery) return models
    return models.filter(
      (model) =>
        model.model_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.universal_version_code.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [models, searchQuery])

  const handleAdd = async () => {
    try {
      const response = await fetch("/api/admin/compatible-models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to add compatible model")
      }

      alert("Compatible model added successfully")
      setIsAddDialogOpen(false)
      resetForm()
      onRefresh()
    } catch (error: any) {
      alert(error.message || "Failed to add compatible model")
    }
  }

  const handleEdit = async () => {
    if (!editingModel) return

    try {
      const response = await fetch(`/api/admin/compatible-models/${editingModel.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to update compatible model")
      }

      alert("Compatible model updated successfully")
      setIsEditDialogOpen(false)
      setEditingModel(null)
      resetForm()
      onRefresh()
    } catch (error: any) {
      alert(error.message || "Failed to update compatible model")
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this compatible model?")) return

    try {
      const response = await fetch(`/api/admin/compatible-models/${id}`, {
        method: "DELETE",
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to delete compatible model")
      }

      alert("Compatible model deleted successfully")
      onRefresh()
    } catch (error: any) {
      alert(error.message || "Failed to delete compatible model")
    }
  }

  const handleToggleStatus = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/admin/compatible-models/${id}/toggle`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: isActive }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to toggle status")
      }

      alert("Status updated successfully")
      onRefresh()
    } catch (error: any) {
      alert(error.message || "Failed to toggle status")
    }
  }

  const openEditDialog = (model: CompatibleModel) => {
    setEditingModel(model)
    setFormData({
      model_name: model.model_name,
      universal_version_code: model.universal_version_code,
      high_brightness: model.high_brightness,
      glass_quality: model.glass_quality,
      is_active: model.is_active,
      display_order: model.display_order,
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({
      model_name: "",
      universal_version_code: "",
      high_brightness: false,
      glass_quality: "",
      is_active: true,
      display_order: 0,
    })
  }

  const handleCSVImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const XLSX = await import('xlsx')
      const arrayBuffer = await file.arrayBuffer()
      const workbook = XLSX.read(arrayBuffer, { type: 'array' })
      
      // Get the first sheet
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      
      // Convert to JSON
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][]
      
      if (jsonData.length < 2) {
        throw new Error("File is empty or has no data")
      }
      
      // Parse the data (skip header row)
      const models = []
      for (let i = 1; i < jsonData.length; i++) {
        const row = jsonData[i]
        if (row.length >= 4 && row[0] && row[1]) {
          models.push({
            model_name: String(row[0]).trim(),
            universal_version_code: String(row[1]).trim(),
            high_brightness: String(row[2]).toLowerCase() === "true" || String(row[2]) === "1" || String(row[2]).toLowerCase() === "yes",
            glass_quality: String(row[3]).trim(),
            is_active: true,
            display_order: i,
          })
        }
      }

      if (models.length === 0) {
        throw new Error("No valid data found in file")
      }

      const response = await fetch("/api/admin/compatible-models/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ models }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to import models")
      }

      alert(`Imported ${result.imported} models successfully${result.failed > 0 ? ` (${result.failed} failed)` : ""}`)
      onRefresh()
    } catch (error: any) {
      alert(error.message || "Failed to import file")
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Compatible Models</h2>
          <p className="text-muted-foreground">Manage compatible model listings for the website</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Model
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Compatible Model</DialogTitle>
                <DialogDescription>Add a new compatible model to the website</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="model_name">Model Name</Label>
                  <Input
                    id="model_name"
                    value={formData.model_name}
                    onChange={(e) => setFormData({ ...formData, model_name: e.target.value })}
                    placeholder="e.g., iPhone 14 Pro"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="universal_version_code">Universal Version Code</Label>
                  <Input
                    id="universal_version_code"
                    value={formData.universal_version_code}
                    onChange={(e) => setFormData({ ...formData, universal_version_code: e.target.value })}
                    placeholder="e.g., T66"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="high_brightness"
                    checked={formData.high_brightness}
                    onCheckedChange={(checked) => setFormData({ ...formData, high_brightness: checked })}
                  />
                  <Label htmlFor="high_brightness">High Brightness</Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="glass_quality">Glass Quality</Label>
                  <Input
                    id="glass_quality"
                    value={formData.glass_quality}
                    onChange={(e) => setFormData({ ...formData, glass_quality: e.target.value })}
                    placeholder="e.g., Original, AAA"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="display_order">Display Order</Label>
                  <Input
                    id="display_order"
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAdd}>Add Model</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <div className="relative">
            <Input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleCSVImport}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Import CSV/Excel
            </Button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search models..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Display Order</TableHead>
                  <TableHead>Model Name</TableHead>
                  <TableHead>Universal Code</TableHead>
                  <TableHead>High Brightness</TableHead>
                  <TableHead>Glass Quality</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredModels.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      No compatible models found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredModels.map((model, index) => (
                    <motion.tr
                      key={model.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group hover:bg-muted/50 transition-colors"
                    >
                      <TableCell className="font-medium">{model.display_order}</TableCell>
                      <TableCell className="font-medium">{model.model_name}</TableCell>
                      <TableCell>
                        <code className="px-2 py-1 bg-muted rounded text-sm">{model.universal_version_code}</code>
                      </TableCell>
                      <TableCell>
                        {model.high_brightness ? (
                          <Badge variant="default" className="bg-green-600">
                            <Check className="mr-1 h-3 w-3" />
                            Yes
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            <X className="mr-1 h-3 w-3" />
                            No
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{model.glass_quality}</TableCell>
                      <TableCell>
                        <Switch
                          checked={model.is_active}
                          onCheckedChange={(checked) => handleToggleStatus(model.id, checked)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(model)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(model.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Compatible Model</DialogTitle>
            <DialogDescription>Update the compatible model details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit_model_name">Model Name</Label>
              <Input
                id="edit_model_name"
                value={formData.model_name}
                onChange={(e) => setFormData({ ...formData, model_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit_universal_version_code">Universal Version Code</Label>
              <Input
                id="edit_universal_version_code"
                value={formData.universal_version_code}
                onChange={(e) => setFormData({ ...formData, universal_version_code: e.target.value })}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="edit_high_brightness"
                checked={formData.high_brightness}
                onCheckedChange={(checked) => setFormData({ ...formData, high_brightness: checked })}
              />
              <Label htmlFor="edit_high_brightness">High Brightness</Label>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit_glass_quality">Glass Quality</Label>
              <Input
                id="edit_glass_quality"
                value={formData.glass_quality}
                onChange={(e) => setFormData({ ...formData, glass_quality: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit_display_order">Display Order</Label>
              <Input
                id="edit_display_order"
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEdit}>Update Model</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
