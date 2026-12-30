"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useInView, AnimatePresence } from "framer-motion"
import {
  Mail, Phone, MapPin, ArrowUp,
  Shield, Headset, ArrowRight,
  Globe, MessageCircle, Share2, ExternalLink,
  ChevronRight, Globe2, Send, Link as LinkIcon,
  MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"

export function WebsiteFooter() {
  const [year, setYear] = React.useState("")
  const [isVisible, setIsVisible] = React.useState(false)
  const footerRef = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(footerRef, { once: false, amount: 0.1 })

  React.useEffect(() => {
    setYear(new Date().getFullYear().toString())
  }, [])

  React.useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      ref={footerRef}
      className="bg-gradient-to-b from-[#F4F8FF] to-white text-[#101D3A] relative overflow-hidden w-full"
    >
      {/* Background Wave Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="absolute bottom-0 left-0 w-full h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 50C480 40 600 50 720 60C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#E0E7FF"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center justify-center rounded-xl bg-white p-4 mb-6 shadow-lg border border-slate-100">
              <img 
                src="/images/feenix-repair-logo.png" 
                alt="Feenix Repair" 
                className="h-16 md:h-20 w-auto max-w-[240px] object-contain"
              />
            </div>
            <p className="text-[#64748B] leading-relaxed max-w-sm">
              India's largest B2B marketplace for mobile spare parts. Connecting verified dealers across the country for seamless trading.
            </p>

            <div className="space-y-4">
              <motion.div 
                className="flex items-center gap-3 group"
                whileHover={{ x: 5 }}
              >
                <div className="p-2 rounded-full bg-[#1765F5]/10 group-hover:bg-[#1765F5]/20 transition-colors">
                  <Mail className="h-4 w-4 text-[#1765F5]" />
                </div>
                <span className="text-sm text-[#64748B] group-hover:text-[#101D3A] transition-colors">feenixrepair@gmail.com</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 group"
                whileHover={{ x: 5 }}
              >
                <div className="p-2 rounded-full bg-[#1765F5]/10 group-hover:bg-[#1765F5]/20 transition-colors">
                  <Phone className="h-4 w-4 text-[#1765F5]" />
                </div>
                <span className="text-sm text-[#64748B] group-hover:text-[#101D3A] transition-colors">8608991445</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 group"
                whileHover={{ x: 5 }}
              >
                <div className="p-2 rounded-full bg-[#1765F5]/10 group-hover:bg-[#1765F5]/20 transition-colors">
                  <MapPin className="h-4 w-4 text-[#1765F5]" />
                </div>
                <span className="text-sm text-[#64748B] group-hover:text-[#101D3A] transition-colors">Kaveripattinam, Krishnagiri, India</span>
              </motion.div>
            </div>

            {/* Social Media */}
            <div className="pt-4">
              <p className="text-sm font-semibold text-[#101D3A] mb-4">Follow Us</p>
              <div className="flex gap-3">
                {/* Facebook */}
                <motion.a
                  href="https://facebook.com/feenixrepair"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#1765F5] hover:bg-[#1765F5] text-slate-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center"
                  aria-label="Facebook"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </motion.a>
                {/* WhatsApp */}
                <motion.a
                  href="https://wa.me/918608991445"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#1765F5] hover:bg-[#1765F5] text-slate-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="h-5 w-5" />
                </motion.a>
                {/* Instagram */}
                <motion.a
                  href="https://instagram.com/feenixrepair"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#1765F5] hover:bg-[#1765F5] text-slate-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center"
                  aria-label="Instagram"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-bold text-lg mb-6 text-[#101D3A]">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/categories', label: 'Categories' },
                { href: '/products', label: 'Products' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Link 
                    href={link.href} 
                    className="flex items-center gap-3 text-[#64748B] hover:text-[#1765F5] transition-all duration-300 group"
                  >
                    <ChevronRight className="h-4 w-4 text-[#1765F5] group-hover:translate-x-1 transition-transform" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-bold text-lg mb-6 text-[#101D3A]">Categories</h4>
            <ul className="space-y-4">
              {[
                { href: '/products?category=display', label: 'Display' },
                { href: '/products?category=battery', label: 'Battery' },
                { href: '/products?category=camera', label: 'Camera' },
                { href: '/products?category=motherboard', label: 'Motherboard' },
                { href: '/categories', label: 'View All Categories', highlight: true },
              ].map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <Link 
                    href={link.href} 
                    className={`flex items-center gap-3 transition-all duration-300 group ${
                      link.highlight 
                        ? 'text-[#1765F5] font-medium' 
                        : 'text-[#64748B] hover:text-[#1765F5]'
                    }`}
                  >
                    <ChevronRight className="h-4 w-4 text-[#1765F5] group-hover:translate-x-1 transition-transform" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="font-bold text-lg mb-6 text-[#101D3A]">Legal</h4>
            <ul className="space-y-4">
              {[
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Service' },
                { href: '/refund', label: 'Refund Policy' },
                { href: '/shipping', label: 'Shipping Policy' },
              ].map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <Link 
                    href={link.href} 
                    className="flex items-center gap-3 text-[#64748B] hover:text-[#1765F5] transition-all duration-300 group"
                  >
                    <ChevronRight className="h-4 w-4 text-[#1765F5] group-hover:translate-x-1 transition-transform" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Need Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12"
        >
          <div className="bg-gradient-to-r from-[#1765F5] to-[#1245C8] rounded-2xl p-8 relative overflow-hidden">
            {/* Background Wave Pattern */}
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 60C240 40 480 80 720 60C960 40 1200 80 1440 60V120H0V60Z" fill="white"/>
            </svg>
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Headset className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white mb-1">Need Help?</h4>
                  <p className="text-white/90">We're here to help your business grow.</p>
                </div>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact">
                  <Button className="gap-2 bg-white text-[#1765F5] hover:bg-slate-100 rounded-full px-8 py-3 text-base font-semibold shadow-lg border-0">
                    Contact Support
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="border-t border-slate-200 bg-white"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Security Badge */}
            <motion.div 
              className="flex items-center gap-3 text-[#64748B]"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-2 rounded-full bg-[#16A34A]/10">
                <Shield className="h-5 w-5 text-[#16A34A]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[#16A34A]">100% Secure Transactions</span>
                <span className="text-xs text-[#64748B]">Safe & trusted by thousands of dealers</span>
              </div>
            </motion.div>

            {/* Copyright */}
            <p className="text-[#64748B] text-sm text-center">
              &copy; {year || "2026"} Feenix Repair. All rights reserved.
            </p>

          </div>
        </div>
      </motion.div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-[#1765F5] text-white shadow-lg shadow-[#1765F5]/30 hover:shadow-[#1765F5]/50 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}
