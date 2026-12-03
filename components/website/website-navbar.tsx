"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, User, LogIn, UserPlus, Sparkles, Home, Layers, Package, Info, Mail, Settings, LogOut, FileText, ChevronRight, ArrowRight, Camera, Battery, Monitor, Speaker, Zap, Cpu, Fingerprint, Smartphone, Mic, ShoppingCart, Smartphone as SmartphoneIcon, Plug, CircuitBoard, LucideIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/contexts/AuthProvider"
import { ChatAvatar } from "@/components/chat/chat-avatar"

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
}

const megaMenuCategories = [
  { id: 'display', name: 'Display', icon: SmartphoneIcon, description: 'Mobile phone displays, touch screens and assemblies.' },
  { id: 'camera', name: 'Camera', icon: Camera, description: 'Front and rear camera modules and lenses.' },
  { id: 'battery', name: 'Battery', icon: Battery, description: 'Lithium-ion batteries and power components.' },
  { id: 'speaker', name: 'Speaker', icon: Speaker, description: 'Speakers, microphones and audio components.' },
  { id: 'charging', name: 'Charging Port', icon: Plug, description: 'Charging ports, flex cables and connectors.' },
  { id: 'motherboard', name: 'Motherboard', icon: CircuitBoard, description: 'Logic boards, ICs and electronic components.' },
  { id: 'fingerprint', name: 'Fingerprint', icon: Fingerprint, description: 'Fingerprint sensors and flex cables.' },
  { id: 'back-panel', name: 'Back Panel', icon: Smartphone, description: 'Back covers, frames and chassis parts.' },
]

const subcategoryProducts = {
  display: [
    { id: 1, name: 'Display Assembly', image: '/images/products/display-assembly.jpg' },
    { id: 2, name: 'Touch Screen', image: '/images/products/touch-screen.jpg' },
    { id: 3, name: 'LCD Display', image: '/images/products/lcd-display.jpg' },
    { id: 4, name: 'Display Glass', image: '/images/products/display-glass.jpg' },
  ],
  camera: [
    { id: 1, name: 'Front Camera', image: '/images/products/front-camera.jpg' },
    { id: 2, name: 'Rear Camera', image: '/images/products/rear-camera.jpg' },
    { id: 3, name: 'Camera Module', image: '/images/products/camera-module.jpg' },
    { id: 4, name: 'Camera Lens', image: '/images/products/camera-lens.jpg' },
  ],
  battery: [
    { id: 1, name: 'Lithium Battery', image: '/images/products/lithium-battery.jpg' },
    { id: 2, name: 'Battery Connector', image: '/images/products/battery-connector.jpg' },
    { id: 3, name: 'Battery Flex', image: '/images/products/battery-flex.jpg' },
    { id: 4, name: 'Power IC', image: '/images/products/power-ic.jpg' },
  ],
  speaker: [
    { id: 1, name: 'Speaker Module', image: '/images/products/speaker-module.jpg' },
    { id: 2, name: 'Microphone', image: '/images/products/microphone.jpg' },
    { id: 3, name: 'Ear Speaker', image: '/images/products/ear-speaker.jpg' },
    { id: 4, name: 'Vibration Motor', image: '/images/products/vibration-motor.jpg' },
  ],
  charging: [
    { id: 1, name: 'Charging Port', image: '/images/products/charging-port.jpg' },
    { id: 2, name: 'Flex Cable', image: '/images/products/flex-cable.jpg' },
    { id: 3, name: 'USB Connector', image: '/images/products/usb-connector.jpg' },
    { id: 4, name: 'Charging IC', image: '/images/products/charging-ic.jpg' },
  ],
  motherboard: [
    { id: 1, name: 'Logic Board', image: '/images/products/logic-board.jpg' },
    { id: 2, name: 'IC Chip', image: '/images/products/ic-chip.jpg' },
    { id: 3, name: 'Capacitor', image: '/images/products/capacitor.jpg' },
    { id: 4, name: 'Connector', image: '/images/products/connector.jpg' },
  ],
  fingerprint: [
    { id: 1, name: 'Fingerprint Sensor', image: '/images/products/fingerprint-sensor.jpg' },
    { id: 2, name: 'Flex Cable', image: '/images/products/fingerprint-flex.jpg' },
    { id: 3, name: 'Home Button', image: '/images/products/home-button.jpg' },
    { id: 4, name: 'Sensor IC', image: '/images/products/sensor-ic.jpg' },
  ],
  'back-panel': [
    { id: 1, name: 'Back Cover', image: '/images/products/back-cover.jpg' },
    { id: 2, name: 'Frame', image: '/images/products/frame.jpg' },
    { id: 3, name: 'Chassis', image: '/images/products/chassis.jpg' },
    { id: 4, name: 'Side Panel', image: '/images/products/side-panel.jpg' },
  ],
}

interface NavbarCategory {
  name: string
  slug: string
  icon: string | null
  count: number
}

interface WebsiteNavbarProps {
  categories: NavbarCategory[]
}

export function WebsiteNavbar({ categories }: WebsiteNavbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, profile, loading, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [categoriesOpen, setCategoriesOpen] = React.useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false)
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = React.useState('display')

  const handleLogout = async () => {
    await logout()
    setProfileDropdownOpen(false)
    router.push("/")
  }

  const getDisplayName = () => {
    if (profile?.business_name) return profile.business_name
    if (profile?.name) return profile.name
    if (user?.email) return user.email
    return "User"
  }

  const getInitials = () => {
    const name = getDisplayName()
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
  }

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/categories', label: 'Categories', icon: Layers },
    { href: '/products', label: 'Products', icon: Package },
    { href: '/about', label: 'About', icon: Info },
    { href: '/contact', label: 'Contact', icon: Mail },
  ]

  const isActiveLink = (href: string) => {
    return pathname === href
  }

  return (
    <>
      {/* Desktop Header */}
      <header className="hidden md:block fixed top-6 left-6 right-6 z-50">
        {/* Background with wave pattern */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#F4F8FF] to-white rounded-[40px] overflow-hidden">
          <svg className="absolute bottom-0 left-0 w-full h-24 opacity-30" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60C240 40 480 80 720 60C960 40 1200 80 1440 60V120H0V60Z" fill="#EAF2FF"/>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto bg-white rounded-[40px] shadow-xl shadow-[#1765F5]/10 border border-[#E4ECF8]">
          <div className="flex items-center justify-between px-8 py-5">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center p-2">
                <img 
                  src="/images/feenix-repair-logo.png" 
                  alt="Feenix Repair" 
                  className="h-12 w-auto max-w-[200px] object-contain"
                />
              </Link>
              {/* Vertical Divider */}
              <div className="w-px h-10 bg-[#E4ECF8] mx-6" />
            </div>

            {/* Navigation */}
            <nav className="flex items-center space-x-2">
              {/* Home - Active State */}
              <Link
                href="/"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold transition-all ${
                  isActiveLink('/')
                    ? 'bg-[#EAF2FF] text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5]'
                }`}
              >
                <Home className="h-5 w-5" />
                <span>Home</span>
              </Link>
              {isActiveLink('/') && (
                <div className="h-0.5 w-full bg-[#1765F5] rounded-full" />
              )}
              
              {/* Categories with Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
              >
                <button
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold transition-all ${
                    categoriesOpen || isActiveLink('/categories')
                      ? 'text-[#1765F5]'
                      : 'text-[#101D3A] hover:text-[#1765F5]'
                  }`}
                >
                  <Layers className="h-5 w-5" />
                  <span>Categories</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {categoriesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[900px] bg-white rounded-[30px] shadow-2xl shadow-[#1765F5]/15 border border-[#DFE8F7] overflow-hidden"
                    >
                      <div className="flex">
                        {/* Left Section - Category Navigation */}
                        <div className="w-[320px] bg-white border-r border-[#DFE8F7] p-4">
                          <div className="space-y-1">
                            {megaMenuCategories.map((category) => {
                              const Icon = category.icon
                              const isSelected = selectedCategory === category.id
                              return (
                                <button
                                  key={category.id}
                                  onClick={() => setSelectedCategory(category.id)}
                                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
                                    isSelected
                                      ? 'bg-[#EAF2FF] text-[#1765F5]'
                                      : 'text-[#101D3A] hover:bg-[#F4F8FF]'
                                  }`}
                                >
                                  <div className="flex items-center gap-3">
                                    <Icon className={`h-5 w-5 ${isSelected ? 'text-[#1765F5]' : 'text-[#64748B]'}`} />
                                    <span className={`font-semibold ${isSelected ? 'text-[#1765F5]' : 'text-[#101D3A]'}`}>{category.name}</span>
                                  </div>
                                  <ChevronRight className={`h-4 w-4 ${isSelected ? 'text-[#1765F5]' : 'text-[#64748B]'}`} />
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        {/* Right Section - Selected Category Content */}
                        <div className="flex-1 p-6">
                          {(() => {
                            const category = megaMenuCategories.find(c => c.id === selectedCategory)
                            const products = subcategoryProducts[selectedCategory as keyof typeof subcategoryProducts] || []
                            const CategoryIcon = category?.icon
                            
                            return (
                              <div className="space-y-6">
                                {/* Category Header */}
                                <div className="flex items-center gap-4">
                                  <div className="p-3 rounded-2xl bg-[#EAF2FF]">
                                    {CategoryIcon && <CategoryIcon className="h-8 w-8 text-[#1765F5]" />}
                                  </div>
                                  <div>
                                    <h3 className="text-2xl font-bold text-[#101D3A]">{category?.name}</h3>
                                    <p className="text-[#64748B]">{category?.description}</p>
                                  </div>
                                </div>

                                {/* Subcategory Product Cards */}
                                <div className="grid grid-cols-4 gap-4">
                                  {products.map((product) => (
                                    <Link
                                      key={product.id}
                                      href={`/products?category=${selectedCategory}&subcategory=${product.id}`}
                                      className="group"
                                    >
                                      <div className="bg-white border border-[#DFE8F7] rounded-[14px] p-3 hover:shadow-lg hover:shadow-[#1765F5]/10 hover:border-[#1765F5]/30 transition-all duration-300">
                                        <div className="aspect-square bg-[#F4F8FF] rounded-xl mb-3 flex items-center justify-center overflow-hidden">
                                          {/* Placeholder for product image */}
                                          <div className="w-full h-full bg-gradient-to-br from-[#EAF2FF] to-[#F4F8FF] flex items-center justify-center">
                                            <Package className="h-12 w-12 text-[#1765F5]/30" />
                                          </div>
                                        </div>
                                        <p className="text-sm font-medium text-[#101D3A] text-center group-hover:text-[#1765F5] transition-colors">{product.name}</p>
                                      </div>
                                    </Link>
                                  ))}
                                </div>

                                {/* Bottom CTA Section */}
                                <Link href={`/products?category=${selectedCategory}`}>
                                  <div className="relative overflow-hidden bg-gradient-to-r from-[#EAF2FF] to-[#F4F8FF] rounded-2xl p-5 border border-[#DFE8F7] hover:border-[#1765F5]/30 transition-all duration-300">
                                    {/* Background Wave Pattern */}
                                    <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M0 50C100 30 200 70 300 50C350 40 380 50 400 50V100H0V50Z" fill="#1765F5"/>
                                    </svg>
                                    <div className="relative flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <Layers className="h-6 w-6 text-[#1765F5]" />
                                        <span className="text-base font-semibold text-[#101D3A]">Explore All {category?.name} Parts</span>
                                      </div>
                                      <div className="p-2 rounded-full bg-[#1765F5] text-white">
                                        <ArrowRight className="h-5 w-5" />
                                      </div>
                                    </div>
                                  </div>
                                </Link>
                              </div>
                            )
                          })()}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Products */}
              <Link
                href="/products"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold transition-all ${
                  isActiveLink('/products')
                    ? 'text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5]'
                }`}
              >
                <Package className="h-5 w-5" />
                <span>Products</span>
              </Link>

              {/* About */}
              <Link
                href="/about"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold transition-all ${
                  isActiveLink('/about')
                    ? 'text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5]'
                }`}
              >
                <Info className="h-5 w-5" />
                <span>About</span>
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold transition-all ${
                  isActiveLink('/contact')
                    ? 'text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5]'
                }`}
              >
                <Mail className="h-5 w-5" />
                <span>Contact</span>
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              {/* Vertical Divider */}
              <div className="w-px h-10 bg-[#E4ECF8]" />
              
              {/* Profile Avatar - Show when logged in */}
              {!loading && user && (
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-3 hover:bg-[#EAF2FF] rounded-full p-2 transition-colors"
                    aria-label="Open profile menu"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#EAF2FF] flex items-center justify-center">
                      <span className="text-[#1765F5] font-semibold text-base">R</span>
                    </div>
                    <ChevronDown className={`h-4 w-4 text-[#101D3A] transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {profileDropdownOpen && (
                      <>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onClick={() => setProfileDropdownOpen(false)}
                          className="fixed inset-0 z-50"
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-[#E4ECF8] overflow-hidden z-50"
                        >
                          <div className="p-4 border-b border-[#E4ECF8]">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 rounded-full bg-[#EAF2FF] flex items-center justify-center">
                                <span className="text-[#1765F5] font-semibold text-lg">R</span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-base font-semibold text-[#101D3A] truncate">{getDisplayName()}</p>
                                <p className="text-sm text-[#64748B] truncate">{user.email}</p>
                              </div>
                            </div>
                          </div>
                          <div className="p-3">
                            {profile?.role === 'DEALER' && (
                              <>
                                <Link
                                  href="/dealer/profile"
                                  className="flex items-center space-x-3 px-4 py-3 text-base text-[#101D3A] rounded-xl hover:bg-[#EAF2FF] transition-colors"
                                  onClick={() => setProfileDropdownOpen(false)}
                                >
                                  <User className="h-5 w-5 text-[#1765F5]" />
                                  <span className="font-medium">My Profile</span>
                                </Link>
                                <Link
                                  href="/dealer/orders"
                                  className="flex items-center space-x-3 px-4 py-3 text-base text-[#101D3A] rounded-xl hover:bg-[#EAF2FF] transition-colors"
                                  onClick={() => setProfileDropdownOpen(false)}
                                >
                                  <Package className="h-5 w-5 text-[#1765F5]" />
                                  <span className="font-medium">My Orders</span>
                                </Link>
                                <Link
                                  href="/dealer/my-enquiries"
                                  className="flex items-center space-x-3 px-4 py-3 text-base text-[#101D3A] rounded-xl hover:bg-[#EAF2FF] transition-colors"
                                  onClick={() => setProfileDropdownOpen(false)}
                                >
                                  <FileText className="h-5 w-5 text-[#1765F5]" />
                                  <span className="font-medium">My Enquiries</span>
                                </Link>
                              </>
                            )}
                            <Link
                              href="/dealer/settings"
                              className="flex items-center space-x-3 px-4 py-3 text-base text-[#101D3A] rounded-xl hover:bg-[#EAF2FF] transition-colors"
                              onClick={() => setProfileDropdownOpen(false)}
                            >
                              <Settings className="h-5 w-5 text-[#1765F5]" />
                              <span className="font-medium">Settings</span>
                            </Link>
                            <div className="border-t border-[#E4ECF8] my-2" />
                            <button
                              onClick={handleLogout}
                              className="flex items-center space-x-3 w-full px-4 py-3 text-base text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
                            >
                              <LogOut className="h-5 w-5" />
                              <span className="font-medium">Logout</span>
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Auth Buttons - Show when logged out */}
              {!loading && !user && (
                <div className="flex items-center space-x-3">
                  <Link href="/auth/login">
                    <Button variant="outline" size="sm" className="gap-2 rounded-full border-[#E4ECF8] text-[#101D3A] hover:bg-[#EAF2FF] font-semibold">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button size="sm" className="gap-2 rounded-full bg-[#1765F5] hover:bg-[#0D47C1] text-white font-semibold">
                      <UserPlus className="h-4 w-4" />
                      Register
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-4 left-4 right-4 z-50">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center rounded-xl bg-white p-1.5 shadow-sm border border-slate-100">
              <img 
                src="/images/feenix-repair-logo.png" 
                alt="Feenix Repair" 
                className="h-9 w-auto max-w-[150px] object-contain"
              />
            </Link>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {/* Profile Avatar - Show when logged in */}
              {!loading && user && (
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  aria-label="Open menu"
                >
                  <ChatAvatar
                    name={getDisplayName()}
                    url={profile?.profile_image}
                    size="md"
                  />
                </button>
              )}

              {/* Menu Button - Show when logged out or as fallback */}
              {(loading || !user) && (
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  aria-label="Open menu"
                >
                  {mobileMenuOpen ? (
                    <X className="h-6 w-6 text-slate-700" />
                  ) : (
                    <Menu className="h-6 w-6 text-slate-700" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile/Tablet Sidebar Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white rounded-r-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="flex flex-col h-full">
                {/* Sidebar Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                  <Link href="/" className="flex items-center rounded-xl bg-white p-1.5 shadow-sm border border-slate-100" onClick={() => setMobileMenuOpen(false)}>
                    <img 
                      src="/images/feenix-repair-logo.png" 
                      alt="Feenix Repair" 
                      className="h-9 w-auto max-w-[150px] object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5 text-slate-700" />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
                  {navItems.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                            hoveredLink === item.label
                              ? 'bg-blue-50 text-blue-600'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                          onClick={() => setMobileMenuOpen(false)}
                          onMouseEnter={() => setHoveredLink(item.label)}
                          onMouseLeave={() => setHoveredLink(null)}
                        >
                          <Icon className="h-5 w-5" />
                          <span className="font-medium">{item.label}</span>
                          {item.label === 'Categories' && (
                            <ChevronDown className="h-4 w-4 ml-auto" />
                          )}
                        </Link>
                      </motion.div>
                    )
                  })}
                </nav>

                {/* Auth Buttons */}
                <div className="p-4 border-t border-slate-100 space-y-3">
                  {!loading && !user ? (
                    <>
                      <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                        <Button variant="outline" className="w-full gap-2 rounded-full border-slate-200 text-slate-700 hover:bg-slate-50">
                          <LogIn className="h-4 w-4" />
                          Login
                        </Button>
                      </Link>
                      <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                          <UserPlus className="h-4 w-4" />
                          Register
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center space-x-3 px-4 py-3">
                        <ChatAvatar
                          name={getDisplayName()}
                          url={profile?.profile_image}
                          size="md"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{getDisplayName()}</p>
                          <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                        </div>
                      </div>
                      {profile?.role === 'DEALER' && (
                        <>
                          <Link
                            href="/dealer/profile"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <User className="h-5 w-5" />
                            <span>My Profile</span>
                          </Link>
                          <Link
                            href="/dealer/orders"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <ShoppingCart className="h-5 w-5" />
                            <span>My Orders</span>
                          </Link>
                          <Link
                            href="/dealer/my-enquiries"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <FileText className="h-5 w-5" />
                            <span>My Enquiries</span>
                          </Link>
                        </>
                      )}
                      <Link
                        href="/dealer/settings"
                        className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Settings className="h-5 w-5" />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout()
                          setMobileMenuOpen(false)
                        }}
                        className="flex items-center space-x-3 w-full px-4 py-3 text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

