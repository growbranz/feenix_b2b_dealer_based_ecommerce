import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductBadge } from "@/components/website/product-badge"
import Link from "next/link"
import Image from "next/image"
import type { ProductWithDetails } from "@/types/website"
import { Heart, Eye, Shield, MapPin, Check } from "lucide-react"

export interface ProductCardProps {
  product: ProductWithDetails
}

export function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0
  const imageUrl = product.primary_image || product.images[0]?.image_url
  const isApproved = product.status === 'APPROVED' // Only show verified badge if approved
  
  // Validate image URL is a valid HTTP/HTTPS URL
  const isValidImageUrl = imageUrl && (imageUrl.startsWith('http://') || imageUrl.startsWith('https://'))

  return (
    <div className="group">
      <Card className="overflow-hidden h-full flex flex-col rounded-[20px] border-[#E2EAF5] bg-white shadow-lg shadow-[#1765F5]/5 hover:shadow-xl hover:shadow-[#1765F5]/10 hover:-translate-y-1 transition-all duration-300">
        <CardContent className="p-4 flex-1">
          <div className="relative aspect-[4/5] bg-[#F4F8FF] rounded-[18px] mb-4 overflow-hidden">
            {/* Wishlist Heart */}
            <button className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
              <Heart className="h-4 w-4 text-[#64748B] hover:text-rose-500 transition-colors" />
            </button>

            {/* Product Image */}
            {isValidImageUrl ? (
              <Image
                src={imageUrl}
                alt={product.title}
                fill
                className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#EAF2FF] to-[#F4F8FF] flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#1765F5]/10" />
                </div>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {/* Verified Badge - Only show if product is approved by admin */}
              {isApproved && (
                <div className="flex items-center gap-1 bg-[#16A34A]/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                  <Shield className="h-3 w-3" />
                  <span>Verified</span>
                </div>
              )}
              {/* Stock Badge */}
              {!isOutOfStock && (
                <div className="bg-[#16A34A]/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                  In Stock
                </div>
              )}
              {isOutOfStock && (
                <div className="bg-[#F59E0B]/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
                  Out of Stock
                </div>
              )}
              {/* Condition Badge */}
              {product.condition && (
                <ProductBadge variant={product.condition.toLowerCase() as any}>
                  {product.condition}
                </ProductBadge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#1765F5] uppercase tracking-wide">{product.category.name}</p>
            <h3 className="font-bold text-[#101D3A] text-base leading-tight line-clamp-2 group-hover:text-[#1765F5] transition-colors">
              {product.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span>{product.brand.name}</span>
              <span>•</span>
              <span>{product.model.name}</span>
            </div>
            {/* Verified Dealer & Location - Only show verified dealer if product is approved */}
            <div className="flex items-center justify-between text-xs">
              {isApproved && (
                <div className="flex items-center gap-1 text-[#16A34A]">
                  <Check className="h-3 w-3" />
                  <span className="font-medium">Verified Dealer</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-[#64748B]">
                <MapPin className="h-3 w-3" />
                <span>India</span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex flex-col gap-3">
          {/* Price */}
          <div className="flex items-center justify-between">
            <p className="text-2xl font-extrabold text-[#1765F5]">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            {!isOutOfStock && (
              <p className="text-xs text-[#16A34A] font-medium">
                {product.stock} available
              </p>
            )}
          </div>
          {/* Action Buttons */}
          <div className="flex gap-2">
            <Link href={`/products/${product.slug}`} className="flex-1">
              <Button className="w-full bg-[#1765F5] hover:bg-[#0D47C1] text-white rounded-xl font-semibold shadow-lg shadow-[#1765F5]/20 transition-all">
                View Details
              </Button>
            </Link>
            <Button variant="outline" className="px-3 rounded-xl border-[#E2EAF5] hover:border-[#1765F5] hover:text-[#1765F5] transition-all">
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
