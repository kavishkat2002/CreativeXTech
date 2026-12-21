import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CreditCard,
  Headphones,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ECOMMERCE_FAQS } from "@/lib/lab-faqs";
import { EcommerceFaqClient } from "@/components/lab/ecommerce-faq-client";
import { LabLogo } from "@/components/lab/lab-logo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export const metadata: Metadata = {
  title: "E-Commerce Website Packages in Sri Lanka — 2027 Store Pricing | CreativeX Lab",
  description:
    "Compare CreativeX Lab 2027 e-commerce website packages in Sri Lanka — from LKR 34,500 starter online stores to LKR 175,000 flagship retail platforms with PayHere, Koko, COD & courier workflows.",
  alternates: { canonical: `${SITE_URL}/lab/ecommerce` },
  openGraph: {
    title: "E-Commerce Website Packages in Sri Lanka — 2027 Store Pricing | CreativeX Lab",
    description:
      "Complete online store packages engineered for Sri Lankan brands — local card payments, BNPL, inventory management, automated invoices, and 1st-year managed cloud hosting.",
    url: `${SITE_URL}/lab/ecommerce`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "E-Commerce Website Packages in Sri Lanka — CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Website Packages in Sri Lanka — 2027 Store Pricing | CreativeX Lab",
    description:
      "Complete online store packages engineered for Sri Lankan brands — local card payments, BNPL, inventory management, automated invoices, and 1st-year managed cloud hosting.",
    images: ["/og.png"],
  },
};

interface EcommercePlan {
  id: string;
  tierTag: string;
  name: string;
  price: string;
  compareAt: string;
  savingsBadge: string;
  popular?: boolean;
  summary: string;
  ctaLabel: string;
  delivery: string;
  features: string[];
}

const ECOMMERCE_PLANS: EcommercePlan[] = [
  {
    id: "store-launch",
    tierTag: "STARTER",
    name: "Store Launch Plan",
    price: "LKR 34,500",
    compareAt: "LKR 48,000",
    savingsBadge: "SAVE 28%",
    summary:
      "Built for Instagram, Facebook, and WhatsApp sellers moving into their first automated online store.",
    ctaLabel: "Get Started",
    delivery: "5 – 7 Working Days",
    features: [
      "Up to 05 Custom Web Pages + Full Shop Page",
      'Free ".com" Domain Registration (1st Year)',
      "High-Speed Managed WordPress Hosting (1st Year)",
      "Free HTTPS SSL Certificate Installation",
      "Clean Brand Styling & Theme Customization",
      "100% Mobile-First Responsive Checkout",
      "01 Business Email Account",
      "Hero Promotional Banner / Campaign Slider",
      "01 Storefront Language (English)",
      "Payment Gateway, Bank Transfer & COD Integration",
      "Promo Codes, Coupons & Discount Rules",
      "Unlimited Products & Unlimited Monthly Orders",
      "Featured, New Arrival & Flash-Sale Product Grids",
      "Built-In Upselling & Cross-Selling Blocks",
      "Customer Order Status Tracking Page",
      "Direct Social Media & WhatsApp Store Links",
      "Google Search Indexing Setup",
      "Foundational SEO, AEO & GEO Store Structure",
      "Core Performance & Image Speed Optimization",
      "Essential Store Firewall & Security Hardening",
      "Ongoing Technical Warranty & Support — While Hosted with CreativeX Lab",
      "Up to 20 Design Revisions During Build",
      "Estimated Delivery: 5 – 7 Working Days",
    ],
  },
  {
    id: "commerce-growth",
    tierTag: "MOST POPULAR",
    name: "Commerce Growth Plan",
    price: "LKR 58,500",
    compareAt: "LKR 78,000",
    savingsBadge: "SAVE 25%",
    popular: true,
    summary:
      "A complete, conversion-engineered online store with card payments, PDF invoices, and order automation.",
    ctaLabel: "Launch Growth Store",
    delivery: "7 – 14 Working Days",
    features: [
      "Up to 08 Web Pages + Shop Catalog + Editorial Blog",
      'Free ".com" or ".lk" Domain Registration (1st Year)',
      "High-Speed Managed Cloud Hosting + Daily Backups",
      "Free HTTPS SSL Certificate Installation",
      "Advanced Brand UI & Storefront Customization",
      "100% Mobile-First Responsive Experience",
      "02 Business Email Accounts",
      "Dynamic Promotional Banners & Category Sliders",
      "01 Storefront Language (Bilingual Add-On Ready)",
      "Full WooCommerce + Local Card & BNPL Integration",
      "PayHere / WebXPay / Koko / Mintpay Checkout Ready",
      "Advanced Coupons, Cart Thresholds & Bundle Discounts",
      "Unlimited Products & Unlimited Monthly Orders",
      "Featured, New Arrival & Seasonal Sale Collections",
      "Smart Cart Upselling & Cross-Selling Flows",
      "Real-Time Customer Order Tracking",
      "Executive Sales & Revenue Analytics Reports",
      "Automated PDF Store Invoices & Courier Packing Slips",
      "COD Risk-Reduction & Order Verification Controls",
      "1-Click Google / Social Customer Signup & Login",
      "Social Media & WhatsApp Inquiry Integration",
      "Search Console Indexing + On-Page SEO, AEO & GEO Optimization",
      "WebP Image Compression & Edge Speed Caching",
      "Comprehensive Malware & Brute-Force Security Setup",
      "Ongoing Technical Warranty & Support — While Hosted with CreativeX Lab",
      "Unlimited Design Revisions During Build Phase",
      "Estimated Delivery: 7 – 14 Working Days",
    ],
  },
  {
    id: "flagship-scale",
    tierTag: "ENTERPRISE",
    name: "Flagship Scale Plan",
    price: "LKR 175,000",
    compareAt: "LKR 220,000",
    savingsBadge: "SAVE 20%",
    summary:
      "Custom-designed flagship retail platform engineered for established brands scaling high order volumes.",
    ctaLabel: "Get Started",
    delivery: "14 – 28 Working Days",
    features: [
      "Up to 15 Custom Web Pages + Shop + Content Hub",
      'Free ".com" or ".lk" Domain Registration (1st Year)',
      "High-Concurrency Cloud Hosting + Off-Site Backups",
      "Free HTTPS SSL + Web Application Firewall",
      "100% Bespoke Custom-Designed Storefront Theme",
      "100% Mobile-First & App-Like Shopping UX",
      "05 Business Email Accounts",
      "Interactive Lookbooks, Mega-Menus & Campaign Sliders",
      "Multi-Currency Display & Checkout Support (LKR / USD / GBP)",
      "Multi-Gateway Card, BNPL & International Payments",
      "Tiered Coupons, Gift Vouchers & Loyalty Discounts",
      "Unlimited Products, Variants & Unlimited Monthly Orders",
      "Featured, New Arrival, Sale & Faceted Attribute Filters",
      "Cart-Drawer Upselling, Cross-Selling & Abandoned-Cart Recovery",
      "Advanced Order Tracking & Courier Waybill Readiness",
      "Granular Product, Cohort & Margin Sales Reports",
      "Branded Tax Invoices, Packing Slips & Dispatch Sheets",
      "COD Fraud-Screening Rules & Risk-Free Verification",
      "Automated Customer Order SMS Notifications",
      "1-Click Google / Social Customer Signup & Login",
      "Mobile Number OTP Signup & Passwordless Login",
      "Social Commerce Links & Meta/TikTok Pixel Readiness",
      "Full Technical SEO, Product Schema, AEO & GEO Architecture",
      "Sub-Second Core Web Vitals Performance Tuning",
      "Enterprise Security Hardening & Uptime Monitoring",
      "Priority Technical Warranty & Support — While Hosted with CreativeX Lab",
      "Unlimited Design Revisions During Build Phase",
      "Estimated Delivery: 14 – 28 Working Days",
    ],
  },
];

const ECOSYSTEM_PILLARS = [
  {
    icon: CreditCard,
    label: "Sri Lankan Gateways",
    detail: "PayHere, WebXPay, Koko, Mintpay & Bank Slip",
  },
  {
    icon: Truck,
    label: "Local Logistics Ready",
    detail: "Colombo & outstation district-wise courier slabs",
  },
  {
    icon: ShieldCheck,
    label: "0% Sales Commission",
    detail: "Keep 100% of store revenue & full data ownership",
  },
  {
    icon: Server,
    label: "1st-Year Cloud Hosting",
    detail: "Managed hosting, free SSL & automated backups",
  },
];

export default function LabEcommercePackagesPage() {
  const cleanWaDigits = CONTACT_PHONE.replace(/\D/g, "");
  const quoteWaHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    "Hello CreativeX Lab,\nWe are planning an E-Commerce website and would love a recommendation on the best store package."
  )}`;

  const schema = buildLabPageGraph({
    path: "/lab/ecommerce",
    name: "E-Commerce Website Packages in Sri Lanka — 2027 Store Pricing | CreativeX Lab",
    description:
      "Compare CreativeX Lab 2027 e-commerce website packages in Sri Lanka — from LKR 34,500 starter online stores to LKR 175,000 flagship retail platforms with PayHere, Koko, COD & courier workflows.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "E-Commerce Websites", path: "/lab/ecommerce" },
    ],
    service: {
      path: "/lab/ecommerce",
      name: "E-Commerce Website Development",
      serviceType: "E-Commerce Development",
      description:
        "Complete online store packages engineered for Sri Lankan brands — local card payments, BNPL, inventory management, automated invoices, and 1st-year managed cloud hosting.",
    },
    faqs: ECOMMERCE_FAQS,
  });

  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id="lab-ecommerce-schema" data={schema} />
      {/* Sticky CreativeX Lab Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <LabLogo />
            <Link
              href="/lab#services"
              className="hidden items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-1 text-xs font-medium text-[#57534E] transition-colors hover:border-[#D6D3D1] hover:text-[#141413] sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>All Lab Services</span>
            </Link>
          </div>

          <nav
            aria-label="E-Commerce packages navigation"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#44403C] md:flex"
          >
            <a href="#plans" className="transition-colors hover:text-[#EA580C]">
              Store Plans
            </a>
            <a href="#ecosystem" className="transition-colors hover:text-[#EA580C]">
              Payments &amp; Logistics
            </a>
            <a href="#faq" className="transition-colors hover:text-[#EA580C]">
              FAQ
            </a>
            <Link
              href="/lab/web-design"
              className="transition-colors hover:text-[#EA580C]"
            >
              2027 All Web Pricing
            </Link>
            <Link
              href="/lab/web-hosting"
              className="transition-colors hover:text-[#EA580C]"
            >
              Web Hosting
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-xs font-semibold text-[#57534E] transition-colors hover:text-[#141413] lg:inline"
            >
              CreativeX Technology
            </Link>
            <Link
              href="/contact?subject=CreativeX+Lab+E-Commerce+Store+Quote"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              Get Free Quote <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Matte Swiss Editorial E-Commerce Hero (Zero AI Colors / Zero Neon) */}
      <section className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF9F7]">
        {/* Subtle Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E7E5E4 1px, transparent 1px), linear-gradient(to bottom, #E7E5E4 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* Matte Editorial Watermark Word (Replaces dark neon watermark) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden text-center font-extrabold tracking-[0.06em] text-[#141413]/[0.035] uppercase"
          style={{ fontSize: "clamp(3.75rem, 10vw, 8.25rem)", lineHeight: 1 }}
        >
          WEB COMMERCE
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-14 pb-14 sm:px-6 sm:pt-18 sm:pb-16 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#57534E] uppercase">
            <Link href="/lab" className="hover:text-[#EA580C]">
              CreativeX Lab
            </Link>
            <span className="text-[#A8A29E]">/</span>
            <Link href="/lab/web-design" className="hover:text-[#EA580C]">
              Web Design
            </Link>
            <span className="text-[#A8A29E]">/</span>
            <span className="text-[#EA580C]">2027 Store Packages</span>
          </div>

          <h1 className="mt-4 max-w-[780px] text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-[#141413] sm:text-[3.35rem] lg:text-[3.85rem]">
            E-Commerce <span className="text-[#EA580C]">Website</span> Packages
          </h1>

          <p className="mt-4 max-w-[650px] text-[15px] leading-relaxed text-[#57534E] sm:text-base">
            Launch a fast, conversion-focused online store tailored for Sri
            Lankan and global shoppers — complete with local card gateways, BNPL,
            automated invoices, inventory tracking, and zero sales commission.
          </p>

          {/* 3 Verified Pillar Checkmarks */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-semibold text-[#141413]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#EA580C]" aria-hidden="true" />
              <span>Conversion-Led Store Design</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#EA580C]" aria-hidden="true" />
              <span>Free 1st-Year Fast Cloud Hosting</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Headphones className="size-4 text-[#EA580C]" aria-hidden="true" />
              <span>Dedicated After-Sales Store Support</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#plans"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13px]"
            >
              <span>Compare 3 Store Plans</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact?subject=CreativeX+Lab+E-Commerce+Store+Quote"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 text-xs font-semibold !text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#FFF4EE] hover:!text-[#EA580C] sm:text-[13px]"
            >
              <span>Request Custom Store Brief</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Local Commerce Ecosystem Strip */}
      <section
        id="ecosystem"
        className="border-b border-[#E7E5E4] bg-white"
        aria-label="Sri Lanka e-commerce readiness"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#E7E5E4] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {ECOSYSTEM_PILLARS.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex items-start gap-3.5 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] font-bold text-[#141413]">{label}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-[#57534E]">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 3-Column E-Commerce Pricing & Full Feature Checklist */}
      <section
        id="plans"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[700px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 E-Commerce Tiers
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            Transparent Online Store Packages
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Every package ships with unlimited products, unlimited monthly
            orders, free 1st-year domain &amp; hosting, and complete ownership.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {ECOMMERCE_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const planWaHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
              `Hello CreativeX Lab,\nI'm interested in the ${plan.name} (${plan.price}). Could we discuss launching our online store?`
            )}`;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all sm:p-7 ${
                  isPopular
                    ? "border-2 border-[#EA580C] shadow-[0_18px_40px_-18px_rgba(20,20,19,0.16)] lg:-mt-3"
                    : "border-[#E7E5E4] hover:border-[#D6D3D1] hover:shadow-[0_12px_28px_-16px_rgba(20,20,19,0.1)]"
                }`}
              >
                {/* Popular Floating Top Pill or Subtle Corner Tier Tag */}
                {isPopular ? (
                  <div className=" -mt-10 mb-4 flex justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-white uppercase shadow-sm">
                      <Sparkles className="size-3" aria-hidden="true" />
                      {plan.tierTag}
                    </span>
                  </div>
                ) : (
                  <div className="mb-3 flex items-center justify-end">
                    <span className="rounded-md border border-[#E7E5E4] bg-[#FAF9F7] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                      {plan.tierTag}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-extrabold tracking-[-0.015em] text-[#141413] sm:text-xl">
                    {plan.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span
                      className={`text-3xl font-extrabold tracking-[-0.03em] tabular-nums sm:text-[34px] ${
                        isPopular ? "text-[#EA580C]" : "text-[#141413]"
                      }`}
                    >
                      {plan.price}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 text-xs">
                    <span className="text-[#A8A29E] line-through tabular-nums">
                      {plan.compareAt}
                    </span>
                    <span className="rounded-full border border-[#FED7AA] bg-[#FFF4EE] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#C2410C]">
                      {plan.savingsBadge}
                    </span>
                  </div>

                  <p className="mt-4 border-b border-[#E7E5E4] pb-4 text-[13px] leading-relaxed text-[#57534E]">
                    {plan.summary}
                  </p>

                  {/* Full Feature Checklist */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#141413]"
                      >
                        <span
                          className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                            isPopular
                              ? "bg-[#EA580C] text-white"
                              : "bg-[#FFF4EE] text-[#EA580C]"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="size-2.5" strokeWidth={2.8} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-7 grid grid-cols-1 gap-2 border-t border-[#F4F3F1] pt-5">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `CreativeX Lab — ${plan.name} (${plan.price})`
                    )}`}
                    className={`group/cta inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold transition-all duration-200 sm:text-[13px] ${
                      isPopular
                        ? "bg-[#EA580C] !text-white shadow-[0_8px_20px_-8px_rgba(234,88,12,0.45)] hover:-translate-y-0.5 hover:bg-[#C2410C] hover:!text-white"
                        : "border border-[#D6D3D1] bg-white !text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.04)] hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:!text-white hover:shadow-[0_10px_22px_-10px_rgba(234,88,12,0.38)]"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={planWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-transparent px-3 text-[11.5px] font-semibold !text-[#44403C] transition-colors hover:border-[#BBF7D0] hover:bg-[#F0FDF4] hover:!text-[#15803D]"
                  >
                    <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                    <span>Discuss {plan.name} on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Frequently Asked Questions (FAQ) */}
      <section
        id="faq"
        className="border-t border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 lg:px-8">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
              Store Ownership &amp; Operations
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
              Frequently Asked Questions (FAQ)
            </h2>
          </div>

          <EcommerceFaqClient />
        </div>
      </section>

      {/* 5. Closing Matte Editorial CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#262625] bg-[#1C1C1B] p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-48 -skew-x-[18deg] bg-[#EA580C]/14 lg:block"
          />

          <div className="relative z-10 max-w-[680px]">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FB923C] uppercase">
              <span className="h-[2px] w-5 bg-[#EA580C]" aria-hidden="true" />
              2-Hour Working-Day Response
            </span>
            <h2 className="mt-2.5 text-2xl leading-tight font-extrabold tracking-[-0.03em] text-white sm:text-3xl lg:text-[34px]">
              Ready to Build Your{" "}
              <span className="text-[#EA580C]">Online Store?</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[14.5px]">
              Share your product catalog and checkout requirements for a free,
              no-obligation store quotation. We send an initial engineering reply
              within 2 hours during working hours and tailor the exact package
              around your launch timeline.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?subject=CreativeX+Lab+Free+E-Commerce+Quote"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-7 text-xs font-bold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13.5px]"
            >
              <span>Get Your Free Quote</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={quoteWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 text-xs font-semibold !text-white transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/10 sm:text-[13px]"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
              <span>WhatsApp Studio</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E7E5E4] bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 py-10 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-4">
            <LabLogo />
            <p className="mt-3 text-[13px] leading-relaxed text-[#57534E]">
              Digital Innovation Studio
              <br />
              Sri Lanka
            </p>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider uppercase">
              Quick links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-[13px] text-[#57534E]">
              <li>
                <Link href="/lab" className="hover:text-[#EA580C]">
                  Lab Home
                </Link>
              </li>
              <li>
                <Link href="/lab/web-design" className="hover:text-[#EA580C]">
                  2027 Web Packages
                </Link>
              </li>
              <li>
                <Link href="/lab/web-hosting" className="hover:text-[#EA580C]">
                  Web Hosting
                </Link>
              </li>
              <li>
                <Link href="/lab#services" className="hover:text-[#EA580C]">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#EA580C]">
                  Projects
                </Link>
              </li>
              <li>
                <a href="#plans" className="hover:text-[#EA580C]">
                  Store Plans
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#EA580C]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider uppercase">
              Get in touch
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#57534E]">
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 text-[#EA580C]" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#EA580C]"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-3.5 text-[#EA580C]" aria-hidden="true" />
                Rajagiriya, Colombo, Sri Lanka
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#E7E5E4]">
          <p className="mx-auto max-w-[1200px] px-5 py-4 text-[12px] text-[#78716C] sm:px-6 lg:px-8">
            © {new Date().getFullYear()} CreativeX Lab. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
