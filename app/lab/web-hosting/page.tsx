import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Headphones,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { HOSTING_FAQS } from "@/lib/lab-faqs";
import { HostingFaqClient } from "@/components/lab/hosting-faq-client";
import { LabLogo } from "@/components/lab/lab-logo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export const metadata: Metadata = {
  title: "Web Hosting Sri Lanka — 2027 Managed Cloud & WordPress Hosting | CreativeX Lab",
  description:
    "Managed WordPress and cloud web hosting in Sri Lanka by CreativeX Lab — LKR 9,500, LKR 14,500, and LKR 26,500 annual plans with Singapore/USA nodes, free SSL, NVMe storage, and automated backups.",
  alternates: { canonical: `${SITE_URL}/lab/web-hosting` },
  openGraph: {
    title: "Web Hosting Sri Lanka — 2027 Managed Cloud & WordPress Hosting | CreativeX Lab",
    description:
      "Fast, secure managed web hosting for Sri Lankan businesses — free 1st-year hosting on CreativeX Lab builds, Singapore & USA cloud servers, free SSL, and 24/7 after-sales support.",
    url: `${SITE_URL}/lab/web-hosting`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Web Hosting Sri Lanka — CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Hosting Sri Lanka — 2027 Managed Cloud & WordPress Hosting | CreativeX Lab",
    description:
      "Fast, secure managed web hosting for Sri Lankan businesses — free 1st-year hosting on CreativeX Lab builds, Singapore & USA cloud servers, free SSL, and 24/7 after-sales support.",
    images: ["/og.png"],
  },
};

interface HostingPlan {
  id: string;
  tierTag: string;
  name: string;
  price: string;
  billingCycle: string;
  compareAt: string;
  savingsBadge: string;
  popular?: boolean;
  summary: string;
  ctaLabel: string;
  features: string[];
}

const HOSTING_PLANS: HostingPlan[] = [
  {
    id: "cloud-launch",
    tierTag: "STARTER",
    name: "Cloud Launch Plan",
    price: "LKR 9,500",
    billingCycle: "/ year",
    compareAt: "LKR 13,500",
    savingsBadge: "SAVE 30%",
    summary:
      "Included free for the 1st year with every standard website built by CreativeX Lab. Reliable managed hosting with automated weekly backups.",
    ctaLabel: "Get Started",
    features: [
      "01 Hosted Website",
      "Free HTTPS SSL Certificate",
      "01 Free Business Email Account",
      "Automated Weekly Backups",
      "1 vCPU Dedicated Core",
      "2 GB DDR4 RAM",
      "10 GB High-Speed SSD Storage",
      "100 GB Monthly Bandwidth",
      "Server Location: Singapore & USA",
      "99.9% Uptime Guarantee & Firewall",
      "24/7 After-Sales Website Support",
    ],
  },
  {
    id: "cloud-growth",
    tierTag: "MOST POPULAR",
    name: "Cloud Growth Plan",
    price: "LKR 14,500",
    billingCycle: "/ year",
    compareAt: "LKR 18,500",
    savingsBadge: "SAVE 22%",
    popular: true,
    summary:
      "Managed NVMe WordPress & cloud hosting for CreativeX Lab clients who need faster speeds, 2 CPU cores, and automated daily backups.",
    ctaLabel: "Activate Growth Hosting",
    features: [
      "01 Hosted Website",
      "Free HTTPS SSL Certificate",
      "02 Free Business Email Accounts",
      "Automated Daily Backups",
      "2 vCPU Dedicated Cores",
      "2 GB High-Speed RAM",
      "15 GB Enterprise NVMe Storage",
      "250 GB Monthly Bandwidth",
      "Server Location: Singapore & USA",
      "Edge Page Caching & Brute-Force Shield",
      "24/7 Priority After-Sales Website Support",
    ],
  },
  {
    id: "cloud-scale",
    tierTag: "ENTERPRISE",
    name: "Cloud Scale Plan",
    price: "LKR 26,500",
    billingCycle: "/ year",
    compareAt: "LKR 32,000",
    savingsBadge: "SAVE 17%",
    summary:
      "High-resource managed cloud hosting engineered for WooCommerce online stores, LMS academies, and high-traffic platforms with daily backups.",
    ctaLabel: "Get Started",
    features: [
      "01 High-Traffic Website / Store",
      "Free HTTPS SSL Certificate + WAF",
      "03 Free Business Email Accounts",
      "Automated Daily Off-Site Backups",
      "2 vCPU High-Frequency Cores",
      "4 GB Dedicated RAM",
      "25 GB Enterprise SSD / NVMe Storage",
      "500 GB Monthly Bandwidth",
      "Server Location: Singapore & USA",
      "WooCommerce & Dynamic Query Acceleration",
      "24/7 Dedicated After-Sales Website Support",
    ],
  },
];

const INFRASTRUCTURE_PILLARS = [
  {
    icon: Globe,
    label: "Singapore & USA Nodes",
    detail: "~35 ms low-latency routing to Sri Lankan ISPs",
  },
  {
    icon: HardDrive,
    label: "SSD & NVMe Storage",
    detail: "Fast database I/O for WordPress & WooCommerce",
  },
  {
    icon: Database,
    label: "Automated Cloud Backups",
    detail: "Weekly on Launch · Daily snapshots on Growth & Scale",
  },
  {
    icon: ShieldCheck,
    label: "Free SSL & 99.9% Uptime",
    detail: "Auto-renewing HTTPS encryption & malware firewall",
  },
];

const SPEC_MATRIX = [
  { label: "Annual Renewal Rate", launch: "LKR 9,500 / yr", growth: "LKR 14,500 / yr", scale: "LKR 26,500 / yr" },
  { label: "Hosted Websites", launch: "01 Website", growth: "01 Website", scale: "01 High-Traffic Site" },
  { label: "CPU Allocation", launch: "1 vCPU", growth: "2 vCPU", scale: "2 vCPU (High-Freq)" },
  { label: "Memory (RAM)", launch: "2 GB RAM", growth: "2 GB RAM", scale: "4 GB RAM" },
  { label: "Disk Storage", launch: "10 GB SSD", growth: "15 GB NVMe", scale: "25 GB SSD / NVMe" },
  { label: "Monthly Bandwidth", launch: "100 GB", growth: "250 GB", scale: "500 GB" },
  { label: "Business Email Accounts", launch: "01 Email", growth: "02 Emails", scale: "03 Emails" },
  { label: "Automated Backups", launch: "Weekly Backups", growth: "Daily Backups", scale: "Daily Off-Site Backups" },
  { label: "SSL Security Certificate", launch: "Free SSL Included", growth: "Free SSL Included", scale: "Free SSL + WAF" },
  { label: "Server Locations", launch: "Singapore, USA", growth: "Singapore, USA", scale: "Singapore, USA" },
  { label: "Technical Support", launch: "24/7 Support", growth: "24/7 Priority Support", scale: "24/7 Dedicated Support" },
];

export default function LabWebHostingPage() {
  const cleanWaDigits = CONTACT_PHONE.replace(/\D/g, "");
  const hostingWaHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    "Hello CreativeX Lab,\nI'd like to inquire about your Web Hosting Sri Lanka plans (LKR 9,500 / 14,500 / 26,500)."
  )}`;

  const schema = buildLabPageGraph({
    path: "/lab/web-hosting",
    name: "Web Hosting Sri Lanka — 2027 Managed Cloud & WordPress Hosting | CreativeX Lab",
    description:
      "Managed WordPress and cloud web hosting in Sri Lanka by CreativeX Lab — LKR 9,500, LKR 14,500, and LKR 26,500 annual plans with Singapore/USA nodes, free SSL, NVMe storage, and automated backups.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Web Hosting Sri Lanka", path: "/lab/web-hosting" },
    ],
    service: {
      path: "/lab/web-hosting",
      name: "Managed Cloud & WordPress Web Hosting",
      serviceType: "Web Hosting",
      description:
        "Managed WordPress and cloud web hosting in Sri Lanka by CreativeX Lab — LKR 9,500, LKR 14,500, and LKR 26,500 annual plans with Singapore/USA nodes, free SSL, NVMe storage, and automated backups.",
    },
    faqs: HOSTING_FAQS,
  });

  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id="lab-web-hosting-schema" data={schema} />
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
            aria-label="Web hosting navigation"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#44403C] md:flex"
          >
            <a href="#hosting-plans" className="transition-colors hover:text-[#EA580C]">
              Hosting Plans
            </a>
            <a href="#specs" className="transition-colors hover:text-[#EA580C]">
              Hardware Specs
            </a>
            <a href="#faq" className="transition-colors hover:text-[#EA580C]">
              FAQ
            </a>
            <Link
              href="/lab/web-design"
              className="transition-colors hover:text-[#EA580C]"
            >
              Web Design
            </Link>
            <Link
              href="/lab/ecommerce"
              className="transition-colors hover:text-[#EA580C]"
            >
              E-Commerce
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
              href="/contact?subject=CreativeX+Lab+Managed+Web+Hosting"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              Get Hosting <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Matte Swiss Editorial Hosting Hero (Zero AI Colors / Zero Neon) */}
      <section className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF9F7]">
        {/* Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E7E5E4 1px, transparent 1px), linear-gradient(to bottom, #E7E5E4 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* Subtle Matte Typographic Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden text-center font-extrabold tracking-[0.06em] text-[#141413]/[0.035] uppercase"
          style={{ fontSize: "clamp(3.5rem, 9.5vw, 8rem)", lineHeight: 1 }}
        >
          CLOUD HOSTING
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-14 pb-14 sm:px-6 sm:pt-18 sm:pb-16 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#57534E] uppercase">
            <Link href="/lab" className="hover:text-[#EA580C]">
              CreativeX Lab
            </Link>
            <span className="text-[#A8A29E]">/</span>
            <Link href="/lab#services" className="hover:text-[#EA580C]">
              Infrastructure
            </Link>
            <span className="text-[#A8A29E]">/</span>
            <span className="text-[#EA580C]">2027 Managed Hosting</span>
          </div>

          <h1 className="mt-4 max-w-[780px] text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-[#141413] sm:text-[3.35rem] lg:text-[3.85rem]">
            Web Hosting <span className="text-[#EA580C]">Sri Lanka</span>
          </h1>

          <p className="mt-4 max-w-[660px] text-[15px] leading-relaxed text-[#57534E] sm:text-base">
            Fast, managed WordPress and cloud hosting engineered for Sri Lankan
            companies — hosted on low-latency Singapore &amp; USA servers with
            free SSL, business email, automated backups, and 99.9% uptime.
          </p>

          {/* 3 Pillar Checkmarks */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-semibold text-[#141413]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-[#EA580C]" aria-hidden="true" />
              <span>Free 1st Year on CreativeX Lab Builds</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Cpu className="size-4 text-[#EA580C]" aria-hidden="true" />
              <span>Dedicated vCPU, RAM &amp; NVMe/SSD</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Headphones className="size-4 text-[#EA580C]" aria-hidden="true" />
              <span>24/7 After-Sales Technical Support</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#hosting-plans"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13px]"
            >
              <span>Compare Hosting Plans</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact?subject=CreativeX+Lab+Free+Website+Migration"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 text-xs font-semibold !text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#FFF4EE] hover:!text-[#EA580C] sm:text-[13px]"
            >
              <span>Request Free Site Migration</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Infrastructure Pillars Strip */}
      <section
        className="border-b border-[#E7E5E4] bg-white"
        aria-label="Cloud hosting infrastructure highlights"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#E7E5E4] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {INFRASTRUCTURE_PILLARS.map(({ icon: Icon, label, detail }) => (
            <div
              key={label}
              className="flex items-start gap-3.5 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0"
            >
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

      {/* 3. 3-Column Managed Hosting Packages (LKR 9,500 · LKR 14,500 · LKR 26,500) */}
      <section
        id="hosting-plans"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[700px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 Managed Cloud Tiers
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            Transparent Annual Hosting Packages
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Dedicated CPU &amp; RAM allocations, free SSL encryption, business
            email accounts, and automated backups — with zero hidden renewal
            surprises.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {HOSTING_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const planWaHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
              `Hello CreativeX Lab,\nI'm interested in the ${plan.name} (${plan.price} ${plan.billingCycle}). Could you share setup details?`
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
                {isPopular ? (
                  <div className="-mt-10 mb-4 flex justify-center">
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

                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span
                      className={`text-3xl font-extrabold tracking-[-0.03em] tabular-nums sm:text-[34px] ${
                        isPopular ? "text-[#EA580C]" : "text-[#141413]"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#78716C]">
                      {plan.billingCycle}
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

                  {/* Feature Checklist */}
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

                {/* Card Footer Actions (Warm Orange Hover UX + Official WhatsApp Icon) */}
                <div className="mt-7 grid grid-cols-1 gap-2 border-t border-[#F4F3F1] pt-5">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `CreativeX Lab — ${plan.name} (${plan.price} ${plan.billingCycle})`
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

      {/* 4. Side-by-Side Hardware & Resource Specification Table */}
      <section
        id="specs"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8"
      >
        <div className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7]">
          <div className="border-b border-[#E7E5E4] bg-white px-6 py-5 sm:px-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">
              Resource Allocation Matrix
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[#141413] sm:text-2xl">
              Compare Server Specifications Side by Side
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E7E5E4] bg-[#FAF9F7] font-mono text-[11px] tracking-[0.12em] text-[#57534E] uppercase">
                  <th className="px-6 py-3.5 font-semibold sm:px-8">Specification</th>
                  <th className="px-5 py-3.5 font-semibold">Cloud Launch</th>
                  <th className="px-5 py-3.5 font-bold text-[#EA580C]">
                    Cloud Growth ★
                  </th>
                  <th className="px-5 py-3.5 font-semibold">Cloud Scale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E4] bg-white">
                {SPEC_MATRIX.map((row) => (
                  <tr key={row.label} className="transition-colors hover:bg-[#FAF9F7]/70">
                    <td className="px-6 py-3.5 font-semibold text-[#141413] sm:px-8">
                      {row.label}
                    </td>
                    <td className="px-5 py-3.5 text-[#57534E] tabular-nums">
                      {row.launch}
                    </td>
                    <td className="bg-[#FFF4EE]/45 px-5 py-3.5 font-semibold text-[#141413] tabular-nums">
                      {row.growth}
                    </td>
                    <td className="px-5 py-3.5 text-[#57534E] tabular-nums">
                      {row.scale}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions (FAQ) */}
      <section
        id="faq"
        className="border-t border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 lg:px-8">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
              Hosting &amp; Migration Questions
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
              Frequently Asked Questions (FAQ)
            </h2>
          </div>

          <HostingFaqClient />
        </div>
      </section>

      {/* 6. Closing Matte Charcoal CTA Banner */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#262625] bg-[#1C1C1B] p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-48 -skew-x-[18deg] bg-[#EA580C]/14 lg:block"
          />

          <div className="relative z-10 max-w-[680px]">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FB923C] uppercase">
              <span className="h-[2px] w-5 bg-[#EA580C]" aria-hidden="true" />
              Zero-Downtime Onboarding
            </span>
            <h2 className="mt-2.5 text-2xl leading-tight font-extrabold tracking-[-0.03em] text-white sm:text-3xl lg:text-[34px]">
              Need Fast, Managed{" "}
              <span className="text-[#EA580C]">Cloud Hosting?</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[14.5px]">
              Launching a new site or moving away from slow shared hosting? Talk
              to our Colombo infrastructure team for same-day hosting activation
              or a zero-downtime migration plan.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?subject=CreativeX+Lab+Managed+Web+Hosting"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-7 text-xs font-bold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13.5px]"
            >
              <span>Order Hosting Plan</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={hostingWaHref}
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
                <Link href="/lab/ecommerce" className="hover:text-[#EA580C]">
                  E-Commerce Plans
                </Link>
              </li>
              <li>
                <a href="#hosting-plans" className="hover:text-[#EA580C]">
                  Hosting Plans
                </a>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#EA580C]">
                  Projects
                </Link>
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
