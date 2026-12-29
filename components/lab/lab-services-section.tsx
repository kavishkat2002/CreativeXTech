"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Code2,
  Globe,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Megaphone,
  Play,
  Server,
  Settings,
  ShoppingCart,
  Users,
  Video,
} from "lucide-react";

type ServiceTabId = "all" | "web" | "seo" | "digital-marketing" | "systems";

interface ServiceTab {
  id: ServiceTabId;
  label: string;
  badge?: string;
}

const SERVICE_TABS: ServiceTab[] = [
  { id: "all", label: "All Services", badge: "7" },
  { id: "web", label: "Web & E-Commerce" },
  { id: "seo", label: "SEO & Growth" },
  { id: "digital-marketing", label: "Digital Marketing", badge: "Media Network" },
  { id: "systems", label: "Systems & Hosting" },
];

const STANDARD_SERVICES = [
  {
    number: "02",
    icon: ShoppingCart,
    title: "E-Commerce Websites",
    copy: "Complete online store solutions with payment gateway integration, product management, inventory tracking, and automated order processing for Sri Lankan businesses.",
    href: "/lab/ecommerce",
    ctaLabel: "View Store Packages",
    tab: "web" as const,
  },
  {
    number: "03",
    icon: Server,
    title: "Web Hosting Sri Lanka",
    copy: "Managed WordPress & cloud hosting for CreativeX Lab website clients. Cloud Launch is free for the first year with weekly backups; Cloud Growth and Cloud Scale include daily backups, free SSL, and 99.9% uptime.",
    href: "/lab/web-hosting",
    ctaLabel: "View Hosting Plans",
    tab: "systems" as const,
  },
  {
    number: "04",
    icon: Globe,
    title: "SEO & AEO Services",
    copy: "Strategic SEO and Answer Engine Optimization to rank on Google, Google Maps, and AI answers like ChatGPT and Google AI Overviews — built for Sri Lankan businesses.",
    href: "/lab/seo-services",
    ctaLabel: "View SEO & AEO Plans",
    tab: "seo" as const,
  },
  {
    number: "05",
    icon: Settings,
    title: "Website Maintenance",
    copy: "Regular updates, security monitoring, performance optimization, and content management to keep your website running perfectly and securely at all times.",
    href: "/lab/website-maintenance",
    ctaLabel: "View Care Plans",
    tab: "systems" as const,
  },
  {
    number: "06",
    icon: LayoutTemplate,
    title: "Business Systems",
    copy: "Custom CRM, POS & inventory, HR & attendance, and connected operations portals engineered for Sri Lankan SMEs — with zero per-user SaaS fees.",
    href: "/lab/business-systems",
    ctaLabel: "Explore Business Systems",
    tab: "systems" as const,
  },
];

const WEB_DEV_TAGS = [
  "WordPress",
  "WooCommerce",
  "Elementor Pro",
  "Custom Plugins",
];

const MEDIA_NETWORK_CAPABILITIES = [
  { icon: Video, label: "Video Production" },
  { icon: Camera, label: "Photography & Drone" },
  { icon: Megaphone, label: "Digital Advertising" },
  { icon: LayoutGrid, label: "Social Media Management" },
  { icon: Users, label: "Influencer Campaigns" },
  { icon: Layers, label: "Campaign Strategy" },
];

export function LabServicesSection() {
  const [activeTab, setActiveTab] = useState<ServiceTabId>("all");

  const showWebFeatured = activeTab === "all" || activeTab === "web";
  const showStandard = STANDARD_SERVICES.filter((srv) => {
    if (activeTab === "all") return true;
    return srv.tab === activeTab;
  });
  const showDigitalMarketingCard =
    activeTab === "all" || activeTab === "seo";
  const showDigitalMarketingSpotlight = activeTab === "digital-marketing";

  return (
    <section
      id="services"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
            <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" /> Our services
          </p>
          <h2 className="mt-3 max-w-[640px] text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-4xl">
            Technology, shaped around your business.
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] text-[#57534E]">
            End-to-end digital solutions to build, market, automate and scale your
            operations.
          </p>
        </div>
      </div>

      {/* Service Category Tabs */}
      <div
        role="tablist"
        aria-label="CreativeX Lab service categories"
        className="mt-7 flex flex-wrap items-center gap-2 border-b border-[#E7E5E4] pb-4"
      >
        {SERVICE_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const isDm = tab.id === "digital-marketing";
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-[13px] ${
                isActive
                  ? "border-[#141413] bg-[#141413] text-white shadow-[0_8px_18px_-12px_rgba(20,20,19,0.5)]"
                  : isDm
                    ? "border-[#FED7AA] bg-[#FFF4EE] text-[#C2410C] hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                    : "border-[#E7E5E4] bg-white text-[#44403C] hover:border-[#EA580C]/50 hover:text-[#EA580C]"
              }`}
            >
              {isDm && (
                <span
                  className={`size-1.5 rounded-full ${
                    isActive ? "bg-[#FB923C]" : "bg-[#EA580C]"
                  }`}
                  aria-hidden="true"
                />
              )}
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                    isActive
                      ? "bg-white/15 text-white"
                      : isDm
                        ? "bg-white text-[#EA580C]"
                        : "bg-[#F4F3F1] text-[#78716C]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Dedicated Spotlight View for Digital Marketing Tab */}
      {showDigitalMarketingSpotlight ? (
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#262625] bg-[#111012] text-white shadow-[0_24px_50px_-24px_rgba(20,20,19,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Preview Side */}
            <div className="relative min-h-[260px] overflow-hidden bg-[#0A0A0D] lg:col-span-5 lg:min-h-full">
              <img
                src="/media-network/hero-cinema-camera.jpg"
                alt="CreativeX Media Network studio cinema camera rig"
                className="h-full w-full object-cover object-right opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111012] via-[#111012]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#111012]/25 lg:to-[#111012]" />
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[11px] font-bold backdrop-blur-sm">
                <span className="flex size-5 items-center justify-center rounded-full border border-[#F2541B] text-[#F2541B]">
                  <Play className="ml-0.5 size-2.5 fill-[#F2541B]" aria-hidden="true" />
                </span>
                <span>CreativeX Media Network</span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-white/15 bg-black/60 px-3.5 py-2 backdrop-blur-sm">
                  <p className="text-base font-extrabold text-[#FF9161]">500+</p>
                  <p className="text-[10px] text-white/75">Projects Delivered</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-black/60 px-3.5 py-2 backdrop-blur-sm">
                  <p className="text-base font-extrabold text-[#FF9161]">100+</p>
                  <p className="text-[10px] text-white/75">Brands Served</p>
                </div>
                <div className="rounded-xl border border-white/15 bg-black/60 px-3.5 py-2 backdrop-blur-sm">
                  <p className="text-base font-extrabold text-[#FF9161]">4.9/5</p>
                  <p className="text-[10px] text-white/75">Client Rating</p>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#FB923C] uppercase">
                  07 · Digital Marketing &amp; Media Agency
                </span>
                <span className="rounded-full bg-[#EA580C]/20 px-3 py-1 text-[11px] font-bold text-[#FF9161]">
                  From LKR 30,000 / Month
                </span>
              </div>

              <h3 className="mt-3 text-2xl leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                Professional Media, Advertising &amp; Creator Network
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/75">
                Our dedicated digital media division handles cinema-grade video
                production, drone photography, paid ads on Meta, Google &amp;
                TikTok, social media management, and verified Sri Lankan creator
                campaigns — complete with a live Client Dashboard.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {MEDIA_NETWORK_CAPABILITIES.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[12px] font-semibold text-white/90"
                  >
                    <Icon className="size-4 shrink-0 text-[#FB923C]" aria-hidden="true" />
                    <span className="leading-tight">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/media-network"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-bold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13px]"
                >
                  <span>Explore CreativeX Media Network</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/lab/quote"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-5 text-xs font-semibold !text-white transition-colors hover:border-[#FB923C] hover:bg-white/10"
                >
                  <span>Request Media Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* 01 — Featured 2-Column Service Card: Web Design & Development */}
          {showWebFeatured && (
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
          )}

          {/* 02 through 06 — Service Cards */}
          {showStandard.map(({ number, icon: Icon, title, copy, href, ctaLabel }) => (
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
                <span>{ctaLabel}</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}

          {/* 07 — Featured 2-Column Digital Marketing & Media Network Card */}
          {showDigitalMarketingCard && (
            <Link
              href="/media-network"
              aria-label="Explore Digital Marketing & CreativeX Media Network"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#FED7AA] bg-gradient-to-br from-[#FFF4EE] via-white to-[#FAF9F7] p-6 transition-all hover:-translate-y-0.5 hover:border-[#EA580C] hover:shadow-[0_16px_34px_-16px_rgba(234,88,12,0.28)] sm:p-7 md:col-span-2 lg:col-span-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-[#FED7AA] bg-white text-[#EA580C] shadow-xs">
                    <Megaphone className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                    Media Network
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-[#EA580C]">07</span>
              </div>

              <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="text-xl leading-snug font-extrabold tracking-[-0.02em] text-[#141413] transition-colors group-hover:text-[#EA580C] sm:text-[22px]">
                    Digital Marketing &amp; Media Network
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#57534E]">
                    Full-service video production, photography &amp; drone, Meta/Google
                    ads, social media management, and verified Sri Lankan creator
                    campaigns — starting from LKR 30,000/month.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {["Video & Drone", "Paid Ads", "Social Media", "Influencers"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#FED7AA] bg-white px-3 py-1 text-[11.5px] font-medium text-[#9A3412]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-[#EA580C]">
                    <span>Visit Media Network Website</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Mini Agency Preview Thumbnail */}
                <div className="relative overflow-hidden rounded-xl border border-[#262625] bg-[#0A0A0D] shadow-[0_14px_28px_-14px_rgba(20,20,19,0.4)] lg:col-span-5">
                  <img
                    src="/media-network/hero-cinema-camera.jpg"
                    alt="CreativeX Media Network preview"
                    loading="lazy"
                    className="h-36 w-full object-cover object-right transition-transform duration-500 group-hover:scale-105 sm:h-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold">
                      <span className="flex size-5 items-center justify-center rounded-full border border-[#F2541B] text-[#F2541B]">
                        <Play className="ml-0.5 size-2.5 fill-[#F2541B]" />
                      </span>
                      <span>Silver · Gold · Platinum</span>
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[#FF9161]">
                      /media-network
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Bottom Consultation Guidance Card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#262625] bg-[#1C1C1B] p-6 text-white sm:flex-row sm:items-center sm:gap-8 sm:p-8 md:col-span-2 lg:col-span-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 -skew-x-[20deg] bg-[#EA580C]/15"
            />
            <div className="relative z-10 max-w-[520px]">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#FB923C] uppercase">
                Free Consultation
              </span>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-white sm:text-2xl">
                Not Sure Which Service You Need?
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">
                Tell us about your business and we&apos;ll recommend the right
                combination of web, SEO, systems, or digital marketing with a
                clear, no-obligation quote.
              </p>
            </div>

            <Link
              href="/contact?subject=CreativeX+Lab+Service+Recommendation"
              className="relative z-10 mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C] sm:mt-0 sm:text-[13px]"
            >
              <span>Request a Free Quote</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      )}
    </section>
  );
}
