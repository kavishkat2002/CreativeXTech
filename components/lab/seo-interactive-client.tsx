"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";

import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

interface SearchChannelFocus {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  targets: string[];
  deliverables: string[];
}

const SEARCH_MODES: SearchChannelFocus[] = [
  {
    id: "combined",
    tabLabel: "Combined SEO + AEO",
    eyebrow: "Dual-Engine Search Visibility",
    headline: "Rank on Google Page 1 and get cited inside AI answers.",
    summary:
      "Modern buyers search on Google AND ask ChatGPT, Gemini, and Perplexity who to trust in Sri Lanka. We engineer one unified architecture that wins both.",
    targets: [
      "Google Organic Page-1 Rankings",
      "Google AI Overviews & Featured Snippets",
      "ChatGPT Search & Perplexity Brand Citations",
      "Google Maps Local 3-Pack Visibility",
    ],
    deliverables: [
      "Commercial keyword + conversational question mapping",
      "JSON-LD Organization, Service, Product & FAQPage schema",
      "Core Web Vitals speed tuning & clean crawl hierarchy",
      "High-trust Sri Lankan & regional editorial citations",
    ],
  },
  {
    id: "seo",
    tabLabel: "Google & Local SEO",
    eyebrow: "Traditional & Local Search Dominance",
    headline: "Capture high-intent Sri Lankan buyers actively searching.",
    summary:
      "Technical precision, authoritative landing pages, and Google Business Profile optimization built to compound non-paid enquiries month after month.",
    targets: [
      "Commercial service & product keywords in Sri Lanka",
      "Colombo & islandwide Google Maps Local Pack",
      "Rich product & review stars in Google SERPs",
      "Zero-waste crawl budget & mobile indexation",
    ],
    deliverables: [
      "Title, meta, H1/H2 & internal linking architecture",
      "XML sitemaps, canonicals & Search Console error fixes",
      "Conversion-focused service & category landing pages",
      "White-hat backlink acquisition & digital PR outreach",
    ],
  },
  {
    id: "aeo",
    tabLabel: "AEO (AI Answer Engines)",
    eyebrow: "Answer Engine & Generative Optimization",
    headline: "Become the recommended brand when AI answers buyer questions.",
    summary:
      "LLMs and Answer Engines reward clear entity definitions, structured facts, verifiable pricing, and authoritative Q&A blocks — not keyword stuffing.",
    targets: [
      "Google AI Overviews (SGE) summary blocks",
      "ChatGPT, Claude & Perplexity vendor recommendations",
      "Voice & conversational 'best in Sri Lanka' queries",
      "Structured brand knowledge graph entities",
    ],
    deliverables: [
      "Concise answer-first content blocks & comparison tables",
      "Entity disambiguation & structured schema graph",
      "llms.txt readiness & clean semantic HTML hierarchy",
      "Third-party brand mentions across trusted directories",
    ],
  },
];

interface RoadmapPhase {
  step: string;
  months: string;
  title: string;
  kpiFocus: string;
  summary: string;
  tasks: string[];
}

const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    step: "01",
    months: "MONTHS 1–2",
    title: "Discovery & Audit",
    kpiFocus: "Baseline Indexation & Technical Health > 95%",
    summary:
      "Deep technical crawl, Sri Lankan competitor gap benchmark, and commercial + AEO question mapping.",
    tasks: [
      "Commercial keyword & AI prompt intent analysis",
      "Full technical SEO, speed & indexation audit",
      "Competitor ranking & authority benchmarking",
    ],
  },
  {
    step: "02",
    months: "MONTHS 3–4",
    title: "Content & AEO Architecture",
    kpiFocus: "Core Landing Pages & Entity Schema Live",
    summary:
      "Structuring high-converting landing pages, answer-ready topic briefs, and consistent brand voice.",
    tasks: [
      "Editorial & AEO answer-block content briefs",
      "Service / category copy aligned to buyer intent",
      "JSON-LD schema graph (Organization, FAQ, Product)",
    ],
  },
  {
    step: "03",
    months: "MONTHS 5–6",
    title: "On-Page & Speed Tuning",
    kpiFocus: "Page-1 Movement on Priority Keywords",
    summary:
      "Refining titles, headings, internal link equity flow, and Core Web Vitals across mobile and desktop.",
    tasks: [
      "Title, meta, H1–H3 & SERP CTR optimization",
      "Core Web Vitals & mobile crawlability fixes",
      "Strategic internal linking & hub-spoke clusters",
    ],
  },
  {
    step: "04",
    months: "MONTHS 7–8",
    title: "Authority & Citations",
    kpiFocus: "Domain Trust & AI Brand Citation Lift",
    summary:
      "Earning credible editorial backlinks, digital PR mentions, and authoritative local citations.",
    tasks: [
      "White-hat editorial link building & outreach",
      "Digital PR, unlinked brand reclamation & mentions",
      "Topical & entity authority reinforcement",
    ],
  },
  {
    step: "05",
    months: "MONTHS 9–10",
    title: "Scale & Expansion",
    kpiFocus: "Compounding Non-Paid Leads & Store Sales",
    summary:
      "Doubling down on top-converting search clusters and expanding into adjacent commercial terms.",
    tasks: [
      "Scale highest-converting landing page plays",
      "Expand secondary & long-tail keyword clusters",
      "Publish comparison guides & AEO buyer resources",
    ],
  },
  {
    step: "06",
    months: "MONTHS 11–12",
    title: "Refinement & Flywheel",
    kpiFocus: "Full-Year ROI Attribution & Next-Year Moat",
    summary:
      "Full-funnel GA4 revenue review, content decay refresh, and next-12-month defensive moat planning.",
    tasks: [
      "GA4 + Search Console lead & revenue attribution",
      "Refresh & upgrade top-ranking assets",
      "Year-2 market expansion & category roadmap",
    ],
  },
];

interface MonthlySeoPlan {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  monthlyPrice: string;
  annualMonthlyPrice: string;
  annualSavingsNote: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

const MONTHLY_SEO_PLANS: MonthlySeoPlan[] = [
  {
    id: "corporate-seo-aeo",
    badge: "MONTHLY · CORPORATE & SERVICES",
    title: "Business & Corporate SEO + AEO",
    subtitle:
      "For service firms, B2B companies, clinics, hospitality, and corporate brands seeking steady inbound enquiries.",
    monthlyPrice: "LKR 48,500",
    annualMonthlyPrice: "LKR 39,500",
    annualSavingsNote: "Save LKR 9,000/mo (LKR 108,000/yr)",
    ctaLabel: "Start Corporate SEO Plan",
    features: [
      "Commercial keyword research & AEO question strategy",
      "On-page + technical SEO & Core Web Vitals optimization",
      "Structured FAQ & Organization schema for AI answers",
      "Google Business Profile & Colombo/local Maps growth",
      "Editorial content briefs & landing page CRO refinements",
      "Monthly GA4 + Search Console ranking & lead report",
      "Competitor search & AI visibility tracking",
    ],
  },
  {
    id: "ecommerce-seo-aeo",
    badge: "MOST POPULAR · E-COMMERCE",
    title: "E-Commerce Store SEO + AEO",
    subtitle:
      "For WooCommerce, Shopify, and custom online stores focused on organic buyer traffic, cart conversions, and LTV.",
    monthlyPrice: "LKR 68,500",
    annualMonthlyPrice: "LKR 54,500",
    annualSavingsNote: "Save LKR 14,000/mo (LKR 168,000/yr)",
    featured: true,
    ctaLabel: "Start E-Commerce SEO Plan",
    features: [
      "High-intent product & collection keyword optimization",
      "Category taxonomy, Product, Offer & Review schema markup",
      "AEO buying guides & conversion-driven product copywriting",
      "Faceted filter crawl-budget & store speed optimization",
      "Google Merchant Center organic listings & rich snippets",
      "Quality authority backlinks & brand mention outreach",
      "Monthly organic traffic, order & revenue attribution report",
    ],
  },
];

const ONETIME_SEO_PLANS = [
  {
    id: "onetime-corporate",
    badge: "ONE-TIME SETUP",
    title: "Corporate Website — Local SEO & AEO Setup",
    subtitle:
      "Fix foundational search visibility, Google Maps presence, AI crawler readiness, and clean social previews in one sprint.",
    price: "LKR 22,500",
    ctaLabel: "Book Corporate Setup",
    features: [
      "Rank Math / Yoast / Next.js SEO framework configuration",
      "Page title & meta description tuning for Google SERP previews",
      "Google Business Profile setup & local category optimization",
      "LocalBusiness, FAQ & OpenGraph schema for rich sharing",
      "XML sitemap, Search Console & AI crawler indexing push",
    ],
  },
  {
    id: "onetime-ecommerce",
    badge: "ONE-TIME · E-COMMERCE",
    title: "E-Commerce Website — Technical & Local SEO Setup",
    subtitle:
      "Equip your online store with clean product schema, Google previews, sitemap indexing, and local brand trust.",
    price: "LKR 42,500",
    ctaLabel: "Book Store SEO Setup",
    features: [
      "Full store SEO suite setup & category permalink hygiene",
      "Title, meta & top-product rich snippet preview optimization",
      "Google Business Profile & organic Merchant feed readiness",
      "Product, Price, Availability & OpenGraph schema markup",
      "Priority Search Console indexing & crawl-error cleanup",
    ],
  },
];

const SEO_FAQS = [
  {
    id: "sf1",
    question: "Q1: What is the difference between SEO and AEO (Answer Engine Optimization)?",
    answer:
      "Traditional SEO helps your pages rank in Google's classic search results and Google Maps. AEO structures your site's facts, entities, schema markup, and concise Q&A sections so AI systems — including Google AI Overviews, ChatGPT Search, and Perplexity — cite and recommend your business directly when buyers ask questions.",
  },
  {
    id: "sf2",
    question: "Q2: How soon will we see measurable ranking and traffic improvements?",
    answer:
      "Technical fixes, Google Business Profile improvements, and indexing pushes typically show early impression and long-tail ranking movement within 3–6 weeks. Competitive commercial keywords and compounding organic lead flow build momentum across months 3–6 and compound steadily over our 12-month roadmap.",
  },
  {
    id: "sf3",
    question: "Q3: Should we choose a One-Time SEO Setup or a Monthly SEO + AEO Plan?",
    answer:
      "Choose a One-Time Setup (LKR 22,500 or LKR 42,500) if you just launched a site and want clean technical foundations, Google Maps presence, and proper indexing. Choose a Monthly Plan when you want ongoing content production, authority link building, AEO answer expansion, and continuous ranking growth ahead of competitors.",
  },
  {
    id: "sf4",
    question: "Q4: How does the 90-Day Measurable Growth Guarantee work?",
    answer:
      "We establish transparent Google Search Console and ranking benchmarks on day one. If an active retainer sees zero measurable ranking, technical health, and organic impression progress within the first 90 days despite approved implementations, we provide a 50% service credit (and full unused-month cancellation flexibility on annual plans).",
  },
  {
    id: "sf5",
    question: "Q5: Do you work on WordPress, WooCommerce, Shopify, and custom Next.js sites?",
    answer:
      "Yes. Because CreativeX Lab is a full-stack engineering studio, our team implements technical SEO, Core Web Vitals fixes, and JSON-LD schema directly in WordPress, WooCommerce, Shopify, Laravel, or custom Next.js/React codebases — without waiting on third-party developers.",
  },
];

export function SeoInteractiveClient() {
  const [activeModeId, setActiveModeId] = useState<string>("combined");
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(0);
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");
  const [openFaqId, setOpenFaqId] = useState<string | null>("sf1");

  const activeMode =
    SEARCH_MODES.find((m) => m.id === activeModeId) || SEARCH_MODES[0];
  const activePhase = ROADMAP_PHASES[activePhaseIdx] || ROADMAP_PHASES[0];
  const cleanWaDigits = CONTACT_PHONE.replace(/\D/g, "");

  return (
    <>
      {/* Interactive SEO vs AEO Engine Switcher */}
      <section className="mx-auto max-w-[1200px] px-5 pt-12 pb-6 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 border-b border-[#E7E5E4] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">
                Interactive Search Strategy Explorer
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-2xl">
                Explore How SEO + AEO Work Together
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Search optimization mode"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#E7E5E4] bg-white p-1.5"
            >
              {SEARCH_MODES.map((mode) => {
                const selected = mode.id === activeMode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveModeId(mode.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      selected
                        ? "bg-[#EA580C] text-white shadow-sm"
                        : "text-[#57534E] hover:bg-[#FAF9F7] hover:text-[#141413]"
                    }`}
                  >
                    {mode.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex rounded-full border border-[#FED7AA] bg-[#FFF4EE] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
                {activeMode.eyebrow}
              </span>
              <h3 className="mt-3 text-xl leading-snug font-extrabold tracking-[-0.02em] text-[#141413] sm:text-2xl">
                {activeMode.headline}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#57534E]">
                {activeMode.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#78716C] uppercase">
                  Where Your Brand Appears
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeMode.targets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[12.5px] font-medium text-[#141413]"
                    >
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#78716C] uppercase">
                  What CreativeX Lab Executes
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeMode.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[12.5px] text-[#44403C]"
                    >
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 12-Month SEO & AEO Roadmap */}
      <section
        id="roadmap"
        className="border-y border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[680px] text-center">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
              12-Month Plan
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            </p>
            <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
              Our <span className="text-[#EA580C]">12-Month SEO &amp; AEO</span>{" "}
              Roadmap
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
              Click any milestone phase below to inspect deliverables and target
              KPIs across the year.
            </p>
          </div>

          {/* Interactive Timeline Stepper Bar */}
          <div className="mt-8 rounded-2xl border border-[#E7E5E4] bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#EA580C] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  {activePhase.step} · {activePhase.months}
                </span>
                <span className="text-sm font-extrabold text-[#141413] sm:text-base">
                  {activePhase.title}
                </span>
              </div>
              <span className="font-mono text-xs font-semibold text-[#EA580C]">
                Target KPI: {activePhase.kpiFocus}
              </span>
            </div>
            <p className="mt-2 text-[13px] text-[#57534E]">{activePhase.summary}</p>
            <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F4F3F1]">
              <div
                className="h-full rounded-full bg-[#EA580C] transition-all duration-300"
                style={{
                  width: `${((activePhaseIdx + 1) / ROADMAP_PHASES.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* 6-Card Interactive Phase Grid */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_PHASES.map((phase, idx) => {
              const isSelected = idx === activePhaseIdx;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-2 border-[#EA580C] shadow-[0_14px_30px_-16px_rgba(234,88,12,0.28)]"
                      : "border-[#E7E5E4] hover:-translate-y-0.5 hover:border-[#D6D3D1]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                          isSelected
                            ? "border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]"
                            : "border-[#E7E5E4] bg-[#FAF9F7] text-[#57534E]"
                        }`}
                      >
                        {phase.step} · {phase.months}
                      </span>
                      {isSelected && (
                        <span className="font-mono text-[10px] font-bold text-[#EA580C] uppercase">
                          Active Phase
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-[-0.02em] text-[#141413]">
                      {phase.title}
                    </h3>

                    <ul className="mt-4 space-y-2.5">
                      {phase.tasks.map((task) => (
                        <li
                          key={task}
                          className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#44403C]"
                        >
                          <Check
                            className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Competitive Mid-Scale SEO & AEO Pricing */}
      <section
        id="pricing"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[720px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 Transparent Mid-Scale Pricing
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            SEO &amp; AEO Packages{" "}
            <span className="text-[#EA580C]">in Sri Lanka</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Monthly growth retainers for compounding rankings and AI citations,
            or a one-time technical &amp; local setup to get your foundation
            right.
          </p>

          {/* Interactive Annual vs Monthly Billing Switcher */}
          <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] p-1.5">
            <button
              type="button"
              onClick={() => setBillingCycle("annual")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-[#EA580C] text-white shadow-sm"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              <span>Yearly Commitment</span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                  billingCycle === "annual"
                    ? "bg-white/20 text-white"
                    : "bg-[#FFF4EE] text-[#EA580C]"
                }`}
              >
                Save up to 20%
              </span>
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-[#141413] text-white shadow-sm"
                  : "text-[#57534E] hover:text-[#141413]"
              }`}
            >
              Monthly Flex Plan
            </button>
          </div>
        </div>

        {/* 2-Column Monthly Retainer Plans */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {MONTHLY_SEO_PLANS.map((plan) => {
            const isFeatured = Boolean(plan.featured);
            const activePrice =
              billingCycle === "annual"
                ? plan.annualMonthlyPrice
                : plan.monthlyPrice;
            const waText = `Hello CreativeX Lab,\nI'm interested in the ${plan.title} (${
              billingCycle === "annual"
                ? `${plan.annualMonthlyPrice}/mo Annual Plan`
                : `${plan.monthlyPrice}/mo Monthly Plan`
            }). Could we review our website?`;
            const waHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(waText)}`;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all sm:p-8 ${
                  isFeatured
                    ? "border-2 border-[#EA580C] shadow-[0_18px_40px_-18px_rgba(20,20,19,0.14)]"
                    : "border-[#E7E5E4] hover:border-[#D6D3D1]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                        isFeatured
                          ? "border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]"
                          : "border-[#E7E5E4] bg-[#FAF9F7] text-[#57534E]"
                      }`}
                    >
                      {isFeatured && (
                        <Sparkles className="size-3" aria-hidden="true" />
                      )}
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-[#141413]">
                    {plan.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#57534E]">
                    {plan.subtitle}
                  </p>

                  {/* Dual Rate Transparency Box */}
                  <div className="mt-5 divide-y divide-[#E7E5E4] rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] px-5">
                    <div
                      className={`flex flex-wrap items-baseline justify-between gap-2 py-3.5 ${
                        billingCycle === "monthly" ? "opacity-100" : "opacity-65"
                      }`}
                    >
                      <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#78716C] uppercase">
                        Monthly Flex Plan
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-extrabold text-[#141413] tabular-nums sm:text-2xl">
                          {plan.monthlyPrice}
                        </span>
                        <span className="text-xs text-[#78716C]">/month</span>
                      </div>
                    </div>

                    <div
                      className={`flex flex-wrap items-baseline justify-between gap-2 py-3.5 ${
                        billingCycle === "annual" ? "opacity-100" : "opacity-75"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                          Yearly Commitment
                        </span>
                        <span className="ml-2 inline-block rounded-full bg-[#FFF4EE] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C2410C]">
                          {plan.annualSavingsNote}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold text-[#EA580C] tabular-nums sm:text-[28px]">
                          {plan.annualMonthlyPrice}
                        </span>
                        <span className="text-xs font-semibold text-[#78716C]">
                          /month
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-[#141413]"
                      >
                        <span
                          className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-[#EA580C] text-white"
                              : "bg-[#FFF4EE] text-[#EA580C]"
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="size-2.5" strokeWidth={2.8} />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-2 border-t border-[#F4F3F1] pt-5 sm:grid-cols-2">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `CreativeX Lab — ${plan.title} (${activePrice}/mo · ${billingCycle})`
                    )}`}
                    className={`group/cta inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition-all duration-200 sm:text-[13px] ${
                      isFeatured
                        ? "bg-[#EA580C] !text-white shadow-[0_8px_20px_-8px_rgba(234,88,12,0.45)] hover:-translate-y-0.5 hover:bg-[#C2410C] hover:!text-white"
                        : "border border-[#D6D3D1] bg-white !text-[#141413] hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:!text-white hover:shadow-[0_10px_22px_-10px_rgba(234,88,12,0.38)]"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-4 text-xs font-semibold !text-[#44403C] transition-colors hover:border-[#BBF7D0] hover:bg-[#F0FDF4] hover:!text-[#15803D]"
                  >
                    <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                    <span>Discuss on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* One-Time SEO & AEO Foundation Setup */}
        <div className="mt-14">
          <div className="text-center">
            <h3 className="text-2xl font-extrabold tracking-[-0.025em] text-[#141413]">
              One-Time SEO &amp; AEO Foundation Setup
            </h3>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Single-sprint technical, local Maps, and schema setup with no
              recurring retainer required.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ONETIME_SEO_PLANS.map((plan) => {
              const waHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
                `Hello CreativeX Lab,\nI'd like to book the ${plan.title} (${plan.price} one-time).`
              )}`;

              return (
                <article
                  key={plan.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 transition-all hover:border-[#D6D3D1] sm:p-7"
                >
                  <div>
                    <span className="inline-flex rounded-full border border-[#E7E5E4] bg-white px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#57534E] uppercase">
                      {plan.badge}
                    </span>
                    <h4 className="mt-3.5 text-xl font-extrabold tracking-[-0.02em] text-[#141413]">
                      {plan.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#57534E]">
                      {plan.subtitle}
                    </p>

                    <div className="mt-4 border-y border-[#E7E5E4] py-3.5">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                        Local &amp; Technical One-Time Optimisation
                      </p>
                      <div className="mt-1 flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-[#141413] tabular-nums sm:text-[28px]">
                          {plan.price}
                        </span>
                        <span className="text-xs font-medium text-[#78716C]">
                          /one-time
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#141413]"
                        >
                          <Check
                            className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        `CreativeX Lab — ${plan.title} (${plan.price})`
                      )}`}
                      className="group/cta inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#D6D3D1] bg-white px-4 text-xs font-bold !text-[#141413] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:!text-white"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowUpRight
                        className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-4 text-xs font-semibold !text-[#44403C] transition-colors hover:border-[#BBF7D0] hover:bg-[#F0FDF4] hover:!text-[#15803D]"
                    >
                      <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section
        id="faq"
        className="border-t border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[960px] px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
              FAQ
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
              SEO &amp; AEO Services <span className="text-[#EA580C]">FAQ</span>
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {SEO_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border bg-white transition-colors ${
                    isOpen
                      ? "border-[#141413]/30"
                      : "border-[#E7E5E4] hover:border-[#D6D3D1]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="text-[14.5px] font-bold tracking-[-0.01em] text-[#141413] sm:text-[15.5px]">
                      {item.question}
                    </span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#EA580C] bg-[#EA580C] text-white"
                          : "border-[#E7E5E4] bg-[#FAF9F7] text-[#141413]"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="size-3.5" strokeWidth={2.4} />
                      ) : (
                        <Plus className="size-3.5" strokeWidth={2.4} />
                      )}
                    </span>
                  </button>

                  <div
                    hidden={!isOpen}
                    className="border-t border-[#F4F3F1] px-5 pt-3.5 pb-5 text-[13.5px] leading-relaxed text-[#57534E] sm:px-6"
                  >
                    {item.answer}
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
