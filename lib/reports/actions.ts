"use server"

import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdmin } from "@/lib/auth/auth.helpers"
import type { ExecutiveDashboardData, AdvancedReportType, AuditReportType, ReportFilters, RankedItem } from "@/types/reports"

const db = supabaseAdmin as any

function isInRange(iso: string, from?: string, to?: string) {
  const d = new Date(iso)
  if (from && d < new Date(from)) return false
  if (to && d > new Date(to)) return false
  return true
}

async function fetchAll() {
  const [productsRes, inventoryRes, profilesRes, categoriesRes, brandsRes] = await Promise.all([
    db.from("products").select("*").eq("is_active", true),
    db.from("inventory").select("*"),
    db.from("profiles").select("*"),
    db.from("categories").select("id, name"),
    db.from("brands").select("id, name"),
  ])

  let enquiries: any[] = []
  try {
    const { data } = await db.from("enquiries").select("*")
    enquiries = data || []
  } catch (e) {}

  return {
    products: productsRes.data || [],
    inventory: inventoryRes.data || [],
    profiles: profilesRes.data || [],
    categories: categoriesRes.data || [],
    brands: brandsRes.data || [],
    enquiries,
  }
}

export async function getExecutiveDashboardData(filters: ReportFilters = {}): Promise<ExecutiveDashboardData> {
  await requireAdmin()
  const { products, inventory, profiles, categories, brands, enquiries } = await fetchAll()

  const lowStockProducts = inventory.filter((i: any) => {
    const limit = i.low_stock_limit || 5
    return (i.available_stock || 0) <= limit
  }).length

  const profileMap = Object.fromEntries(profiles.map((p: any) => [p.id, p]))
  const productMap = Object.fromEntries(products.map((p: any) => [p.id, p]))
  const categoryMap = Object.fromEntries(categories.map((c: any) => [c.id, c.name]))
  const brandMap = Object.fromEntries(brands.map((b: any) => [b.id, b.name]))

  const productValues = products
    .map((p: any) => {
      const inv = inventory.find((i: any) => i.product_id === p.id)
      return { id: p.id, name: p.title, value: Number(p.price || 0) * (inv?.available_stock || 0) }
    })
    .sort((a: any, b: any) => b.value - a.value)

  const categoryValues: Record<string, number> = {}
  for (const p of products) {
    const inv = inventory.find((i: any) => i.product_id === p.id)
    const value = Number(p.price || 0) * (inv?.available_stock || 0)
    const key = categoryMap[p.category_id] || "Uncategorized"
    categoryValues[key] = (categoryValues[key] || 0) + value
  }
  const topCategories = Object.entries(categoryValues)
    .map(([name, value]) => ({ name, value }))
    .sort((a: any, b: any) => b.value - a.value)

  const brandValues: Record<string, number> = {}
  for (const p of products) {
    const inv = inventory.find((i: any) => i.product_id === p.id)
    const value = Number(p.price || 0) * (inv?.available_stock || 0)
    const key = brandMap[p.brand_id] || "Unbranded"
    brandValues[key] = (brandValues[key] || 0) + value
  }
  const topBrands = Object.entries(brandValues)
    .map(([name, value]) => ({ name, value }))
    .sort((a: any, b: any) => b.value - a.value)

  const fastMoving = inventory
    .filter((i: any) => (i.available_stock || 0) <= (i.low_stock_limit || 5) && (i.available_stock || 0) > 0)
    .map((i: any) => ({ ...i, product: productMap[i.product_id] }))
  const deadStock = inventory
    .filter((i: any) => (i.available_stock || 0) > (i.recommended_reorder_level || 0) * 3)
    .map((i: any) => ({ ...i, product: productMap[i.product_id] }))
  const slowMoving = inventory
    .filter((i: any) => (i.available_stock || 0) > (i.low_stock_limit || 5) * 4)
    .map((i: any) => ({ ...i, product: productMap[i.product_id] }))

  return {
    kpis: {
      businessHealthScore: 0,
      monthlyGrowth: 0,
      quarterlyGrowth: 0,
      yearlyGrowth: 0,
      revenueForecast: 0,
      profitEstimate: 0,
      outstandingPayments: 0,
      pendingRefunds: 0,
    },
    topDealers: [],
    lowestDealers: [],
    topCustomers: [],
    topProducts: productValues.slice(0, 10),
    topCategories: topCategories.slice(0, 10),
    topBrands: topBrands.slice(0, 10),
    inventoryStatus: { fastMoving, slowMoving, deadStock },
    outstandingPayments: [],
    pendingRefunds: [],
  }
}

function cityStateFromProfile(profileId: string, profiles: any[]) {
  const p = profiles.find((pr: any) => pr.id === profileId)
  return { city: p?.city || "Unknown", state: p?.state || "Unknown" }
}

export async function getAdvancedReport(type: AdvancedReportType, filters: ReportFilters = {}) {
  await requireAdmin()
  const { products, inventory, profiles, enquiries, categories, brands } = await fetchAll()
  const profileMap = Object.fromEntries(profiles.map((p: any) => [p.id, p]))
  const productMap = Object.fromEntries(products.map((p: any) => [p.id, p]))
  const categoryMap = Object.fromEntries(categories.map((c: any) => [c.id, c.name]))
  const brandMap = Object.fromEntries(brands.map((b: any) => [b.id, b.name]))

  switch (type) {
    case "dealer-performance": {
      const map: Record<string, number> = {}
      for (const i of inventory) {
        if (i.dealer_id) {
          const p = productMap[i.product_id]
          if (p) map[i.dealer_id] = (map[i.dealer_id] || 0) + Number(p.price || 0) * (i.available_stock || 0)
        }
      }
      const rows = Object.entries(map)
        .map(([id, value]) => ({ dealer: profileMap[id]?.name || id, value }))
        .sort((a: any, b: any) => b.value - a.value)
      return { columns: [{ key: "dealer", label: "Dealer" }, { key: "value", label: "Inventory Value" }], rows }
    }
    case "customer-lifetime-value": {
      return { columns: [{ key: "info", label: "Info" }], rows: [{ info: "Orders not available in this mode" }] }
    }
    case "repeat-customers": {
      return { columns: [{ key: "info", label: "Info" }], rows: [{ info: "Orders not available in this mode" }] }
    }
    case "sales-funnel": {
      const enquiriesCount = enquiries.length
      return {
        columns: [{ key: "stage", label: "Stage" }, { key: "count", label: "Count" }],
        rows: [
          { stage: "Enquiries", count: enquiriesCount },
        ],
      }
    }
    case "enquiry-conversion": {
      const enquiriesCount = enquiries.length
      return {
        columns: [{ key: "metric", label: "Metric" }, { key: "value", label: "Value" }],
        rows: [
          { metric: "Enquiries", value: enquiriesCount },
        ],
      }
    }
    case "order-completion": {
      return { columns: [{ key: "metric", label: "Metric" }, { key: "value", label: "Value" }], rows: [{ metric: "Info", value: "Orders not available in this mode" }] }
    }
    case "inventory-turnover": {
      const rows = inventory.map((i: any) => {
        const p = productMap[i.product_id]
        return {
          product: p?.title || i.product_id,
          available: i.available_stock,
        }
      })
      return { columns: [{ key: "product", label: "Product" }, { key: "available", label: "Available" }], rows }
    }
    case "product-performance": {
      return { columns: [{ key: "info", label: "Info" }], rows: [{ info: "Orders not available in this mode" }] }
    }
    case "geographic-distribution": {
      const dealerByCity: Record<string, number> = {}
      for (const i of inventory) {
        if (i.dealer_id) {
          const { city } = cityStateFromProfile(i.dealer_id, profiles)
          dealerByCity[city] = (dealerByCity[city] || 0) + 1
        }
      }
      const rows = Object.entries(dealerByCity).map(([city, count]) => ({ city, count }))
      return { columns: [{ key: "city", label: "City" }, { key: "count", label: "Dealers" }], rows }
    }
    case "category-performance": {
      const categoryStats: Record<string, { count: number; value: number }> = {}
      for (const p of products) {
        const inv = inventory.find((i: any) => i.product_id === p.id)
        const key = categoryMap[p.category_id] || "Uncategorized"
        if (!categoryStats[key]) categoryStats[key] = { count: 0, value: 0 }
        categoryStats[key].count += 1
        categoryStats[key].value += Number(p.price || 0) * (inv?.available_stock || 0)
      }
      const rows = Object.entries(categoryStats).map(([category, stats]) => ({ category, ...stats }))
      return { columns: [{ key: "category", label: "Category" }, { key: "count", label: "Products" }, { key: "value", label: "Value" }], rows }
    }
    case "low-stock-alerts": {
      const rows = inventory
        .filter((i: any) => (i.available_stock || 0) <= (i.low_stock_limit || 5))
        .map((i: any) => ({ product: productMap[i.product_id]?.title || i.product_id, available: i.available_stock, limit: i.low_stock_limit }))
      return { columns: [{ key: "product", label: "Product" }, { key: "available", label: "Available" }, { key: "limit", label: "Limit" }], rows }
    }
    default:
      throw new Error("Unknown report type")
  }
}

export async function getAuditReport(type: AuditReportType, filters: ReportFilters = {}) {
  await requireAdmin()
  switch (type) {
    case "all-activities": {
      const { data, error } = await db.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(100)
      if (error) throw error
      return { columns: [{ key: "action", label: "Action" }, { key: "entity_type", label: "Entity" }, { key: "status", label: "Status" }, { key: "created_at", label: "Date" }], rows: data || [] }
    }
    case "dealer-activities": {
      const { data, error } = await db.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(100)
      if (error) throw error
      const rows = (data || []).filter((r: any) => r.user_id)
      return { columns: [{ key: "action", label: "Action" }, { key: "entity_type", label: "Entity" }, { key: "status", label: "Status" }, { key: "created_at", label: "Date" }], rows }
    }
    case "login-history": {
      return { columns: [{ key: "info", label: "Info" }], rows: [{ info: "Login history requires auth audit extension" }] }
    }
    case "order-history": {
      return { columns: [{ key: "info", label: "Info" }], rows: [{ info: "Orders not available in this mode" }] }
    }
    case "payment-history": {
      return { columns: [{ key: "info", label: "Info" }], rows: [{ info: "Payments not available in this mode" }] }
    }
    case "inventory-changes": {
      const { data, error } = await db.from("activity_logs").select("*").eq("entity_type", "inventory").order("created_at", { ascending: false }).limit(100)
      if (error) throw error
      return { columns: [{ key: "action", label: "Action" }, { key: "status", label: "Status" }, { key: "metadata", label: "Metadata" }, { key: "created_at", label: "Date" }], rows: data || [] }
    }
    default:
      throw new Error("Unknown audit type")
  }
}

export async function getSavedFilters() {
  await requireAdmin()
  return [] as any[]
}

export async function saveFilter(_name: string, _filters: ReportFilters) {
  await requireAdmin()
  return { success: true, message: "Saved filters require a scheduled_reports table" }
}

export async function scheduleReport(_reportType: string, _frequency: string, _emails: string[]) {
  await requireAdmin()
  return { success: true, message: "Scheduled reports require a scheduled_reports table" }
}
