"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Shield,
  Database,
  Share2,
  Lock,
  Eye,
  Trash2,
  Cookie,
  Mail,
  FileText,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

const lastUpdated = "November 8, 2026"

const sections = [
  { id: "introduction", title: "Introduction", icon: FileText },
  { id: "information-we-collect", title: "Information We Collect", icon: Database },
  { id: "how-we-use", title: "How We Use Your Information", icon: Eye },
  { id: "sharing", title: "Information Sharing", icon: Share2 },
  { id: "data-security", title: "Data Security", icon: Lock },
  { id: "data-retention", title: "Data Retention", icon: Database },
  { id: "your-rights", title: "Your Rights", icon: CheckCircle2 },
  { id: "cookies", title: "Cookies & Tracking", icon: Cookie },
  { id: "third-party", title: "Third-Party Services", icon: Share2 },
  { id: "children", title: "Children's Privacy", icon: Shield },
  { id: "changes", title: "Changes to This Policy", icon: FileText },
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

export default function PrivacyPage() {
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
            <Shield className="w-4 h-4 text-blue-600" />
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
            Privacy{" "}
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
            How Feenix Repair collects, uses, and protects your personal and business information.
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
              <Section id="introduction" icon={FileText} title="Introduction">
                <p>
                  Feenix Repair (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates a B2B marketplace
                  connecting mobile repair dealers, technicians, and suppliers. This Privacy Policy
                  explains what information we collect when you use our website, dealer portal, and
                  admin dashboard, how we use it, and the choices you have.
                </p>
                <p>
                  By accessing or using Feenix Repair, you agree to the practices described in this
                  policy. If you do not agree, please do not use our services.
                </p>
              </Section>

              <Section id="information-we-collect" icon={Database} title="Information We Collect">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Account & Business Information</h3>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>Name, email address, phone number, and password (stored securely hashed)</li>
                    <li>Business name, GST number, and business address</li>
                    <li>Dealer verification documents (business registration, ID proofs) submitted during approval</li>
                    <li>Role and dealer status associated with your account</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Transaction & Order Data</h3>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>Orders placed, products purchased, quantities, and order history</li>
                    <li>Delivery addresses and shipping details</li>
                    <li>Payment transaction references processed by our payment partner (we do not store full card or UPI credentials)</li>
                    <li>Invoices and billing records</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Usage & Technical Data</h3>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>Pages visited, features used, and session activity</li>
                    <li>IP address, browser type, device information, and operating system</li>
                    <li>Cookies and similar tracking technologies (see Cookies section)</li>
                  </ul>
                </div>
              </Section>

              <Section id="how-we-use" icon={Eye} title="How We Use Your Information">
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>To create and manage your account and authenticate your identity</li>
                  <li>To verify and approve dealer registrations</li>
                  <li>To process orders, payments, and deliveries between dealers</li>
                  <li>To provide customer support and respond to inquiries</li>
                  <li>To send order updates, invoices, and service notifications</li>
                  <li>To detect and prevent fraud, abuse, and security incidents</li>
                  <li>To improve our platform, analyze usage trends, and develop new features</li>
                  <li>To comply with legal, tax, and regulatory obligations</li>
                </ul>
              </Section>

              <Section id="sharing" icon={Share2} title="Information Sharing">
                <p>We do not sell your personal information. We share data only in these circumstances:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Between dealers:</span> When you place
                    an order, the seller dealer receives the information needed to fulfil it (your
                    business name, delivery address, and order details).
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Service providers:</span> We use
                    Supabase (database & authentication), Razorpay (payment processing), and shipping
                    partners to operate the platform. They process data only as needed to provide
                    their services.
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Legal requirements:</span> We may
                    disclose information if required by law, court order, or to protect the rights
                    and safety of Feenix Repair, our users, or the public.
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Business transfers:</span> In the
                    event of a merger, acquisition, or sale of assets, your information may be
                    transferred as part of that transaction.
                  </li>
                </ul>
              </Section>

              <Section id="data-security" icon={Lock} title="Data Security">
                <p>
                  We implement industry-standard security measures to protect your information,
                  including encrypted connections (HTTPS), secure password hashing, row-level
                  database access controls, and role-based access to admin and dealer data.
                </p>
                <p>
                  However, no method of transmission or storage is 100% secure. While we strive to
                  protect your data, we cannot guarantee absolute security. You are responsible for
                  keeping your login credentials confidential.
                </p>
              </Section>

              <Section id="data-retention" icon={Database} title="Data Retention">
                <p>
                  We retain your personal information for as long as your account is active or as
                  needed to provide our services. Order, invoice, and transaction records are
                  retained for the period required by applicable tax and accounting laws (typically
                  7–8 years in India).
                </p>
                <p>
                  Dealer verification documents are retained while your dealer account is active
                  and for a reasonable period thereafter for audit and compliance purposes.
                </p>
              </Section>

              <Section id="your-rights" icon={CheckCircle2} title="Your Rights">
                <p>
                  Under applicable data protection laws (including India&apos;s Digital Personal Data
                  Protection Act, 2023), you have the right to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Access the personal data we hold about you</li>
                  <li>Request correction of inaccurate or incomplete data</li>
                  <li>Request deletion of your personal data (subject to legal retention requirements)</li>
                  <li>Withdraw consent for data processing where consent is the basis</li>
                  <li>Request a copy of your data in a portable format</li>
                  <li>Object to or restrict certain processing activities</li>
                </ul>
                <p>
                  To exercise any of these rights, contact us at{" "}
                  <a href="mailto:feenixrepair@gmail.com" className="text-blue-600 font-medium hover:underline">
                    feenixrepair@gmail.com
                  </a>
                  . We will respond within a reasonable timeframe.
                </p>
              </Section>

              <Section id="cookies" icon={Cookie} title="Cookies & Tracking">
                <p>
                  We use cookies and similar technologies to keep you signed in, remember your
                  preferences, and understand how the platform is used. Cookies are small files
                  stored on your device.
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Essential cookies:</span> Required
                    for authentication, session management, and security. These cannot be disabled.
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Preference cookies:</span> Remember
                    settings such as theme and language.
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Analytics cookies:</span> Help us
                    understand usage patterns to improve the platform.
                  </li>
                </ul>
                <p>
                  You can control cookies through your browser settings, though disabling essential
                  cookies may prevent you from using certain features.
                </p>
              </Section>

              <Section id="third-party" icon={Share2} title="Third-Party Services">
                <p>Our platform integrates with the following third-party services:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <span className="font-medium text-slate-800">Supabase</span> — database,
                    authentication, and file storage
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Razorpay</span> — payment
                    processing. Payment data is handled directly by Razorpay under their own privacy
                    policy.
                  </li>
                  <li>
                    <span className="font-medium text-slate-800">Shipping & logistics partners</span>{" "}
                    — receive delivery details necessary to fulfil your orders.
                  </li>
                </ul>
                <p>
                  These services have their own privacy policies governing how they handle your
                  data. We encourage you to review them.
                </p>
              </Section>

              <Section id="children" icon={Shield} title="Children's Privacy">
                <p>
                  Feenix Repair is a B2B platform intended for businesses and professionals. It is
                  not directed at individuals under 18 years of age, and we do not knowingly collect
                  personal information from children. If we become aware that a child has provided
                  us with personal data, we will delete it promptly.
                </p>
              </Section>

              <Section id="changes" icon={FileText} title="Changes to This Policy">
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our
                  practices, technology, or legal requirements. The &quot;Last updated&quot; date at the
                  top of this page shows when it was last revised.
                </p>
                <p>
                  For significant changes, we will notify you via email or through a notice on the
                  platform. Continued use of Feenix Repair after changes take effect constitutes
                  acceptance of the updated policy.
                </p>
              </Section>

              <Section id="contact" icon={Mail} title="Contact Us">
                <p>
                  If you have questions, concerns, or requests regarding this Privacy Policy or our
                  data practices, please reach out to us:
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
                  We aim to respond to all privacy-related inquiries within 7 business days.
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
              Questions about your data?
            </h3>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Our team is happy to help with any privacy concerns or data requests.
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
