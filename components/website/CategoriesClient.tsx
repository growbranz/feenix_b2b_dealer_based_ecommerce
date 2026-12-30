"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Camera, Battery, Monitor, Speaker, Zap, Cpu, Fingerprint, Smartphone, Mic, Package, Settings, Wrench, ArrowRight, LucideIcon } from "lucide-react"
import Link from "next/link"
import type { CategoryWithCount } from "@/types/website"

const categoryIconMap: Record<string, LucideIcon> = {
  camera: Camera,
  battery: Battery,
  monitor: Monitor,
  speaker: Speaker,
  zap: Zap,
  cpu: Cpu,
  fingerprint: Fingerprint,
  smartphone: Smartphone,
  mic: Mic,
  package: Package,
  settings: Settings,
  wrench: Wrench,
}

const categoryColors = [
  "from-blue-500 to-blue-600",
  "from-green-500 to-green-600",
  "from-purple-500 to-purple-600",
  "from-pink-500 to-pink-600",
  "from-orange-500 to-orange-600",
  "from-indigo-500 to-indigo-600",
  "from-red-500 to-red-600",
  "from-teal-500 to-teal-600",
  "from-cyan-500 to-cyan-600",
  "from-emerald-500 to-emerald-600",
  "from-violet-500 to-violet-600",
  "from-rose-500 to-rose-600",
]

interface CategoriesClientProps {
  categories: CategoryWithCount[]
}

export function CategoriesClient({ categories }: CategoriesClientProps) {
  if (categories.length === 0) {
    return null
  }

  return (
    <section className="py-10 sm:py-12 lg:py-24 bg-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 sm:mb-8 lg:mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-400 text-white text-xs font-bold uppercase tracking-wider rounded-full">
              Categories
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Browse Categories</h2>
            <p className="text-slate-600 text-lg">Find the perfect spare parts for every mobile repair need</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full">
          {categories.map((category, index) => {
            const Icon = category.icon ? categoryIconMap[category.icon] : null
            const color = categoryColors[index % categoryColors.length]
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <Link href={`/products?category=${category.slug}`}>
                  <div className="relative bg-gradient-to-b from-slate-50 to-white rounded-3xl p-6 border border-slate-100 hover:border-blue-300 transition-all duration-300 hover:shadow-2xl group h-full overflow-hidden">
                    {/* Background Gradient Blob */}
                    <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${color} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
                    
                    <div className="relative">
                      {Icon ? (
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                        >
                          <Icon className="h-8 w-8 text-white" />
                        </motion.div>
                      ) : category.image ? (
                        <div className="w-16 h-16 rounded-2xl bg-slate-100 mb-5 flex items-center justify-center overflow-hidden shadow-lg">
                          <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                        >
                          <Package className="h-8 w-8 text-white" />
                        </motion.div>
                      )}
                      <h3 className="font-semibold text-slate-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-500">{category.product_count.toLocaleString()} Products</span>
                        <div className="flex-1 h-px bg-slate-200" />
                        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 sm:mt-10 lg:mt-12"
        >
          <Link href="/categories">
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium rounded-full transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40">
              View All Categories
              <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
