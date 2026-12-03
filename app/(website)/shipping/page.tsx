"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Truck,
  Clock,
  Package,
  MapPin,
  AlertCircle,
  CheckCircle2,
  FileText,
  Mail,
  ArrowRight,
} from "lucide-react"

const lastUpdated = "November 8, 2026"

const sections = [
  { id: "overview", title: "Shipping Policy Overview", icon: Truck },
  { id: "coverage", title: "Shipping Coverage", icon: MapPin },
  { id: "timeframe", title: "Delivery Timeframes", icon: Clock },
  { id: "charges", title: "Shipping Charges", icon: Package },
  { id: "tracking", title: "Order Tracking", icon: Package },
  { id: "address", title: "Shipping Address", icon: MapPin },
  { id: "delivery", title: "Delivery Process", icon: Truck },
  { id: "issues", title: "Shipping Issues", icon: AlertCircle },
  { id: "restrictions", title: "Shipping Restrictions", icon: AlertCircle },
  { id: "contact", title: "Contact Us", icon: Mail },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" as const },
}

function Section({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string
  icon: React.ElementType
  title: string
  children: React.ReactNode
}) {
  return (
    <motion.section
      id={id}
      {...fadeUp}
      className="scroll-mt-32 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-poppins)" }}>
          {title}
        </h2>
      </div>
      <div className="space-y-4 text-slate-600 leading-relaxed">{children}</div>
    </motion.section>
  )
}

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative pt-16 pb-14 lg:pt-20 lg:pb-16 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-500/5 rounded-full blur-3xl" />
        </div>
        <div className="container-premium relative z-10 text-center space-y-5 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20"
          >
            <Truck className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600 tracking-wide uppercase">
              Legal
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-slate-900"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Shipping{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              Policy
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-slate-600"
            >
              Information about delivery, shipping charges, and order tracking on Feenix Repair.
            </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2 text-sm text-slate-500 bg-white/70 border border-slate-200 rounded-full px-4 py-1.5"
          >
            <FileText className="w-4 h-4" />
            Last updated: {lastUpdated}
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 lg:py-16">
        <div className="container-premium">
          <div className="grid lg:grid-cols-[260px_1fr] gap-10 items-start">
            {/* Table of Contents */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="hidden lg:block sticky top-32"
            >
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  On this page
                </p>
                <nav className="space-y-1">
                  {sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50/60 transition-colors"
                    >
                      <s.icon className="w-4 h-4 shrink-0" />
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </motion.aside>

            {/* Sections */}
            <div className="space-y-6">
              <Section id="overview" icon={Truck} title="Shipping Policy Overview">
                <p>
                  Feenix Repair is a B2B marketplace connecting dealers across India. Shipping is
                  handled by individual sellers or their designated logistics partners. This policy
                  outlines general shipping practices, delivery timeframes, and what to expect when
                  placing orders on our platform.
                </p>
                <p>
                  Specific shipping options, charges, and delivery times are determined by each seller
                  and are displayed on the product page and at checkout.
                </p>
              </Section>

              <Section id="coverage" icon={MapPin} title="Shipping Coverage">
                <p>
                  Feenix Repair operates across India. Most sellers ship to all major cities, towns,
                  and industrial areas. However, shipping availability may vary based on:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Seller&apos;s operational locations and logistics partnerships</li>
                  <li>Product type (some items may have regional restrictions)</li>
                  <li>Serviceable pin codes of the logistics provider</li>
                  <li>Remote or high-security areas (may have extended delivery times)</li>
                </ul>
                <p>
                  At checkout, enter your pin code to verify if shipping is available to your location.
                </p>
              </Section>

              <Section id="timeframe" icon={Clock} title="Delivery Timeframes">
                <p>
                  Delivery times vary by seller and location. Standard timeframes are:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Metro cities:</span> 2-4 business days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Tier-2 cities:</span> 3-5 business days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Tier-3 and rural areas:</span> 5-7 business
                    days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Remote locations:</span> 7-10 business days
                  </li>
                </ul>
                <p>
                  These are estimates and do not include order processing time (typically 1-2 business
                  days). Sellers may offer express shipping options for faster delivery at additional
                  cost.
                </p>
              </Section>

              <Section id="charges" icon={Package} title="Shipping Charges">
                <p>
                  Shipping charges are determined by sellers and depend on:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Product weight and dimensions</li>
                  <li>Distance between seller and buyer</li>
                  <li>Logistics provider rates</li>
                  <li>Order value (some sellers offer free shipping above a minimum order value)</li>
                </ul>
                <p>
                  Shipping charges are clearly displayed on the product page and calculated at checkout
                  before payment. GST may apply to shipping charges as per regulations.
                </p>
              </Section>

              <Section id="tracking" icon={Package} title="Order Tracking">
                <p>
                  Once an order is shipped, you will receive:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Shipping confirmation email with tracking number</li>
                  <li>Logistics partner name (e.g., Delhivery, BlueDart, DTDC)</li>
                  <li>Expected delivery date</li>
                </ul>
                <p>
                  You can track your order through:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>The Feenix Repair order tracking page</li>
                  <li>The logistics partner&apos;s website using the tracking number</li>
                  <li>Order status updates within your dealer dashboard</li>
                </ul>
              </Section>

              <Section id="address" icon={MapPin} title="Shipping Address">
                <p>
                  Ensure your shipping address is accurate and complete:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Include recipient name, business name (if applicable), and contact number</li>
                  <li>Provide complete address with landmark, building name, floor, and area</li>
                  <li>Use a valid pin code</li>
                  <li>Ensure someone is available at the address to receive the delivery</li>
                </ul>
                <p>
                  Incorrect or incomplete addresses may result in delivery delays, returns, or additional
                  shipping charges. You are responsible for any costs incurred due to address errors.
                </p>
              </Section>

              <Section id="delivery" icon={Truck} title="Delivery Process">
                <p>
                  Upon delivery:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    The logistics partner will attempt delivery to the provided address. If no one is
                    available, they may leave a notification or attempt redelivery
                  </li>
                  <li>
                    For high-value orders, some sellers require signature confirmation or ID proof
                    upon delivery
                  </li>
                  <li>
                    Inspect the package for visible damage before accepting. If damaged, refuse delivery
                    and contact the seller immediately
                  </li>
                  <li>
                    Open the package promptly and verify contents. Report any issues to the seller
                    within 48 hours (see Refund Policy)
                  </li>
                </ul>
              </Section>

              <Section id="issues" icon={AlertCircle} title="Shipping Issues">
                <p>
                  If you encounter shipping issues:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Delayed delivery:</span> Check tracking
                    status and contact the seller if delivery exceeds the estimated timeframe
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Lost shipment:</span> If tracking shows no
                    movement for 7+ days, contact the seller to initiate a tracer or replacement
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Wrong address:</span> If you provided an
                    incorrect address, contact the seller immediately. Changes may not be possible
                    once shipped
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Damaged package:</span> Refuse delivery
                    and document the damage with photos
                  </li>
                </ul>
                <p>
                  For unresolved shipping issues, you may escalate to Feenix Repair support for
                  mediation.
                </p>
              </Section>

              <Section id="restrictions" icon={AlertCircle} title="Shipping Restrictions">
                <p>
                  Certain items may have shipping restrictions:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Batteries:</span> May require special
                    handling or have air shipping restrictions
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Lithium-ion products:</span> Subject to
                    hazardous material regulations
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Large/heavy items:</span> May have limited
                    serviceability or require special logistics
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">High-value items:</span> May require
                    additional insurance or secure delivery options
                  </li>
                </ul>
                <p>
                  Sellers will indicate any shipping restrictions on the product page.
                </p>
              </Section>

              <Section id="contact" icon={Mail} title="Contact Us">
                <p>
                  For shipping-related questions or issues, please contact us:
                </p>
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-2">
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <a href="mailto:feenixrepair@gmail.com" className="text-blue-600 font-medium hover:underline">
                      feenixrepair@gmail.com
                    </a>
                  </p>
                </div>
                <p className="text-sm text-slate-500">
                  For order-specific shipping issues, please contact the seller directly through the
                  platform messaging system.
                </p>
              </Section>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-8 md:p-10 text-center text-white"
          >
            <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
              Shipping questions?
            </h3>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Our support team can help with delivery, tracking, and shipping-related issues.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors"
            >
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
