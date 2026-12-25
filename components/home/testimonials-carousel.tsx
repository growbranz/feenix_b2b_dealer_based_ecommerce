"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, Keyboard } from 'swiper/modules'
import type { Testimonial } from "@/types"
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
}

export function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [swiper, setSwiper] = React.useState<any>(null)

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
  }

  if (testimonials.length === 0) {
    // Fallback testimonials if database is empty
    testimonials = [
      {
        id: '1',
        customer_name: 'Rajesh Kumar',
        customer_role: 'Mobile Repair Shop Owner',
        company_name: 'Kumar Repairs',
        testimonial_text: 'Feenix Repair has transformed my business. The quality of spare parts is exceptional and delivery is always on time.',
        rating: 5,
        avatar_url: null,
        is_active: true,
        display_order: 1,
        created_at: '',
        updated_at: ''
      },
      {
        id: '2',
        customer_name: 'Priya Sharma',
        customer_role: 'Service Center Manager',
        company_name: 'TechFix Solutions',
        testimonial_text: 'Best platform for sourcing genuine mobile parts. The verification process ensures we only get quality products.',
        rating: 5,
        avatar_url: null,
        is_active: true,
        display_order: 2,
        created_at: '',
        updated_at: ''
      }
    ] as Testimonial[]
  }

  return (
    <section className="hidden lg:block py-10 sm:py-12 lg:py-24 pb-16 lg:pb-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden w-full">
      {/* Decorative blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="container-premium relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 lg:mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs font-bold uppercase tracking-wider rounded-full">
              Testimonials
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-2">What Our Dealers Say</h2>
          <p className="text-slate-600 text-base sm:text-lg">Trusted by thousands of repair professionals across India</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center w-full">
          {/* Left Professional Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-[560px] aspect-square">
              <Image
                src="/testimonials.png"
                alt="Professional mobile phone spare parts and repair components"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Right Testimonial Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full"
          >
            {/* Navigation Buttons */}
            <div className="absolute -left-16 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => swiper?.slidePrev()}
                className="h-10 w-10 rounded-full bg-white shadow-lg border border-slate-200 hover:bg-slate-50 hover:scale-110 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5 text-slate-600" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => swiper?.slideNext()}
                className="h-10 w-10 rounded-full bg-white shadow-lg border border-slate-200 hover:bg-slate-50 hover:scale-110 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5 text-slate-600" />
              </Button>
            </div>

            <Swiper
              modules={[Navigation, Pagination, Autoplay, Keyboard]}
              spaceBetween={20}
              slidesPerView={1}
              onSwiper={setSwiper}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                el: '.swiper-pagination',
              }}
              keyboard={{
                enabled: true,
              }}
              loop={testimonials.length > 1}
              grabCursor={true}
              className="pb-12 w-full"
              style={{
                '--swiper-pagination-color': '#2563eb',
                '--swiper-pagination-bullet-inactive-color': '#cbd5e1',
                '--swiper-pagination-bullet-inactive-opacity': '1',
                '--swiper-pagination-bullet-size': '8px',
                '--swiper-pagination-bullet-horizontal-gap': '6px',
              } as React.CSSProperties}
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="!h-auto">
                  <div className="relative rounded-[1.5rem] sm:rounded-[2rem] lg:rounded-[2.5rem] bg-gradient-to-br from-slate-50 to-white border border-slate-100 p-5 sm:p-6 lg:p-14 shadow-xl h-full min-h-[300px]">
                    <Quote className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-blue-200 mb-3 sm:mb-4 lg:mb-6" />

                    <p className="text-base sm:text-lg lg:text-2xl text-slate-800 leading-relaxed font-medium">
                      &ldquo;{testimonial.testimonial_text}&rdquo;
                    </p>

                    <div className="mt-4 sm:mt-6 lg:mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 lg:gap-6">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs sm:text-sm font-semibold">
                          {testimonial.avatar_url ? (
                            <img
                              src={testimonial.avatar_url}
                              alt={testimonial.customer_name}
                              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover"
                            />
                          ) : (
                            getInitials(testimonial.customer_name)
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-base sm:text-lg">{testimonial.customer_name}</div>
                          <div className="text-xs sm:text-sm text-slate-500">
                            {testimonial.customer_role && <span>{testimonial.customer_role}</span>}
                            {testimonial.customer_role && testimonial.company_name && <span> · </span>}
                            {testimonial.company_name && <span>{testimonial.company_name}</span>}
                          </div>
                          <div className="flex gap-0.5 mt-1 sm:mt-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 sm:h-4 sm:w-4 ${i < testimonial.rating ? "text-amber-400 fill-amber-400" : "text-slate-300"}`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <Link href="/auth/register" className="w-full sm:w-auto">
                        <Button className="rounded-full btn-primary-gradient gap-2 h-10 sm:h-12 px-5 sm:px-7 w-full sm:w-auto text-sm sm:text-base">
                          Join Feenix Repair Today
                          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Pagination */}
            <div className="swiper-pagination flex justify-center gap-2 mt-4" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
