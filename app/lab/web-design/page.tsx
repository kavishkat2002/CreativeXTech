import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Gauge,
  Globe,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";
import { WebDesignPackagesClient } from "@/components/lab/web-design-packages-client";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export const metadata: Metadata = {
  title: "Website & Web Design Packages in Sri Lanka — 2027 Price Guide | CreativeX Lab",
  description:
    "Transparent 2027 website design and web development pricing in Sri Lanka by CreativeX Lab — from LKR 22,500 publisher sites to LKR 345,000 multi-sided platforms and custom web apps.",
  alternates: { canonical: `${SITE_URL}/lab/web-design` },
  openGraph: {
    title: "Website & Web Design Packages in Sri Lanka — 2027 Price Guide | CreativeX Lab",
    description:
      "Compare upfront 2027 web design packages in Sri Lanka across business sites, e-commerce, marketplaces, directories, academies, and bespoke web apps.",
    url: `${SITE_URL}/lab/web-design`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Website & Web Design Packages in Sri Lanka — CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website & Web Design Packages in Sri Lanka — 2027 Price Guide | CreativeX Lab",
    description:
      "Compare upfront 2027 web design packages in Sri Lanka across business sites, e-commerce, marketplaces, directories, academies, and bespoke web apps.",
    images: ["/og.png"],
  },
};

const INCLUDED_STANDARDS = [
  {
    icon: Smartphone,
    title: "Mobile-First & Responsive",
    copy: "Designed and tested across modern phones, tablets, and desktops so every visitor gets a fast, friction-free journey.",
  },
  {
    icon: Server,
    title: "1st-Year Hosting & Free SSL",
    copy: "Launch tiers include managed cloud hosting, HTTPS SSL encryption, and automated backups with 99.9% uptime targets.",
  },
  {
    icon: Gauge,
    title: "Core Web Vitals & SEO Ready",
    copy: "Clean semantic HTML, compressed WebP imagery, XML sitemaps, and structured schema markup built in from day one.",
  },
  {
    icon: ShieldCheck,
    title: "Full Ownership & Handover",
    copy: "You own your domain, content, and admin credentials — delivered with a practical walkthrough so your team stays in control.",
  },
];

export default function LabWebDesignPricingPage() {
  const cleanWaDigits = CONTACT_PHONE.replace(/\D/g, "");
  const budgetWaHref = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    "Hello CreativeX Lab,\nWe have a fixed target budget for a website project and would love to discuss what scope fits best."
  )}`;

  const schema = buildLabPageGraph({
    path: "/lab/web-design",
    name: "Website & Web Design Packages in Sri Lanka — 2027 Price Guide | CreativeX Lab",
    description:
      "Transparent 2027 website design and web development pricing in Sri Lanka by CreativeX Lab — from LKR 22,500 publisher sites to LKR 345,000 multi-sided platforms and custom web apps.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Web Design Packages", path: "/lab/web-design" },
    ],
    service: {
      path: "/lab/web-design",
      name: "Website Design & Development",
      serviceType: "Web Design & Web Development",
      description:
        "Transparent 2027 website design and web development pricing in Sri Lanka by CreativeX Lab — from LKR 22,500 publisher sites to LKR 345,000 multi-sided platforms and custom web apps.",
    },
  });

  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id="lab-web-design-schema" data={schema} />
      {/* Sticky CreativeX Lab Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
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
            aria-label="Web design pricing navigation"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#44403C] md:flex"
          >
            <a href="#packages" className="transition-colors hover:text-[#EA580C]">
              Packages
            </a>
            <a href="#tier-breakdown" className="transition-colors hover:text-[#EA580C]">
              Plan Breakdown
            </a>
            <a href="#flexible-budget" className="transition-colors hover:text-[#EA580C]">
              Fixed Budget
            </a>
            <a href="#included" className="transition-colors hover:text-[#EA580C]">
              What&apos;s Included
            </a>
            <Link href="/lab/ecommerce" className="transition-colors hover:text-[#EA580C]">
              E-Commerce Plans
            </Link>
            <Link href="/lab/web-hosting" className="transition-colors hover:text-[#EA580C]">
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
              href="/contact?subject=CreativeX+Lab+Web+Design+Quote"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              Get a Quote <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* 1. Transparent 2027 Price Guide Hero */}
      <section className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF9F7]">
        {/* Subtle Matte Architectural Grid Accent (Zero Neon) */}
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF9F7]/40 via-[#FAF9F7]/85 to-[#FAF9F7]"
        />

        <div className="relative z-10 mx-auto max-w-[1040px] px-5 pt-14 pb-16 text-center sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#57534E] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 Price Guide · CreativeX Lab
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>

          <h1 className="mx-auto mt-5 max-w-[820px] text-[2.3rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#141413] sm:text-[3.25rem] lg:text-[3.75rem]">
            Website &amp; Web Design{" "}
            <span className="text-[#EA580C]">Pricing in Sri Lanka</span> — 2027
            Package Guide
          </h1>

          <p className="mx-auto mt-5 max-w-[660px] text-[15px] leading-relaxed text-[#57534E] sm:text-base">
            Comparing website design costs in Sri Lanka without sitting through
            sales calls? Review our upfront 2027 build tiers — from{" "}
            <strong className="font-bold text-[#141413]">LKR 22,500</strong>{" "}
            publisher sites to{" "}
            <strong className="font-bold text-[#141413]">LKR 345,000</strong>{" "}
            multi-sided platforms — and see exactly what drives each tier.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#packages"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EA580C] px-7 text-sm font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              <span>Compare Website Packages</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact?subject=CreativeX+Lab+Free+Website+Quote"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-7 text-sm font-semibold !text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#FFF4EE] hover:!text-[#EA580C]"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 3 Matte Editorial Trust Badges */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#141413]">
              <Award className="size-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>Colombo Studio Engineering</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#141413]">
              <Globe className="size-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>1st-Year Hosting &amp; Free SSL</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold text-[#141413]">
              <Smartphone className="size-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>SEO-Structured &amp; Mobile-First</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. 2027 Competitive Package Directory + Interactive Tier Breakdown */}
      <section
        id="packages"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-[720px] text-center">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
            2027 Package Directory
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
          </p>
          <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#141413] sm:text-4xl">
            Web Design Packages in Sri Lanka —{" "}
            <span className="text-[#EA580C]">Transparent Project Tiers</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Select any package category below to compare{" "}
            <strong className="font-semibold text-[#141413]">Launch</strong>,{" "}
            <strong className="font-semibold text-[#141413]">Growth</strong>,
            and <strong className="font-semibold text-[#141413]">Scale</strong>{" "}
            deliverables side by side.
          </p>
        </div>

        <WebDesignPackagesClient />
      </section>

      {/* 3. Tailored Fixed-Budget Banner (Matte Editorial — Zero Neon) */}
      <section
        id="flexible-budget"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8"
      >
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#262625] bg-[#1C1C1B] p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-44 -skew-x-[18deg] bg-[#EA580C]/12 lg:block"
          />

          <div className="relative z-10 max-w-[700px]">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FB923C] uppercase">
              <span className="h-[2px] w-5 bg-[#EA580C]" aria-hidden="true" />
              Tailored Scope Plan
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-[26px]">
              Working With a Fixed Budget? Custom Scope Builder
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-[14.5px]">
              Have a fixed target budget (LKR 22,500, LKR 75,000, or a phased
              milestone cap)? Share your goals and our studio will structure the
              highest-impact website possible within your budget — built for
              startups, independent founders, and growing Sri Lankan SMEs.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={budgetWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-bold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13px]"
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              <span>Chat With Us</span>
            </a>
            <Link
              href="/contact?subject=CreativeX+Lab+Fixed+Budget+Website+Plan"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-xs font-semibold !text-white transition-colors hover:border-white/50 sm:text-[13px]"
            >
              <span>Send Budget Brief</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. What Every CreativeX Lab Website Build Includes */}
      <section
        id="included"
        className="border-t border-[#E7E5E4] bg-[#FAF9F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-[620px]">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
              Engineering Baseline
            </p>
            <h2 className="mt-3 text-2xl leading-[1.1] font-extrabold tracking-[-0.025em] text-[#141413] sm:text-3xl">
              Included across every CreativeX Lab website.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
              Whether you start with a compact Launch site or a multi-vendor
              platform, every project ships with clean fundamentals.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED_STANDARDS.map(({ icon: Icon, title, copy }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[15.5px] font-bold tracking-[-0.01em] text-[#141413]">
                  {title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#57534E]">
                  {copy}
                </p>
              </div>
            ))}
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
                <Link href="/projects" className="hover:text-[#EA580C]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/lab#services" className="hover:text-[#EA580C]">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/lab#why" className="hover:text-[#EA580C]">
                  About Lab
                </Link>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#EA580C]">
                  2027 Packages
                </a>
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
