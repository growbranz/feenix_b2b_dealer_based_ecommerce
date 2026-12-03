"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { 
  Mail, Phone, MapPin, ArrowUp, 
  Shield, Headset, ArrowRight, 
  Globe, MessageCircle, Share2, ExternalLink, 
  ChevronRight, Globe2, Send, Link as LinkIcon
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
      className="bg-gradient-to-b from-[#F4F8FF] to-white text-[#101D3A] relative overflow-hidden"
    >
      {/* Background Wave Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="absolute bottom-0 left-0 w-full h-32" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 50C480 40 600 50 720 60C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#E0E7FF"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                {[
                  { icon: Globe2, href: '#', label: 'Website' },
                  { icon: Send, href: '#', label: 'WhatsApp' },
                  { icon: MessageCircle, href: 'https://instagram.com/feenixrepair', label: 'Instagram' },
                  { icon: Share2, href: '#', label: 'Share' },
                  { icon: ExternalLink, href: '#', label: 'External Link' },
                ].map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#1765F5] hover:bg-[#1765F5] text-slate-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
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
                { href: '/categories/display', label: 'Display' },
                { href: '/categories/battery', label: 'Battery' },
                { href: '/categories/camera', label: 'Camera' },
                { href: '/categories/motherboard', label: 'Motherboard' },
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
