import { createClient } from "@/lib/supabase/client"

export interface SearchResult {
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

export interface CategoryResult {
  id: string
  name: string
  slug: string
  type: "category"
}

/**
 * Global search function for autocomplete
 * Searches across products, categories, brands, and models
 * Uses client-side Supabase client for use in client components
 */
export async function globalSearch(
  query: string,
  categoryId?: string
): Promise<(SearchResult | CategoryResult)[]> {
  const supabase = createClient()
  const results: (SearchResult | CategoryResult)[] = []

  try {
    // Search categories matching the query
    const { data: categories } = await supabase
      .from("categories")
      .select("id, name, slug")
      .eq("status", "APPROVED")
      .ilike("name", `%${query}%`)
      .limit(5)

    if (categories) {
      (categories as any).forEach((cat: any) => {
        results.push({
          id: cat.id,
          name: cat.name,
          slug: cat.slug,
          type: "category",
        })
      })
    }

    // Build product search query
    let productQuery = supabase
      .from("products")
      .select(`
        id,
        title,
        slug,
        price,
        category:categories(name),
        brand:brands(name),
        model:models(name),
        images:product_images(image_url)
      `)
      .in("status", ["APPROVED", "PENDING_APPROVAL"])
      .limit(10)

    // Add category filter if specified
    if (categoryId && categoryId !== "all") {
      productQuery = productQuery.eq("category_id", categoryId)
    }

    // Search across multiple fields
    productQuery = productQuery.or(
      `title.ilike.%${query}%,sku.ilike.%${query}%,oem_number.ilike.%${query}%`
    )

    const { data: products } = await productQuery

    if (products) {
      products.forEach((product: any) => {
        const images = product.images || []
        const primaryImage = images.find((img: any) => img.display_order === 0)?.image_url || images[0]?.image_url || null

        results.push({
          id: product.id,
          title: product.title,
          slug: product.slug,
          price: product.price,
          category: product.category?.name || "",
          brand: product.brand?.name || "",
          model: product.model?.name || "",
          image: primaryImage,
          type: "product",
        })
      })
    }

    return results
  } catch (error) {
    console.error("Global search error:", error)
    return []
  }
}
