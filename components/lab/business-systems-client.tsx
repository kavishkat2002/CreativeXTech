"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, Plus, Sparkles } from "lucide-react";

import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

interface SystemModule {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  modules: string[];
  outcomes: string[];
}

const SYSTEM_MODULES: SystemModule[] = [
  {
    id: "crm",
    tabLabel: "CRM & Sales Pipeline",
    eyebrow: "Lead-to-Close Control",
    headline: "Track every enquiry, follow-up, and quotation in one place.",
    summary:
      "Stop losing WhatsApp and Facebook leads in spreadsheets. Give your sales team a clean pipeline with automated reminders and manager visibility.",
    modules: [
      "Visual Kanban & stage-by-stage lead pipeline",
      "WhatsApp & web form automatic lead capture",
      "PDF quotation & invoice generator with LKR tax/VAT",
      "Sales rep assignment & daily follow-up reminders",
    ],
    outcomes: [
      "Zero missed customer follow-ups",
      "Real-time conversion & revenue dashboard",
      "Full customer history across calls & messages",
    ],
  },
  {
    id: "pos-inventory",
    tabLabel: "POS & Inventory",
    eyebrow: "Retail, Wholesale & Multi-Branch",
    headline: "Sync stock, branches, suppliers, and billing in real time.",
    summary:
      "Built for Sri Lankan retail shops, distributors, and warehouses needing accurate stock counts, barcode billing, and low-stock alerts.",
    modules: [
      "Fast barcode POS billing with thermal receipt printing",
      "Multi-branch stock transfers & warehouse levels",
      "Supplier purchase orders (PO) & GRN tracking",
      "Low-stock alerts & batch/expiry monitoring",
    ],
    outcomes: [
      "Eliminate stock discrepancies & manual counting",
      "Instant daily profit, margin & shift close reports",
      "Optional sync with your WooCommerce online store",
    ],
  },
  {
    id: "hr-attendance",
    tabLabel: "HR & Attendance",
    eyebrow: "Team Operations & Payroll",
    headline: "Automate check-ins, leave approvals, and monthly payroll.",
    summary:
      "Manage office, hybrid, and field teams with accurate attendance logs, shift rules, leave balances, and EPF/ETF-ready payroll exports.",
    modules: [
      "Web/mobile Clock-IN & Clock-OUT with time-window rules",
      "Leave requests, approvals & holiday calendar",
      "Employee profiles, KPIs & performance logs",
      "Monthly attendance summary & EPF/ETF payroll export",
    ],
    outcomes: [
      "Accurate attendance without manual registers",
      "Transparent supervisor & HR team visibility",
      "Hours saved every month on payroll prep",
    ],
  },
  {
    id: "custom-ops",
    tabLabel: "Custom Ops & ERP",
    eyebrow: "Tailored SME Workflows",
    headline: "Connect your bookings, approvals, and accounts into one portal.",
    summary:
      "When off-the-shelf software doesn't fit your exact workflow, we engineer a clean custom web portal tailored to your business rules.",
    modules: [
      "Role-based staff, manager & client portals",
      "Custom approval workflows & audit trails",
      "Automated SMS / WhatsApp / Email status alerts",
      "REST APIs & payment gateway / accounting bridges",
    ],
    outcomes: [
      "100% ownership with zero per-user SaaS lock-in",
      "Built around how your Sri Lankan team actually works",
      "Scalable PostgreSQL & Next.js cloud architecture",
    ],
  },
];

interface SystemPackage {
  id: string;
  tierTag: string;
  name: string;
  price: string;
  compareAt: string;
  delivery: string;
  popular?: boolean;
  summary: string;
  ctaLabel: string;
  features: string[];
}

const SYSTEM_PACKAGES: SystemPackage[] = [
  {
    id: "sme-starter-system",
    tierTag: "STARTER",
    name: "SME Starter System",
    price: "LKR 95,000",
    compareAt: "LKR 125,000",
    delivery: "2–3 Weeks",
    summary:
      "Single-module digital system (CRM, Inventory, or Attendance Portal) for growing SMEs replacing spreadsheets.",
    ctaLabel: "Get Started",
    features: [
      "1 Core Business Module (CRM, Stock, or HR/Attendance)",
      "Up to 10 Staff User Accounts with Role Permissions",
      "Clean Web & Mobile-Responsive Admin Dashboard",
      "PDF Invoice / Report Export & CSV Data Import",
      "Cloud Deployment, SSL & Automated Daily Backups",
      "Team Onboarding Session & 30-Day Support",
    ],
  },
  {
    id: "growth-operations-suite",
    tierTag: "MOST POPULAR",
    name: "Growth Operations Suite",
    price: "LKR 185,000",
    compareAt: "LKR 240,000",
    delivery: "4–6 Weeks",
    popular: true,
    summary:
      "Connected multi-module operations platform combining CRM, Inventory/POS, Billing, and automated WhatsApp/SMS alerts.",
    ctaLabel: "Launch Growth Suite",
    features: [
      "Up to 3 Connected Modules (e.g. CRM + Inventory + Billing)",
      "Unlimited Staff Accounts & Multi-Role Access Control",
      "Automated WhatsApp / Email / SMS Customer Notifications",
      "Sri Lankan Payment Gateway or Accounting Export",
      "Executive KPI & Profit/Pipeline Analytics Dashboard",
      "Dedicated Staging Environment + 60-Day Warranty",
    ],
  },
  {
    id: "enterprise-connected-erp",
    tierTag: "ENTERPRISE",
    name: "Enterprise Connected ERP",
    price: "LKR 345,000",
    compareAt: "LKR 430,000",
    delivery: "6–10 Weeks",
    summary:
      "Bespoke multi-branch SME ERP with custom workflows, API integrations, audit logs, and dedicated engineering SLA.",
    ctaLabel: "Get Started",
    features: [
      "Full Custom Multi-Branch & Multi-Department Architecture",
      "Unlimited Users, Warehouses & Custom Approval Flows",
      "Two-Way E-Commerce, Courier, POS & Accounting API Sync",
      "Granular Audit Trails & Automated Off-Site Backups",
      "Full Source-Code & Database Ownership",
      "90-Day Priority Engineering Support & SLA",
    ],
  },
];

const FAQS = [
  {
    id: "bs1",
    q: "Q1: Do we have to pay monthly per-user SaaS fees?",
    a: "No. Unlike foreign SaaS tools that charge USD 15–40 per user every month, CreativeX Lab builds your system as a one-time project with zero per-user licensing fees. You only pay standard annual cloud hosting.",
  },
  {
    id: "bs2",
    q: "Q2: Can you migrate our existing Excel sheets and customer lists?",
    a: "Yes. We clean and import your existing Excel/CSV customer records, product catalogs, and opening stock balances so your team starts with live data on day one.",
  },
  {
    id: "bs3",
    q: "Q3: Can the system connect to our website, WooCommerce store, or WhatsApp?",
    a: "Yes. Website enquiries and online store orders can flow directly into your CRM or inventory dashboard, and customers can receive automated WhatsApp or SMS order/appointment updates.",
  },
  {
    id: "bs4",
    q: "Q4: Can we start with one module and add more later?",
    a: "Absolutely. Many Sri Lankan SMEs start with SME Starter System (LKR 95,000) for CRM or Inventory, then add HR/Attendance, multi-branch stock, or accounting exports as the company grows.",
  },
];

export function BusinessSystemsClient() {
  const [activeId, setActiveId] = useState<string>("crm");
  const [openFaqId, setOpenFaqId] = useState<string | null>("bs1");
  const active = SYSTEM_MODULES.find((m) => m.id === activeId) || SYSTEM_MODULES[0];
  const wa = CONTACT_PHONE.replace(/\D/g, "");

  return (
    <>
      {/* Interactive Module Explorer */}
      <section className="mx-auto max-w-[1200px] px-5 pt-14 pb-6 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 border-b border-[#E7E5E4] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">
                Interactive System Explorer
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-2xl">
                Pick a Business System to Explore Modules
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Business system modules"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#E7E5E4] bg-white p-1.5"
            >
              {SYSTEM_MODULES.map((m) => {
                const selected = m.id === active.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(m.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      selected
                        ? "bg-[#EA580C] text-white shadow-sm"
                        : "text-[#57534E] hover:bg-[#FAF9F7] hover:text-[#141413]"
                    }`}
                  >
                    {m.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex rounded-full border border-[#FED7AA] bg-[#FFF4EE] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
                {active.eyebrow}
              </span>
              <h3 className="mt-3 text-xl leading-snug font-extrabold tracking-[-0.02em] text-[#141413] sm:text-2xl">
                {active.headline}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#57534E]">
                {active.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#78716C] uppercase">
                  Included Capabilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.modules.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12.5px] font-medium text-[#141413]">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#78716C] uppercase">
                  SME Business Impact
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12.5px] text-[#44403C]">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Sri Lankan Mid-Scale Packages */}
      <section id="packages" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[700px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 SME Mid-Scale Pricing
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            Business System <span className="text-[#EA580C]">Packages</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            One-time build pricing with zero per-user SaaS fees — built for
            growing Sri Lankan SMEs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {SYSTEM_PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.popular);
            const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(
              `Hello CreativeX Lab,\nI'm interested in the ${pkg.name} (${pkg.price}) for our business.`
            )}`;
            return (
              <article
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 sm:p-7 ${
                  isPopular
                    ? "border-2 border-[#EA580C] shadow-[0_18px_40px_-18px_rgba(20,20,19,0.16)] lg:-mt-3"
                    : "border-[#E7E5E4] hover:border-[#D6D3D1]"
                }`}
              >
                {isPopular ? (
                  <div className="-mt-10 mb-4 flex justify-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-white uppercase">
                      <Sparkles className="size-3" aria-hidden="true" />
                      {pkg.tierTag}
                    </span>
                  </div>
                ) : (
                  <div className="mb-3 flex justify-end">
                    <span className="rounded-md border border-[#E7E5E4] bg-[#FAF9F7] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                      {pkg.tierTag}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-extrabold tracking-[-0.015em] text-[#141413] sm:text-xl">
                    {pkg.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span
                      className={`text-3xl font-extrabold tracking-[-0.03em] tabular-nums sm:text-[34px] ${
                        isPopular ? "text-[#EA580C]" : "text-[#141413]"
                      }`}
                    >
                      {pkg.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#78716C]">
                    <span className="line-through">{pkg.compareAt}</span> · Delivery: {pkg.delivery}
                  </p>
                  <p className="mt-4 border-b border-[#E7E5E4] pb-4 text-[13px] leading-relaxed text-[#57534E]">
                    {pkg.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#141413]">
                        <span
                          className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                            isPopular ? "bg-[#EA580C] text-white" : "bg-[#FFF4EE] text-[#EA580C]"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="size-2.5" strokeWidth={2.8} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-2 border-t border-[#F4F3F1] pt-5">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `CreativeX Lab — ${pkg.name} (${pkg.price})`
                    )}`}
                    className={`group/cta inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold transition-all duration-200 sm:text-[13px] ${
                      isPopular
                        ? "bg-[#EA580C] !text-white hover:-translate-y-0.5 hover:bg-[#C2410C] hover:!text-white"
                        : "border border-[#D6D3D1] bg-white !text-[#141413] hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:!text-white"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-transparent text-[11.5px] font-semibold !text-[#44403C] transition-colors hover:border-[#BBF7D0] hover:bg-[#F0FDF4] hover:!text-[#15803D]"
                  >
                    <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                    <span>Discuss {pkg.name} on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20">
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
            Frequently Asked Questions (FAQ)
          </h2>
          <div className="mt-7 space-y-3">
            {FAQS.map((f) => {
              const open = openFaqId === f.id;
              return (
                <div
                  key={f.id}
                  className={`rounded-2xl border bg-white ${open ? "border-[#141413]/30" : "border-[#E7E5E4] hover:border-[#D6D3D1]"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(open ? null : f.id)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="text-[14.5px] font-bold text-[#141413] sm:text-[15.5px]">{f.q}</span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border ${
                        open ? "border-[#EA580C] bg-[#EA580C] text-white" : "border-[#E7E5E4] bg-[#FAF9F7] text-[#141413]"
                      }`}
                      aria-hidden="true"
                    >
                      {open ? <Minus className="size-3.5" strokeWidth={2.4} /> : <Plus className="size-3.5" strokeWidth={2.4} />}
                    </span>
                  </button>
                  <div
                    hidden={!open}
                    className="border-t border-[#F4F3F1] px-5 pt-3.5 pb-5 text-[13.5px] leading-relaxed text-[#57534E] sm:px-6"
                  >
                    {f.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
