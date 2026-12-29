"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Clock,
  Crown,
  Home,
  Layers,
  LayoutGrid,
  Megaphone,
  Play,
  Search,
  Shirt,
  Sofa,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Video,
  X,
} from "lucide-react";

import { CONTACT_PHONE } from "@/lib/seo";
import {
  INDUSTRY_VERTICALS,
  MEDIA_FAQS,
  MEDIA_NETWORK_STATS,
  MEDIA_PACKAGES,
  MEDIA_QUICK_ACTIONS,
  MEDIA_SERVICES,
  SHOWREEL_ITEMS,
  formatLkr,
  type IndustryVertical,
  type MediaIconName,
} from "@/lib/media-network";
import { addMediaLead } from "@/lib/media-dashboard-store";
import { MediaCreatorNetwork } from "@/components/media-network/media-creator-network";
import { MediaDashboardWidget } from "@/components/media-network/media-dashboard-widget";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

function MediaIcon({
  name,
  className = "size-5",
  strokeWidth = 1.85,
}: {
  name: MediaIconName;
  className?: string;
  strokeWidth?: number;
}) {
  switch (name) {
    case "clapperboard":
      return <Clapperboard className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "users":
      return <Users className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "target":
      return <Target className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "star":
      return <Star className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "video":
      return <Video className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "crown":
      return <Crown className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "bar-chart":
      return <BarChart3 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "car":
      return <Car className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "shirt":
      return <Shirt className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "home":
      return <Home className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "sofa":
      return <Sofa className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "camera":
      return <Camera className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "layout-grid":
      return <LayoutGrid className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "trending-up":
      return <TrendingUp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}

export function MediaNetworkClient() {
  const router = useRouter();
  const [selectedServiceId, setSelectedServiceId] = useState<string>(MEDIA_SERVICES[0].id);
  const [activeIndustryDot, setActiveIndustryDot] = useState<number>(0);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly">("monthly");
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Modals
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState("General Media Inquiry");
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [activeIndustryModal, setActiveIndustryModal] = useState<IndustryVertical | null>(null);
  const [allIndustriesOpen, setAllIndustriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Quote Form State
  const [qName, setQName] = useState("");
  const [qPhone, setQPhone] = useState("");
  const [qBrand, setQBrand] = useState("");
  const [qBudget, setQBudget] = useState("LKR 45,000 / mo (Gold)");
  const [qNotes, setQNotes] = useState("");
  const [qSubmitted, setQSubmitted] = useState(false);

  const waDigits = CONTACT_PHONE.replace(/\D/g, "");

  const openQuoteModal = (preset = "General Media Inquiry", suggestedBudget?: string) => {
    setQuotePreset(preset);
    if (suggestedBudget) setQBudget(suggestedBudget);
    setQSubmitted(false);
    setQuoteModalOpen(true);
  };

  // Listen to header actions
  useEffect(() => {
    const onOpenSearch = () => {
      setSearchQuery("");
      setSearchOpen(true);
    };
    const onOpenQuote = (event: Event) => {
      const detail = (event as CustomEvent<{ preset?: string }>).detail;
      openQuoteModal(detail?.preset || "General Media Inquiry");
    };
    window.addEventListener("cx-media-open-search", onOpenSearch);
    window.addEventListener("cx-media-open-quote", onOpenQuote);
    return () => {
      window.removeEventListener("cx-media-open-search", onOpenSearch);
      window.removeEventListener("cx-media-open-quote", onOpenQuote);
    };
  }, []);

  // Escape key closes active modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setQuoteModalOpen(false);
      setShowreelOpen(false);
      setActiveIndustryModal(null);
      setAllIndustriesOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectedService = useMemo(
    () => MEDIA_SERVICES.find((s) => s.id === selectedServiceId) ?? MEDIA_SERVICES[0],
    [selectedServiceId]
  );

  const selectedServiceIndex = useMemo(
    () => Math.max(0, MEDIA_SERVICES.findIndex((s) => s.id === selectedService.id)),
    [selectedService.id]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const industries = INDUSTRY_VERTICALS.filter(
      (i) => !q || i.title.toLowerCase().includes(q) || i.tagline.toLowerCase().includes(q)
    );
    const services = MEDIA_SERVICES.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.shortCopy.toLowerCase().includes(q)
    );
    const packages = MEDIA_PACKAGES.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q)
    );
    return { industries, services, packages };
  }, [searchQuery]);

  const buildWaUrl = () => {
    const lines = [
      "Hello CreativeX Media Network — Inquiry",
      `Topic: ${quotePreset}`,
      `Name: ${qName}`,
      `WhatsApp / Mobile: ${qPhone}`,
      qBrand ? `Brand / Business: ${qBrand}` : "",
      `Budget / Plan: ${qBudget}`,
      qNotes ? `Goals & Notes: ${qNotes}` : "",
    ].filter(Boolean);
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qName.trim() || !qPhone.trim()) return;
    const budgetEstimate = qBudget.includes("65,000")
      ? 195000
      : qBudget.includes("45,000")
        ? 135000
        : qBudget.includes("30,000")
          ? 90000
          : 250000;
    addMediaLead({
      name: qName.trim(),
      company: qBrand.trim() || "Direct Inquiry",
      workspace: "Apex EV Motors",
      phone: qPhone.trim(),
      email: "",
      industry: "Automotive",
      source: "Website Quote",
      stage: "new",
      dealValueLkr: budgetEstimate,
      score: 82,
      assignedTo: "Kavindi P.",
      nextAction: `Follow up on ${quotePreset}`,
      notes: qNotes.trim() || `Submitted via website quote modal (${qBudget}).`,
    });
    setQSubmitted(true);
    window.open(buildWaUrl(), "_blank", "noopener,noreferrer");
  };

  const handleQuickAction = (action: (typeof MEDIA_QUICK_ACTIONS)[number]["action"]) => {
    if (action === "quote-production") {
      openQuoteModal("Book a Production Shoot (One-time / Per-day)", "One-time / Per-day shoot");
    } else if (action === "scroll-packages") {
      document.getElementById("industries")?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "scroll-creators") {
      document.getElementById("creators")?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "scroll-dashboard") {
      router.push("/media-network/dashboard");
    }
  };

  const scrollToIndustryGroup = (dotIndex: number) => {
    setActiveIndustryDot(dotIndex);
    const container = document.getElementById("industry-cards-rail");
    if (container && container.scrollWidth > container.clientWidth) {
      const target = (container.scrollWidth - container.clientWidth) * (dotIndex / 2);
      container.scrollTo({ left: target, behavior: "smooth" });
    }
  };

  const handleIndustrySelect = (industry: IndustryVertical) => {
    if (industry.href) {
      router.push(industry.href);
      return;
    }
    setActiveIndustryModal(industry);
  };

  const activeReel = SHOWREEL_ITEMS[activeReelIdx];

  return (
    <div className="bg-[#F8F7F4] text-[#121211]">
      {/* ─── 1. CINEMATIC HERO ─── */}
      <section className="relative overflow-hidden bg-[#0A0A0D] text-white">
        {/* Background studio cinema camera */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/media-network/hero-cinema-camera.jpg"
            alt=""
            className="h-full w-full object-cover object-[76%_center] opacity-90 sm:object-right"
          />
          {/* Deep left readability scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0D] via-[#0A0A0D]/85 to-[#0A0A0D]/15 sm:via-[#0A0A0D]/72" />
          {/* Bottom grounding scrim */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/60 to-transparent" />
          {/* Signature lower-right burnt-orange ambient swoosh */}
          <div className="cx-media-hero-swoosh absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="max-w-[650px]">
            <p className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.2em] text-white/90 uppercase sm:text-xs">
              <span className="h-[2.5px] w-7 bg-[#F2541B]" aria-hidden="true" />
              CreativeX Media Network
            </p>

            <h1 className="mt-5 text-[2.35rem] leading-[1.03] font-extrabold tracking-[-0.035em] text-white sm:text-[3.35rem] lg:text-[4rem]">
              Professional Media,
              <br />
              Advertising &amp;
              <br />
              <span className="text-[#F2541B]">Creator Network</span>
            </h1>

            <p className="mt-5 max-w-[490px] text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
              Create, promote and grow your brand with high-impact media and
              strategic campaigns.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openQuoteModal("Free Campaign Quote")}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(242,84,27,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#D84310]"
              >
                <span>Get a Free Quote</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveReelIdx(0);
                  setShowreelOpen(true);
                }}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white/45 bg-black/35 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
              >
                <span className="flex size-6 items-center justify-center rounded-full border border-white/80">
                  <Play className="ml-0.5 size-3 fill-white" aria-hidden="true" />
                </span>
                <span>Watch Showreel</span>
              </button>
            </div>
          </div>

          {/* Inline Hero Stats Row */}
          <div className="mt-12 grid grid-cols-2 gap-y-6 border-t border-white/10 pt-8 sm:mt-16 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-white/15">
            {MEDIA_NETWORK_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`flex items-center gap-3.5 ${
                  idx === 0 ? "sm:pr-6" : "sm:px-6"
                }`}
              >
                <MediaIcon
                  name={stat.icon}
                  className="size-8 shrink-0 text-[#F2541B] sm:size-9"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[1.45rem] leading-none font-extrabold tracking-[-0.02em] text-white sm:text-[1.75rem]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-tight text-white/75 sm:text-xs">
                    {stat.labelLine1}
                    <br />
                    {stat.labelLine2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 2. FLOATING QUICK-ACTION BAR ─── */}
      <div className="relative z-20 mx-auto -mt-8 max-w-[1280px] px-4 sm:-mt-11 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#ECEAE4] bg-white p-2.5 shadow-[0_20px_50px_-20px_rgba(18,16,14,0.2)] sm:grid-cols-2 sm:p-3 lg:grid-cols-4">
          {MEDIA_QUICK_ACTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleQuickAction(item.action)}
              className="group flex cursor-pointer items-center gap-3.5 rounded-xl border border-[#F0EDE8] bg-[#FAF9F7] px-4 py-3.5 text-left transition-all hover:border-[#F2541B]/45 hover:bg-[#FFF6F1]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#F2541B] shadow-[0_2px_8px_rgba(18,16,14,0.06)] transition-transform group-hover:scale-105">
                <MediaIcon name={item.icon} className="size-5" strokeWidth={1.85} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-bold text-[#121211]">
                  {item.title}
                </span>
                <span className="block truncate text-[11.5px] text-[#7B766E]">
                  {item.subtitle}
                </span>
              </span>
              <ChevronRight
                className="size-4 shrink-0 text-[#F2541B] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>

      {/* ─── 3. INDUSTRY SOLUTIONS ─── */}
      <section
        id="industries"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pt-16 pb-12 sm:px-6 sm:pt-20 lg:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
              <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
              Industry Solutions
            </p>
            <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.45rem]">
              Choose <span className="text-[#F2541B]">Your Industry</span>
            </h2>
            <p className="mt-2 text-[14.5px] text-[#524F49] sm:text-[15.5px]">
              Specialised media and advertising solutions for your business.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAllIndustriesOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#F2541B] transition-colors hover:text-[#D84310]"
          >
            <span>View All Industries</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* 6 Portrait Industry Cards */}
        <div
          id="industry-cards-rail"
          className="cx-media-no-scrollbar mt-7 grid grid-flow-col auto-cols-[68%] gap-3.5 overflow-x-auto pb-2 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-6 lg:gap-4"
        >
          {INDUSTRY_VERTICALS.map((industry, idx) => (
            <button
              key={industry.id}
              type="button"
              onClick={() => {
                setActiveIndustryDot(Math.min(2, Math.floor(idx / 2)));
                handleIndustrySelect(industry);
              }}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border border-[#E8E5DF] bg-[#121211] text-left shadow-[0_12px_28px_-18px_rgba(18,16,14,0.35)] transition-all hover:-translate-y-1 hover:border-[#F2541B]/60 hover:shadow-[0_18px_36px_-18px_rgba(242,84,27,0.35)]"
            >
              <img
                src={industry.image}
                alt={`${industry.title} media and advertising`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {industry.href && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-0.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <span>Full Page</span>
                  <ArrowUpRight className="size-3 text-[#FF9161]" aria-hidden="true" />
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-4">
                <span className="text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[#FF8A5B]">
                  <MediaIcon name={industry.icon} className="size-7" strokeWidth={1.7} />
                </span>
                <span className="text-[14.5px] leading-snug font-bold text-white sm:text-[15px]">
                  {industry.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive 3-Dot Indicator matching reference */}
        <div
          className="mt-6 flex items-center justify-center gap-2.5"
          aria-label="Industry spotlight pages"
        >
          {[0, 1, 2].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => scrollToIndustryGroup(dot)}
              aria-label={`Industry group ${dot + 1}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                activeIndustryDot === dot
                  ? "w-6 bg-[#F2541B]"
                  : "w-2.5 bg-[#D5D0C7] hover:bg-[#B8B2A7]"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ─── 4. END-TO-END MEDIA SERVICES ─── */}
      <section
        id="services"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
      >
        <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
          <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
          Our Services
        </p>
        <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.3rem]">
          End-to-End Media Services
        </h2>
        <p className="mt-2 max-w-[600px] text-[14.5px] leading-relaxed text-[#524F49]">
          Pick a service to see what’s included, how fast we deliver, and how to get started.
        </p>

        {/* Minimalist Split Selector + Detail Panel */}
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left Service Selector */}
          <div
            role="tablist"
            aria-label="Media services"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-2"
          >
            {MEDIA_SERVICES.map((service) => {
              const isActive = service.id === selectedServiceId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`group flex cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all sm:px-4 sm:py-3.5 ${
                    isActive
                      ? "border-[#F2541B] bg-[#FFF6F1] shadow-[0_10px_24px_-18px_rgba(242,84,27,0.45)]"
                      : "border-[#ECEAE4] bg-white hover:border-[#D6D0C5] hover:bg-[#FCFBF9]"
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "bg-[#F2541B] text-white"
                        : "bg-[#FFF3ED] text-[#F2541B] group-hover:bg-[#FFE6DA]"
                    }`}
                  >
                    <MediaIcon name={service.icon} className="size-4.5" strokeWidth={1.85} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] leading-snug font-bold text-[#121211] sm:text-[13.5px]">
                      {service.title}
                    </span>
                    <span className="mt-0.5 hidden truncate text-[12px] text-[#6E6A63] lg:block">
                      {service.tagline}
                    </span>
                  </span>
                  <ChevronRight
                    className={`hidden size-4 shrink-0 transition-transform lg:block ${
                      isActive
                        ? "translate-x-0.5 text-[#F2541B]"
                        : "text-[#B8B2A7] group-hover:translate-x-0.5 group-hover:text-[#524F49]"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Focused Detail Panel */}
          <div
            role="tabpanel"
            className="flex flex-col justify-between rounded-3xl border border-[#E8E5DF] bg-white p-6 shadow-[0_18px_42px_-28px_rgba(18,16,14,0.16)] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3ED] text-[#F2541B]">
                    <MediaIcon name={selectedService.icon} className="size-5.5" strokeWidth={1.85} />
                  </span>
                  <div>
                    <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#7B766E] uppercase">
                      {String(selectedServiceIndex + 1).padStart(2, "0")} /{" "}
                      {String(MEDIA_SERVICES.length).padStart(2, "0")}
                    </p>
                    <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.02em] text-[#121211]">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ECEAE4] bg-[#FAF9F7] px-3 py-1.5 text-xs font-semibold text-[#121211]">
                  <Clock className="size-3.5 text-[#F2541B]" aria-hidden="true" />
                  {selectedService.turnaround}
                </span>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#524F49]">
                {selectedService.shortCopy}
              </p>

              <div className="mt-6 border-t border-[#F0EDE8] pt-5">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#7B766E] uppercase">
                  What’s Included
                </p>
                <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#121211]"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#FFF3ED] text-[#F2541B]">
                        <Check className="size-3" strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="mt-6 rounded-2xl bg-[#FAF9F7] px-4 py-3 text-[13px] text-[#524F49]">
                <span className="font-semibold text-[#121211]">Best for: </span>
                {selectedService.idealFor}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => openQuoteModal(`Service: ${selectedService.title}`)}
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#121211] px-6 text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-[#F2541B]"
                >
                  <span>Book {selectedService.title}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
                <a
                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                    `Hi CreativeX Media Network, I'd like to ask about ${selectedService.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#E2DDD4] bg-white px-5 text-xs font-bold whitespace-nowrap text-[#121211] transition-colors hover:border-[#25D366] hover:bg-[#F3FCF6]"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. MEDIA PACKAGES ─── */}
      <section
        id="packages"
        className="mx-auto hidden max-w-[1280px] scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Intro Column */}
          <div className="lg:col-span-3">
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
              <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
              Media Packages
            </p>
            <h2 className="mt-3 text-[2rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.25rem]">
              Plans for
              <br />
              <span className="text-[#F2541B]">Every Business</span>
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#524F49]">
              Flexible packages designed to fit your goals, content needs and
              growth stage.
            </p>

            {/* Billing Cycle Switch */}
            <div className="mt-6 inline-flex items-center rounded-full border border-[#E8E5DF] bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  billingCycle === "monthly"
                    ? "bg-[#121211] text-white"
                    : "text-[#524F49] hover:text-[#121211]"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("quarterly")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  billingCycle === "quarterly"
                    ? "bg-[#F2541B] text-white"
                    : "text-[#524F49] hover:text-[#121211]"
                }`}
              >
                Quarterly -10%
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                openQuoteModal("One-day / Custom Production Quote", "One-time / Per-day shoot")
              }
              className="mt-5 flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#F2541B] underline-offset-4 hover:underline"
            >
              <span>Need a one-day shoot only?</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Right 3 Tier Cards: Silver, Gold (Most Popular), Platinum */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-9">
            {MEDIA_PACKAGES.map((pkg) => {
              const price =
                billingCycle === "monthly" ? pkg.monthlyPrice : pkg.quarterlyPrice;
              const isExpanded = !!expandedPackages[pkg.id];

              const cardClasses =
                pkg.theme === "featured"
                  ? "cx-media-gold-card border-[#D96926]/50 text-white shadow-[0_24px_48px_-20px_rgba(140,46,5,0.55)]"
                  : pkg.theme === "dark"
                    ? "cx-media-platinum-card border-[#2E2A27] text-white shadow-[0_24px_48px_-22px_rgba(18,16,14,0.6)]"
                    : "border-[#E8E5DF] bg-white text-[#121211] shadow-[0_14px_34px_-20px_rgba(18,16,14,0.14)]";

              const crownClass =
                pkg.theme === "featured"
                  ? "text-[#FFA14A]"
                  : pkg.theme === "dark"
                    ? "text-[#F27935]"
                    : "text-[#A8A29E]";

              const checkClass =
                pkg.theme === "light" ? "text-[#F2541B]" : "text-[#FF8D47]";

              const buttonClass =
                pkg.theme === "featured"
                  ? "bg-white text-[#D84310] hover:bg-[#FFF3ED]"
                  : pkg.theme === "dark"
                    ? "border border-white/45 bg-transparent text-white hover:border-[#F2541B] hover:bg-[#F2541B]"
                    : "border border-[#F2541B] bg-white text-[#D84310] hover:bg-[#F2541B] hover:text-white";

              return (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-1 sm:p-7 ${cardClasses}`}
                >
                  {pkg.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#F2541B] px-4 py-1 text-[11px] font-extrabold tracking-wide whitespace-nowrap text-white shadow-[0_6px_16px_rgba(242,84,27,0.5)]">
                      {pkg.badge}
                    </span>
                  )}

                  <div className="flex items-start gap-3">
                    <Crown
                      className={`mt-0.5 size-8 shrink-0 ${crownClass}`}
                      strokeWidth={1.65}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[1.4rem] leading-tight font-extrabold tracking-[-0.02em]">
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-[12.5px] ${
                          pkg.theme === "light" ? "text-[#7B766E]" : "text-white/75"
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-5 border-y py-4 ${
                      pkg.theme === "light"
                        ? "border-[#ECEAE4]"
                        : "border-white/15"
                    }`}
                  >
                    <p className="flex flex-wrap items-baseline gap-1.5">
                      <span
                        className={`text-xs ${
                          pkg.theme === "light" ? "text-[#7B766E]" : "text-white/75"
                        }`}
                      >
                        From
                      </span>
                      <span className="text-[1.35rem] font-extrabold tracking-[-0.02em]">
                        {formatLkr(price)}
                      </span>
                      <span
                        className={`text-xs ${
                          pkg.theme === "light" ? "text-[#7B766E]" : "text-white/70"
                        }`}
                      >
                        / Month
                      </span>
                    </p>
                    {billingCycle === "quarterly" && (
                      <p
                        className={`mt-1 text-[11px] font-semibold ${
                          pkg.theme === "light" ? "text-[#F2541B]" : "text-[#FFB885]"
                        }`}
                      >
                        Billed quarterly · Save{" "}
                        {formatLkr((pkg.monthlyPrice - pkg.quarterlyPrice) * 3)}
                      </p>
                    )}
                  </div>

                  <ul className="mt-5 space-y-3 text-[13px] leading-snug">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 size-4 shrink-0 ${checkClass}`}
                          strokeWidth={2.7}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Expandable Full Deliverables */}
                  {isExpanded && (
                    <ul
                      className={`mt-4 space-y-2 border-t pt-4 text-[12px] leading-snug ${
                        pkg.theme === "light"
                          ? "border-[#ECEAE4] text-[#524F49]"
                          : "border-white/15 text-white/80"
                      }`}
                    >
                      {pkg.fullDeliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[#F2541B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPackages((prev) => ({
                        ...prev,
                        [pkg.id]: !prev[pkg.id],
                      }))
                    }
                    className={`mt-4 inline-flex w-fit cursor-pointer items-center gap-1 text-[11.5px] font-semibold ${
                      pkg.theme === "light"
                        ? "text-[#7B766E] hover:text-[#121211]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    <span>{isExpanded ? "Hide deliverables" : "See full deliverables"}</span>
                    <ChevronDown
                      className={`size-3.5 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(
                        `${pkg.name} Package (${billingCycle})`,
                        `${formatLkr(price)} / mo (${pkg.name})`
                      )
                    }
                    className={`mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-[13px] font-bold transition-colors ${buttonClass}`}
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 6. VERIFIED CREATOR NETWORK ─── */}
      <MediaCreatorNetwork onRequestQuote={openQuoteModal} />

      {/* ─── 7. LIVE INTERACTIVE CLIENT & LEAD FUNNEL DASHBOARD ─── */}
      <MediaDashboardWidget />

      {/* ─── 8. FREQUENTLY ASKED QUESTIONS ─── */}
      <section
        id="faq"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[#F2541B] uppercase">
            <span className="h-[2px] w-6 bg-[#F2541B]" aria-hidden="true" />
            FAQ
          </p>
          <h2 className="mt-2.5 text-[1.9rem] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.25rem]">
            Questions Before You Book
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MEDIA_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E8E5DF] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[14.5px] font-bold text-[#121211] transition-colors hover:text-[#F2541B]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-[#F2541B] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-[#F0EDE8] px-5 pt-3 pb-4 text-[13.5px] leading-relaxed text-[#524F49]">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 9. BOTTOM CINEMATIC CTA BANNER ─── */}
      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0D0D10] text-white shadow-[0_26px_54px_-22px_rgba(18,16,14,0.45)]">
          <img
            src="/media-network/cta-horizon-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C0C0E]/95 via-[#0C0C0E]/75 to-[#3A190B]/55"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:flex-row lg:items-center">
            <h2 className="text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-white sm:text-[2.15rem]">
              Ready to
              <br />
              Create Your Next
              <br />
              <span className="text-[#F2541B]">Big Campaign?</span>
            </h2>

            {/* Plan > Produce > Grow visual flow */}
            <div className="flex items-center gap-4 border-y border-white/15 py-4 sm:gap-7 lg:border-x lg:border-y-0 lg:px-10 lg:py-2">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Target className="size-7 text-[#F2541B]" strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[13px] font-bold text-white">Plan</span>
              </div>
              <ChevronRight className="size-4 text-white/45" aria-hidden="true" />
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Clapperboard className="size-7 text-[#F2541B]" strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[13px] font-bold text-white">Produce</span>
              </div>
              <ChevronRight className="size-4 text-white/45" aria-hidden="true" />
              <div className="flex flex-col items-center gap-1.5 text-center">
                <TrendingUp className="size-7 text-[#F2541B]" strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[13px] font-bold text-white">Grow</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openQuoteModal("Free Strategy Consultation")}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(242,84,27,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#D84310]"
            >
              <span>Get a Free Consultation</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── MODAL: QUOTE & PRODUCTION BOOKING ─── */}
      {quoteModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request a free quote or book a production"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setQuoteModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-3xl border border-[#E8E5DF] bg-white p-6 text-[#121211] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuoteModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#F2EFE9] text-[#121211] hover:bg-[#E8E5DF]"
            >
              <X className="size-4" />
            </button>

            {qSubmitted ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#FFF3ED] text-[#F2541B]">
                  <CheckCircle2 className="size-6" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#121211]">
                  Your Brief Is Ready
                </h3>
                <p className="mt-2 text-sm text-[#524F49]">
                  Thank you, <strong>{qName}</strong>. Our CreativeX Media Network
                  producer will confirm availability and a custom quote for{" "}
                  <strong>{quotePreset}</strong>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWaUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold !text-white hover:bg-[#D84310]"
                  >
                    <WhatsAppIcon className="size-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <Link
                    href="/media-network/dashboard"
                    onClick={() => setQuoteModalOpen(false)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#121211] px-5 text-xs font-bold !text-white hover:bg-[#F2541B]"
                  >
                    <span>View in Lead Funnel</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setQuoteModalOpen(false)}
                    className="inline-flex h-11 cursor-pointer items-center rounded-full border border-[#E8E5DF] px-6 text-xs font-bold text-[#121211]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3ED] px-3 py-1 text-[11px] font-bold text-[#F2541B]">
                  <Sparkles className="size-3.5" />
                  <span>{quotePreset}</span>
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-[#121211]">
                  Get a Free Media Quote
                </h3>
                <p className="mt-1 text-xs text-[#7B766E]">
                  Tell us your goal — our Colombo studio replies within 1 business day.
                </p>

                <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#121211]">
                        Your Name <span className="text-[#F2541B]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={qName}
                        onChange={(e) => setQName(e.target.value)}
                        placeholder="e.g. Nadeesha Silva"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm text-[#121211] focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#121211]">
                        WhatsApp / Mobile <span className="text-[#F2541B]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={qPhone}
                        onChange={(e) => setQPhone(e.target.value)}
                        placeholder="07X XXX XXXX"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm text-[#121211] focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#121211]">
                        Brand / Company
                      </label>
                      <input
                        type="text"
                        value={qBrand}
                        onChange={(e) => setQBrand(e.target.value)}
                        placeholder="e.g. Ceylon Coastal Villa"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm text-[#121211] focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#121211]">
                        Selected Tier / Budget
                      </label>
                      <select
                        value={qBudget}
                        onChange={(e) => setQBudget(e.target.value)}
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3 text-sm text-[#121211] focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      >
                        <option>LKR 30,000 / mo (Silver)</option>
                        <option>LKR 45,000 / mo (Gold)</option>
                        <option>LKR 65,000 / mo (Platinum)</option>
                        <option>One-time / Per-day shoot</option>
                        <option>Creator Campaign Only</option>
                        <option>Custom Enterprise Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#121211]">
                      Campaign Goals or Shoot Details
                    </label>
                    <textarea
                      rows={3}
                      value={qNotes}
                      onChange={(e) => setQNotes(e.target.value)}
                      placeholder="Location, timeline, target platforms, or reference campaigns..."
                      className="mt-1 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] p-3.5 text-sm text-[#121211] focus:border-[#F2541B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-sm font-bold text-white transition-colors hover:bg-[#D84310]"
                  >
                    <WhatsAppIcon className="size-4" />
                    <span>Send Brief via WhatsApp</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ─── MODAL: WATCH SHOWREEL ─── */}
      {showreelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="CreativeX Media Network Showreel"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setShowreelOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-3xl border border-white/15 bg-[#111012] p-5 text-white shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowreelOpen(false)}
              aria-label="Close showreel"
              className="absolute top-4 right-4 z-10 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="size-4" />
            </button>

            <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#FF8D47] uppercase">
              CreativeX Media Network · Campaign Showreel
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
              {activeReel.title}
            </h3>

            {activeReel.video ? (
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#F2541B] px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                    {activeReel.industry}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10.5px] text-white/90">
                    {activeReel.duration} · Real Cut
                  </span>
                </div>
                <div className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <video
                    key={activeReel.id}
                    src={activeReel.video}
                    poster={activeReel.poster ?? activeReel.image}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full bg-black object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="max-w-[500px]">
                    <p className="text-[13px] leading-relaxed text-white/85">
                      {activeReel.summary}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-white/55">
                      {activeReel.gear}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-black/50 px-4 py-2.5">
                    <p className="text-xl font-extrabold text-[#FF9161]">
                      {activeReel.metricValue}
                    </p>
                    <p className="text-[10.5px] text-white/75">
                      {activeReel.metricLabel}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-black">
                <img
                  src={activeReel.image}
                  alt={activeReel.title}
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#F2541B] px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                    {activeReel.industry}
                  </span>
                  <span className="rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[10.5px] text-white/90">
                    {activeReel.duration}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5">
                  <div className="max-w-[480px]">
                    <p className="text-[13px] leading-relaxed text-white/85">
                      {activeReel.summary}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-white/55">
                      {activeReel.gear}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/15 bg-black/65 px-4 py-2.5 backdrop-blur-sm">
                    <p className="text-xl font-extrabold text-[#FF9161]">
                      {activeReel.metricValue}
                    </p>
                    <p className="text-[10.5px] text-white/75">
                      {activeReel.metricLabel}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {SHOWREEL_ITEMS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReelIdx(idx)}
                  className={`cursor-pointer rounded-xl border p-2.5 text-left transition-all ${
                    idx === activeReelIdx
                      ? "border-[#F2541B] bg-[#F2541B]/15"
                      : "border-white/10 bg-white/[0.04] hover:border-white/25"
                  }`}
                >
                  <p className="truncate text-xs font-bold text-white">
                    {reel.title}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-white/60">
                    {reel.secondaryMetric}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <p className="text-xs text-white/60">
                Want a campaign like this produced for your brand?
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowreelOpen(false);
                  openQuoteModal(`Similar Production: ${activeReel.title}`);
                }}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white hover:bg-[#D84310]"
              >
                <span>Book Similar Shoot</span>
                <ArrowUpRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: INDUSTRY PLAYBOOK ─── */}
      {activeIndustryModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeIndustryModal.title} Media Playbook`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndustryModal(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[680px] overflow-hidden overflow-y-auto rounded-3xl border border-[#E8E5DF] bg-white text-[#121211] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndustryModal(null)}
              aria-label="Close industry details"
              className="absolute top-4 right-4 z-10 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs hover:bg-black/80"
            >
              <X className="size-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="relative h-52 sm:col-span-5 sm:h-auto">
                <img
                  src={activeIndustryModal.image}
                  alt={activeIndustryModal.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <MediaIcon name={activeIndustryModal.icon} className="size-7 text-[#FF9161]" />
                  <h3 className="mt-2 text-2xl font-extrabold">
                    {activeIndustryModal.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/80">
                    Recommended: {activeIndustryModal.recommendedTier} Plan
                  </p>
                </div>
              </div>

              <div className="p-6 sm:col-span-7 sm:p-7">
                <div className="inline-flex items-baseline gap-2 rounded-xl bg-[#FFF3ED] px-3.5 py-2">
                  <span className="text-xl font-extrabold text-[#F2541B]">
                    {activeIndustryModal.benchmarkMetric}
                  </span>
                  <span className="text-xs font-semibold text-[#524F49]">
                    {activeIndustryModal.benchmarkLabel}
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#524F49]">
                  {activeIndustryModal.description}
                </p>

                <h4 className="mt-5 font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#7B766E] uppercase">
                  Key Deliverables
                </h4>
                <ul className="mt-2.5 space-y-2 text-[13px] text-[#121211]">
                  {activeIndustryModal.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#F2541B]" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeIndustryModal.formats.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-[#E8E5DF] bg-[#FAF9F7] px-2.5 py-1 text-[11px] font-semibold text-[#524F49]"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const ind = activeIndustryModal;
                    setActiveIndustryModal(null);
                    openQuoteModal(`${ind.title} Media Campaign`, undefined);
                  }}
                  className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white hover:bg-[#D84310]"
                >
                  <span>Start {activeIndustryModal.title} Campaign</span>
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: ALL INDUSTRIES OVERVIEW ─── */}
      {allIndustriesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All Industry Solutions"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setAllIndustriesOpen(false)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-[820px] overflow-y-auto rounded-3xl border border-[#E8E5DF] bg-white p-6 text-[#121211] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAllIndustriesOpen(false)}
              aria-label="Close all industries"
              className="absolute top-4 right-4 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#F2EFE9] text-[#121211] hover:bg-[#E8E5DF]"
            >
              <X className="size-4" />
            </button>
            <h3 className="text-2xl font-extrabold tracking-[-0.02em]">
              6 Specialised Industry Verticals
            </h3>
            <p className="mt-1 text-sm text-[#524F49]">
              Select any industry to open its production &amp; paid media playbook.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {INDUSTRY_VERTICALS.map((ind) => (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => {
                    setAllIndustriesOpen(false);
                    handleIndustrySelect(ind);
                  }}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-3 text-left transition-all hover:border-[#F2541B]/55 hover:bg-[#FFF6F1]"
                >
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="size-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-[#121211]">{ind.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[#524F49]">
                      {ind.tagline}
                    </p>
                    <p className="mt-1 font-mono text-[10.5px] font-bold text-[#F2541B]">
                      {ind.benchmarkMetric} · {ind.recommendedTier} Tier
                    </p>
                  </div>
                  <ChevronRight className="size-4 shrink-0 text-[#F2541B]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: QUICK SEARCH ─── */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search CreativeX Media Network"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[580px] overflow-hidden rounded-2xl border border-[#E8E5DF] bg-white text-[#121211] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#E8E5DF] px-4 py-3">
              <Search className="size-5 text-[#F2541B]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search industries, video, drone, ads, Silver, Gold..."
                className="w-full bg-transparent text-sm text-[#121211] placeholder:text-[#A8A29E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-[#F2EFE9]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[60vh] space-y-4 overflow-y-auto p-4 text-sm">
              {searchResults.industries.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#7B766E] uppercase">
                    Industries
                  </p>
                  <div className="space-y-1">
                    {searchResults.industries.map((ind) => (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          handleIndustrySelect(ind);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-[#FFF3ED]"
                      >
                        <span className="font-semibold">{ind.title}</span>
                        <span className="text-xs text-[#7B766E]">{ind.recommendedTier}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.services.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#7B766E] uppercase">
                    Services
                  </p>
                  <div className="space-y-1">
                    {searchResults.services.map((srv) => (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setSelectedServiceId(srv.id);
                          document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-[#FFF3ED]"
                      >
                        <span className="font-semibold">{srv.title}</span>
                        <span className="text-xs text-[#7B766E]">{srv.turnaround}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.packages.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#7B766E] uppercase">
                    Packages
                  </p>
                  <div className="space-y-1">
                    {searchResults.packages.map((pkg) => (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-[#FFF3ED]"
                      >
                        <span className="font-semibold">
                          {pkg.name} — {pkg.tagline}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#F2541B]">
                          {formatLkr(pkg.monthlyPrice)}/mo
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.industries.length === 0 &&
                searchResults.services.length === 0 &&
                searchResults.packages.length === 0 && (
                  <p className="py-6 text-center text-xs text-[#7B766E]">
                    No matches found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
