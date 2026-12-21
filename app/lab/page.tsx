import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutTemplate,
  Mail,
  MapPin,
  Monitor,
  Network,
  Quote,
  Server,
  Settings,
  ShoppingCart,
  Workflow,
} from "lucide-react";

import { SITE_URL } from "@/lib/seo";
import { buildLabHubGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";

export const metadata: Metadata = {
  title: {
    absolute: "Web Design & Software Company in Sri Lanka | CreativeX Lab",
  },
  description:
    "CreativeX Lab is a Sri Lankan digital innovation studio building websites, e-commerce stores, hosting, SEO & AEO, maintenance, and business systems.",
  alternates: { canonical: `${SITE_URL}/lab` },
  openGraph: {
    title: "Web Design & Software Company in Sri Lanka | CreativeX Lab",
    description:
      "CreativeX Lab is a Sri Lankan digital innovation studio building websites, e-commerce stores, hosting, SEO & AEO, maintenance, and business systems.",
    url: `${SITE_URL}/lab`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Web Design & Software Company in Sri Lanka | CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design & Software Company in Sri Lanka | CreativeX Lab",
    description:
      "CreativeX Lab is a Sri Lankan digital innovation studio building websites, e-commerce stores, hosting, SEO & AEO, maintenance, and business systems.",
    images: ["/og.png"],
  },
};

const SERVICES = [
  {
    number: "02",
    icon: ShoppingCart,
    title: "E-Commerce Websites",
    copy: "Complete online store solutions with payment gateway integration, product management, inventory tracking, and automated order processing for Sri Lankan businesses.",
    href: "/lab/ecommerce",
    ctaLabel: "View Store Packages",
  },
  {
    number: "03",
    icon: Server,
    title: "Web Hosting Sri Lanka",
    copy: "Managed WordPress & cloud hosting for CreativeX Lab website clients. Cloud Launch is free for the first year with weekly backups; Cloud Growth and Cloud Scale include daily backups, free SSL, and 99.9% uptime.",
    href: "/lab/web-hosting",
    ctaLabel: "View Hosting Plans",
  },
  {
    number: "04",
    icon: Globe,
    title: "SEO & AEO Services",
    copy: "Strategic SEO and Answer Engine Optimization to rank on Google, Google Maps, and AI answers like ChatGPT and Google AI Overviews — built for Sri Lankan businesses.",
    href: "/lab/seo-services",
    ctaLabel: "View SEO & AEO Plans",
  },
  {
    number: "05",
    icon: Settings,
    title: "Website Maintenance",
    copy: "Regular updates, security monitoring, performance optimization, and content management to keep your website running perfectly and securely at all times.",
    href: "/lab/website-maintenance",
    ctaLabel: "View Care Plans",
  },
  {
    number: "06",
    icon: LayoutTemplate,
    title: "Business Systems",
    copy: "Custom CRM, POS & inventory, HR & attendance, and connected operations portals engineered for Sri Lankan SMEs — with zero per-user SaaS fees.",
    href: "/lab/business-systems",
    ctaLabel: "Explore Business Systems",
  },
];

const WEB_DEV_TAGS = [
  "WordPress",
  "WooCommerce",
  "Elementor Pro",
  "Custom Plugins",
];

const PROCESS = [
  { n: "01", title: "Discover", copy: "Understand your goals, challenges and opportunities." },
  { n: "02", title: "Design", copy: "Turn insights into intuitive and scalable solutions." },
  { n: "03", title: "Build", copy: "Develop, integrate and test with a focus on quality." },
  { n: "04", title: "Launch & evolve", copy: "Go live, measure impact and continuously improve." },
];

const SECONDARY_WORK = [
  {
    slug: "creativex-smartserve",
    title: "CreativeX SmartServe",
    copy: "Smart restaurant solution with QR ordering and robotic service.",
    accent: "warm",
  },
  {
    slug: "x-agent-crm",
    title: "X Agent CRM",
    copy: "AI-powered CRM for lead management, customer communication and sales.",
    accent: "dark",
  },
  {
    slug: "ecommerce-experiences",
    title: "E-commerce Experiences",
    copy: "High-performance online stores built for local and regional brands.",
    accent: "store",
  },
];

export default function LabPage() {
  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id="lab-hub-schema" data={buildLabHubGraph()} />
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <LabLogo />
          <nav
            aria-label="CreativeX Lab navigation"
            className="hidden items-center gap-7 text-[13px] font-medium text-[#44403C] md:flex"
          >
            <a href="#top" className="relative py-1 text-[#EA580C]">
              Home
              <span className="absolute inset-x-0 -bottom-[22px] h-[2px] bg-[#EA580C]" />
            </a>
            <a href="#services" className="transition-colors hover:text-[#EA580C]">Services</a>
            <a href="#process" className="transition-colors hover:text-[#EA580C]">Solutions</a>
            <a href="#work" className="transition-colors hover:text-[#EA580C]">Projects</a>
            <a href="#why" className="transition-colors hover:text-[#EA580C]">About</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/lab/quote"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              Request Free Quote <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden border-b border-[#E7E5E4]/70 bg-[#FAF9F7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] select-none md:block"
        >
          <img
            src="/images/ems-hq-building.jpg"
            alt=""
            decoding="async"
            fetchPriority="low"
            className="h-full w-full object-cover grayscale opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F7] via-[#FAF9F7]/60 to-transparent" />
          <div className="absolute top-8 right-[38%] h-44 w-14 -skew-x-[26deg] bg-[#EA580C]" />
          <div
            className="absolute bottom-0 right-[18%] h-28 w-44 bg-[#EA580C]"
            style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
          <p className="flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#57534E] uppercase">
            <span className="h-[2px] w-7 bg-[#EA580C]" aria-hidden="true" />
            Digital Innovation Studio for SMEs · Sri Lanka
          </p>
          <h1 className="mt-5 max-w-[640px] text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-[3.4rem] lg:text-[3.9rem]">
            We build digital systems that move{" "}
            <span className="text-[#EA580C]">SMEs forward.</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-[#57534E]">
            Websites, software platforms, AI automation and connected business
            solutions built for ambitious SMEs.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#C2410C]"
            >
              Explore our work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 py-3 text-sm font-semibold !text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#FFF4EE] hover:!text-[#EA580C]"
            >
              Start a project
            </a>
          </div>
        </div>
      </section>

      {/* We build strip */}
      <section aria-label="What we build" className="border-b border-[#E7E5E4] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 text-[11px] font-semibold tracking-[0.14em] text-[#141413] uppercase sm:px-6 lg:px-8">
          <span className="flex items-center gap-3 text-[#78716C]">
            <span className="h-px w-8 bg-[#D6D3D1]" aria-hidden="true" /> We build
          </span>
          <span className="flex items-center gap-2"><Monitor className="size-4" aria-hidden="true" /> Web Platforms</span>
          <span className="flex items-center gap-2"><Cpu className="size-4" aria-hidden="true" /> AI &amp; Automation</span>
          <span className="flex items-center gap-2"><Boxes className="size-4" aria-hidden="true" /> Business Systems</span>
          <span className="flex items-center gap-2"><Network className="size-4" aria-hidden="true" /> Digital Experiences</span>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
          <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" /> Our services
        </p>
        <h2 className="mt-3 max-w-[640px] text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-4xl">
          Technology, shaped around your business.
        </h2>
        <p className="mt-3 max-w-[560px] text-[15px] text-[#57534E]">
          End-to-end digital solutions to build, automate and scale your operations.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* 01 — Featured 2-Column Service Card: Web Design & Development */}
          <Link
            href="/lab/web-design"
            aria-label="Explore Web Design & Development Packages and 2027 Pricing"
            className="group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 transition-all hover:-translate-y-0.5 hover:border-[#EA580C]/55 hover:shadow-[0_14px_30px_-16px_rgba(20,20,19,0.14)] sm:p-7 md:col-span-2 lg:col-span-2"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                <Code2 className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold text-[#A8A29E]">01</span>
            </div>

            <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="text-xl leading-snug font-extrabold tracking-[-0.02em] text-[#141413] transition-colors group-hover:text-[#EA580C] sm:text-[22px]">
                  Web Design &amp; Development
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#57534E]">
                  Custom WordPress and WooCommerce websites designed to convert
                  visitors into customers. Mobile-responsive, fast-loading, and
                  SEO-optimized from the ground up.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {WEB_DEV_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-[11.5px] font-medium text-[#44403C]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-[#C2410C]">
                  <span>View Packages &amp; 2027 Pricing</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Matte Editorial Code Window */}
              <div
                aria-hidden="true"
                className="overflow-hidden rounded-xl border border-[#2A2A29] bg-[#181817] p-4 font-mono text-[11.5px] leading-relaxed text-[#E7E5E4] shadow-[0_12px_26px_-14px_rgba(20,20,19,0.35)] lg:col-span-5 lg:-rotate-1 lg:transition-transform lg:group-hover:rotate-0"
              >
                <div className="mb-3 flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#EF4444]" />
                  <span className="size-2.5 rounded-full bg-[#F59E0B]" />
                  <span className="size-2.5 rounded-full bg-[#22C55E]" />
                </div>
                <pre className="overflow-x-auto text-[11px] leading-[1.65]">
                  <code>
                    <span className="text-[#FB923C]">const</span>{" "}
                    <span className="text-white">site</span>{" "}
                    <span className="text-[#A8A29E]">=</span>{" "}
                    <span className="text-[#FDBA74]">creativexLab</span>
                    <span className="text-[#A8A29E]">.</span>
                    <span className="text-white">build</span>
                    <span className="text-[#A8A29E]">{"({"}</span>
                    {"\n"}
                    {"  "}platform:{" "}
                    <span className="text-[#86EFAC]">&apos;WordPress&apos;</span>,{"\n"}
                    {"  "}speed:{"    "}
                    <span className="text-[#86EFAC]">&apos;fast&apos;</span>,{"\n"}
                    {"  "}seo:{"      "}
                    <span className="text-[#FB923C]">true</span>,{"\n"}
                    {"  "}mobile:{"   "}
                    <span className="text-[#FB923C]">true</span>
                    {"\n"}
                    <span className="text-[#A8A29E]">{"});"}</span>
                  </code>
                </pre>
              </div>
            </div>
          </Link>

          {/* 02 through 06 — Service Cards */}
          {SERVICES.map(({ number, icon: Icon, title, copy, href, ctaLabel }) =>
            href ? (
              <Link
                key={number}
                href={href}
                aria-label={`Explore ${title} Packages`}
                className="group flex flex-col rounded-2xl border border-[#E7E5E4] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#EA580C]/55 hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] text-[#141413] transition-colors group-hover:border-[#FED7AA] group-hover:bg-[#FFF4EE] group-hover:text-[#EA580C]">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#A8A29E]">
                    {number}
                  </span>
                </div>

                <h3 className="mt-5 text-[17px] leading-snug font-bold tracking-[-0.015em] text-[#141413] transition-colors group-hover:text-[#EA580C]">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#57534E]">
                  {copy}
                </p>

                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-[#EA580C]">
                  <span>{ctaLabel || "View Packages"}</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ) : (
              <article
                key={number}
                className="group flex flex-col rounded-2xl border border-[#E7E5E4] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#D6D3D1] hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] text-[#141413] transition-colors group-hover:border-[#FED7AA] group-hover:bg-[#FFF4EE] group-hover:text-[#EA580C]">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#A8A29E]">
                    {number}
                  </span>
                </div>

                <h3 className="mt-5 text-[17px] leading-snug font-bold tracking-[-0.015em] text-[#141413]">
                  {title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#57534E]">
                  {copy}
                </p>

                <Link
                  href={`/contact?subject=${encodeURIComponent(`CreativeX Lab — ${title}`)}`}
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-[#EA580C]"
                >
                  <span>Inquire</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            )
          )}

          {/* Bottom 2-Column Bento Guidance Card: Not Sure Which Service You Need? */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262625] bg-[#1C1C1B] p-6 text-white sm:flex-row sm:items-center sm:gap-8 sm:p-8 md:col-span-2 lg:col-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 -skew-x-[20deg] bg-[#EA580C]/15"
            />
            <div className="relative z-10 max-w-[460px]">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#FB923C] uppercase">
                Free Consultation
              </span>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-white sm:text-2xl">
                Not Sure Which Service You Need?
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">
                Tell us about your business and we&apos;ll recommend the right
                solution with a clear, no-obligation quote.
              </p>
            </div>

            <Link
              href="/contact?subject=CreativeX+Lab+Service+Recommendation"
              className="relative z-10 mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] sm:mt-0 sm:text-[13px]"
            >
              <span>Request a Free Quote</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" /> Our work
            </p>
            <h2 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-4xl">
              Selected work. Real-world impact.
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden items-center gap-1.5 text-[13px] font-semibold text-[#EA580C] sm:inline-flex"
          >
            View all projects <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured: OmniConnect */}
          <article className="relative overflow-hidden rounded-2xl bg-[#1C1C1B] p-6 text-white sm:p-8 lg:col-span-7">
            <span className="inline-flex rounded bg-[#EA580C] px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">
              Featured
            </span>
            <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.02em]">
              OmniConnect <span className="block text-sm font-semibold text-[#FB923C]">by CreativeOS</span>
            </h3>
            <p className="mt-2 max-w-[300px] text-[13px] leading-relaxed text-white/70">
              A multi-platform social inbox and customer engagement platform for
              modern businesses.
            </p>
            <Link
              href="/lab/case-studies/omniconnect"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FB923C]"
            >
              View case study <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>

            {/* Flat dashboard mock */}
            <div
              aria-hidden="true"
              className="mt-6 overflow-hidden rounded-xl border-[5px] border-[#2A2A29] bg-white text-[#141413] sm:absolute sm:top-8 sm:right-[-48px] sm:mt-0 sm:w-[58%]"
            >
              <div className="grid grid-cols-12 min-h-[190px]">
                <div className="col-span-3 border-r border-[#E7E5E4] bg-[#FAF9F7] p-2">
                  <div className="h-1.5 w-8 rounded bg-[#EA580C]" />
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 w-full rounded bg-[#E7E5E4]" />
                    <div className="h-1.5 w-4/5 rounded bg-[#E7E5E4]" />
                    <div className="h-1.5 w-3/4 rounded bg-[#E7E5E4]" />
                    <div className="h-1.5 w-2/3 rounded bg-[#E7E5E4]" />
                  </div>
                </div>
                <div className="col-span-9 p-3">
                  <p className="text-[9px] font-bold">Inbox Overview</p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[["1,248", "Messages"], ["428", "Leads"], ["97%", "Response"]].map(([v, l]) => (
                      <div key={l} className="rounded-md border border-[#E7E5E4] p-1.5">
                        <p className="text-[10px] font-bold">{v}</p>
                        <p className="text-[7px] text-[#78716C]">{l}</p>
                      </div>
                    ))}
                  </div>
                  <svg viewBox="0 0 200 60" className="mt-2 h-14 w-full" preserveAspectRatio="none">
                    <path d="M0 50 L30 44 L60 47 L95 32 L130 36 L165 18 L200 8 L200 60 L0 60 Z" fill="#FFF4EE" />
                    <path d="M0 50 L30 44 L60 47 L95 32 L130 36 L165 18 L200 8" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="hidden sm:block sm:h-[230px]" aria-hidden="true" />
          </article>

          {/* Secondary projects */}
          <div className="grid gap-3 lg:col-span-5">
            {SECONDARY_WORK.map((item) => (
              <Link
                key={item.title}
                href={`/lab/case-studies/${item.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#E7E5E4] bg-white p-4 transition-all hover:border-[#EA580C]/45 hover:shadow-[0_10px_24px_-14px_rgba(20,20,19,0.12)]"
              >
                <div
                  aria-hidden="true"
                  className={`relative flex h-[74px] w-[104px] shrink-0 items-center justify-center overflow-hidden rounded-xl border ${
                    item.accent === "dark"
                      ? "border-[#2A2A29] bg-[#181817] p-2"
                      : item.accent === "store"
                        ? "border-[#E7E5E4] bg-[#FAF9F7] p-2"
                        : "border-[#FED7AA] bg-[#FFF4EE] p-2"
                  }`}
                >
                  {item.accent === "dark" ? (
                    <div className="h-full w-full rounded-md border border-white/10 bg-[#1F1F1E] p-1.5">
                      <div className="h-1 w-6 rounded bg-[#EA580C]" />
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        <div className="h-6 rounded bg-white/10" />
                        <div className="h-6 rounded bg-white/10" />
                        <div className="h-6 rounded bg-[#EA580C]/30" />
                      </div>
                    </div>
                  ) : item.accent === "store" ? (
                    <div className="h-full w-full rounded-md border border-[#E7E5E4] bg-white p-1.5">
                      <div className="h-1.5 w-full rounded bg-[#EA580C]" />
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        <div className="h-6 rounded bg-[#F4F3F1]" />
                        <div className="h-6 rounded bg-[#F4F3F1]" />
                        <div className="h-6 rounded bg-[#FFF4EE]" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center gap-1.5">
                      <div className="h-full flex-1 rounded-md border border-[#E7E5E4] bg-white p-1.5">
                        <div className="h-1.5 w-6 rounded bg-[#EA580C]" />
                        <div className="mt-1.5 h-5 rounded bg-[#FAF9F7]" />
                      </div>
                      <div className="h-10 w-5 rounded-md border border-[#141413] bg-[#141413] p-0.5">
                        <div className="h-full w-full rounded-[2px] bg-[#EA580C]/80" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-bold tracking-[-0.01em] group-hover:text-[#EA580C]">{item.title}</h3>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#57534E]">{item.copy}</p>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[#EA580C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-y border-[#E7E5E4] bg-[#FAF9F7]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" /> Our process
            </p>
            <h2 className="mt-3 text-2xl leading-[1.12] font-extrabold tracking-[-0.025em] sm:text-3xl">
              A simple process to turn ideas into real solutions.
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {PROCESS.map((step) => (
              <li key={step.n}>
                <span className="inline-flex rounded bg-[#FFF4EE] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#EA580C]">
                  {step.n}
                </span>
                <h3 className="mt-3 text-[15px] font-bold">{step.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#57534E]">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why + testimonial */}
      <section id="why" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E7E5E4] bg-[#F4F3F1] p-6 sm:p-8 lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" /> Why CreativeX Lab
            </p>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-2xl leading-[1.12] font-extrabold tracking-[-0.025em]">
                  A reliable technology partner for growth.
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#57534E]">
                  We combine business understanding, modern technology and a
                  problem-solving mindset to deliver lasting value.
                </p>
              </div>
              <ul className="space-y-4 text-[14px] font-medium">
                <li className="flex items-center gap-3"><Boxes className="size-5" strokeWidth={1.6} aria-hidden="true" /> Products built</li>
                <li className="flex items-center gap-3"><Layers className="size-5" strokeWidth={1.6} aria-hidden="true" /> Industries served</li>
                <li className="flex items-center gap-3"><Network className="size-5" strokeWidth={1.6} aria-hidden="true" /> Systems integrated</li>
              </ul>
            </div>
          </div>

          <figure className="rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-8 lg:col-span-5">
            <Quote className="size-6 text-[#EA580C]" aria-hidden="true" />
            <blockquote className="mt-3 text-[14px] leading-relaxed text-[#141413]">
              “The CreativeX Lab team understood our business quickly and
              delivered a solution that truly improved our operations and
              customer experience.”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <img
                src="/images/lakshan-perera.jpg"
                alt="Lakshan Perera, Operations Manager"
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="size-11 shrink-0 rounded-full border border-[#E7E5E4] object-cover object-top"
              />
              <span>
                <span className="block text-[13px] font-bold">Lakshan Perera</span>
                <span className="block text-[12px] text-[#78716C]">Operations Manager</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-6 lg:px-8">
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#FFF4EE] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-8">
          <div className="relative z-10 flex items-start gap-4">
            <span
              className="mt-1 h-11 w-2.5 shrink-0 -skew-x-[20deg] rounded-[2px] bg-[#EA580C]"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
                Have an idea worth building?
              </h2>
              <p className="mt-0.5 text-sm text-[#57534E] sm:text-[15px]">
                Let&apos;s discuss how we can turn it into a digital solution.
              </p>
            </div>
          </div>
          <Link
            href="/contact?subject=CreativeX+Lab"
            className="relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#C2410C]"
          >
            Start a conversation <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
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
            <h3 className="text-xs font-bold tracking-wider uppercase">Quick links</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-[13px] text-[#57534E]">
              <li><a href="#top" className="hover:text-[#EA580C]">Home</a></li>
              <li><a href="#services" className="hover:text-[#EA580C]">Services</a></li>
              <li><Link href="/lab/quote" className="hover:text-[#EA580C]">Free Quotation</Link></li>
              <li><Link href="/lab/e-agreement" className="hover:text-[#EA580C]">eAgreement Form</Link></li>
              <li><Link href="/" className="font-semibold text-[#141413] hover:text-[#EA580C]">CreativeX Technology</Link></li>
              <li><Link href="/contact" className="hover:text-[#EA580C]">Contact</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider uppercase">Get in touch</h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#57534E]">
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 text-[#EA580C]" aria-hidden="true" />
                <a href="mailto:info@creativexlab.online" className="hover:text-[#EA580C]">info@creativexlab.online</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-3.5 text-[#EA580C]" aria-hidden="true" />
                Rajagiriya, Colombo, Sri Lanka
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#E7E5E4]">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-5 py-4 pr-20 text-[12px] text-[#78716C] sm:px-6 sm:pr-24 lg:px-8 lg:pr-24">
            <p>© {new Date().getFullYear()} CreativeX Lab. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link href="/lab/privacy-policy" className="transition-colors hover:text-[#EA580C]">
                Privacy Policy
              </Link>
              <Link href="/lab/terms" className="transition-colors hover:text-[#EA580C]">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
