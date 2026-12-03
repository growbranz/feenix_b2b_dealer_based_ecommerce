import { SectionHeader } from "@/components/website/section-header"
import { ProductCard } from "@/components/website/product-card"
import { SearchBar } from "@/components/website/search-bar"
import { FilterSidebar, FilterGroup } from "@/components/website/filter-sidebar"
import { Pagination } from "@/components/website/pagination"
import { EmptyState } from "@/components/website/empty-state"
import { ProductGridSkeleton } from "@/components/website/skeletons"
import { ProductsSearchBar } from "@/components/website/products-search-bar"
import { ProductsSortDropdown } from "@/components/website/products-sort-dropdown"
import { Button } from "@/components/ui/button"
import { SlidersHorizontal, X, Search, ChevronRight, Grid3X3, List, ArrowUpDown, Check, Shield, MapPin, Heart, Eye } from "lucide-react"
import { getProducts, getFilterOptions } from "@/services/products"
import { Suspense } from "react"
import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Browse Products | Feenix Repair B2B Marketplace",
  description: "Find the perfect parts for your repair needs. Browse our extensive catalog of electronic, automotive, and industrial components.",
  keywords: ["B2B marketplace", "repair parts", "electronics", "automotive", "industrial", "wholesale"],
  openGraph: {
    title: "Browse Products | Feenix Repair B2B Marketplace",
    description: "Find the perfect parts for your repair needs. Browse our extensive catalog of electronic, automotive, and industrial components.",
    type: "website",
  },
}

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string
    category?: string
    brand?: string
    model?: string
    minPrice?: string
    maxPrice?: string
    condition?: string
    availability?: string
    sortBy?: string
    page?: string
  }>
}

interface ProductsContentProps {
  searchParams: {
    search?: string
    category?: string
    brand?: string
    model?: string
    minPrice?: string
    maxPrice?: string
    condition?: string
    availability?: string
    sortBy?: string
    page?: string
  }
}

async function ProductsContent({ searchParams }: ProductsContentProps) {
  const params = {
    search: searchParams.search,
    category: searchParams.category,
    brand: searchParams.brand,
    model: searchParams.model,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    condition: searchParams.condition,
    availability: searchParams.availability as 'in_stock' | 'out_of_stock' | undefined,
    sortBy: searchParams.sortBy as any,
    page: searchParams.page ? Number(searchParams.page) : 1,
    limit: 12
  }

  const [{ products, pagination }, filterOptions] = await Promise.all([
    getProducts(params),
    getFilterOptions()
  ])

  // Transform filter options to FilterGroup format
  const categoryFilters: FilterGroup = {
    id: "categories",
    title: "Categories",
    options: filterOptions.categories.map(cat => ({
      id: cat.slug,
      label: cat.name
    }))
  }

  const brandFilters: FilterGroup = {
    id: "brands",
    title: "Brands",
    options: filterOptions.brands.map(brand => ({
      id: brand.id,
      label: brand.name
    }))
  }

  if (products.length === 0) {
    return (
      <div className="flex gap-8">
        <aside className="hidden lg:block w-[260px] flex-shrink-0">
          <FilterSidebar
            categories={categoryFilters}
            brands={brandFilters}
            priceRange={filterOptions.priceRange}
            className="bg-white rounded-2xl shadow-lg shadow-[#1765F5]/5 border border-[#E2EAF5] p-6 sticky top-32"
          />
        </aside>
        <div className="flex-1">
          <EmptyState 
            type={searchParams.search ? "search" : "products"}
            className="py-16"
          />
        </div>
      </div>
    )
  }

  const startItem = (pagination.page - 1) * pagination.limit + 1
  const endItem = Math.min(pagination.page * pagination.limit, pagination.total)

  return (
    <div className="flex gap-8">
      {/* Filter Sidebar */}
      <aside className="hidden lg:block w-[260px] flex-shrink-0">
        <FilterSidebar
          categories={categoryFilters}
          brands={brandFilters}
          priceRange={filterOptions.priceRange}
          className="bg-white rounded-2xl shadow-lg shadow-[#1765F5]/5 border border-[#E2EAF5] p-6 sticky top-32"
        />
      </aside>

      {/* Products Grid */}
      <div className="flex-1">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <p className="text-[#64748B] text-sm">
            Showing <span className="font-semibold text-[#101D3A]">{startItem}–{endItem}</span> of <span className="font-semibold text-[#101D3A]">{pagination.total}</span> Products
          </p>
          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <ProductsSortDropdown />
            {/* View Toggle */}
            <div className="flex border border-[#E2EAF5] rounded-xl overflow-hidden">
              <button className="p-2 bg-[#EAF2FF] text-[#1765F5]">
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button className="p-2 bg-white text-[#64748B] hover:text-[#101D3A]">
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="mt-12">
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams
  return (
    <div className="min-h-screen bg-[#F7FAFF]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2EAF5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-4">
            <Link href="/" className="text-[#64748B] hover:text-[#1765F5] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-[#64748B]" />
            <span className="text-[#101D3A] font-medium">Products</span>
          </nav>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-[#101D3A] mb-3">
            Browse Mobile <span className="text-[#1765F5]">Spare Parts</span>
          </h1>
          <p className="text-lg text-[#64748B] mb-4">
            Find genuine mobile spare parts from verified dealers across India.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#64748B]">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#16A34A]" />
              <span>Verified Suppliers</span>
            </div>
            <span className="text-[#E2EAF5]">|</span>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#16A34A]" />
              <span>Quality Parts</span>
            </div>
            <span className="text-[#E2EAF5]">|</span>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#16A34A]" />
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <ProductsSearchBar />

        {/* Category Quick Filters */}
        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex gap-3">
            {[
              { id: 'all', label: 'All Products', active: !resolvedSearchParams.category },
              { id: 'display', label: 'Display', active: resolvedSearchParams.category === 'display' },
              { id: 'battery', label: 'Battery', active: resolvedSearchParams.category === 'battery' },
              { id: 'camera', label: 'Camera', active: resolvedSearchParams.category === 'camera' },
              { id: 'speaker', label: 'Speaker', active: resolvedSearchParams.category === 'speaker' },
              { id: 'charging', label: 'Charging Port', active: resolvedSearchParams.category === 'charging' },
              { id: 'motherboard', label: 'Motherboard', active: resolvedSearchParams.category === 'motherboard' },
              { id: 'fingerprint', label: 'Fingerprint', active: resolvedSearchParams.category === 'fingerprint' },
              { id: 'back-panel', label: 'Back Panel', active: resolvedSearchParams.category === 'back-panel' },
            ].map((category) => (
              <Link
                key={category.id}
                href={category.id === 'all' ? '/products' : `/products?category=${category.id}`}
              >
                <button
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                    category.active
                      ? 'bg-[#1765F5] text-white shadow-lg shadow-[#1765F5]/20'
                      : 'bg-white text-[#101D3A] border border-[#E2EAF5] hover:border-[#1765F5] hover:text-[#1765F5]'
                  }`}
                >
                  {category.label}
                </button>
              </Link>
            ))}
          </div>
        </div>

        <Suspense fallback={<ProductGridSkeleton count={12} />}>
          <ProductsContent searchParams={resolvedSearchParams} />
        </Suspense>
      </div>
    </div>
  )
}
