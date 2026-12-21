import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  FilePenLine,
  Link2,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";
import { SEO_FAQS } from "@/lib/lab-faqs";
import { SeoInteractiveClient } from "@/components/lab/seo-interactive-client";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export const metadata: Metadata = {
  title: "SEO & AEO Services in Sri Lanka — 2027 Search & AI Ranking Packages | CreativeX Lab",
  description:
    "Complete SEO & AEO (Answer Engine Optimization) services in Sri Lanka by CreativeX Lab — rank on Google Page 1, Google Maps, and AI Answer Engines with transparent mid-scale LKR pricing.",
  alternates: { canonical: `${SITE_URL}/lab/seo-services` },
  openGraph: {
    title: "SEO & AEO Services in Sri Lanka — 2027 Search & AI Ranking Packages | CreativeX Lab",
    description:
      "Foundational, technical, content, and authority SEO + AEO built for Sri Lankan companies and online stores — monthly retainers from LKR 39,500/mo and one-time setups from LKR 22,500.",
    url: `${SITE_URL}/lab/seo-services`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "SEO & AEO Services in Sri Lanka — CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO & AEO Services in Sri Lanka — 2027 Search & AI Ranking Packages | CreativeX Lab",
    description:
      "Foundational, technical, content, and authority SEO + AEO built for Sri Lankan companies and online stores — monthly retainers from LKR 39,500/mo and one-time setups from LKR 22,500.",
    images: ["/og.png"],
  },
};

const CORE_PILLARS = [
  {
    icon: Search,
    title: "Foundational SEO & Search Analytics",
    copy: "High-intent keyword research, analytics instrumentation, and clean semantic architecture for your services and categories.",
    bullets: [
      "Commercial Sri Lankan & global keyword mapping",
      "GA4, Google Search Console & Bing setup",
      "Semantic taxonomy for services, products & hubs",
    ],
  },
  {
    icon: Code2,
    title: "On-Page, Technical SEO & Core Web Vitals",
    copy: "Titles, metas, headings, internal link equity, schema markup, and engineering fixes for sub-second mobile performance.",
    bullets: [
      "Titles, metas & H1/H2 hierarchy optimization",
      "Core Web Vitals speed & clean crawlability",
      "Internal linking & JSON-LD structured schema",
    ],
  },
  {
    icon: FilePenLine,
    title: "Content Strategy & AEO Answer Blocks",
    copy: "Conversion-focused landing pages and structured answer-first editorial content engineered for Google and AI Answer Engines.",
    bullets: [
      "Keyword + conversational AI prompt briefs",
      "Landing page CRO + AEO answer-first copy",
      "Strategic editorial calendar (guides, FAQs & hubs)",
    ],
  },
  {
    icon: Link2,
    title: "Off-Site Authority & Brand Citations",
    copy: "Credible editorial backlinks, digital PR mentions, and verifiable entity citations that lift domain and AI recommendation trust.",
    bullets: [
      "White-hat quality backlink acquisition",
      "Digital PR, directories & local brand citations",
      "Entity authority signals across trusted web sources",
    ],
  },
];

const BUSINESS_OUTCOMES = [
  {
    icon: Users,
    title: "Qualified Organic & AI Traffic",
    copy: "Attract high-intent buyers discovering your brand on Google Search and AI assistants without paying for every click.",
  },
  {
    icon: Trophy,
    title: "Higher Search & Maps Rankings",
    copy: "Move to the top for the exact commercial keywords and local queries your customers search in Sri Lanka.",
  },
  {
    icon: Target,
    title: "Improved Lead & Store Conversions",
    copy: "Fast, structured landing pages with clear proof and calls-to-action convert organic visitors into enquiries and orders.",
  },
  {
    icon: TrendingUp,
    title: "Compounding Long-Term Revenue",
    copy: "Strong rankings and AI citations keep generating inbound pipeline month after month — long after each sprint ships.",
  },
];

export default function LabSeoServicesPage() {
  const cleanWaDigits = CONTACT_PHONE.replace(/\D/g, "");
  const auditWaHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    "Hello CreativeX Lab,\nWe would love a free SEO & AEO visibility audit and package recommendation for our website."
  )}`;

  const schema = buildLabPageGraph({
    path: "/lab/seo-services",
    name: "SEO & AEO Services in Sri Lanka — 2027 Search & AI Ranking Packages | CreativeX Lab",
    description:
      "Complete SEO & AEO (Answer Engine Optimization) services in Sri Lanka by CreativeX Lab — rank on Google Page 1, Google Maps, and AI Answer Engines with transparent mid-scale LKR pricing.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "SEO & AEO Services", path: "/lab/seo-services" },
    ],
    service: {
      path: "/lab/seo-services",
      name: "SEO & AEO Services",
      serviceType: "Search Engine Optimization & Answer Engine Optimization",
      description:
        "Complete SEO & AEO (Answer Engine Optimization) services in Sri Lanka by CreativeX Lab — rank on Google Page 1, Google Maps, and AI Answer Engines with transparent mid-scale LKR pricing.",
    },
    faqs: SEO_FAQS,
  });

  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id="lab-seo-services-schema" data={schema} />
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
            aria-label="SEO & AEO services navigation"
            className="hidden items-center gap-6 text-[13px] font-medium text-[#44403C] md:flex"
          >
            <a href="#what-we-do" className="transition-colors hover:text-[#EA580C]">
              What We Do
            </a>
            <a href="#roadmap" className="transition-colors hover:text-[#EA580C]">
              12-Month Roadmap
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#EA580C]">
              Pricing
            </a>
            <Link
              href="/lab/website-maintenance"
              className="transition-colors hover:text-[#EA580C]"
            >
              Maintenance
            </Link>
            <Link
              href="/lab/web-design"
              className="transition-colors hover:text-[#EA580C]"
            >
              Web Design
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
              href="/contact?subject=CreativeX+Lab+Free+SEO+%26+AEO+Audit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              Free SEO Audit <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Matte Swiss Editorial Hero (Zero AI Colors / Zero Neon) */}
      <section className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF9F7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E7E5E4 1px, transparent 1px), linear-gradient(to bottom, #E7E5E4 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden text-center font-extrabold tracking-[0.06em] text-[#141413]/[0.035] uppercase"
          style={{ fontSize: "clamp(3.5rem, 9.5vw, 8rem)", lineHeight: 1 }}
        >
          SEARCH &amp; AEO
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-14 pb-14 sm:px-6 sm:pt-18 sm:pb-16 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#57534E] uppercase">
            <Link href="/lab" className="hover:text-[#EA580C]">
              CreativeX Lab
            </Link>
            <span className="text-[#A8A29E]">/</span>
            <span className="text-[#EA580C]">2027 Organic Growth &amp; AI Search</span>
          </div>

          <h1 className="mt-4 max-w-[840px] text-[2.35rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-[#141413] sm:text-[3.3rem] lg:text-[3.85rem]">
            Complete <span className="text-[#EA580C]">SEO &amp; AEO Services</span>{" "}
            in Sri Lanka
          </h1>

          <p className="mt-4 max-w-[680px] text-[15px] leading-relaxed text-[#57534E] sm:text-base">
            Everything your website or online store needs to rank on{" "}
            <strong className="font-semibold text-[#141413]">Google Page 1</strong>,{" "}
            <strong className="font-semibold text-[#141413]">Google Maps</strong>,
            and{" "}
            <strong className="font-semibold text-[#141413]">
              AI Answer Engines
            </strong>{" "}
            (Google AI Overviews, ChatGPT &amp; Perplexity) — engineered by one
            Colombo specialist team.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#pricing"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13px]"
            >
              <span>View SEO &amp; AEO Packages</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact?subject=CreativeX+Lab+Free+SEO+%26+AEO+Audit"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 text-xs font-semibold !text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#FFF4EE] hover:!text-[#EA580C] sm:text-[13px]"
            >
              <span>Request Free Visibility Audit</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. What We Do — 4 Core SEO & AEO Pillars */}
      <section
        id="what-we-do"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-16 pb-8 sm:px-6 sm:pt-20 lg:px-8"
      >
        <div className="mx-auto max-w-[680px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            What We Do
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            Full-Stack Search &amp; Answer Engine Engineering
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Four integrated disciplines handled under one roof — technical code,
            semantic schema, persuasive content, and authoritative citations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_PILLARS.map(({ icon: Icon, title, copy, bullets }, idx) => (
            <article
              key={title}
              className={`rounded-2xl border bg-white p-6 transition-all sm:p-7 ${
                idx === 0
                  ? "border-[#EA580C]/45 shadow-[0_14px_30px_-18px_rgba(20,20,19,0.12)]"
                  : "border-[#E7E5E4] hover:border-[#D6D3D1]"
              }`}
            >
              <span className="flex size-11 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
              </span>

              <h3 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-[#141413]">
                {title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#57534E]">
                {copy}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#F4F3F1] pt-4">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-[13px] font-medium text-[#141413]"
                  >
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Results — What SEO & AEO Does for Your Business */}
      <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            Results
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            What SEO &amp; AEO Does for{" "}
            <span className="text-[#EA580C]">Your Business</span>
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_OUTCOMES.map(({ icon: Icon, title, copy }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 transition-colors hover:border-[#D6D3D1] hover:bg-white"
            >
              <span className="flex size-10 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[16.5px] leading-snug font-extrabold tracking-[-0.015em] text-[#141413]">
                {title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#57534E]">
                {copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Explorer + 12-Month Roadmap + Pricing + FAQ */}
      <SeoInteractiveClient />

      {/* 5. 90-Day Measurable Growth Guarantee Banner */}
      <section className="mx-auto max-w-[1200px] px-5 pt-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#FED7AA] bg-[#FFF4EE] p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-[#EA580C] text-white">
            <ShieldCheck className="size-6" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold tracking-[-0.02em] text-[#141413] sm:text-xl">
              90-Day Measurable Ranking &amp; Visibility Guarantee
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#57534E]">
              Within your first 3 months on an active CreativeX Lab SEO + AEO
              retainer, you&apos;ll see verifiable Search Console impression,
              technical health, and priority keyword movement. If we fail to
              deliver measurable progress, we credit 50% of your initial quarter
              and refund 100% of any remaining prepaid months on annual plans.
            </p>
          </div>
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
              Complimentary Search &amp; AI Visibility Audit
            </span>
            <h2 className="mt-2.5 text-2xl leading-tight font-extrabold tracking-[-0.03em] text-white sm:text-3xl lg:text-[34px]">
              Ready to Rank Higher on{" "}
              <span className="text-[#EA580C]">Google &amp; AI Search?</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[14.5px]">
              Share your website URL and target market. Our Colombo SEO &amp;
              AEO specialists will benchmark your current rankings, technical
              bottlenecks, and AI citation gaps — with a clear growth proposal.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?subject=CreativeX+Lab+Free+SEO+%26+AEO+Audit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-7 text-xs font-bold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13.5px]"
            >
              <span>Get Your Free SEO Audit</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={auditWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 text-xs font-semibold !text-white transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/10 sm:text-[13px]"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
              <span>WhatsApp Specialist</span>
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
                  Web Packages
                </Link>
              </li>
              <li>
                <Link href="/lab/ecommerce" className="hover:text-[#EA580C]">
                  E-Commerce Plans
                </Link>
              </li>
              <li>
                <Link href="/lab/web-hosting" className="hover:text-[#EA580C]">
                  Web Hosting
                </Link>
              </li>
              <li>
                <Link
                  href="/lab/website-maintenance"
                  className="hover:text-[#EA580C]"
                >
                  Maintenance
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
