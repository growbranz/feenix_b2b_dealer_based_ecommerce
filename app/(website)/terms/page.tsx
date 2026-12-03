"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  FileText,
  Scale,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Users,
  Package,
  CreditCard,
  Shield,
  Mail,
  ArrowRight,
} from "lucide-react"

const lastUpdated = "November 8, 2026"

const sections = [
  { id: "acceptance", title: "Acceptance of Terms", icon: CheckCircle2 },
  { id: "eligibility", title: "Eligibility & Account", icon: Users },
  { id: "dealer-approval", title: "Dealer Approval Process", icon: Shield },
  { id: "products", title: "Products & Listings", icon: Package },
  { id: "orders", title: "Orders & Payments", icon: CreditCard },
  { id: "pricing", title: "Pricing & Taxes", icon: Scale },
  { id: "prohibited", title: "Prohibited Activities", icon: XCircle },
  { id: "intellectual-property", title: "Intellectual Property", icon: FileText },
  { id: "liability", title: "Limitation of Liability", icon: AlertCircle },
  { id: "termination", title: "Account Termination", icon: XCircle },
  { id: "disputes", title: "Dispute Resolution", icon: Scale },
  { id: "changes", title: "Modifications to Terms", icon: FileText },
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

export default function TermsPage() {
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
            <Scale className="w-4 h-4 text-blue-600" />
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
            Terms of{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              Service
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-slate-600"
            >
              Rules and guidelines for using the Feenix Repair B2B marketplace.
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
              <Section id="acceptance" icon={CheckCircle2} title="Acceptance of Terms">
                <p>
                  By accessing or using Feenix Repair (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), you agree to be bound by
                  these Terms of Service. If you do not agree to these terms, please do not use our
                  platform. We reserve the right to modify these terms at any time, and your continued
                  use constitutes acceptance of the updated terms.
                </p>
              </Section>

              <Section id="eligibility" icon={Users} title="Eligibility & Account">
                <p>
                  Feenix Repair is a B2B marketplace intended for registered businesses, repair shops,
                  dealers, and technicians. By using our platform, you represent that:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>You are at least 18 years of age and legally competent to enter into contracts</li>
                  <li>You are authorized to act on behalf of a registered business entity</li>
                  <li>Your business is legally registered and operates in compliance with applicable laws</li>
                  <li>All information you provide is accurate, complete, and current</li>
                </ul>
                <p>
                  You are responsible for maintaining the confidentiality of your account credentials and
                  for all activities that occur under your account. Notify us immediately if you suspect
                  unauthorized access.
                </p>
              </Section>

              <Section id="dealer-approval" icon={Shield} title="Dealer Approval Process">
                <p>
                  To sell products on Feenix Repair, you must complete the dealer registration process
                  and obtain approval from our admin team. Approval is at our sole discretion and may
                  be granted, denied, or revoked based on:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Verification of business registration documents</li>
                  <li>Quality and authenticity of products offered</li>
                  <li>Compliance with our seller standards and policies</li>
                  <li>Business reputation and track record</li>
                </ul>
                <p>
                  Dealer accounts have three status levels: PENDING, VERIFIED, and SUSPENDED. Only
                  VERIFIED dealers can list products and receive orders.
                </p>
              </Section>

              <Section id="products" icon={Package} title="Products & Listings">
                <p>
                  Dealers are responsible for ensuring that all product listings are accurate, complete,
                  and comply with applicable laws. Listings must include:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Accurate product descriptions, specifications, and images</li>
                  <li>Correct pricing and stock availability</li>
                  <li>Clear categorization and attributes</li>
                  <li>Authenticity guarantees for branded products</li>
                </ul>
                <p>
                  Prohibited listings include counterfeit or unauthorized products, stolen goods, items
                  that violate intellectual property rights, and any products that are illegal or
                  hazardous. We reserve the right to remove any listing that violates these rules.
                </p>
              </Section>

              <Section id="orders" icon={CreditCard} title="Orders & Payments">
                <p>
                  When you place an order, you are making an offer to purchase. The seller may accept
                  or reject your order. Orders are confirmed only when the seller accepts and payment
                  is successfully processed.
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Payments are processed securely through Razorpay</li>
                  <li>Prices are displayed in INR and are inclusive of applicable taxes unless stated otherwise</li>
                  <li>Payment must be received before order fulfillment</li>
                  <li>Order cancellations may be subject to our Refund Policy</li>
                </ul>
                <p>
                  We act as a marketplace and do not take title to goods. Sales contracts are directly
                  between buyers and sellers.
                </p>
              </Section>

              <Section id="pricing" icon={Scale} title="Pricing & Taxes">
                <p>
                  All prices listed on the platform are in Indian Rupees (INR). Dealers set their own
                  prices, subject to our platform guidelines. Prices may change without notice.
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>GST is included in product prices where applicable</li>
                  <li>Dealers are responsible for issuing valid GST invoices</li>
                  <li>Shipping charges are additional unless specified as free shipping</li>
                  <li>Any discounts or promotions are at the seller&apos;s discretion</li>
                </ul>
              </Section>

              <Section id="prohibited" icon={XCircle} title="Prohibited Activities">
                <p>You may not use Feenix Repair for any of the following:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Creating false accounts or impersonating others</li>
                  <li>Manipulating prices, ratings, reviews, or inventory</li>
                  <li>Circumventing our fees or payment systems</li>
                  <li>Using the platform for fraudulent or illegal activities</li>
                  <li>Reverse-engineering, scraping, or interfering with platform operations</li>
                  <li>Harassing, abusing, or threatening other users</li>
                  <li>Violating any applicable laws or regulations</li>
                </ul>
              </Section>

              <Section id="intellectual-property" icon={FileText} title="Intellectual Property">
                <p>
                  Feenix Repair, its logo, design, and content are owned by us or our licensors and
                  protected by intellectual property laws. You may not use, reproduce, or distribute
                  our content without permission.
                </p>
                <p>
                  Dealers warrant that they have the right to sell all products listed and that such
                  sales do not infringe any third-party intellectual property rights. We will not be
                  liable for any infringement claims arising from dealer activities.
                </p>
              </Section>

              <Section id="liability" icon={AlertCircle} title="Limitation of Liability">
                <p>
                  Feenix Repair is provided on an &quot;as is&quot; and &quot;as available&quot; basis. We do not guarantee
                  uninterrupted or error-free operation. To the maximum extent permitted by law, we
                  disclaim all warranties, express or implied.
                </p>
                <p>
                  We are not liable for:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Product quality, authenticity, or defects (these are seller responsibilities)</li>
                  <li>Delays or failures in shipping or delivery</li>
                  <li>Losses arising from payment processing issues</li>
                  <li>Any indirect, incidental, or consequential damages</li>
                </ul>
                <p>
                  Our total liability is limited to the amount you paid for the specific transaction
                  giving rise to the claim.
                </p>
              </Section>

              <Section id="termination" icon={XCircle} title="Account Termination">
                <p>
                  We reserve the right to suspend or terminate your account at any time, with or without
                  notice, for:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Violation of these Terms of Service</li>
                  <li>Fraudulent or suspicious activity</li>
                  <li>Failure to maintain dealer verification requirements</li>
                  <li>Non-payment of fees or charges</li>
                  <li>Any reason we deem necessary to protect the platform or its users</li>
                </ul>
                <p>
                  Upon termination, your right to use the platform ceases immediately. We may retain
                  your data as required by law.
                </p>
              </Section>

              <Section id="disputes" icon={Scale} title="Dispute Resolution">
                <p>
                  Any disputes arising from your use of Feenix Repair shall be governed by the laws of
                  India. Courts in New Delhi shall have exclusive jurisdiction.
                </p>
                <p>
                  We encourage users to resolve disputes amicably through our internal resolution
                  process before pursuing legal action.
                </p>
              </Section>

              <Section id="changes" icon={FileText} title="Modifications to Terms">
                <p>
                  We may revise these Terms of Service at any time. Significant changes will be
                  communicated via email or through a notice on the platform. Your continued use after
                  changes take effect constitutes acceptance of the revised terms.
                </p>
              </Section>

              <Section id="contact" icon={Mail} title="Contact Us">
                <p>
                  If you have questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-2">
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <a href="mailto:feenixrepair@gmail.com" className="text-blue-600 font-medium hover:underline">
                      feenixrepair@gmail.com
                    </a>
                  </p>
                </div>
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
              Questions about our terms?
            </h3>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Our team is happy to clarify any aspect of these Terms of Service.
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
