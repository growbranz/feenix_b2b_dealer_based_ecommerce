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

    // First, search for brands matching the query
    const { data: matchingBrands } = await supabase
      .from("brands")
      .select("id, name")
      .eq("status", "APPROVED")
      .ilike("name", `%${query}%`)
      .limit(10)

    const brandIds = matchingBrands?.map((b: any) => b.id) || []

    // Second, search for models matching the query
    const { data: matchingModels } = await supabase
      .from("models")
      .select("id, name")
      .eq("status", "APPROVED")
      .ilike("name", `%${query}%`)
      .limit(10)

    const modelIds = matchingModels?.map((m: any) => m.id) || []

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

    // Build search conditions
    const searchConditions: string[] = [
      `title.ilike.%${query}%`,
      `sku.ilike.%${query}%`,
      `oem_number.ilike.%${query}%`
    ]

    // Add brand filter if matching brands found
    if (brandIds.length > 0) {
      searchConditions.push(`brand_id.in.(${brandIds.join(',')})`)
    }

    // Add model filter if matching models found
    if (modelIds.length > 0) {
      searchConditions.push(`model_id.in.(${modelIds.join(',')})`)
    }

    // Apply search conditions with OR
    productQuery = productQuery.or(searchConditions.join(','))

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
