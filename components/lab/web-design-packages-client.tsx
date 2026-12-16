"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export interface PackageTierDetail {
  tierName: string;
  price: string;
  turnaround: string;
  summary: string;
  features: string[];
}

export interface WebPackageCategory {
  id: string;
  badge: string;
  title: string;
  description: string;
  featured?: boolean;
  ctaLabel: string;
  tiers: [PackageTierDetail, PackageTierDetail, PackageTierDetail];
}

export const WEB_PACKAGE_CATEGORIES: WebPackageCategory[] = [
  {
    id: "business-brand",
    badge: "Corporate · Retail · Hospitality · Services",
    title: "Business & Brand Websites",
    description:
      "Designed for corporate firms, online stores, restaurants, clinics, salons, and service companies. Solo portfolio builds start from LKR 24,500; full hospitality booking suites up to LKR 215,000.",
    featured: true,
    ctaLabel: "Explore Business Plans",
    tiers: [
      {
        tierName: "LAUNCH",
        price: "LKR 34,500",
        turnaround: "5–7 working days",
        summary: "Clean, credible company or service presence ready to win local enquiries.",
        features: [
          "Up to 6 custom-styled responsive pages",
          "Free 1st-year managed hosting & SSL certificate",
          "WhatsApp instant lead button & inquiry form",
          "Foundational on-page SEO & Google Maps embed",
          "Mobile-first speed optimization",
        ],
      },
      {
        tierName: "GROWTH",
        price: "LKR 58,500",
        turnaround: "10–14 working days",
        summary: "Conversion-focused corporate site or WooCommerce store with payment gateway.",
        features: [
          "Up to 15 pages or full WooCommerce catalog setup",
          "PayHere / WebXPay / Bank Transfer & COD checkout",
          "Daily cloud backups & enhanced security hardening",
          "Technical SEO, XML sitemap & Search Console setup",
          "Admin training session & easy content editor",
        ],
      },
      {
        tierName: "SCALE",
        price: "LKR 175,000",
        turnaround: "3–4 weeks",
        summary: "Bespoke flagship brand platform or multi-category e-commerce system.",
        features: [
          "Bespoke UI/UX design system & interactive layouts",
          "Advanced booking, inventory, or multi-currency store",
          "CRM, ERP, courier & automated email/SMS workflows",
          "Core Web Vitals tuning & structured schema markup",
          "Priority engineering support & 60-day warranty",
        ],
      },
    ],
  },
  {
    id: "publisher-content",
    badge: "Publishing & Monetization",
    title: "Publisher & Content Portals",
    description:
      "Fast, editorial-grade blogs, news desks, and niche content sites engineered around Google publisher guidelines, Core Web Vitals, and ad or affiliate revenue readiness.",
    ctaLabel: "Explore Publisher Plans",
    tiers: [
      {
        tierName: "LAUNCH",
        price: "LKR 22,500",
        turnaround: "4–6 working days",
        summary: "Lightweight, fast-loading blog foundation compliant with ad network policies.",
        features: [
          "Clean editorial layout with category architecture",
          "Mandatory policy pages (Privacy, Terms, Disclaimer, Contact)",
          "Free 1st-year hosting, SSL & daily RSS/sitemap feed",
          "Schema.org Article markup & fast mobile typography",
          "Social sharing & newsletter capture blocks",
        ],
      },
      {
        tierName: "GROWTH",
        price: "LKR 48,500",
        turnaround: "7–10 working days",
        summary: "Multi-author magazine or niche review portal optimized for organic search.",
        features: [
          "Magazine grid, author profiles & table-of-contents",
          "Ad placement zones tuned for zero layout shift (CLS)",
          "Image WebP compression & edge caching configuration",
          "On-page SEO framework & Search Console integration",
          "Affiliate link management & comparison tables",
        ],
      },
      {
        tierName: "SCALE",
        price: "LKR 72,500",
        turnaround: "2–3 weeks",
        summary: "Turnkey monetization setup with guided publisher review & content readiness.",
        features: [
          "Full editorial design + performance benchmark > 90",
          "60-day guided ad-network readiness & compliance audit",
          "Structured topic clusters & internal linking setup",
          "Automated daily backups & uptime monitoring",
          "1-on-1 publishing workflow & SEO handover training",
        ],
      },
    ],
  },
  {
    id: "multi-seller-marketplace",
    badge: "Multi-Vendor Commerce",
    title: "Multi-Seller Marketplace Hub",
    description:
      "For entrepreneurs launching a multi-merchant online mall with independent vendor dashboards, commission rules, Sri Lankan payment gateways, and order splitting.",
    ctaLabel: "Explore Marketplace Plans",
    tiers: [
      {
        tierName: "LAUNCH",
        price: "LKR 44,500",
        turnaround: "10–14 working days",
        summary: "Essential multi-vendor storefront to onboard your first sellers quickly.",
        features: [
          "Vendor registration & front-end product upload portal",
          "Global or per-vendor percentage commission engine",
          "Bank transfer, COD & Sri Lankan card gateway ready",
          "Customer order tracking & review ratings",
          "Free 1st-year cloud hosting & SSL protection",
        ],
      },
      {
        tierName: "GROWTH",
        price: "LKR 74,500",
        turnaround: "2–3 weeks",
        summary: "Full-featured regional marketplace with shipping zones & seller analytics.",
        features: [
          "Dedicated seller micro-stores, coupons & sales reports",
          "District-wise delivery rates & payout request ledger",
          "Faceted product filtering by brand, price & attributes",
          "Automated vendor & buyer email order notifications",
          "Daily backups & high-concurrency caching setup",
        ],
      },
      {
        tierName: "SCALE",
        price: "LKR 225,000",
        turnaround: "4–6 weeks",
        summary: "Enterprise marketplace architecture with custom UI, courier APIs & SLA.",
        features: [
          "Custom marketplace UI/UX tailored to your category",
          "Local courier API integration & automated waybills",
          "Subscription tiers for vendors & featured product slots",
          "Advanced fraud checks, refund workflows & audit logs",
          "Dedicated staging environment & 60-day engineering SLA",
        ],
      },
    ],
  },
  {
    id: "directory-listings",
    badge: "Listings & Directories",
    title: "Directory & Listing Platforms",
    description:
      "Built for high-volume property, vehicle, job, or local service directories with smart search filters, ad submission flows, paid boosts, and user verification.",
    ctaLabel: "Explore Directory Plans",
    tiers: [
      {
        tierName: "LAUNCH",
        price: "LKR 72,500",
        turnaround: "2 weeks",
        summary: "Structured classifieds or directory site with front-end user submissions.",
        features: [
          "Member signup & front-end ad/listing submission form",
          "Category, location (District/City) & price range filters",
          "Admin moderation queue before listings go live",
          "Direct seller WhatsApp, phone reveal & inquiry chat",
          "Managed cloud hosting, SSL & SEO-friendly listing URLs",
        ],
      },
      {
        tierName: "GROWTH",
        price: "LKR 135,000",
        turnaround: "3–4 weeks",
        summary: "Monetized listing portal with paid featured ads & membership packages.",
        features: [
          "Paid ad boost tiers (Top Ad, Urgent badge, Featured)",
          "Online card payments (PayHere / WebXPay) & wallet credits",
          "Custom category fields (e.g. mileage, bedrooms, salary)",
          "Saved searches, favourites & expiry renewal reminders",
          "High-speed database indexing for thousands of listings",
        ],
      },
      {
        tierName: "SCALE",
        price: "LKR 345,000",
        turnaround: "5–7 weeks",
        summary: "Flagship national classifieds platform engineered for scale and speed.",
        features: [
          "Bespoke high-trust UX with map search & dealer storefronts",
          "OTP phone verification & anti-spam moderation rules",
          "Automated invoice generation & corporate dealer plans",
          "Dedicated cloud server tuning, CDN & daily off-site backups",
          "Full analytics suite & 90-day post-launch support",
        ],
      },
    ],
  },
  {
    id: "academy-elearning",
    badge: "Education & Training",
    title: "Academy & E-Learning Systems",
    description:
      "Complete digital learning portals for tuition institutes, educators, and corporate training teams — course modules, student dashboards, quizzes, and fee collection.",
    ctaLabel: "Explore Academy Plans",
    tiers: [
      {
        tierName: "LAUNCH",
        price: "LKR 58,500",
        turnaround: "2 weeks",
        summary: "Launch online courses with secure student logins and structured lessons.",
        features: [
          "Course catalog, syllabus builder & video lesson player",
          "Student registration, progress tracking & PDF notes",
          "Bank slip upload or local card payment enrollment",
          "Automated course completion certificates",
          "Free 1st-year managed hosting & SSL security",
        ],
      },
      {
        tierName: "GROWTH",
        price: "LKR 112,000",
        turnaround: "3–4 weeks",
        summary: "Multi-instructor institute platform with quizzes, batches & live classes.",
        features: [
          "Timed MCQ/assignment assessments & gradebook reports",
          "Zoom / Google Meet live class schedule integration",
          "Monthly batch access control & recurring fee reminders",
          "Protected video embeds to prevent casual link sharing",
          "Instructor dashboards & student Q&A discussion boards",
        ],
      },
      {
        tierName: "SCALE",
        price: "LKR 220,000",
        turnaround: "4–6 weeks",
        summary: "Full digital campus with custom branding, DRM video & parent/admin analytics.",
        features: [
          "Custom branded student portal & mobile-app-like UX",
          "Encrypted DRM video streaming & watermark protection",
          "Attendance logs, cohort analytics & automated SMS alerts",
          "Multi-branch / corporate seat licensing & bulk enrollment",
          "Dedicated cloud resources & 60-day priority support",
        ],
      },
    ],
  },
  {
    id: "bespoke-engineering",
    badge: "Full-Stack Engineering",
    title: "Bespoke Web Apps & Systems",
    description:
      "Custom-architected web applications, SaaS products, and internal portals built with Next.js, React, Node.js, TypeScript, Laravel, or PostgreSQL for unique business logic.",
    ctaLabel: "Request Custom Proposal",
    tiers: [
      {
        tierName: "MVP BUILD",
        price: "Custom Scope",
        turnaround: "3–5 weeks",
        summary: "Rapid, production-clean first release to validate a SaaS or workflow tool.",
        features: [
          "Product scoping workshop & interactive UI wireframes",
          "Next.js / React frontend + secure REST API & PostgreSQL",
          "Role-based authentication & core workflow modules",
          "Cloud deployment with CI/CD pipeline & SSL",
          "Clean source-code ownership & technical documentation",
        ],
      },
      {
        tierName: "PRODUCTION",
        price: "Custom Scope",
        turnaround: "6–10 weeks",
        summary: "End-to-end operational platform integrated with your payments, ERP, or AI.",
        features: [
          "Multi-role dashboards, audit trails & reporting exports",
          "Third-party API, payment gateway, SMS & webhook sync",
          "AI agent / automation workflows where high-ROI",
          "Automated testing, staging environment & load tuning",
          "Team onboarding & 60-day post-launch warranty",
        ],
      },
      {
        tierName: "ENTERPRISE",
        price: "Custom Scope",
        turnaround: "Dedicated roadmap",
        summary: "Mission-critical architecture with dedicated senior engineers and SLAs.",
        features: [
          "Multi-tenant SaaS or multi-branch enterprise architecture",
          "Strict security controls, backups & observability",
          "Custom ERP / CRM / hardware / IoT telemetry bridges",
          "Phased rollout with zero-downtime migration plan",
          "Ongoing retainer SLA & continuous feature velocity",
        ],
      },
    ],
  },
];

export function WebDesignPackagesClient() {
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<string>("business-brand");

  const activeCategory =
    WEB_PACKAGE_CATEGORIES.find((c) => c.id === selectedCategoryId) ||
    WEB_PACKAGE_CATEGORIES[0];

  const cleanWaDigits = CONTACT_PHONE.replace(/\D/g, "");

  const handleSelectCategory = (id: string) => {
    setSelectedCategoryId(id);
    const detailEl = document.getElementById("tier-breakdown");
    if (detailEl) {
      detailEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 6-Card Competitive Package Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {WEB_PACKAGE_CATEGORIES.map((pkg) => {
          const isSelected = pkg.id === activeCategory.id;
          const isFeatured = Boolean(pkg.featured);

          return (
            <article
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 sm:p-7 ${
                isFeatured
                  ? "border-[#EA580C]/45 shadow-[0_14px_32px_-16px_rgba(20,20,19,0.12)]"
                  : isSelected
                    ? "border-[#141413]/45 shadow-[0_12px_28px_-16px_rgba(20,20,19,0.1)]"
                    : "border-[#E7E5E4] hover:-translate-y-0.5 hover:border-[#D6D3D1] hover:shadow-[0_12px_28px_-16px_rgba(20,20,19,0.1)]"
              }`}
            >
              {isFeatured && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-[#EA580C]"
                />
              )}

              <div>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.13em] uppercase ${
                    isFeatured
                      ? "border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]"
                      : "border-[#E7E5E4] bg-[#FAF9F7] text-[#57534E]"
                  }`}
                >
                  {pkg.badge}
                </span>

                <h3 className="mt-4 text-xl leading-snug font-extrabold tracking-[-0.02em] text-[#141413]">
                  {pkg.title}
                </h3>

                <p className="mt-2.5 text-[13px] leading-relaxed text-[#57534E]">
                  {pkg.description}
                </p>
              </div>

              <div className="mt-6">
                {/* 3-Tier Price Box */}
                <div className="divide-y divide-[#E7E5E4] rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-4">
                  {pkg.tiers.map((tier) => (
                    <div
                      key={tier.tierName}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#78716C] uppercase">
                        {tier.tierName}
                      </span>
                      <span className="text-[15px] font-extrabold tracking-[-0.015em] text-[#141413] tabular-nums">
                        {tier.price}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                {pkg.id === "bespoke-engineering" ? (
                  <div className="mt-4 grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(pkg.id)}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#D6D3D1] bg-white px-4 text-xs font-bold text-[#141413] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] cursor-pointer"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(pkg.id)}
                    className={`mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-colors cursor-pointer ${
                      isFeatured
                        ? "bg-[#EA580C] text-white hover:bg-[#C2410C]"
                        : "border border-[#D6D3D1] bg-white text-[#141413] hover:border-[#EA580C] hover:text-[#EA580C]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Tier-by-Tier Deliverables Comparison */}
      <div
        id="tier-breakdown"
        className="mt-12 scroll-mt-24 rounded-3xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-4 border-b border-[#E7E5E4] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">
              Tier Deliverables · {activeCategory.badge}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
              {activeCategory.title} — Plan Breakdown
            </h3>
          </div>

          {/* Quick Category Switcher Pills */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select website package category">
            {WEB_PACKAGE_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "border-[#141413] bg-[#141413] text-white"
                      : "border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#D6D3D1] hover:text-[#141413]"
                  }`}
                >
                  {cat.title.split(" ")[0]}{" "}
                  {cat.title.split(" ")[1]?.replace("&", "") || ""}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {activeCategory.tiers.map((tier, idx) => {
            const isMiddleRecommended = idx === 1;
            const waText = `Hello CreativeX Lab,\nI'm interested in the ${activeCategory.title} — ${tier.tierName} plan (${tier.price}). Could we discuss our requirements?`;
            const waUrl = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(waText)}`;

            return (
              <div
                key={tier.tierName}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 ${
                  isMiddleRecommended
                    ? "border-[#EA580C]"
                    : "border-[#E7E5E4]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#78716C] uppercase">
                      {tier.tierName}
                    </span>
                    {isMiddleRecommended && (
                      <span className="rounded-full bg-[#FFF4EE] px-2.5 py-0.5 text-[10.5px] font-bold text-[#EA580C]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-[#141413] tabular-nums sm:text-[26px]">
                    {tier.price}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#78716C]">
                    Estimated delivery: {tier.turnaround}
                  </p>

                  <p className="mt-3 border-t border-[#F4F3F1] pt-3 text-[13px] leading-relaxed text-[#57534E]">
                    {tier.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#141413]"
                      >
                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2 pt-2">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `CreativeX Lab — ${activeCategory.title} (${tier.tierName} · ${tier.price})`
                    )}`}
                    className={`group/cta inline-flex h-10 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold transition-all duration-200 ${
                      isMiddleRecommended
                        ? "bg-[#EA580C] !text-white shadow-[0_8px_18px_-8px_rgba(234,88,12,0.45)] hover:-translate-y-0.5 hover:bg-[#C2410C] hover:!text-white"
                        : "border border-[#D6D3D1] bg-white !text-[#141413] hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:!text-white hover:shadow-[0_8px_18px_-8px_rgba(234,88,12,0.35)]"
                    }`}
                  >
                    <span>Start With {tier.tierName}</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-4 text-[11.5px] font-semibold !text-[#44403C] transition-colors hover:border-[#BBF7D0] hover:bg-[#F0FDF4] hover:!text-[#15803D]"
                  >
                    <WhatsAppIcon className="size-3.5 shrink-0 text-[#25D366]" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
