"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, User, LogIn, UserPlus, Home, Layers, Package, Info, Mail, Settings, LogOut, FileText, ArrowRight, ShoppingCart } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/contexts/AuthProvider"
import { ChatAvatar } from "@/components/chat/chat-avatar"
import { GlobalSearch } from "@/components/website/global-search"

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
  const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false)
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null)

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
          <div className="flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-3 transition-transform hover:scale-105">
                <img
                  src="/images/feenix-repair-logo.png"
                  alt="Feenix Repair"
                  className="h-14 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex items-center space-x-1">
              {/* Home - Active State */}
              <Link
                href="/"
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActiveLink('/')
                    ? 'bg-[#EAF2FF] text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5] hover:bg-[#F4F8FF] hover:scale-105'
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>

              {/* Products */}
              <Link
                href="/products"
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActiveLink('/products')
                    ? 'bg-[#EAF2FF] text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5] hover:bg-[#F4F8FF] hover:scale-105'
                }`}
              >
                <Package className="h-4 w-4" />
                <span>Products</span>
              </Link>

              {/* About */}
              <Link
                href="/about"
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActiveLink('/about')
                    ? 'bg-[#EAF2FF] text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5] hover:bg-[#F4F8FF] hover:scale-105'
                }`}
              >
                <Info className="h-4 w-4" />
                <span>About</span>
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  isActiveLink('/contact')
                    ? 'bg-[#EAF2FF] text-[#1765F5]'
                    : 'text-[#101D3A] hover:text-[#1765F5] hover:bg-[#F4F8FF] hover:scale-105'
                }`}
              >
                <Mail className="h-4 w-4" />
                <span>Contact</span>
              </Link>
            </nav>

            {/* Global Search */}
            <div className="flex-1 max-w-lg mx-6">
              <GlobalSearch />
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-3">
              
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
                            {profile?.role === 'ADMIN' && (
                              <>
                                <Link
                                  href="/admin/profile"
                                  className="flex items-center space-x-3 px-4 py-3 text-base text-[#101D3A] rounded-xl hover:bg-[#EAF2FF] transition-colors"
                                  onClick={() => setProfileDropdownOpen(false)}
                                >
                                  <User className="h-5 w-5 text-[#1765F5]" />
                                  <span className="font-medium">Profile</span>
                                </Link>
                                <Link
                                  href="/admin"
                                  className="flex items-center space-x-3 px-4 py-3 text-base text-[#101D3A] rounded-xl hover:bg-[#EAF2FF] transition-colors"
                                  onClick={() => setProfileDropdownOpen(false)}
                                >
                                  <Package className="h-5 w-5 text-[#1765F5]" />
                                  <span className="font-medium">Admin Dashboard</span>
                                </Link>
                              </>
                            )}
                            <Link
                              href={profile?.role === 'ADMIN' ? '/admin/settings' : '/dealer/settings'}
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
                    <Button variant="outline" size="sm" className="gap-2 rounded-full border-2 border-[#1765F5] text-[#1765F5] hover:bg-[#EAF2FF] font-semibold px-5 transition-all hover:scale-105">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button size="sm" className="gap-2 rounded-full bg-[#1765F5] hover:bg-[#0D47C1] text-white font-semibold px-5 transition-all hover:scale-105 shadow-lg shadow-[#1765F5]/25">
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
          <div className="flex items-center justify-between px-4 py-3 pr-5">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img
                src="/images/feenix-repair-logo.png"
                alt="Feenix Repair"
                className="h-10 w-auto object-contain"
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
                  className="p-2.5 hover:bg-slate-100 rounded-full transition-colors"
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
                  <Link href="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
                    <img
                      src="/images/feenix-repair-logo.png"
                      alt="Feenix Repair"
                      className="h-10 w-auto object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5 text-slate-700" />
                  </button>
                </div>

                {/* Global Search */}
                <div className="px-4 py-4">
                  <GlobalSearch />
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
                        <Button variant="outline" className="w-full gap-2 rounded-full border-2 border-[#1765F5] text-[#1765F5] hover:bg-[#EAF2FF] font-semibold">
                          <LogIn className="h-4 w-4" />
                          Login
                        </Button>
                      </Link>
                      <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
                        <Button className="w-full gap-2 rounded-full bg-[#1765F5] hover:bg-[#0D47C1] text-white font-semibold">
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
                      {profile?.role === 'ADMIN' && (
                        <>
                          <Link
                            href="/admin/profile"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <User className="h-5 w-5" />
                            <span>Profile</span>
                          </Link>
                          <Link
                            href="/admin"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <Package className="h-5 w-5" />
                            <span>Admin Dashboard</span>
                          </Link>
                        </>
                      )}
                      <Link
                        href={profile?.role === 'ADMIN' ? '/admin/settings' : '/dealer/settings'}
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

