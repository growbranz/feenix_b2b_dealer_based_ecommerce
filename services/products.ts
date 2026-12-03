import { createServerClient } from '@/lib/supabase/server'
import type { ProductWithDetails, ProductSearchParams, PaginationMeta, FilterOptions } from '@/types/website'

/**
 * Get products with filtering, sorting, and pagination
 */
export async function getProducts(params: ProductSearchParams = {}) {
  const supabase = await createServerClient()
  
  const {
    search,
    category,
    brand,
    model,
    minPrice,
    maxPrice,
    condition,
    availability,
    sortBy = 'newest',
    page = 1,
    limit = 10
  } = params

  const offset = (page - 1) * limit

  // Build query
  let query = supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      brand:brands(*),
      model:models(*),
      dealer:profiles(*),
      images:product_images(*)
    `, { count: 'exact' })

  // Filter by status (approved and pending approval products are visible on website)
  query = query.in('status', ['APPROVED', 'PENDING_APPROVAL'])

  // Search filter
  if (search) {
    query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
  }

  // Category filter - handle both slug and ID
  if (category) {
    // Check if category is a UUID or a slug
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(category)
    
    if (isUuid) {
      // Filter by category ID
      query = query.eq('category_id', category)
    } else {
      // Resolve slug to category ID
      const { data: categoryData } = await (supabase
        .from('categories')
        .select('id')
        .eq('slug', category)
        .eq('status', 'APPROVED')
        .single() as any)
      
      if (categoryData && categoryData.id) {
        query = query.eq('category_id', categoryData.id)
      } else {
        // Invalid slug - return no results
        return { products: [], pagination: createPaginationMeta(0, page, limit) }
      }
    }
  }

  // Brand filter
  if (brand) {
    query = query.eq('brand_id', brand)
  }

  // Model filter
  if (model) {
    query = query.eq('model_id', model)
  }

  // Price range filter
  if (minPrice !== undefined) {
    query = query.gte('price', minPrice)
  }
  if (maxPrice !== undefined) {
    query = query.lte('price', maxPrice)
  }

  // Condition filter
  if (condition) {
    query = query.eq('condition', condition)
  }

  // Availability filter
  if (availability === 'in_stock') {
    query = query.gt('stock', 0)
  } else if (availability === 'out_of_stock') {
    query = query.eq('stock', 0)
  }

  // Note: Dealer verification filtering is handled at the application level
  // or should be done via proper relationship filters if needed

  // Sorting
  switch (sortBy) {
    case 'newest':
      query = query.order('created_at', { ascending: false })
      break
    case 'oldest':
      query = query.order('created_at', { ascending: true })
      break
    case 'price_asc':
      query = query.order('price', { ascending: true })
      break
    case 'price_desc':
      query = query.order('price', { ascending: false })
      break
    case 'name_asc':
      query = query.order('title', { ascending: true })
      break
    case 'name_desc':
      query = query.order('title', { ascending: false })
      break
  }

  // Pagination
  query = query.range(offset, offset + limit - 1)

  const { data: products, error, count } = await query

  if (error) {
    console.error('Error fetching products:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    })
    return { products: [], pagination: createPaginationMeta(0, page, limit) }
  }

  // console.log('getProducts returned', products?.length || 0, 'products')
  // if (products && products.length > 0) {
  //   console.log('First product slug:', products[0].slug, 'id:', products[0].id)
  //   console.log('All product slugs:', products.map(p => ({ id: p.id, slug: p.slug, title: p.title })))
  // }

  // Transform data to include primary_image
  const transformedProducts = (products || []).map((product: any) => {
    const images = product.images || []
    return {
      ...product,
      primary_image: images.find((img: any) => img.display_order === 0)?.image_url || null
    }
  })

  const pagination = createPaginationMeta(count || 0, page, limit)

  return { products: transformedProducts, pagination }
}

/**
 * Get a single product by slug
 */
export async function getProductBySlug(slug: string) {
  const supabase = await createServerClient()

  console.log('Fetching product with slug:', slug)

  const { data: products, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      brand:brands(*),
      model:models(*),
      dealer:profiles(*),
      images:product_images(*)
    `)
    .eq('slug', slug)
    .in('status', ['APPROVED', 'PENDING_APPROVAL'])
    .order('created_at', { ascending: false })
    .limit(1)

  if (error) {
    console.error('Error fetching product:', error)
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    })
    return null
  }

  if (!products || products.length === 0) {
    console.log('Product not found for slug:', slug)
    return null
  }

  const product = products[0] as any
  console.log('Product found:', product.id, product.title, product.status)

  // Note: Dealer verification check can be added here if needed
  // Currently allowing all active products regardless of dealer status

  // Transform data to include primary_image
  const images = (product as any).images || []
  const transformedProduct = {
    ...(product as any),
    primary_image: images.find((img: any) => img.display_order === 0)?.image_url || null,
    // Ensure dealer object exists even if null
    dealer: (product as any).dealer || null
  }

  return transformedProduct
}

/**
 * Get filter options (categories, brands, price range)
 */
export async function getFilterOptions(): Promise<FilterOptions> {
  const supabase = await createServerClient()

  // Get active categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('status', 'APPROVED')
    .order('name')

  // Get active brands
  const { data: brands } = await supabase
    .from('brands')
    .select('*')
    .eq('status', 'APPROVED')
    .order('name')

  // Get price range from approved and pending approval products
  const { data: priceData } = await supabase
    .from('products')
    .select('price')
    .in('status', ['APPROVED', 'PENDING_APPROVAL'])

  // Use fixed range for slider UI (100 to 15000)
  // Actual filtering still works with real product prices
  const minPrice = 100
  const maxPrice = 15000

  // Get active models
  const { data: models } = await supabase
    .from('models')
    .select('*')
    .eq('status', 'APPROVED')
    .order('name')

  return {
    categories: categories || [],
    brands: brands || [],
    models: models || [],
    priceRange: { min: minPrice, max: maxPrice }
  }
}

/**
 * Get related products (same category, excluding current product)
 */
export async function getRelatedProducts(productId: string, categoryId: string, limit = 4) {
  const supabase = await createServerClient()

  const { data: products, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      brand:brands(*),
      model:models(*),
      dealer:profiles(*),
      images:product_images(*)
    `)
    .eq('category_id', categoryId)
    .in('status', ['APPROVED', 'PENDING_APPROVAL'])
    .neq('id', productId)
    .limit(limit)

  if (error) {
    console.error('Error fetching related products:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    })
    return []
  }

  // Transform data
  const transformedProducts = (products || []).map((product: any) => {
    const images = product.images || []
    return {
      ...product,
      primary_image: images.find((img: any) => img.display_order === 0)?.image_url || null
    }
  })

  return transformedProducts
}

/**
 * Create pagination metadata
 */
function createPaginationMeta(total: number, page: number, limit: number): PaginationMeta {
  const totalPages = Math.ceil(total / limit)

  return {
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1
  }
}
