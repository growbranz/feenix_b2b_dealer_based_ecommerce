import { notFound } from 'next/navigation'
import { SectionHeader } from "@/components/website/section-header"
import { getCategoryBySlug } from "@/services/categories"
import { EmptyState } from "@/components/website/empty-state"
import { ProductGridSkeleton } from "@/components/website/skeletons"
import { Suspense } from "react"
import { Metadata } from "next"
import type { Category } from "@/types"

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug) as Category | null

  if (!category) {
    return {
      title: 'Category Not Found',
    }
  }

  return {
    title: `${category.name} | Feenix Repair B2B Marketplace`,
    description: category.description || `Browse ${category.name} products and components`,
    openGraph: {
      title: `${category.name} | Feenix Repair B2B Marketplace`,
      description: category.description || `Browse ${category.name} products and components`,
      type: 'website',
    },
  }
}

async function CategoryContent({ slug }: { slug: string }) {
  const category = await getCategoryBySlug(slug) as Category | null

  if (!category) {
    notFound()
  }

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{category.name}</h1>
        {category.description && (
          <p className="text-slate-600">{category.description}</p>
        )}
      </div>

      <EmptyState
        type="products"
        className="py-16"
        title={`No Products in ${category.name}`}
        description={`No products available in ${category.name} yet. Check back soon!`}
      />
    </div>
  )
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24 space-y-16">
      <Suspense fallback={<ProductGridSkeleton count={6} />}>
        <CategoryContent slug={slug} />
      </Suspense>
    </div>
  )
}
