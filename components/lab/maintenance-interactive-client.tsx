"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, Plus, Sparkles } from "lucide-react";

import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

interface CarePlan {
  id: string;
  tierTag: string;
  name: string;
  monthly: number;
  annualMonthly: number;
  popular?: boolean;
  summary: string;
  ctaLabel: string;
  features: string[];
}

const CARE_PLANS: CarePlan[] = [
  {
    id: "essential-care",
    tierTag: "STARTER",
    name: "Essential Care",
    monthly: 6500,
    annualMonthly: 5500,
    summary:
      "Core updates and security hardening for brochure, portfolio, and small business websites.",
    ctaLabel: "Get Started",
    features: [
      "Monthly WordPress Core, Theme & Plugin Updates",
      "Disable File Editing / Developer Mode",
      "Strong Password Policy Enforcement",
      "Secure Hosting Configuration Review",
      "reCAPTCHA / Cloudflare Turnstile on Forms",
      "Custom (Hidden) Admin Login URL",
      "Weekly Cloud Backups (4-Week Retention)",
      "Monthly Uptime & Health Report",
      "1 Hour Content Edits / Month",
    ],
  },
  {
    id: "business-shield",
    tierTag: "MOST POPULAR",
    name: "Business Shield",
    monthly: 12500,
    annualMonthly: 10500,
    popular: true,
    summary:
      "Proactive protection, faster fixes, and daily backups for growing company websites and stores.",
    ctaLabel: "Activate Business Shield",
    features: [
      "Everything in Essential Care",
      "Weekly Core, Theme & Plugin Updates",
      "Limit Login Attempts & Bot Throttling",
      "Two-Factor Authentication (2FA) for Admins",
      "Hide WordPress Version & Fingerprints",
      "Least-Privilege User Role Audit",
      "Web Application Firewall (WAF) Rules",
      "Disable XML-RPC Attack Surface",
      "Daily Backups + 1-Click Restore",
      "Monthly Speed & Core Web Vitals Tune-Up",
      "3 Hours Content / Design Edits / Month",
    ],
  },
  {
    id: "enterprise-guard",
    tierTag: "ENTERPRISE",
    name: "Enterprise Guard",
    monthly: 22500,
    annualMonthly: 18500,
    summary:
      "Hardened, monitored, and priority-supported care for WooCommerce, LMS, and mission-critical platforms.",
    ctaLabel: "Get Started",
    features: [
      "Everything in Business Shield",
      "File Integrity & Change Monitoring",
      "Admin IP Whitelisting",
      "DNS Security (DNSSEC & Cloudflare Proxy)",
      "Secure Coding Review for Custom Code",
      "Local & Network Brute-Force Protection",
      "Authenticator App Login Enforcement",
      "Staging Environment for Safe Updates",
      "Real-Time Uptime Alerts (5-Min Checks)",
      "Free Malware Cleanup & Blacklist Removal",
      "Priority 4-Hour Response SLA",
      "6 Hours Development Work / Month",
    ],
  },
];

const ONETIME_SERVICES = [
  { title: "Hacked Site Recovery & Malware Cleanup", price: 18500, note: "Clean, patch & restore within 24–48 hrs" },
  { title: "One-Time Security Hardening Sprint", price: 14500, note: "Full Business Shield checklist applied once" },
  { title: "Speed & Core Web Vitals Rescue", price: 16500, note: "Caching, image compression & script cleanup" },
];

const FAQS = [
  {
    id: "m1",
    q: "Q1: My site is already hacked. Can you fix it?",
    a: "Yes. Our Hacked Site Recovery (LKR 18,500 one-time) removes malware, backdoors, and spam injections, patches the entry point, restores clean files, and requests Google blacklist removal — typically within 24–48 hours. Enterprise Guard clients get this included free.",
  },
  {
    id: "m2",
    q: "Q2: Do these security measures slow down my site?",
    a: "No. We use lightweight server-level and Cloudflare edge rules instead of heavy plugins, and every plan includes performance checks. Most clients see faster load times after hardening because bot traffic is blocked before it reaches your server.",
  },
  {
    id: "m3",
    q: "Q3: What is 2FA and why do I need it?",
    a: "Two-Factor Authentication requires a second code (from an app or SMS) in addition to your password. It blocks over 99% of automated account takeover attempts, even if a password is leaked.",
  },
  {
    id: "m4",
    q: "Q4: Do unused content edit hours roll over?",
    a: "Unused hours roll over for one month on annual plans. Larger feature work beyond your included hours is quoted separately at a discounted client rate.",
  },
  {
    id: "m5",
    q: "Q5: Can you maintain a website CreativeX Lab didn't build?",
    a: "Absolutely. We start with a free health and security audit, fix any critical issues, then onboard your site onto the plan that fits — WordPress, WooCommerce, Shopify, or custom Next.js/Laravel.",
  },
];

const lkr = (n: number) => `LKR ${n.toLocaleString("en-US")}`;

export function MaintenanceInteractiveClient() {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [openId, setOpenId] = useState<string | null>("m1");
  const wa = CONTACT_PHONE.replace(/\D/g, "");

  return (
    <>
      <section
        id="plans"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[700px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 Care &amp; Security Plans
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            Website Maintenance <span className="text-[#EA580C]">Packages</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Updates, security hardening, backups, and expert edits — so your
            website stays fast, safe, and online.
          </p>

          <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] p-1.5">
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                billing === "annual" ? "bg-[#EA580C] text-white" : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              Billed Yearly
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                  billing === "annual" ? "bg-white/20 text-white" : "bg-[#FFF4EE] text-[#EA580C]"
                }`}
              >
                Save ~16%
              </span>
            </button>
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                billing === "monthly" ? "bg-[#141413] text-white" : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              Billed Monthly
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {CARE_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const price = billing === "annual" ? plan.annualMonthly : plan.monthly;
            const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(
              `Hello CreativeX Lab,\nI'm interested in the ${plan.name} maintenance plan (${lkr(price)}/month, billed ${billing}).`
            )}`;
            return (
              <article
                key={plan.id}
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
                      {plan.tierTag}
                    </span>
                  </div>
                ) : (
                  <div className="mb-3 flex justify-end">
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
                      {lkr(price)}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#78716C]">/ month</span>
                  </div>
                  <p className="mt-1 text-xs text-[#78716C]">
                    {billing === "annual"
                      ? `${lkr(price * 12)} billed yearly · was ${lkr(plan.monthly)}/mo`
                      : `Switch to yearly and pay ${lkr(plan.annualMonthly)}/mo`}
                  </p>

                  <p className="mt-4 border-b border-[#E7E5E4] pb-4 text-[13px] leading-relaxed text-[#57534E]">
                    {plan.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((f) => (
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
                      `CreativeX Lab — ${plan.name} Maintenance (${lkr(price)}/mo · ${billing})`
                    )}`}
                    className={`group/cta inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold transition-all duration-200 sm:text-[13px] ${
                      isPopular
                        ? "bg-[#EA580C] !text-white hover:-translate-y-0.5 hover:bg-[#C2410C] hover:!text-white"
                        : "border border-[#D6D3D1] bg-white !text-[#141413] hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:!text-white"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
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
                    <span>Discuss {plan.name} on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* One-time services */}
        <div className="mt-14">
          <h3 className="text-center text-2xl font-extrabold tracking-[-0.025em] text-[#141413]">
            One-Time Fixes — No Subscription Needed
          </h3>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ONETIME_SERVICES.map((s) => (
              <Link
                key={s.title}
                href={`/contact?subject=${encodeURIComponent(`CreativeX Lab — ${s.title} (${lkr(s.price)})`)}`}
                className="group flex flex-col rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 transition-all hover:-translate-y-0.5 hover:border-[#EA580C]/55 hover:bg-white"
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                  One-Time
                </span>
                <h4 className="mt-2 text-[16px] font-extrabold text-[#141413] group-hover:text-[#EA580C]">
                  {s.title}
                </h4>
                <p className="mt-1 text-[12.5px] text-[#57534E]">{s.note}</p>
                <span className="mt-4 text-2xl font-extrabold text-[#141413] tabular-nums">{lkr(s.price)}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C]">
                  Book Now <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20">
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
            Frequently Asked Questions (FAQ)
          </h2>
          <div className="mt-7 space-y-3">
            {FAQS.map((f) => {
              const open = openId === f.id;
              return (
                <div
                  key={f.id}
                  className={`rounded-2xl border bg-white ${open ? "border-[#141413]/30" : "border-[#E7E5E4] hover:border-[#D6D3D1]"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : f.id)}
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
