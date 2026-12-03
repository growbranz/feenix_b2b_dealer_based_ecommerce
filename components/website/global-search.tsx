"use client"

import * as React from "react"
import { useState, useCallback, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Search, ChevronDown, Loader2, Package, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"
import { globalSearch } from "@/lib/search/global-search"
import { createClient } from "@/lib/supabase/client"
import Image from "next/image"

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
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<(SearchResult | CategoryResult)[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([])
  const searchRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<NodeJS.Timeout | undefined>(undefined)

  // Fetch categories on mount
  useEffect(() => {
    const supabase = createClient()
    async function fetchCategories() {
      const { data } = await supabase
        .from("categories")
        .select("id, name, slug")
        .eq("status", "APPROVED")
        .order("name")
      setCategories(data || [])
    }
    fetchCategories()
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

  // Debounced search
  const debouncedSearch = useCallback(async (searchQuery: string, categoryId: string) => {
    if (searchQuery.length < 2) {
      setResults([])
      setIsOpen(false)
      return
    }

    setIsLoading(true)
    try {
      const searchResults = await globalSearch(searchQuery, categoryId === "all" ? undefined : categoryId)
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
      debouncedSearch(query, selectedCategory)
    }, 300)

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [query, selectedCategory, debouncedSearch])

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (query.trim()) {
      const params = new URLSearchParams()
      params.set("search", query)
      if (selectedCategory !== "all") {
        params.set("category", selectedCategory)
      }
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
    <div ref={searchRef} className="w-full max-w-4xl mx-auto relative z-50">
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        {/* Category Dropdown */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-[160px] h-12 rounded-l-xl border-r-0 bg-white border-slate-200 shadow-sm px-3 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
        </div>

        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            type="text"
            placeholder="Search products, model name, category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-12 pl-12 pr-4 rounded-none border-x-0 border-slate-200 bg-white shadow-sm focus:ring-2 focus:ring-blue-500"
          />
          {isLoading && (
            <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 animate-spin" />
          )}
        </div>

        {/* Search Button */}
        <Button
          type="submit"
          size="lg"
          className="h-12 rounded-r-xl bg-gradient-to-r from-blue-700 to-blue-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all px-6"
        >
          <Search className="h-5 w-5" />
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
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[500px] overflow-y-auto"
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
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 p-6 text-center"
          >
            <Package className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-medium">No products found</p>
            <p className="text-sm text-slate-500 mt-1">Try different keywords or browse categories</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
