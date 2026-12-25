"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, ShieldCheck, Eye, Heart, ArrowRight, Package, Badge } from "lucide-react"
import Link from "next/link"
import type { PublicProduct } from "@/lib/products/public"

interface FeaturedProductsClientProps {
  products: PublicProduct[]
}

export function FeaturedProductsClient({ products }: FeaturedProductsClientProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price)
  }

  const getStockStatus = (stock: number) => {
    if (stock === 0) return "Out of Stock"
    if (stock < 5) return "Low Stock"
    return "In Stock"
  }

  const getStockColor = (stock: number) => {
    if (stock === 0) return "bg-rose-50 text-rose-700 border-rose-200"
    if (stock < 5) return "bg-amber-50 text-amber-700 border-amber-200"
    return "bg-emerald-50 text-emerald-700 border-emerald-200"
  }

  const getLocation = (city: string | null, state: string | null) => {
    if (city && state) return `${city}, ${state}`
    if (city) return city
    if (state) return state
    return null
  }

  if (products.length === 0) {
    return null
  }

  return (
    <section className="py-10 sm:py-12 lg:py-24 bg-gradient-to-b from-slate-50 to-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 sm:mb-8 lg:mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs font-bold uppercase tracking-wider rounded-full">
              Featured
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Featured Products</h2>
              <p className="text-slate-600 text-lg">Top quality mobile spare parts from our verified dealers</p>
            </div>
            <Link href="/products">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium rounded-full transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40">
                View All Products
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
          {products.map((product, index) => {
            const [isWishlisted, setIsWishlisted] = React.useState(false)
            
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <div className="relative bg-gradient-to-b from-slate-50 to-white rounded-3xl border border-slate-100 hover:border-blue-300 transition-all duration-300 hover:shadow-2xl group h-full overflow-hidden">
                  {/* Product Image with Circular Pedestal */}
                  <div className="relative h-56 bg-gradient-to-b from-slate-50 to-slate-100 rounded-t-3xl flex items-center justify-center overflow-hidden p-6">
                    {/* Circular Pedestal */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-200 to-slate-300 rounded-full blur-xl opacity-50" />
                      <div className="relative w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center shadow-inner border border-slate-200">
                        {product.images.length > 0 ? (
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="h-24 w-24 md:h-32 md:w-32 object-contain transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <Package className="h-16 w-16 text-slate-400 transition-transform duration-500 group-hover:scale-110" />
                        )}
                      </div>
                    </div>

                    {/* Stock Badge - Top Left */}
                    <div className="absolute top-4 left-4">
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStockColor(product.stock)}`}>
                        {getStockStatus(product.stock)}
                      </span>
                    </div>

                    {/* Wishlist Heart - Top Right */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className="absolute top-4 right-4 p-2.5 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-300 group/wishlist"
                    >
                      <Heart 
                        className={`h-5 w-5 transition-colors duration-300 ${
                          isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-400 group-hover/wishlist:text-red-500'
                        }`} 
                      />
                    </motion.button>
                  </div>

                  {/* Product Info */}
                  <div className="p-5 space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium text-slate-600">{product.dealer_name}</span>
                      </div>
                      <h3 className="font-semibold text-slate-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">
                        {product.title}
                      </h3>
                      {getLocation(product.dealer_city, product.dealer_state) && (
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <MapPin className="h-4 w-4" />
                          <span>{getLocation(product.dealer_city, product.dealer_state)}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</div>
                      <Link href={`/products/${product.slug}`}>
                        <button className="p-2.5 bg-blue-600/10 hover:bg-blue-600 hover:text-white rounded-xl transition-all duration-300 group/view">
                          <Eye className="h-5 w-5 transition-transform group-hover/view:scale-110" />
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
