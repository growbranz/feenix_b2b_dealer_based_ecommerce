"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getPendingApprovals, getLowStockProducts } from "@/lib/admin/dashboard-service"
import { dateFormatter } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { Activity, Clock, AlertTriangle, Package, Users } from "lucide-react"

export function AdminWidgets() {
  const [lowStockProducts, setLowStockProducts] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function loadData() {
      try {
        const lowStock = await getLowStockProducts(5) // Only show products with stock ≤ 5
        setLowStockProducts(lowStock)
      } catch (error) {
        console.error("Error loading widget data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <Card className="rounded-2xl border-slate-200 shadow-sm">
        <CardHeader className="pb-3">
          <div className="h-6 w-32 bg-slate-100 rounded animate-pulse" />
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-2xl border-slate-200 shadow-sm bg-gradient-to-br from-white to-slate-50">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/20">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold text-slate-900">Low Stock Summary</CardTitle>
              <p className="text-xs text-slate-500 mt-0.5">Products needing attention</p>
            </div>
          </div>
          <Link href="/admin/inventory">
            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100">
              View all
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {lowStockProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-50 to-emerald-100 mb-4">
              <Package className="h-7 w-7 text-emerald-600" />
            </div>
            <p className="text-sm font-semibold text-slate-700">All stocks healthy</p>
            <p className="text-xs text-slate-500 mt-1.5">No products running low on inventory</p>
          </div>
        ) : (
          <div className="space-y-3">
            {lowStockProducts.map((p) => (
              <Link
                key={p.id}
                href={`/admin/products?search=${encodeURIComponent(p.title)}`}
                className="group block"
              >
                <div
                  className={cn(
                    "flex items-center justify-between rounded-xl border p-4 transition-all hover:shadow-md",
                    p.stock <= 5
                      ? "border-rose-200 bg-gradient-to-r from-rose-50 to-white hover:border-rose-300"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  )}
                >
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-slate-700 transition-colors">{p.title}</p>
                    <p className="text-xs text-slate-500 mt-1">{p.brand_name || 'Unknown Brand'}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-semibold border-2",
                        p.stock <= 5
                          ? "bg-rose-100 border-rose-300 text-rose-700"
                          : "bg-amber-50 border-amber-200 text-amber-700"
                      )}
                    >
                      {p.stock} left
                    </Badge>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
