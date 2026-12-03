"use client"

import { useRouter, useSearchParams } from "next/navigation"

export function ProductsSortDropdown() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentSort = searchParams.get('sortBy') || 'newest'

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sortBy', value)
    params.delete('page') // Reset to page 1 on sort change
    router.push(`/products?${params.toString()}`)
  }

  return (
    <select 
      value={currentSort}
      onChange={(e) => handleSortChange(e.target.value)}
      className="px-4 py-2 rounded-xl border border-[#E2EAF5] bg-white text-[#101D3A] text-sm focus:outline-none focus:border-[#1765F5]"
    >
      <option value="newest">Recommended</option>
      <option value="price_asc">Price Low to High</option>
      <option value="price_desc">Price High to Low</option>
      <option value="newest">Newest First</option>
      <option value="oldest">Oldest First</option>
    </select>
  )
}
