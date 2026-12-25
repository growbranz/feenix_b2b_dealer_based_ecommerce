"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, Smartphone, Cpu, Monitor, Battery, Camera, Microchip, MemoryStick, Wifi, Bluetooth, Settings, CircuitBoard } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  const floatingIcons = [
    { icon: Smartphone, position: { top: '15%', left: '8%' }, delay: 0, duration: 6 },
    { icon: Cpu, position: { top: '25%', right: '10%' }, delay: 1, duration: 7 },
    { icon: Battery, position: { bottom: '20%', left: '12%' }, delay: 2, duration: 5 },
    { icon: Camera, position: { bottom: '30%', right: '15%' }, delay: 0.5, duration: 8 },
    { icon: Microchip, position: { top: '40%', left: '5%' }, delay: 1.5, duration: 6.5 },
    { icon: MemoryStick, position: { top: '50%', right: '8%' }, delay: 2.5, duration: 7.5 },
    { icon: Wifi, position: { bottom: '15%', left: '20%' }, delay: 3, duration: 5.5 },
    { icon: Bluetooth, position: { top: '35%', right: '5%' }, delay: 0.8, duration: 6.8 },
    { icon: Settings, position: { bottom: '40%', left: '8%' }, delay: 1.2, duration: 7.2 },
    { icon: CircuitBoard, position: { top: '20%', right: '20%' }, delay: 2.2, duration: 6.2 },
  ]

  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 w-full">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main central glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] bg-blue-500/5 rounded-full blur-3xl"
        />

        {/* Floating orb 1 */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[20%] left-[10%] w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-purple-400/10 rounded-full blur-2xl"
        />

        {/* Floating orb 2 */}
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-[30%] right-[15%] w-[150px] sm:w-[250px] h-[150px] sm:h-[250px] bg-blue-400/10 rounded-full blur-2xl"
        />

        {/* Floating orb 3 */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-[20%] left-[20%] w-[180px] sm:w-[280px] h-[180px] sm:h-[280px] bg-cyan-400/10 rounded-full blur-2xl"
        />

        {/* Floating orb 4 */}
        <motion.div
          animate={{
            y: [0, 35, 0],
            x: [0, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute bottom-[30%] right-[25%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-indigo-400/10 rounded-full blur-2xl"
        />

        {/* Floating Icons */}
        {floatingIcons.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={index}
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
              className="absolute text-blue-400/20 sm:text-blue-400/30"
              style={{
                top: item.position.top,
                left: item.position.left,
                right: item.position.right,
                bottom: item.position.bottom,
              }}
            >
              <Icon className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20" />
            </motion.div>
          )
        })}

        {/* Small particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
            className="absolute w-2 h-2 sm:w-3 sm:h-3 bg-blue-400/30 rounded-full"
            style={{
              left: `${10 + i * 15}%`,
              top: `${50 + (i % 2) * 20}%`,
            }}
          />
        ))}
      </div>

      <div className="container-premium relative z-10 w-full px-4 sm:px-5 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-16 items-center w-full">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-3 sm:space-y-5 lg:space-y-8"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5, type: "spring" }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-600/10 border border-blue-600/20"
            >
              <span className="text-xs sm:text-sm font-semibold text-blue-600 tracking-wide uppercase">
                India's Largest B2B Marketplace
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900"
            >
              India's Largest{" "}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent"
              >
                Mobile Spare Parts
              </motion.span>{" "}
              Marketplace
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
            >
              Connect with verified dealers and source genuine mobile spare parts across India with fast delivery and secure payments.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link href="/products">
                  <Button
                    size="lg"
                    className="gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-blue-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all h-12 px-6 sm:px-8 font-semibold w-full sm:w-auto"
                  >
                    Browse Products
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link href="/auth/register">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 rounded-xl border-2 border-blue-600 text-blue-600 bg-white hover:bg-blue-50 transition-all h-12 px-6 sm:px-8 font-semibold w-full sm:w-auto"
                  >
                    Become a Dealer
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Side - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full aspect-square max-w-[600px] mx-auto"
            >
              {/* Subtle glow behind image */}
              <div className="absolute inset-[5%] rounded-full bg-gradient-to-br from-blue-100/50 to-white/50 blur-2xl" />
              
              {/* Hero Image */}
              <Image
                src="/hero.png"
                alt="Feenix Repair mobile spare parts marketplace"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain relative z-10"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
