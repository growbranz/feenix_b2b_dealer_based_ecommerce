"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Eye, ChevronLeft, ChevronRight, Package, Heart, Badge } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination, FreeMode, Mousewheel } from "swiper/modules"
import { Button } from "@/components/ui/button"
import { getPremiumProducts } from "@/lib/products/public"
import type { PublicProduct } from "@/lib/products/public"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

interface ProductShowcaseClientProps {
  products: PublicProduct[]
}

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border-red-200">
        Out of Stock
      </span>
    )
  }
  if (stock < 5) {
    return (
      <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border-amber-200">
        Low Stock
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 border-emerald-200">
      In Stock
    </span>
  )
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price)
}

interface ProductCardProps {
  product: PublicProduct
}

function ProductCard({ product }: ProductCardProps) {
  const gradient = "from-purple-600 to-purple-400"
  const [isWishlisted, setIsWishlisted] = React.useState(false)

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="h-full rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-purple-300 transition-all duration-300 overflow-hidden group/product"
    >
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
                className="h-24 w-24 md:h-32 md:w-32 object-contain transition-transform duration-500 group-hover/product:scale-110"
              />
            ) : (
              <Package className="h-16 w-16 text-slate-400 transition-transform duration-500 group-hover/product:scale-110" />
            )}
          </div>
        </div>

        {/* Stock Badge - Top Left */}
        <div className="absolute top-4 left-4">
          <StockBadge stock={product.stock} />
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

      {/* Content */}
      <div className="p-5 space-y-3">
        <div>
          <p className="text-sm font-medium text-purple-600 mb-1">{product.brand_name || 'Mobile'}</p>
          <h4 className="font-semibold text-slate-900 leading-tight text-lg">{product.title}</h4>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</span>
        </div>

        <Button 
          variant="outline" 
          size="sm" 
          className="w-full rounded-full gap-2 group/button border-purple-200 text-purple-700 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-300"
        >
          <Eye className="h-4 w-4 transition-transform group-hover/button:scale-110" />
          Quick View
        </Button>
      </div>
    </motion.div>
  )
}

const swiperBreakpoints = {
  320: { slidesPerView: 1, spaceBetween: 16 },
  375: { slidesPerView: 1, spaceBetween: 16 },
  640: { slidesPerView: 2, spaceBetween: 20 },
  1024: { slidesPerView: 3, spaceBetween: 24 },
  1280: { slidesPerView: 4, spaceBetween: 24 },
  1536: { slidesPerView: 4, spaceBetween: 24 },
}

export function ProductShowcaseClient({ products }: ProductShowcaseClientProps) {
  if (products.length === 0) {
    return null
  }

  // Only enable loop if we have enough slides (at least 2x slidesPerView)
  const enableLoop = products.length >= 4

  return (
    <section className="py-10 sm:py-12 lg:py-24 bg-white w-full">
      <div className="container-premium w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 sm:mb-8 lg:mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-purple-400 text-white text-xs font-bold uppercase tracking-wider rounded-full">
              Premium Products
            </div>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Premium Products Showcase</h3>
              <p className="text-slate-600 text-lg">Genuine spare parts trusted by repair professionals across India.</p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <button
                aria-label="Previous products"
                className="product-prev h-12 w-12 rounded-full bg-white border-2 border-slate-200 shadow-sm text-slate-700 hover:bg-purple-600 hover:text-white hover:border-purple-600 hover:shadow-md transition-all duration-200 flex items-center justify-center group"
              >
                <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-0.5" />
              </button>
              <button
                aria-label="Next products"
                className="product-next h-12 w-12 rounded-full bg-white border-2 border-slate-200 shadow-sm text-slate-700 hover:bg-purple-600 hover:text-white hover:border-purple-600 hover:shadow-md transition-all duration-200 flex items-center justify-center group"
              >
                <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Mobile: Vertical Stack */}
          <div className="grid grid-cols-1 sm:hidden gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Desktop: Swiper */}
          <div className="hidden sm:block relative">
            {/* Edge fade gradients */}
            <div className="absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" aria-hidden="true" />
            <div className="absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" aria-hidden="true" />

            <Swiper
              modules={[Autoplay, Navigation, Pagination, FreeMode, Mousewheel]}
              autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              speed={800}
              loop={enableLoop}
              grabCursor={true}
              freeMode={{ enabled: true, sticky: true }}
              mousewheel={{ forceToAxis: true }}
              navigation={{ prevEl: ".product-prev", nextEl: ".product-next" }}
              pagination={{ clickable: true, dynamicBullets: true }}
              slidesPerView={1.15}
              spaceBetween={16}
              breakpoints={swiperBreakpoints}
              className="product-swiper w-full !pb-6 sm:!pb-8 lg:!pb-10"
            >
              {products.map((product) => (
                <SwiperSlide key={product.id} className="!h-auto">
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
