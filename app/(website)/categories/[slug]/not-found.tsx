import Link from 'next/link'
import { SectionHeader } from "@/components/website/section-header"
import { EmptyState } from "@/components/website/empty-state"

export default function CategoryNotFound() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24 space-y-16">
      <SectionHeader
        title="Category Not Found"
        description="The category you're looking for doesn't exist or has been removed."
        align="center"
      />

      <EmptyState 
        type="categories"
        className="py-16"
      />

      <div className="text-center">
        <Link 
          href="/categories"
          className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Browse All Categories
        </Link>
      </div>
    </div>
  )
}
