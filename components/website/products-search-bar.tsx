"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export function ProductsSearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')

  // Initialize search query from URL params
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '')
  }, [searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams(searchParams.toString())
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim())
    } else {
      params.delete('search')
    }
    params.delete('page') // Reset to page 1 on new search
    router.push(`/products?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="mb-8">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#64748B]" />
        <input
          type="text"
          placeholder="Search by product name, brand or model..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[#E2EAF5] bg-white text-[#101D3A] placeholder-[#64748B] focus:outline-none focus:border-[#1765F5] focus:ring-2 focus:ring-[#1765F5]/10 shadow-lg shadow-[#1765F5]/5"
        />
        <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1765F5] hover:bg-[#0D47C1] text-white rounded-xl px-6 py-2.5 font-semibold">
          Search
        </Button>
      </div>
    </form>
  )
}
