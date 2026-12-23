"use client"

import * as React from "react"
import { useState, useCallback, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Search, Loader2, Package, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"
import { globalSearch } from "@/lib/search/global-search"
import { createClient } from "@/lib/supabase/client"
import Image from "next/image"
import { createPortal } from "react-dom"

interface SearchResult {
  id: string
  title: string
  slug: string
  price: number
  category: string
  brand: string
  model: string
  image: string | null
  type: "product"
}

interface CategoryResult {
  id: string
  name: string
  slug: string
  type: "category"
}

export function GlobalSearch() {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<(SearchResult | CategoryResult)[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 })
  const searchRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<NodeJS.Timeout | undefined>(undefined)
  const [mounted, setMounted] = useState(false)

  // Handle client-side rendering for portal
  useEffect(() => {
    setMounted(true)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Calculate dropdown position to ensure it stays within viewport
  useEffect(() => {
    if (isOpen && searchRef.current) {
      const rect = searchRef.current.getBoundingClientRect()
      const dropdownHeight = 500 // max-h-[500px]
      const viewportHeight = window.innerHeight
      const spaceBelow = viewportHeight - rect.bottom

      setDropdownPosition({
        top: rect.bottom + 8, // mt-2 = 8px
        left: rect.left,
        width: rect.width,
      })
    }
  }, [isOpen])

  const renderDropdown = () => {
    if (!mounted) return null

    const DropdownContent = (
      <div
        style={{
          position: "fixed",
          top: dropdownPosition.top,
          left: dropdownPosition.left,
          width: dropdownPosition.width,
          maxHeight: Math.min(500, window.innerHeight - dropdownPosition.top - 20),
          zIndex: 99999,
        }}
        className="bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden overflow-y-auto"
      >
        {/* Categories Section */}
        {categoryResults.length > 0 && (
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Categories
            </h3>
            <div className="space-y-2">
              {categoryResults.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleResultClick(category)}
                  className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Package className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="font-medium text-slate-900">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Products Section */}
        {products.length > 0 && (
          <div className="p-4">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Products
            </h3>
            <div className="space-y-2">
              {products.slice(0, 5).map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleResultClick(product)}
                  className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-6 w-6 text-slate-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 line-clamp-1">{product.title}</p>
                    <p className="text-xs text-slate-500 line-clamp-1">
                      {product.brand} • {product.model}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-semibold text-blue-600">₹{product.price.toLocaleString("en-IN")}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View All Results */}
        {products.length > 0 && (
          <div className="p-4 border-t border-slate-100">
            <button
              onClick={handleSearch}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors text-blue-700 font-medium"
            >
              View All Results
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    )

    return createPortal(DropdownContent, document.body)
  }

  const renderNoResults = () => {
    if (!mounted) return null

    const NoResultsContent = (
      <div
        style={{
          position: "fixed",
          top: dropdownPosition.top,
          left: dropdownPosition.left,
          width: dropdownPosition.width,
          zIndex: 99999,
        }}
        className="bg-white rounded-xl shadow-2xl border border-slate-200 p-6 text-center"
      >
        <Package className="h-12 w-12 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-600 font-medium">No products found</p>
        <p className="text-sm text-slate-500 mt-1">Try different keywords or browse categories</p>
      </div>
    )

    return createPortal(NoResultsContent, document.body)
  }

  // Debounced search
  const debouncedSearch = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([])
      setIsOpen(false)
      return
    }

    setIsLoading(true)
    try {
      const searchResults = await globalSearch(searchQuery)
      setResults(searchResults)
      setIsOpen(true)
    } catch (error) {
      console.error("Search error:", error)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    debounceRef.current = setTimeout(() => {
      debouncedSearch(query)
    }, 300)

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [query, debouncedSearch])

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (query.trim()) {
      const params = new URLSearchParams()
      params.set("search", query)
      router.push(`/products?${params.toString()}`)
      setIsOpen(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  const handleResultClick = (result: SearchResult | CategoryResult) => {
    if (result.type === "product") {
      router.push(`/products/${result.slug}`)
    } else {
      router.push(`/products?category=${result.slug}`)
    }
    setIsOpen(false)
  }

  const products = results.filter((r) => r.type === "product") as SearchResult[]
  const categoryResults = results.filter((r) => r.type === "category") as CategoryResult[]

  return (
    <div ref={searchRef} className="w-full relative z-[9999]">
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            type="text"
            placeholder="Search products, model name, category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-10 pl-10 pr-4 rounded-full border-slate-200 bg-slate-50 shadow-sm focus:ring-2 focus:ring-[#1765F5] focus:bg-white focus:border-[#1765F5] transition-all text-sm"
          />
          {isLoading && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 animate-spin" />
          )}
        </div>

        {/* Search Button */}
        <Button
          type="submit"
          size="icon"
          className="h-10 w-10 rounded-full bg-[#1765F5] hover:bg-[#0D47C1] text-white shadow-lg shadow-[#1765F5]/25 hover:shadow-[#1765F5]/40 transition-all hover:scale-105"
        >
          <Search className="h-4 w-4" />
        </Button>
      </form>

      {/* Autocomplete Dropdown */}
      <AnimatePresence>
        {isOpen && (products.length > 0 || categoryResults.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderDropdown()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* No Results */}
      <AnimatePresence>
        {isOpen && query.length >= 2 && !isLoading && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderNoResults()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
