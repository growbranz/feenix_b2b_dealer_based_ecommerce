"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  RotateCcw,
  Clock,
  AlertCircle,
  Package,
  CreditCard,
  CheckCircle2,
  XCircle,
  FileText,
  Mail,
  ArrowRight,
} from "lucide-react"

const lastUpdated = "November 8, 2026"

const sections = [
  { id: "overview", title: "Refund Policy Overview", icon: RotateCcw },
  { id: "eligible", title: "Eligible Refunds", icon: CheckCircle2 },
  { id: "ineligible", title: "Non-Refundable Items", icon: XCircle },
  { id: "timeframe", title: "Refund Timeframe", icon: Clock },
  { id: "process", title: "Refund Process", icon: FileText },
  { id: "cancellations", title: "Order Cancellations", icon: XCircle },
  { id: "damaged", title: "Damaged or Defective Items", icon: AlertCircle },
  { id: "shipping", title: "Return Shipping", icon: Package },
  { id: "payment", title: "Refund Method", icon: CreditCard },
  { id: "exceptions", title: "Exceptions", icon: AlertCircle },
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

export default function RefundPage() {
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
            <RotateCcw className="w-4 h-4 text-blue-600" />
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
            Refund{" "}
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
              Our policy for returns, cancellations, and refunds on the Feenix Repair marketplace.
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
              <Section id="overview" icon={RotateCcw} title="Refund Policy Overview">
                <p>
                  At Feenix Repair, we strive to ensure that every transaction on our B2B marketplace
                  is satisfactory. This Refund Policy outlines the conditions under which refunds are
                  issued for orders placed through our platform.
                </p>
                <p>
                  Please note that Feenix Repair acts as a marketplace connecting buyers and sellers.
                  Refund eligibility and processing are subject to the seller&apos;s policies and our
                  platform guidelines outlined below.
                </p>
              </Section>

              <Section id="eligible" icon={CheckCircle2} title="Eligible Refunds">
                <p>Refunds may be issued in the following circumstances:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Damaged or defective products:</span> Items
                    received in damaged, defective, or non-functional condition
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Wrong product shipped:</span> The item
                    delivered does not match the ordered product (different model, specification, or
                    quantity)
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Counterfeit or inauthentic items:</span>
                    Products that are counterfeit or not as described
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Order cancellation:</span> Cancellations
                    made before the seller has shipped the item (see Order Cancellations section)
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Non-delivery:</span> Orders that are not
                    delivered within the specified timeframe and tracking shows no movement
                  </li>
                </ul>
              </Section>

              <Section id="ineligible" icon={XCircle} title="Non-Refundable Items">
                <p>The following items are generally not eligible for refunds:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Items that have been installed, used, or modified after delivery</li>
                  <li>Products with removed or damaged warranty seals</li>
                  <li>Items returned without original packaging or accessories</li>
                  <li>Custom or special-order products manufactured to your specifications</li>
                  <li>Software, digital downloads, or license keys once activated</li>
                  <li>Items returned beyond the specified refund window</li>
                </ul>
              </Section>

              <Section id="timeframe" icon={Clock} title="Refund Timeframe">
                <p>
                  Refund requests must be submitted within the following timeframes from the date of
                  delivery:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Damaged/defective items:</span> 7 days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Wrong product shipped:</span> 7 days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Counterfeit items:</span> 14 days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Non-delivery:</span> 30 days from order
                    date
                  </li>
                </ul>
                <p>
                  Requests submitted after these timeframes may be reviewed on a case-by-case basis
                  but are not guaranteed to be approved.
                </p>
              </Section>

              <Section id="process" icon={FileText} title="Refund Process">
                <p>To request a refund, follow these steps:</p>
                <ol className="list-decimal pl-5 space-y-1.5">
                  <li>Contact the seller directly through the platform&apos;s messaging system</li>
                  <li>Provide order details and describe the issue with photos or video evidence if applicable</li>
                  <li>The seller will review your request and respond within 2-3 business days</li>
                  <li>If approved, the seller will provide return shipping instructions (if applicable)</li>
                  <li>Once the seller receives and verifies the returned item, the refund will be processed</li>
                </ol>
                <p>
                  If the seller does not respond or denies a valid refund request, you may escalate the
                  dispute to Feenix Repair support for mediation.
                </p>
              </Section>

              <Section id="cancellations" icon={XCircle} title="Order Cancellations">
                <p>
                  You may cancel an order under the following conditions:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Before shipping:</span> Full refund
                    with no cancellation fee
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">After shipping but before delivery:</span>
                    Cancellation is at the seller&apos;s discretion. If approved, a refund may be issued
                    minus shipping costs
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">After delivery:</span> Treated as a
                    return request under the Refund Policy
                  </li>
                </ul>
                <p>
                  Sellers may refuse cancellations for custom orders or items already in transit.
                </p>
              </Section>

              <Section id="damaged" icon={AlertCircle} title="Damaged or Defective Items">
                <p>
                  If you receive a damaged or defective item, you must:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Document the damage with clear photos or video upon opening the package</li>
                  <li>Report the issue to the seller within 48 hours of delivery</li>
                  <li>Retain all original packaging and accessories</li>
                  <li>Follow the seller&apos;s return instructions (if applicable)</li>
                </ul>
                <p>
                  Failure to report damage within 48 hours may void your refund eligibility.
                </p>
              </Section>

              <Section id="shipping" icon={Package} title="Return Shipping">
                <p>
                  Return shipping costs are handled as follows:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Seller error:</span> If the refund is due
                    to seller error (wrong item, damaged item, defective), the seller bears the return
                    shipping cost
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Buyer preference:</span> If you are
                    returning an item for reasons other than seller error, you are responsible for
                    return shipping costs
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Non-delivery claims:</span> No return
                    shipping is required; the seller initiates a refund or replacement
                  </li>
                </ul>
                <p>
                  Use a trackable shipping method for returns. Lost return shipments are the buyer&apos;s
                  responsibility unless the seller provided the shipping label.
                </p>
              </Section>

              <Section id="payment" icon={CreditCard} title="Refund Method">
                <p>
                  Refunds are processed to the original payment method used for the purchase:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">UPI/Bank transfer:</span> Refunded to the
                    original UPI ID or bank account. Processing time: 5-7 business days
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Credit/Debit card:</span> Refunded to the
                    original card. Processing time: 7-10 business days, depending on your bank
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Wallet:</span> Refunded to your Feenix
                    Repair wallet balance (if applicable) for immediate use on future orders
                  </li>
                </ul>
                <p>
                  You will receive an email notification when the refund is initiated and when it is
                  completed.
                </p>
              </Section>

              <Section id="exceptions" icon={AlertCircle} title="Exceptions">
                <p>
                  Feenix Repair reserves the right to modify refund eligibility on a case-by-case
                  basis for:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>High-value orders requiring special verification</li>
                  <li>Disputes involving seller insolvency or account suspension</li>
                  <li>Force majeure events (natural disasters, strikes, government restrictions)</li>
                  <li>Unusual account activity or suspected fraud</li>
                </ul>
              </Section>

              <Section id="contact" icon={Mail} title="Contact Us">
                <p>
                  If you have questions about refunds or need assistance with a refund request, please
                  contact us:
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
                  Please include your order ID and seller details in all refund-related communications.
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
              Need help with a refund?
            </h3>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Our support team is here to assist with any refund or return issues.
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
