"use server"

import { supabaseAdmin } from "@/lib/supabase/admin"
import { getCurrentUserProfile } from "@/lib/auth/auth.helpers"
import type { AnalyticsFilters, AnalyticsDashboardData } from "@/types/analytics"

const db = supabaseAdmin as any

function isInRange(iso: string, from?: string, to?: string) {
  const d = new Date(iso)
  if (from && d < new Date(from)) return false
  if (to && d > new Date(to)) return false
  return true
}

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
}

export async function getDashboardData(filters: AnalyticsFilters = {}) {
  const userProfile = await getCurrentUserProfile()
  if (!userProfile || !userProfile.profile || !userProfile.user) {
    throw new Error("User not authenticated")
  }
  const user = userProfile.user
  const profile = userProfile.profile
  const isAdmin = profile.role === "ADMIN"
  const dealerId = isAdmin ? filters.dealerId : user.id

  const [productsRes, inventoryRes, profilesRes, categoriesRes, brandsRes] = await Promise.all([
    db.from("products").select("id, title, price, category_id, brand_id").eq("is_active", true),
    db.from("inventory").select("*"),
    db.from("profiles").select("id, role, is_active, created_at, city"),
    db.from("categories").select("id, name"),
    db.from("brands").select("id, name"),
  ])

  if (productsRes.error) throw productsRes.error
  if (inventoryRes.error) throw inventoryRes.error
  if (profilesRes.error) throw profilesRes.error

  const allProducts: any[] = productsRes.data || []
  const allInventory: any[] = inventoryRes.data || []
  const allProfiles: any[] = profilesRes.error ? [] : profilesRes.data || []
  const categories: any[] = categoriesRes.data || []
  const brands: any[] = brandsRes.data || []

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c.name]))
  const brandMap = Object.fromEntries(brands.map((b) => [b.id, b.name]))
  const productMap = Object.fromEntries(allProducts.map((p) => [p.id, p]))

  const dealerInventory = dealerId ? allInventory.filter((i) => i.dealer_id === dealerId) : allInventory

  const lowStockItems = dealerInventory.filter((i) => (i.available_stock || 0) <= (i.low_stock_limit || 5)).length
  const outOfStockItems = dealerInventory.filter((i) => (i.available_stock || 0) === 0).length

  const categorySales: Record<string, number> = {}
  for (const p of allProducts) {
    const inv = allInventory.find((i) => i.product_id === p.id)
    const key = categoryMap[p.category_id] || "Uncategorized"
    categorySales[key] = (categorySales[key] || 0) + Number(p.price || 0) * (inv?.available_stock || 0)
  }

  const brandSales: Record<string, number> = {}
  for (const p of allProducts) {
    const inv = allInventory.find((i) => i.product_id === p.id)
    const key = brandMap[p.brand_id] || "Unbranded"
    brandSales[key] = (brandSales[key] || 0) + Number(p.price || 0) * (inv?.available_stock || 0)
  }

  const dealerRevenue: Record<string, number> = {}
  for (const i of dealerInventory) {
    const p = productMap[i.product_id]
    if (p && i.dealer_id) {
      dealerRevenue[i.dealer_id] = (dealerRevenue[i.dealer_id] || 0) + Number(p.price || 0) * (i.available_stock || 0)
    }
  }

  const topDealers = Object.entries(dealerRevenue)
    .map(([id, value]) => ({ id, name: allProfiles.find((p) => p.id === id)?.name || id, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10)

  const totalInventoryValue = dealerInventory.reduce((sum, i) => {
    const p = productMap[i.product_id]
    return sum + (p ? Number(p.price || 0) * (i.available_stock || 0) : 0)
  }, 0)

  const data: AnalyticsDashboardData = {
    metrics: {
      totalRevenue: 0,
      totalOrders: 0,
      completedOrders: 0,
      pendingOrders: 0,
      cancelledOrders: 0,
      revenueGrowth: 0,
      orderGrowth: 0,
      averageOrderValue: 0,
      conversionRate: 0,
      customerCount: 0,
      repeatCustomerRate: 0,
      inventoryValue: totalInventoryValue,
      lowStockCount: lowStockItems,
      outOfStockCount: outOfStockItems,
    },
    categoryBreakdown: Object.entries(categorySales).map(([name, value]) => ({ name, value })),
    brandBreakdown: Object.entries(brandSales).map(([name, value]) => ({ name, value })),
    topDealers,
    revenueTrend: [],
    orderTrend: [],
    categoryTrend: [],
  }

  return data
}

export async function getAnalyticsReport(type: string, filters: AnalyticsFilters = {}) {
  await getCurrentUserProfile()
  // Simplified reports without order/payment data
  return { data: [], columns: [] }
}
