import { Hero } from "@/components/website/hero"
import { BannerCarousel } from "@/components/website/banner-carousel"
import { BrandMarquee } from "@/components/home/brand-marquee"
import { FeatureShowcase } from "@/components/home/feature-showcase"
import { ProductShowcase } from "@/components/home/product-showcase"
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel"
import Categories from "@/components/website/Categories"
import { FeaturedProducts } from "@/components/website/FeaturedProducts"
import { CompatibleModelsTable } from "@/components/website/compatible-models-table"
import { getActiveMarketplaceStats } from "@/lib/marketplace-stats/public"
import { getPublicTestimonials } from "@/lib/testimonials/public"
import { getActiveCompatibleModels } from "@/lib/compatible-models/public"

export default async function WebsitePage() {
  const marketplaceStats = await getActiveMarketplaceStats()
  const testimonials = await getPublicTestimonials()
  const compatibleModels = await getActiveCompatibleModels()
  
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <BannerCarousel />
      <BrandMarquee />
      <FeatureShowcase marketplaceStats={marketplaceStats} />
      <ProductShowcase />
      <TestimonialsCarousel testimonials={testimonials} />
      <Categories />
      <FeaturedProducts />
      <div className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <CompatibleModelsTable models={compatibleModels} />
      </div>
    </div>
  )
}
