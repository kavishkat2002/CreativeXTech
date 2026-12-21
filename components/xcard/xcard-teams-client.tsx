"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  LayoutDashboard,
  Phone,
  QrCode,
  RefreshCw,
  Share2,
  ShieldCheck,
  UserCheck,
  Users,
  Wifi,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { CONTACT_PHONE } from "@/lib/seo";
import { XCARD_TEAMS_FAQS } from "@/lib/store/xcard-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface TeamMemberRow {
  initials: string;
  name: string;
  role: string;
  department: "Leadership" | "Sales" | "Operations";
  views: number;
  saves: number;
  connects: number;
  shares: number;
}

const TEAM_ROWS: TeamMemberRow[] = [
  {
    initials: "KP",
    name: "Kavishka Perera",
    role: "Executive Director",
    department: "Leadership",
    views: 94,
    saves: 52,
    connects: 31,
    shares: 24,
  },
  {
    initials: "DF",
    name: "Dinithi Fernando",
    role: "Head of Enterprise",
    department: "Leadership",
    views: 56,
    saves: 34,
    connects: 21,
    shares: 18,
  },
  {
    initials: "SR",
    name: "Shehan Rodrigo",
    role: "Lead Account Executive",
    department: "Sales",
    views: 43,
    saves: 22,
    connects: 16,
    shares: 15,
  },
  {
    initials: "NJ",
    name: "Nethmi Jayawardena",
    role: "Solutions Consultant",
    department: "Sales",
    views: 30,
    saves: 15,
    connects: 10,
    shares: 11,
  },
];

const CORE_PILLARS = [
  {
    icon: Wifi,
    title: "Instant Sharing",
    desc: "Share contact details in seconds via NFC or QR code, no apps needed and works with all modern smartphones.",
  },
  {
    icon: RefreshCw,
    title: "Update Anytime",
    desc: "Update employee details, company info, contact info or links anytime. Changes happen instantly, so your team always shares the latest information.",
  },
  {
    icon: CreditCard,
    title: "No Reprints Required",
    desc: "One XCard Smart Business Card can be reused indefinitely. Reassign it to new employees without printing new cards, saving costs and reducing waste.",
  },
  {
    icon: UserCheck,
    title: "Never Miss a Connection",
    desc: "Unlike paper cards (80% end up discarded), XCard sends your details straight to the recipient's phone contacts.",
  },
];

const TEAM_MANAGEMENT_CAPABILITIES = [
  {
    icon: LayoutDashboard,
    title: "Manage Cards Effortlessly",
    desc: "Create and update all employee profiles and cards instantly from one centralized admin dashboard.",
  },
  {
    icon: BarChart3,
    title: "Team Insights",
    desc: "Monitor engagement and performance across your team with real-time data on views, shares, and saves, filtered by user, team, location, or date.",
  },
  {
    icon: ShieldCheck,
    title: "Team Roles & Access Control",
    desc: "Easily assign managers, create departments, and manage permissions to fit your organizational structure.",
  },
];

interface BrandTemplateItem {
  id: string;
  title: string;
  material: string;
  image: string;
  alt: string;
}

const SHOWCASE_CARDS: BrandTemplateItem[] = [
  {
    id: "creativex-signature",
    title: "CreativeX Signature",
    material: "Matte PVC · Spot UV",
    image: "/store/xcard-team-tpl-creativex.jpg",
    alt: "CreativeX Signature Matte PVC Spot UV NFC business card design",
  },
  {
    id: "obsidian-metal",
    title: "Apex Capital",
    material: "Brushed Obsidian Metal",
    image: "/store/xcard-team-tpl-metal.jpg",
    alt: "Apex Capital Brushed Obsidian Metal NFC business card design",
  },
  {
    id: "terracotta-hospitality",
    title: "Ceylon Spice Group",
    material: "Silk Terracotta PVC",
    image: "/store/xcard-team-tpl-terracotta.jpg",
    alt: "Ceylon Spice Group Silk Terracotta PVC NFC business card design",
  },
  {
    id: "eco-bamboo",
    title: "Verdant Studio",
    material: "Natural Laser Bamboo",
    image: "/store/xcard-team-tpl-bamboo.jpg",
    alt: "Verdant Studio Natural Laser Bamboo NFC business card design",
  },
  {
    id: "swiss-ivory",
    title: "Nordic Builders",
    material: "Matte Ivory & Slate",
    image: "/store/xcard-team-tpl-swiss.jpg",
    alt: "Nordic Builders Matte Ivory and Slate NFC business card design",
  },
];

function BrandTemplateVisual({ card }: { card: BrandTemplateItem }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-[#111214] select-none">
      <img
        src={card.image}
        alt={card.alt}
        draggable={false}
        className="h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-black/15 via-transparent to-white/[0.07]"
      />
    </div>
  );
}

export function XCardTeamsClient() {
  const [deptFilter, setDeptFilter] = useState<"All" | "Leadership" | "Sales">(
    "All"
  );
  const [activeTemplateIdx, setActiveTemplateIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setActiveTemplateIdx((prev) => (prev + 1) % SHOWCASE_CARDS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const visibleRows = useMemo(() => {
    if (deptFilter === "All") return TEAM_ROWS;
    return TEAM_ROWS.filter((row) => row.department === deptFilter);
  }, [deptFilter]);

  const metrics = useMemo(() => {
    return visibleRows.reduce(
      (acc, row) => ({
        views: acc.views + row.views,
        saves: acc.saves + row.saves,
        connects: acc.connects + row.connects,
        shares: acc.shares + row.shares,
      }),
      { views: 0, saves: 0, connects: 0, shares: 0 }
    );
  }, [visibleRows]);

  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");
  const whatsappTeamHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hello CreativeX Enterprise Team,\nWe would like to onboard XCard for Teams (5+ cards) for our organization."
  )}`;

  return (
    <div className="bg-[#080808] text-white">
      {/* 1. HERO: XCARD FOR TEAMS + REAL-TIME ADMIN DASHBOARD */}
      <section className="mx-auto max-w-[1280px] px-5 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
              <Building2 className="size-3.5" />
              Enterprise &amp; Team Platform
            </span>
            <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
              XCard for Teams
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#D6D3D1] sm:text-base">
              Easily manage your team&apos;s smart business cards from a
              centralized, real-time dashboard. With XCard cards, you&apos;ll
              never need reprints again. Update details instantly, access
              powerful analytics, and manage your entire team&apos;s networking
              anytime, anywhere.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/store/checkout?mode=quote&product=cx-nfc-team-pack"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EA580C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Request Team Quote
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={whatsappTeamHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition-colors hover:border-[#16A34A] hover:text-[#4ADE80]"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                WhatsApp Sales
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-[#EA580C]" />
                Minimum 5 cards
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-[#EA580C]" />
                Reusable across employees
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-[#EA580C]" />
                Colombo support desk
              </span>
            </div>
          </div>

          {/* Right Stage: Studio Monitor + Mobile PRO Card + Stacked Cards */}
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto max-w-[660px] pb-12 sm:pr-4 sm:pl-14">
              {/* Desktop Display Frame */}
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#1C1C1E] p-2 shadow-2xl">
                <div className="overflow-hidden rounded-xl bg-[#FAF9F7] text-[#141413]">
                  {/* Dashboard Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E5E4] bg-white px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-black tracking-tight text-[#141413]">
                        <span className="text-[#EA580C]">X</span>Card
                      </span>
                      <span className="text-[#D6D3D1]">|</span>
                      <span className="text-[11px] font-bold text-[#141413]">
                        Team Admin Dashboard
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      {(["All", "Leadership", "Sales"] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setDeptFilter(tab)}
                          className={`rounded-full px-2.5 py-1 transition-colors ${
                            deptFilter === tab
                              ? "bg-[#141413] text-white"
                              : "bg-[#F4F3F1] text-[#57534E] hover:text-[#141413]"
                          }`}
                        >
                          <span className="text-[10px] leading-none font-semibold">
                            {tab}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dashboard Body */}
                  <div className="grid grid-cols-12">
                    {/* Sidebar */}
                    <div className="col-span-3 hidden border-r border-[#E7E5E4] bg-[#F6F5F3] p-3 sm:block">
                      <div className="space-y-1.5 text-[10px] font-semibold">
                        <div className="flex items-center gap-1.5 rounded-lg bg-[#141413] px-2.5 py-1.5 text-white">
                          <LayoutDashboard className="size-3 text-[#EA580C]" />
                          Dashboard
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[#57534E]">
                          <Users className="size-3" />
                          Members
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[#57534E]">
                          <BarChart3 className="size-3" />
                          Analytics
                        </div>
                        <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[#57534E]">
                          <CreditCard className="size-3" />
                          Inventory
                        </div>
                      </div>
                    </div>

                    {/* Main Analytics Area */}
                    <div className="col-span-12 p-3.5 sm:col-span-9">
                      {/* KPI Summary Strip */}
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {[
                          {
                            label: "Profile Views",
                            val: metrics.views,
                            Icon: Eye,
                            accent: "text-[#EA580C] bg-[#FFF2EB]",
                          },
                          {
                            label: "Contact Saves",
                            val: metrics.saves,
                            Icon: UserCheck,
                            accent: "text-[#15803D] bg-[#ECFDF3]",
                          },
                          {
                            label: "Connections",
                            val: metrics.connects,
                            Icon: Users,
                            accent: "text-[#141413] bg-[#F4F3F1]",
                          },
                          {
                            label: "Profile Shares",
                            val: metrics.shares,
                            Icon: Share2,
                            accent: "text-[#EA580C] bg-[#FFF2EB]",
                          },
                        ].map(({ label, val, Icon, accent }) => (
                          <div
                            key={label}
                            className="rounded-xl border border-[#E7E5E4] bg-white p-2.5"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[9px] font-medium text-[#78716C]">
                                {label}
                              </span>
                              <span
                                className={`flex size-4 items-center justify-center rounded-full ${accent}`}
                              >
                                <Icon className="size-2.5" />
                              </span>
                            </div>
                            <p className="mt-1 text-base font-extrabold tracking-tight text-[#141413]">
                              {val}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Member Directory Table */}
                      <div className="mt-3 overflow-hidden rounded-xl border border-[#E7E5E4] bg-white">
                        <div className="flex items-center justify-between border-b border-[#F4F3F1] px-3 py-1.5 text-[9.5px] font-bold tracking-wider text-[#78716C] uppercase">
                          <span>Active Team Cards</span>
                          <span>Views &middot; Saves</span>
                        </div>
                        <div className="divide-y divide-[#F4F3F1]">
                          {visibleRows.map((member) => (
                            <div
                              key={member.name}
                              className="flex items-center justify-between gap-2 px-3 py-1.5 text-[10.5px]"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <span className="flex size-5.5 shrink-0 items-center justify-center rounded-full bg-[#141413] text-[8.5px] font-bold text-white">
                                  {member.initials}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate font-semibold text-[#141413]">
                                    {member.name}
                                  </p>
                                  <p className="truncate text-[9px] text-[#78716C]">
                                    {member.role}
                                  </p>
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-3 text-[10px] font-semibold text-[#44403C]">
                                <span>{member.views}</span>
                                <span className="text-[#15803D]">
                                  {member.saves}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Monitor Stand Neck */}
              <div className="mx-auto hidden h-7 w-20 border-x border-white/10 bg-[#27272A] sm:block" />
              <div className="mx-auto hidden h-2 w-40 rounded-full bg-[#3F3F46] sm:block" />

              {/* Left Foreground Phone: Live PRO Digital Profile */}
              <div className="mt-5 flex items-center justify-center gap-4 sm:mt-0">
                <div className="bottom-2 left-0 z-20 w-[138px] -rotate-3 overflow-hidden rounded-[22px] border-[3px] border-[#27272A] bg-[#0B0C0B] p-1 shadow-2xl sm:absolute">
                  <div className="relative aspect-[9/17] overflow-hidden rounded-[17px] bg-[#141417]">
                    <img
                      src="/store/xcard-pro-portrait.jpg"
                      alt="Kavishka Perera team member digital profile"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                    <div className="absolute top-2 left-2 flex size-5 items-center justify-center rounded bg-white text-[8px] font-black text-[#141413]">
                      C<span className="text-[#EA580C]">X</span>
                    </div>
                    <div className="absolute right-1.5 bottom-4 flex flex-col gap-1">
                      <span className="flex size-3 items-center justify-center rounded-full bg-white text-[#141413]">
                        <Phone className="size-1.5" />
                      </span>
                      <span className="flex size-3 items-center justify-center rounded-full bg-white text-[#141413]">
                        <Share2 className="size-1.5" />
                      </span>
                    </div>
                    <div className="absolute right-6 bottom-2.5 left-2 text-left text-white">
                      <p className="truncate text-[9px] font-bold leading-tight">
                        Kavishka Perera
                      </p>
                      <p className="truncate text-[6.5px] text-white/80">
                        Executive Director
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Foreground Stacked Team Pack Card */}
                <div className="right-0 bottom-0 z-20 w-36 overflow-hidden rounded-2xl border border-white/15 bg-[#111214] p-2 shadow-2xl sm:absolute sm:w-40">
                  <img
                    src="/store/xcard-team-pack.png"
                    alt="XCard Teams physical NFC cards bundle"
                    className="h-24 w-full rounded-xl object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SMARTER, SUSTAINABLE BUSINESS CARDS */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Built for Modern Organizations
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Smarter, Sustainable Business Cards
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#121312] p-6 transition-colors hover:border-[#EA580C]/45"
                >
                  <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-[#EA580C]/15 text-[#EA580C]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MANAGE & TRACK YOUR TEAM WITH POWERFUL INSIGHTS */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Centralized Admin Control
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Manage &amp; Track Your Team with Powerful Insights
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM_MANAGEMENT_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.title}
                  className="rounded-3xl border border-white/10 bg-[#121312] p-7 transition-colors hover:border-[#EA580C]/45"
                >
                  <div className="mb-4 flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-[#080808] text-[#EA580C]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{cap.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8A29E]">
                    {cap.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CUSTOM BRANDING, INSIDE AND OUT + INTERACTIVE 5-CARD FAN */}
      <section className="border-t border-white/10 bg-[#080808] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Consistent Brand Identity
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Custom Branding, Inside and Out
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              From the physical card design to the digital profile, everything is
              customizable to reflect your brand identity and style.
            </p>
          </div>

          {/* 5-Template 3D Rounded Motion Carousel */}
          <div
            className="mt-12"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
          >
            <div
              className="relative mx-auto flex h-[225px] max-w-5xl items-center justify-center overflow-hidden sm:h-[260px]"
              style={{
                perspective: "1200px",
                transformStyle: "preserve-3d",
              }}
            >
              {SHOWCASE_CARDS.map((card, idx) => {
                const total = SHOWCASE_CARDS.length;
                let rel = (idx - activeTemplateIdx) % total;
                if (rel > total / 2) rel -= total;
                if (rel < -total / 2) rel += total;

                const absRel = Math.abs(rel);
                const theta = (rel * 32 * Math.PI) / 180;
                const radiusX = 330;
                const radiusZ = 185;
                const tx = Math.sin(theta) * radiusX;
                const tz = (Math.cos(theta) - 1) * radiusZ;
                const rotY = -rel * 20;
                const scale = rel === 0 ? 1.04 : absRel === 1 ? 0.87 : 0.72;
                const brightness = rel === 0 ? 1 : absRel === 1 ? 0.68 : 0.42;
                const zIndex = rel === 0 ? 30 : absRel === 1 ? 20 : 10;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveTemplateIdx(idx)}
                    aria-label={`Select ${card.title} (${card.material}) template`}
                    style={{
                      transform: `translate3d(${tx}px, 0px, ${tz}px) rotateY(${rotY}deg) scale(${scale})`,
                      opacity: 1,
                      filter: `brightness(${brightness})`,
                      boxShadow:
                        rel === 0
                          ? "0 28px 60px -12px rgba(0,0,0,0.92)"
                          : "0 18px 36px -10px rgba(0,0,0,0.8)",
                      zIndex,
                      transition:
                        "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), filter 700ms ease, box-shadow 700ms ease",
                    }}
                    className={`absolute aspect-[1.586/1] w-[265px] cursor-pointer rounded-2xl text-left focus:outline-none sm:w-[325px] ${
                      rel === 0
                        ? "ring-2 ring-[#EA580C]/85"
                        : "hover:brightness-100"
                    }`}
                  >
                    <BrandTemplateVisual card={card} />
                  </button>
                );
              })}
            </div>

            {/* Template Caption & 3D Orbit Controls */}
            <div className="mt-5 flex flex-col items-center gap-3">
              <div className="text-center">
                <p className="text-sm font-bold text-white">
                  {SHOWCASE_CARDS[activeTemplateIdx].title}
                </p>
                <p className="mt-0.5 text-xs text-[#9CA3AF]">
                  {SHOWCASE_CARDS[activeTemplateIdx].material}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveTemplateIdx(
                      (prev) =>
                        (prev - 1 + SHOWCASE_CARDS.length) %
                        SHOWCASE_CARDS.length
                    )
                  }
                  aria-label="Previous template"
                  className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#D4D4D8] transition hover:border-[#EA580C]/60 hover:text-white"
                >
                  <ChevronLeft className="size-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {SHOWCASE_CARDS.map((card, idx) => {
                    const isActive = idx === activeTemplateIdx;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveTemplateIdx(idx)}
                        aria-label={`Show ${card.title}`}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-6 bg-[#EA580C]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      >
                        <span className="sr-only">{card.title}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveTemplateIdx(
                      (prev) => (prev + 1) % SHOWCASE_CARDS.length
                    )
                  }
                  aria-label="Next template"
                  className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#D4D4D8] transition hover:border-[#EA580C]/60 hover:text-white"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Block: Fully Customizable */}
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-white/10 bg-[#111214] p-7 text-center sm:p-9">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Fully Customizable
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              Your company or team&apos;s business cards should reflect your
              brand. With XCard Smart Business Cards, you can customize every
              detail, from your card design to your digital profile. Add your
              logo, colors, and layout to create a consistent, on-brand
              experience that truly represents your business.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/xcard#customize"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Open Live Card Studio
                <ChevronRight className="size-4" />
              </Link>
              <Link
                href="/xcard?card=cx-nfc-team-pack#lineup"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-xs font-semibold text-white transition-colors hover:border-[#EA580C]"
              >
                View Teams Bundle Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CARD MATERIALS (2x2 GRID IN CREATIVEX PALETTE) */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16 lg:py-20">
        <div className="mx-auto max-w-[1040px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Card Materials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              Choose from a premium selection of materials: Gloss NFC Cards,
              Matte Cards, Metal Cards and Eco-Friendly Bamboo Cards, each
              crafted to align with your brand&apos;s style.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {/* Material 1: Standard Card (Gloss Signature PVC) */}
            <div className="text-center">
              <div
                className="relative mx-auto flex aspect-[1.586/1] w-full max-w-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-6 text-white shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #1F120C 0%, #EA580C 52%, #141417 100%)",
                }}
              >
                <div className="flex justify-end">
                  <Wifi className="size-4 rotate-90 text-white/90" />
                </div>
                <div className="my-auto text-center">
                  <span className="text-2xl font-black tracking-tight text-white">
                    <span className="text-white">X</span>Card )))
                  </span>
                </div>
                <div className="text-left text-[9px] font-semibold tracking-[0.16em] text-white/80 uppercase">
                  Gloss PVC Finish
                </div>
              </div>
              <p className="mt-3.5 text-base font-bold text-white">
                Standard Card
              </p>
            </div>

            {/* Material 2: Matte Card */}
            <div className="text-center">
              <div
                className="relative mx-auto flex aspect-[1.586/1] w-full max-w-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#171719] p-6 text-white shadow-xl"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.05), transparent 60%)",
                }}
              >
                <div className="flex justify-end">
                  <Wifi className="size-4 rotate-90 text-[#EA580C]" />
                </div>
                <div className="my-auto text-center">
                  <p className="text-lg leading-tight font-black tracking-tight text-[#EA580C] uppercase">
                    Your
                    <br />
                    Design
                    <br />
                    Here
                  </p>
                </div>
                <div className="text-left text-[9px] font-semibold tracking-[0.16em] text-[#A1A1AA] uppercase">
                  Anti-Scratch Matte
                </div>
              </div>
              <p className="mt-3.5 text-base font-bold text-white">
                Matte Card
              </p>
            </div>

            {/* Material 3: Bamboo Card */}
            <div className="text-center">
              <div
                className="relative mx-auto flex aspect-[1.586/1] w-full max-w-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#B38E63] bg-[#D6BA96] p-6 text-[#261C15] shadow-xl"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(1.5deg, rgba(120,82,42,0.12) 0px, rgba(120,82,42,0.12) 2px, transparent 2px, transparent 10px)",
                }}
              >
                <div className="flex justify-end">
                  <Wifi className="size-4 rotate-90 text-[#261C15]" />
                </div>
                <div className="my-auto flex items-center justify-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-md border-2 border-[#261C15] text-xs font-black">
                    CX
                  </span>
                  <span className="text-xl font-extrabold tracking-tight text-[#261C15]">
                    CreativeX
                  </span>
                </div>
                <div className="text-left text-[9px] font-semibold tracking-[0.16em] text-[#4E3926] uppercase">
                  Eco Laser Bamboo
                </div>
              </div>
              <p className="mt-3.5 text-base font-bold text-white">
                Bamboo Card
              </p>
            </div>

            {/* Material 4: Metal Card (Brushed Champagne Gold / Stainless Steel) */}
            <div className="text-center">
              <div
                className="relative mx-auto flex aspect-[1.586/1] w-full max-w-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#D4AF37]/50 p-6 text-[#261E0D] shadow-xl"
                style={{
                  background:
                    "linear-gradient(125deg, #B8913A 0%, #F1DB8B 42%, #C9A246 72%, #EED682 100%)",
                }}
              >
                <div className="flex justify-end">
                  <Wifi className="size-4 rotate-90 text-[#261E0D]" />
                </div>
                <div className="my-auto text-center">
                  <p className="text-base font-extrabold tracking-wider text-[#261E0D] uppercase">
                    Your Name
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#4A3B1B]">
                    Designation
                  </p>
                </div>
                <div className="flex items-center justify-between text-[9px] font-bold tracking-[0.16em] text-[#4A3B1B] uppercase">
                  <span>Laser Etched</span>
                  <QrCode className="size-3.5" />
                </div>
              </div>
              <p className="mt-3.5 text-base font-bold text-white">
                Metal Card
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-t border-white/10 bg-[#080808] py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-5">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="space-y-3"
          >
            {XCARD_TEAMS_FAQS.map((faq, idx) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${idx}`}
                className="rounded-2xl border border-white/10 bg-[#111214] px-5"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-semibold text-white hover:no-underline hover:text-[#EA580C]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                  <p>{faq.a}</p>
                  {faq.bullets && faq.bullets.length > 0 && (
                    <ul className="mt-2.5 list-disc space-y-1 pl-5 text-[#D6D3D1]">
                      {faq.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {faq.outro && (
                    <p className="mt-2.5 font-medium text-white">{faq.outro}</p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 8. BOTTOM ENTERPRISE CONVERSION BANNER */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-14">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-[#121312] p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                Ready for Your Team
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Equip your organization with XCard for Teams
              </h2>
              <p className="mt-2 text-sm text-[#A8A29E]">
                Start with a minimum of 5 smart business cards. Includes
                centralized team management, real-time analytics, and custom
                brand templates.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/store/checkout?mode=quote&product=cx-nfc-team-pack"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-xs font-bold text-[#141413] transition-colors hover:bg-[#EA580C] hover:text-white"
              >
                Request Team Quote
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/xcard"
                className="inline-flex h-11 items-center rounded-full border border-white/15 px-5 text-xs font-semibold text-white transition-colors hover:border-[#EA580C]"
              >
                Back to XCard Collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
