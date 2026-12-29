"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bed,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Clock,
  Compass,
  Crown,
  HardHat,
  Home,
  Lamp,
  Layers,
  MapPin,
  Megaphone,
  Paintbrush,
  Palette,
  Play,
  Ruler,
  Share2,
  Shirt,
  ShoppingBag,
  Sofa,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
  Utensils,
  Wrench,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { CONTACT_PHONE } from "@/lib/seo";
import { formatLkr } from "@/lib/media-network";
import { addMediaLead, useIsClient } from "@/lib/media-dashboard-store";
import {
  INDUSTRY_PAGE_CONFIGS,
  SHARED_BUDGET_PRESETS,
  type IndustryIconKey,
  type IndustryPageSlug,
  type IndustryPillarId,
} from "@/lib/media-industry-pages";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

type SectionNavId =
  | "industry-formats"
  | "industry-pillars"
  | "industry-stats"
  | "industry-segments"
  | "industry-packages";
type PackageFilter = "onetime" | "monthly" | "photography";

const SECTION_NAV: Array<{ id: SectionNavId; label: string }> = [
  { id: "industry-formats", label: "Formats" },
  { id: "industry-pillars", label: "Services" },
  { id: "industry-stats", label: "Estimator" },
  { id: "industry-segments", label: "Businesses" },
  { id: "industry-packages", label: "Packages" },
];

function IndustryIcon({
  name,
  className = "size-5",
}: {
  name: IndustryIconKey;
  className?: string;
}) {
  switch (name) {
    case "shirt":
      return <Shirt className={className} aria-hidden="true" />;
    case "shopping-bag":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "store":
      return <Store className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "hard-hat":
      return <HardHat className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "truck":
      return <Truck className={className} aria-hidden="true" />;
    case "palmtree":
      return <Compass className={className} aria-hidden="true" />;
    case "utensils":
      return <Utensils className={className} aria-hidden="true" />;
    case "bed":
      return <Bed className={className} aria-hidden="true" />;
    case "camera":
      return <Camera className={className} aria-hidden="true" />;
    case "sofa":
      return <Sofa className={className} aria-hidden="true" />;
    case "paintbrush":
      return <Paintbrush className={className} aria-hidden="true" />;
    case "lamp":
      return <Lamp className={className} aria-hidden="true" />;
    case "ruler":
      return <Ruler className={className} aria-hidden="true" />;
  }
}

function GuaranteedDeliverySeal({
  scope,
  size = "md",
  variant = "light",
}: {
  scope: string;
  size?: "sm" | "md";
  variant?: "light" | "dark";
}) {
  const gradId = `cx-seal-gold-${scope}-${size}-${variant}`;
  const innerGradId = `cx-seal-core-${scope}-${size}-${variant}`;
  const cls = size === "sm" ? "size-7 shrink-0" : "size-12 shrink-0";

  const points: string[] = [];
  const teeth = 16;
  const outerR = 37;
  const innerR = 32;
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (Math.PI / teeth) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = (40 + r * Math.cos(angle)).toFixed(2);
    const y = (40 + r * Math.sin(angle)).toFixed(2);
    points.push(`${x},${y}`);
  }
  const sealPath = `M ${points.join(" L ")} Z`;

  return (
    <svg
      viewBox="0 0 80 80"
      role="img"
      aria-label="24-Hour Guaranteed Delivery Certified Seal"
      className={cls}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9E498" />
          <stop offset="45%" stopColor="#D99B26" />
          <stop offset="100%" stopColor="#9A6510" />
        </linearGradient>
        <radialGradient id={innerGradId} cx="35%" cy="25%" r="75%">
          <stop
            offset="0%"
            stopColor={variant === "dark" ? "#262320" : "#23211E"}
          />
          <stop offset="100%" stopColor="#0E0E0D" />
        </radialGradient>
      </defs>
      <path d={sealPath} fill={`url(#${gradId})`} />
      <circle
        cx="40"
        cy="40"
        r="27"
        fill="none"
        stroke="#FFF6D6"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <circle
        cx="40"
        cy="40"
        r="24.5"
        fill={`url(#${innerGradId})`}
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
      />
      <circle
        cx="40"
        cy="40"
        r="21"
        fill="none"
        stroke="#F6CE6F"
        strokeOpacity="0.45"
        strokeWidth="0.8"
        strokeDasharray="2 2.2"
      />
      <path
        d="M34.5 23.2 L38.2 26.9 L45.8 19.6"
        fill="none"
        stroke="#F6CE6F"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="40"
        y="46.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="17"
        fontWeight="900"
        letterSpacing="-0.5"
        fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
      >
        24H
      </text>
      <text
        x="40"
        y="55.5"
        textAnchor="middle"
        fill="#F6CE6F"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="1.1"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        GUARANTEED
      </text>
    </svg>
  );
}

export function IndustryPageClient({ slug }: { slug: IndustryPageSlug }) {
  const config = INDUSTRY_PAGE_CONFIGS[slug];
  const isClient = useIsClient();
  const heroRef = useRef<HTMLElement | null>(null);
  const [pastHero, setPastHero] = useState(false);
  const [activeSection, setActiveSection] =
    useState<SectionNavId>("industry-formats");
  const [activePillarId, setActivePillarId] =
    useState<IndustryPillarId>("content");
  const [chartView, setChartView] = useState<"growth" | "channels">("growth");
  const [segmentKey, setSegmentKey] = useState<string>(config.segments[0].key);
  const [budgetLkr, setBudgetLkr] = useState<number>(350000);
  const [packageFilter, setPackageFilter] = useState<PackageFilter>("onetime");
  const [selectedPhotoScopes, setSelectedPhotoScopes] = useState<string[]>([]);

  const togglePhotoScope = (scope: string) => {
    setSelectedPhotoScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  // Quote modal
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState(
    `${config.name} Growth Campaign`
  );
  const [qName, setQName] = useState("");
  const [qPhone, setQPhone] = useState("");
  const [qBrand, setQBrand] = useState("");
  const [qBudget, setQBudget] = useState("LKR 38,999 / mo (Gold)");
  const [qNotes, setQNotes] = useState("");
  const [qSubmitted, setQSubmitted] = useState(false);

  const waDigits = CONTACT_PHONE.replace(/\D/g, "");
  const directWaHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    config.whatsappGreeting
  )}`;

  const openQuote = (preset: string, budgetOption?: string) => {
    setQuotePreset(preset);
    if (budgetOption) setQBudget(budgetOption);
    setQSubmitted(false);
    setQuoteOpen(true);
  };

  // Global header quote button event
  useEffect(() => {
    const onHeaderQuote = (event: Event) => {
      const detail = (event as CustomEvent<{ preset?: string }>).detail;
      openQuote(detail?.preset || `${config.name} Campaign Inquiry`);
    };
    window.addEventListener("cx-media-open-quote", onHeaderQuote);
    return () =>
      window.removeEventListener("cx-media-open-quote", onHeaderQuote);
  }, [config.name]);

  // Active section spy
  useEffect(() => {
    const ids: SectionNavId[] = SECTION_NAV.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionNavId);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Scroll-aware navbar swap across desktop & mobile
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPastHero(!entry.isIntersecting);
      },
      { rootMargin: "-68px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (pastHero) {
      document.documentElement.dataset.cxAutoNav = "pinned";
    } else {
      delete document.documentElement.dataset.cxAutoNav;
    }
    return () => {
      delete document.documentElement.dataset.cxAutoNav;
    };
  }, [pastHero]);

  // Escape closes quote modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuoteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activePillar = useMemo(
    () =>
      config.pillars.find((p) => p.id === activePillarId) ?? config.pillars[0],
    [config.pillars, activePillarId]
  );

  const activeSegment = useMemo(
    () =>
      config.segments.find((s) => s.key === segmentKey) ?? config.segments[0],
    [config.segments, segmentKey]
  );

  const roiEstimate = useMemo(() => {
    if (budgetLkr === 0) {
      return { estReach: 0, estLeads: 0, estCpl: 0, estVisits: 0 };
    }
    const estReach = Math.round((budgetLkr / activeSegment.cpm) * 1000);
    const estLeads = Math.max(1, Math.round(budgetLkr / activeSegment.cplBase));
    const estVisits = Math.max(
      1,
      Math.round(estLeads * activeSegment.visitRate)
    );
    return { estReach, estLeads, estCpl: activeSegment.cplBase, estVisits };
  }, [budgetLkr, activeSegment]);

  const buildWaUrl = () => {
    const lines = [
      `Hello CreativeX Media Network — ${config.name} Inquiry`,
      `Topic: ${quotePreset}`,
      `Name: ${qName}`,
      `WhatsApp / Mobile: ${qPhone}`,
      qBrand ? `Business / Brand: ${qBrand}` : "",
      `Plan / Budget: ${qBudget}`,
      qNotes ? `Details: ${qNotes}` : "",
    ].filter(Boolean);
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qName.trim() || !qPhone.trim()) return;
    addMediaLead({
      name: qName.trim(),
      company: qBrand.trim() || `${config.name} Inquiry`,
      workspace: config.workspace,
      phone: qPhone.trim(),
      email: "",
      industry: config.name,
      source: "Website Quote",
      stage: "new",
      dealValueLkr: budgetLkr,
      score: 84,
      assignedTo: "Kavindi P.",
      nextAction: `Follow up on ${quotePreset}`,
      notes:
        qNotes.trim() ||
        `Segment: ${activeSegment.title}. Budget: ${qBudget}.`,
    });
    setQSubmitted(true);
    window.open(buildWaUrl(), "_blank", "noopener,noreferrer");
  };

  const formatReachShort = (val: number) => {
    if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`;
    return `${Math.round(val / 1_000)}K`;
  };

  const pillarIcon = (id: IndustryPillarId) => {
    switch (id) {
      case "content":
        return <Clapperboard className="size-4" aria-hidden="true" />;
      case "brand":
        return <Palette className="size-4" aria-hidden="true" />;
      case "social":
        return <Share2 className="size-4" aria-hidden="true" />;
      case "digital":
        return <Megaphone className="size-4" aria-hidden="true" />;
    }
  };

  const showMonthly = packageFilter === "monthly";
  const showOneTime = packageFilter === "onetime";
  const showPhotography = packageFilter === "photography";

  return (
    <div className="bg-[#F8F7F4] text-[#121211]">
      {/* ─── 1. MINIMALIST EDITORIAL HERO ─── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#0A0A0D] text-white"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={config.heroImage}
            alt=""
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0D] via-[#0A0A0D]/82 to-[#0A0A0D]/22 sm:via-[#0A0A0D]/72" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/45 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-9 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8 lg:pb-24">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/55"
          >
            <Link
              href="/media-network"
              className="inline-flex items-center gap-1.5 !text-white/70 transition-colors hover:!text-white"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Media Network</span>
            </Link>
            <ChevronRight className="size-3.5 opacity-40" aria-hidden="true" />
            <span className="text-white/90">{config.name}</span>
          </nav>

          <div className="mt-10 max-w-[650px] sm:mt-14">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#FF9161] uppercase">
              {config.studioLabel}
            </p>

            <h1 className="mt-4 text-[2.4rem] leading-[1.03] font-extrabold tracking-[-0.035em] text-white sm:text-[3.5rem] lg:text-[4rem]">
              {config.headlineLine1}
              <br />
              <span className="text-[#F2541B]">{config.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-[510px] text-[15px] leading-relaxed text-white/75 sm:text-[16.5px]">
              {config.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openQuote(`${config.name} Campaign Inquiry`)}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Book a Shoot</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>

              <a
                href="#industry-formats"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.06] px-6 text-sm font-semibold !text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/12"
              >
                <Play
                  className="size-3.5 fill-current text-[#FF9161]"
                  aria-hidden="true"
                />
                <span>Practical Formats</span>
              </a>

              <a
                href="#industry-packages"
                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-semibold !text-white/80 transition-colors hover:!text-[#FF9161]"
              >
                <span>View Packages</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/12 pt-8 sm:mt-16 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-white/12">
            {config.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? "sm:pr-6" : "sm:px-6"}
              >
                <p className="text-[1.6rem] leading-none font-extrabold tracking-[-0.025em] text-white tabular-nums sm:text-[1.95rem]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STICKY IN-PAGE NAVBAR (Desktop & Mobile Swap) ─── */}
      <div
        className={`sticky top-0 z-[45] border-b border-[#E8E5DF] bg-[#F8F7F4]/95 backdrop-blur-md transition-shadow duration-300 ${
          pastHero ? "shadow-[0_6px_24px_-14px_rgba(18,16,14,0.22)]" : ""
        }`}
      >
        <div className="mx-auto flex h-[52px] max-w-[1280px] items-center justify-between gap-2.5 px-3.5 sm:h-14 sm:gap-4 sm:px-6 lg:px-8">
          <nav
            aria-label={`${config.name} page sections`}
            className="cx-media-no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {SECTION_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors sm:px-3.5 sm:text-xs ${
                    isActive
                      ? "bg-[#121211] !text-white"
                      : "!text-[#524F49] hover:bg-[#ECEAE4] hover:!text-[#121211]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile compact actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex size-8 items-center justify-center rounded-full border border-[#E8E5DF] bg-white transition-colors hover:border-[#16A34A]/60"
            >
              <WhatsAppIcon className="size-3.5 text-[#16A34A]" />
            </a>
            <button
              type="button"
              onClick={() => openQuote(`${config.name} Quick Booking`)}
              className="inline-flex h-8 cursor-pointer items-center rounded-full bg-[#F2541B] px-3 text-[11px] font-bold text-white transition-colors hover:bg-[#D84310]"
            >
              Book
            </button>
          </div>

          {/* Desktop actions */}
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <a
              href={directWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E8E5DF] bg-white px-3.5 text-[11.5px] font-semibold !text-[#121211] transition-colors hover:border-[#16A34A]/60"
            >
              <WhatsAppIcon className="size-3.5 text-[#16A34A]" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => openQuote(`${config.name} Quick Booking`)}
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-[#F2541B] px-3.5 text-[11.5px] font-bold text-white transition-colors hover:bg-[#D84310]"
            >
              <span>Book Shoot</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── 2. PRACTICAL CONTENT FORMATS ─── */}
      <section
        id="industry-formats"
        className="scroll-mt-16 bg-[#0A0A0D] py-16 text-white sm:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#FF9161] uppercase">
                {config.formatsEyebrow}
              </p>
              <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.4rem]">
                {config.formatsTitle}
              </h2>
              <p className="mt-2 max-w-[500px] text-[14px] text-white/60">
                {config.formatsSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openQuote(`${config.name} Video / Photo Shoot`)}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-full border border-white/25 bg-white/[0.04] px-5 text-xs font-semibold text-white transition-colors hover:border-[#F2541B] hover:bg-[#F2541B] sm:self-auto"
            >
              <span>Book a Shoot Day</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {config.playbookCards.map((card, idx) => (
              <article
                key={card.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121110] transition-all hover:-translate-y-0.5 hover:border-[#F2541B]/55"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                    0{idx + 1} · {card.format}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] text-white/85 tabular-nums backdrop-blur-sm">
                    {card.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[16px] font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/60">
                    {card.description}
                  </p>
                  <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
                    <p className="font-mono text-[9.5px] font-semibold tracking-wider text-[#FF9161] uppercase">
                      Sample Opening Hook
                    </p>
                    <p className="mt-1 text-[11.5px] leading-snug text-white/85 italic">
                      {card.hookExample}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openQuote(`${config.name} — ${card.title}`)
                    }
                    className="mt-auto inline-flex cursor-pointer items-center gap-1 pt-4 text-xs font-bold text-[#FF9161] transition-opacity hover:opacity-80"
                  >
                    <span>Book this format</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. MINIMALIST 4-PILLAR SYSTEM ─── */}
      <section
        id="industry-pillars"
        className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
              4-Pillar System
            </p>
            <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
              Simple, Practical &amp; Results-First
            </h2>
          </div>
          <p className="max-w-[390px] text-[13.5px] text-[#524F49]">
            Select a tab to see how production, real-life branding, social
            content, and ads work together.
          </p>
        </div>

        {/* Underline Tabs */}
        <div
          role="tablist"
          aria-label={`${config.name} marketing disciplines`}
          className="cx-media-no-scrollbar mt-8 flex gap-6 overflow-x-auto border-b border-[#E8E5DF]"
        >
          {config.pillars.map((pillar) => {
            const isActive = pillar.id === activePillarId;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePillarId(pillar.id)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 pb-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#121211]"
                    : "text-[#7B766E] hover:text-[#121211]"
                }`}
              >
                <span className={isActive ? "text-[#F2541B]" : "text-[#A8A29E]"}>
                  {pillarIcon(pillar.id)}
                </span>
                <span>{pillar.tabLabel}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#F2541B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Editorial Split Card */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[260px] overflow-hidden bg-[#121110] lg:col-span-6 lg:min-h-[410px]">
              {activePillar.id === "digital" ? (
                <div className="flex h-full flex-col justify-between bg-[#101012] p-6 text-white sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#FF9161] uppercase">
                      How It Works · Live Buyer Path
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 text-[10.5px] font-medium text-white/80">
                      <Clock
                        className="size-3 text-[#FF9161]"
                        aria-hidden="true"
                      />
                      {activePillar.turnaround}
                    </span>
                  </div>

                  <div className="relative my-6 space-y-4">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 bottom-4 left-[15px] w-px bg-white/12"
                    />
                    {config.funnelSteps.map((step, idx) => (
                      <div
                        key={step.step}
                        className="relative flex items-start gap-3.5 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5"
                      >
                        <span
                          className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums ${
                            idx === 1 || idx === 3
                              ? "bg-[#F2541B] text-white"
                              : "border border-white/20 bg-[#18181B] text-[#FF9161]"
                          }`}
                        >
                          {step.step}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-[13.5px] font-bold text-white">
                              {step.title}
                            </h4>
                            <span className="shrink-0 rounded-full bg-white/[0.07] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF9161] tabular-nums">
                              {step.metric}
                            </span>
                          </div>
                          <p className="mt-1 text-[11.5px] leading-snug text-white/60">
                            {step.shortDesc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl leading-none font-extrabold text-[#FF9161] tabular-nums">
                        {activePillar.kpiValue}
                      </span>
                      <span className="text-xs text-white/70">
                        {activePillar.kpiLabel}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-emerald-400"
                      />
                      Direct WhatsApp + Live Dashboard
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={activePillar.image}
                    alt={activePillar.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                    <div className="rounded-2xl bg-black/55 px-4 py-2.5 text-white backdrop-blur-md">
                      <p className="text-2xl leading-none font-extrabold text-[#FF9161] tabular-nums">
                        {activePillar.kpiValue}
                      </p>
                      <p className="mt-1 text-[11px] text-white/80">
                        {activePillar.kpiLabel}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-md">
                      <Clock
                        className="size-3.5 text-[#FF9161]"
                        aria-hidden="true"
                      />
                      {activePillar.turnaround}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-6 lg:p-11">
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#F2541B] uppercase">
                {activePillar.eyebrow}
              </p>
              <h3 className="mt-2.5 text-[1.6rem] leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.85rem]">
                {activePillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#524F49]">
                {activePillar.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activePillar.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] text-[#121211]"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-[#F2541B]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-[#ECEAE4] pt-4 font-mono text-[11px] text-[#7B766E]">
                {activePillar.formats.join("  ·  ")}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openQuote(`${config.name} — ${activePillar.tabLabel}`)
                  }
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#121211] px-6 text-xs font-bold text-white transition-colors hover:bg-[#F2541B]"
                >
                  <span>{activePillar.ctaLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
                {activePillar.showDashboardLink && (
                  <Link
                    href="/media-network/dashboard"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E8E5DF] px-5 text-xs font-semibold !text-[#121211] transition-colors hover:border-[#F2541B]"
                  >
                    <BarChart3
                      className="size-3.5 text-[#F2541B]"
                      aria-hidden="true"
                    />
                    <span>See Live Dashboard</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Real-Life Branding Touchpoints Panel (Pillar 02) */}
        {activePillar.id === "brand" && (
          <div className="mt-6 rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#F2541B] uppercase">
                  In Actual Life · 4 Real Touchpoints
                </p>
                <h3 className="mt-1.5 text-[1.35rem] leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.6rem]">
                  {config.brandingHeading}
                </h3>
              </div>
              <Link
                href="/xcard"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold !text-[#121211] transition-colors hover:!text-[#F2541B]"
              >
                <span>Explore Smart NFC XCards</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 divide-y divide-[#E8E5DF] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {config.brandingTouchpoints.map((tp, idx) => (
                <div
                  key={tp.step}
                  className={`flex flex-col py-6 first:pt-0 last:pb-0 sm:py-5 lg:py-0 ${
                    idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"
                  } sm:px-4 first:sm:pl-0 last:sm:pr-0`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#F2541B] tabular-nums">
                      {tp.step}
                    </span>
                    <span className="text-[10.5px] font-semibold text-[#7B766E]">
                      {tp.tag}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-[15px] font-bold text-[#121211]">
                    {tp.title}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#524F49]">
                    {tp.method}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-[12px] text-[#121211]">
                    {tp.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-[#F2541B]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4">
                    <p className="border-t border-[#ECEAE4] pt-3.5 text-[11.5px] leading-snug font-semibold text-[#121211]">
                      {tp.impact}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEAE4] pt-5">
              <p className="text-[12.5px] text-[#524F49]">
                Start with one touchpoint or roll out your full brand kit.
              </p>
              <button
                type="button"
                onClick={() => openQuote(`${config.name} Real-Life Brand Kit`)}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Request Brand Kit</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Step-by-Step Plain-English Funnel Panel (Pillar 04) */}
        {activePillar.id === "digital" && (
          <div className="mt-6 rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#F2541B] uppercase">
                  Step-by-Step · No Marketing Jargon
                </p>
                <h3 className="mt-1.5 text-[1.35rem] leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.6rem]">
                  {config.funnelHeading}
                </h3>
              </div>
              <a
                href="#industry-stats"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold !text-[#121211] transition-colors hover:!text-[#F2541B]"
              >
                <span>Try ROI Estimator</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 divide-y divide-[#E8E5DF] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {config.funnelSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className={`flex flex-col py-6 first:pt-0 last:pb-0 sm:py-5 lg:py-0 ${
                    idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"
                  } sm:px-4 first:sm:pl-0 last:sm:pr-0`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#F2541B] tabular-nums">
                      {step.step}
                    </span>
                    <span className="text-[10.5px] font-semibold text-[#7B766E]">
                      {step.tag}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-[15px] font-bold text-[#121211]">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#524F49]">
                    {step.detail}
                  </p>
                  <div className="mt-auto pt-4">
                    <p className="border-t border-[#ECEAE4] pt-3.5 text-[12px] font-extrabold text-[#F2541B] tabular-nums">
                      {step.metric}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEAE4] pt-5">
              <p className="text-[12.5px] text-[#524F49]">
                Your ad budget goes directly to your own Meta &amp; Google
                accounts — 100% transparent.
              </p>
              <button
                type="button"
                onClick={() => openQuote(`${config.name} Paid Ads Campaign`)}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Launch My Ad Campaign</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ─── 4. BENCHMARKS & ROI ESTIMATOR ─── */}
      <section
        id="industry-stats"
        className="mx-auto max-w-[1280px] scroll-mt-16 px-4 pb-16 sm:px-6 sm:pb-22 lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl bg-[#101012] p-6 text-white sm:p-9 lg:p-11">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#FF9161] uppercase">
                Benchmarks &amp; Estimator
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                Forecast Your Monthly Pipeline
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-white/12 bg-white/[0.04] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setChartView("growth")}
                className={`cursor-pointer rounded-full px-4 py-1.5 transition-colors ${
                  chartView === "growth"
                    ? "bg-[#F2541B] text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                6-Month Growth
              </button>
              <button
                type="button"
                onClick={() => setChartView("channels")}
                className={`cursor-pointer rounded-full px-4 py-1.5 transition-colors ${
                  chartView === "channels"
                    ? "bg-[#F2541B] text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                By Channel
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {chartView === "growth"
                      ? `Qualified Leads vs ${config.conversionLabel}`
                      : "Leads by Acquisition Channel"}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/50">
                    {chartView === "growth"
                      ? config.chartGrowthSubtitle
                      : config.chartChannelSubtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-300">
                  <TrendingUp className="size-3" aria-hidden="true" />
                  {config.chartGrowthBadge}
                </span>
              </div>

              <div className="mt-5 h-[280px] w-full">
                {isClient ? (
                  chartView === "growth" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={config.leadGrowthSeries}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id={`indLeadsGrad-${config.slug}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#F2541B"
                              stopOpacity={0.45}
                            />
                            <stop
                              offset="95%"
                              stopColor="#F2541B"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id={`indConvGrad-${config.slug}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#22C55E"
                              stopOpacity={0.3}
                            />
                            <stop
                              offset="95%"
                              stopColor="#22C55E"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          stroke="rgba(255,255,255,0.06)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="month"
                          tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={38}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1A1A20",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: "12px",
                            fontSize: "12px",
                            color: "#fff",
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: "11px" }} />
                        <Area
                          type="monotone"
                          dataKey="leads"
                          name="Qualified Leads"
                          stroke="#F2541B"
                          strokeWidth={2.5}
                          fill={`url(#indLeadsGrad-${config.slug})`}
                        />
                        <Area
                          type="monotone"
                          dataKey="conversions"
                          name={config.conversionLabel}
                          stroke="#22C55E"
                          strokeWidth={2.25}
                          fill={`url(#indConvGrad-${config.slug})`}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={config.channelStatsSeries}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid
                          stroke="rgba(255,255,255,0.06)"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="channel"
                          tick={{
                            fill: "rgba(255,255,255,0.55)",
                            fontSize: 11,
                          }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={38}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1A1A20",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: "12px",
                            fontSize: "12px",
                            color: "#fff",
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: "11px" }} />
                        <Bar
                          dataKey="leads"
                          name="Leads / Month"
                          fill="#F2541B"
                          radius={[8, 8, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  )
                ) : (
                  <div className="flex h-full items-center justify-center rounded-xl bg-white/[0.02] text-xs text-white/40">
                    Loading benchmarks...
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
              <div>
                <h3 className="text-base font-bold text-white">
                  ROI Estimator
                </h3>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  {config.segments.map((seg) => {
                    const selected = seg.key === segmentKey;
                    return (
                      <button
                        key={seg.key}
                        type="button"
                        onClick={() => setSegmentKey(seg.key)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          selected
                            ? "border-[#F2541B] bg-[#F2541B]/15 text-white"
                            : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {seg.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-[11.5px] leading-relaxed text-white/55">
                  <span className="font-semibold text-white/80">
                    Winning hook:
                  </span>{" "}
                  {activeSegment.topHook} ·{" "}
                  <span className="font-semibold text-[#FF9161]">
                    {activeSegment.outcome}
                  </span>
                </p>

                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                      Monthly Ad Spend
                    </span>
                    <span className="font-mono text-sm font-bold text-[#FF9161] tabular-nums">
                      {formatLkr(budgetLkr)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1500000}
                    step={10000}
                    value={budgetLkr}
                    onChange={(e) => setBudgetLkr(Number(e.target.value))}
                    aria-label="Monthly ad spend in LKR"
                    className="mt-2.5 w-full cursor-pointer accent-[#F2541B]"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SHARED_BUDGET_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setBudgetLkr(preset.value)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                          budgetLkr === preset.value
                            ? "bg-white text-[#121211]"
                            : "bg-white/[0.06] text-white/60 hover:text-white"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-[11px] text-white/50">
                      Est. monthly reach
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-extrabold text-white tabular-nums">
                      {roiEstimate.estReach === 0
                        ? "0"
                        : `${formatReachShort(roiEstimate.estReach)}+`}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/50">Qualified leads</p>
                    <p className="mt-0.5 font-mono text-xl font-extrabold text-[#FF9161] tabular-nums">
                      {roiEstimate.estLeads}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/50">Est. cost / lead</p>
                    <p className="mt-0.5 font-mono text-xl font-extrabold text-white tabular-nums">
                      {formatLkr(roiEstimate.estCpl)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/50">
                      {config.conversionLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-extrabold text-emerald-400 tabular-nums">
                      {roiEstimate.estVisits}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openQuote(
                    `${activeSegment.title} — ${formatLkr(budgetLkr)} Ad Budget`,
                    "Custom Enterprise Retainer"
                  )
                }
                className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Start Campaign With This Budget</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. WHO WE WORK WITH ─── */}
      <section
        id="industry-segments"
        className="scroll-mt-16 border-y border-[#E8E5DF] bg-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[580px]">
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
              Who We Work With
            </p>
            <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
              {config.segmentsHeading}
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#524F49]">
              {config.segmentsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {config.segments.map((seg, idx) => (
              <article
                key={seg.key}
                className="flex flex-col rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7]/70 p-6 transition-all hover:border-[#F2541B]/50 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#FFF3ED] text-[#F2541B]">
                    <IndustryIcon name={seg.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#7B766E] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 text-[16.5px] leading-snug font-bold text-[#121211]">
                  {seg.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#524F49]">
                  {seg.plainSummary}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#ECEAE4] pt-4 text-[12px]">
                  <div>
                    <p className="text-[10.5px] font-semibold tracking-wider text-[#7B766E] uppercase">
                      What we film
                    </p>
                    <p className="mt-0.5 leading-snug text-[#121211]">
                      {seg.whatWeShoot}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold tracking-wider text-[#7B766E] uppercase">
                      How buyers find you
                    </p>
                    <p className="mt-0.5 leading-snug text-[#121211]">
                      {seg.whereBuyersFindYou}
                    </p>
                  </div>
                </div>

                <div className="mt-auto pt-5">
                  <div className="border-t border-[#ECEAE4] pt-4">
                    <p className="text-[13px] font-extrabold text-[#F2541B]">
                      {seg.outcome}
                    </p>
                    <p className="mt-1 text-[11px] text-[#7B766E]">
                      Best fit: {seg.recommendedPlan}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSegmentKey(seg.key);
                        openQuote(`${seg.title} — Custom Growth Plan`);
                      }}
                      className="mt-3.5 inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#121211] transition-colors hover:text-[#F2541B]"
                    >
                      <span>Get a plan for this</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. PACKAGES (Default: One-Time Day 24h) ─── */}
      <section
        id="industry-packages"
        className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
            Transparent Pricing
          </p>
          <h2 className="mt-2 text-[1.95rem] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
            Plans Ready for Your Business
          </h2>
          <p className="mt-2 max-w-[500px] text-[14px] text-[#524F49]">
            Start with a fast one-day shoot with guaranteed 24-hour delivery, or
            switch to a monthly growth retainer.
          </p>

          <div
            role="tablist"
            aria-label="Filter packages"
            className="mt-7 inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-[#E8E5DF] bg-white p-1 text-xs font-semibold sm:rounded-full"
          >
            {(
              [
                ["onetime", "One-Time Day (24h)"],
                ["monthly", "Monthly Retainers"],
                ["photography", "Photography Session"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={packageFilter === id}
                onClick={() => setPackageFilter(id)}
                className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${
                  packageFilter === id
                    ? "bg-[#121211] text-white"
                    : "text-[#524F49] hover:text-[#121211]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* One-Time Day Packages */}
        {showOneTime && (
          <div className="mt-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
                  One-Time Day Packages
                </p>
                <h3 className="mt-2 text-[1.55rem] font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.85rem]">
                  Fast One-Day Shoot Packages
                </h3>
                <p className="mt-1.5 max-w-[520px] text-[13.5px] text-[#524F49]">
                  No monthly lock-in — book a focused shoot day and receive
                  polished, social-ready videos within 24 hours.
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-[#DFC797] bg-[#FDF9F0] py-1.5 pr-4 pl-2 text-xs font-extrabold text-[#121211] lg:self-auto">
                <GuaranteedDeliverySeal
                  scope={config.slug}
                  size="sm"
                  variant="light"
                />
                <span className="flex flex-col leading-tight">
                  <span>24-Hour Delivery Guarantee</span>
                  <span className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#9A6510] uppercase">
                    Certified · Guaranteed within 24h
                  </span>
                </span>
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              {config.oneTimePackages.map((pkg) => {
                const isDark = pkg.theme === "dark";
                const savings = pkg.originalPrice - pkg.discountPrice;
                const cardClasses = isDark
                  ? "cx-media-platinum-card border-[#2E2A27] text-white"
                  : "border-[#E8E5DF] bg-white text-[#121211]";
                const btnClasses = isDark
                  ? "bg-[#F2541B] text-white hover:bg-[#D84310]"
                  : "border border-[#121211] bg-transparent text-[#121211] hover:bg-[#121211] hover:text-white";

                return (
                  <article
                    key={pkg.id}
                    className={`relative flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-0.5 sm:p-7 ${cardClasses}`}
                  >
                    {pkg.badge && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#F2541B] px-3.5 py-0.5 text-[10.5px] font-bold whitespace-nowrap text-white">
                        {pkg.badge}
                      </span>
                    )}

                    <div>
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                          isDark ? "text-[#FF9161]" : "text-[#F2541B]"
                        }`}
                      >
                        {pkg.code}
                      </span>
                      <h4 className="mt-1 text-[1.25rem] leading-tight font-extrabold sm:text-[1.35rem]">
                        {pkg.name}
                      </h4>
                      <p
                        className={`mt-1 text-xs ${
                          isDark ? "text-white/70" : "text-[#7B766E]"
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>

                    <div
                      className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-y py-4 tabular-nums ${
                        isDark ? "border-white/15" : "border-[#ECEAE4]"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className={`text-sm font-medium line-through ${
                            isDark ? "text-white/45" : "text-[#7B766E]"
                          }`}
                        >
                          {formatLkr(pkg.originalPrice)}
                        </span>
                        <span className="text-[1.6rem] leading-none font-extrabold">
                          {formatLkr(pkg.discountPrice)}
                        </span>
                        <span
                          className={`text-xs ${
                            isDark ? "text-white/65" : "text-[#7B766E]"
                          }`}
                        >
                          / One-Time
                        </span>
                      </div>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                          isDark
                            ? "bg-[#F2541B]/20 text-[#FF9161]"
                            : "bg-[#FFF3ED] text-[#D84310]"
                        }`}
                      >
                        Save {formatLkr(savings)}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-[13px]">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 size-4 shrink-0 ${
                              isDark ? "text-[#FF8D47]" : "text-[#F2541B]"
                            }`}
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`mt-5 flex items-center gap-3.5 rounded-2xl border p-3.5 ${
                        isDark
                          ? "border-[#D99B26]/35 bg-[#D99B26]/[0.09] text-white"
                          : "border-[#E5D3AD] bg-[#FDF9F0] text-[#121211]"
                      }`}
                    >
                      <GuaranteedDeliverySeal
                        scope={config.slug}
                        size="md"
                        variant={isDark ? "dark" : "light"}
                      />
                      <div className="min-w-0">
                        <p
                          className={`font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase ${
                            isDark ? "text-[#F6CE6F]" : "text-[#B07612]"
                          }`}
                        >
                          24-Hour Delivery Guarantee
                        </p>
                        <p className="mt-0.5 text-[13px] leading-snug font-extrabold">
                          Guaranteed delivery within 24 hours
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] leading-snug ${
                            isDark ? "text-white/65" : "text-[#524F49]"
                          }`}
                        >
                          Final edited videos delivered within 24h of shoot wrap
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => openQuote(pkg.name, pkg.budgetOption)}
                        className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-[13px] font-bold transition-colors ${btnClasses}`}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Monthly Retainer Packages */}
        {showMonthly && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {config.monthlyPackages.map((pkg) => {
              const cardClasses =
                pkg.theme === "featured"
                  ? "cx-media-gold-card border-[#D96926]/45 text-white"
                  : pkg.theme === "dark"
                    ? "cx-media-platinum-card border-[#2E2A27] text-white"
                    : "border-[#E8E5DF] bg-white text-[#121211]";

              const btnClasses =
                pkg.theme === "featured"
                  ? "bg-white text-[#D84310] hover:bg-[#FFF3ED]"
                  : pkg.theme === "dark"
                    ? "border border-white/35 bg-transparent text-white hover:border-[#F2541B] hover:bg-[#F2541B]"
                    : "border border-[#121211] bg-transparent text-[#121211] hover:bg-[#121211] hover:text-white";

              return (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-0.5 sm:p-7 ${cardClasses}`}
                >
                  {pkg.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#F2541B] px-3.5 py-0.5 text-[10.5px] font-bold whitespace-nowrap text-white">
                      {pkg.badge}
                    </span>
                  )}

                  <div className="flex items-start gap-3">
                    <Crown
                      className={`mt-0.5 size-6 shrink-0 ${
                        pkg.theme === "light"
                          ? "text-[#A8A29E]"
                          : "text-[#FFA14A]"
                      }`}
                    />
                    <div>
                      <h3 className="text-[1.3rem] leading-tight font-extrabold">
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-xs ${
                          pkg.theme === "light"
                            ? "text-[#7B766E]"
                            : "text-white/70"
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-5 flex flex-wrap items-center justify-between gap-2.5 border-y py-4 tabular-nums ${
                      pkg.theme === "light"
                        ? "border-[#ECEAE4]"
                        : "border-white/15"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span
                        className={`text-xs font-medium line-through ${
                          pkg.theme === "light"
                            ? "text-[#7B766E]"
                            : "text-white/55"
                        }`}
                      >
                        {formatLkr(pkg.originalPrice)}
                      </span>
                      <span className="text-[1.45rem] leading-none font-extrabold">
                        {formatLkr(pkg.price)}
                      </span>
                      <span
                        className={`text-xs ${
                          pkg.theme === "light"
                            ? "text-[#7B766E]"
                            : "text-white/65"
                        }`}
                      >
                        / Month
                      </span>
                    </div>

                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                        pkg.theme === "featured"
                          ? "bg-white/20 text-white"
                          : pkg.theme === "dark"
                            ? "bg-[#F2541B]/20 text-[#FF9161]"
                            : "bg-[#FFF3ED] text-[#D84310]"
                      }`}
                    >
                      Save {formatLkr(pkg.originalPrice - pkg.price)}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 text-[13px] font-semibold">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 size-4 shrink-0 ${
                            pkg.theme === "light"
                              ? "text-[#F2541B]"
                              : "text-[#FF8D47]"
                          }`}
                          strokeWidth={2.7}
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-4 border-t pt-4 ${
                      pkg.theme === "light"
                        ? "border-[#ECEAE4]"
                        : "border-white/15"
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                        pkg.theme === "light"
                          ? "text-[#7B766E]"
                          : "text-white/60"
                      }`}
                    >
                      Included Deliverables
                    </p>
                    <ul
                      className={`mt-2.5 space-y-2 text-[12.5px] ${
                        pkg.theme === "light"
                          ? "text-[#524F49]"
                          : "text-white/80"
                      }`}
                    >
                      {pkg.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 size-3.5 shrink-0 ${
                              pkg.theme === "light"
                                ? "text-[#F2541B]/80"
                                : "text-[#FF9161]/90"
                            }`}
                            strokeWidth={2.4}
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() =>
                        openQuote(
                          `${config.name} ${pkg.name} Plan`,
                          `${formatLkr(pkg.price)} / mo (${pkg.name})`
                        )
                      }
                      className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-[13px] font-bold transition-colors ${btnClasses}`}
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        {/* Custom Photography Session Package */}
        {showPhotography && (
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3ED] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#F2541B] uppercase">
                  <Camera className="size-3.5" aria-hidden="true" />
                  Custom Package
                </span>
                <h3 className="mt-3 text-[1.6rem] leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.95rem]">
                  {config.photographyPackage.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#7B766E]">
                  {config.photographyPackage.tagline}
                </p>
                <p className="mt-3 max-w-[540px] text-[14px] leading-relaxed text-[#524F49]">
                  {config.photographyPackage.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-[13px] text-[#121211] sm:grid-cols-2">
                  {config.photographyPackage.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[#F2541B]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-[#ECEAE4] pt-4 text-[12px] text-[#524F49]">
                  <span className="font-bold text-[#121211]">Ideal for:</span>{" "}
                  {config.photographyPackage.idealFor}
                </p>
              </div>

              <div className="flex flex-col rounded-2xl bg-[#121110] p-6 text-white sm:p-7 lg:col-span-5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FF9161] uppercase">
                  Custom Quote
                </p>
                <p className="mt-1.5 text-[1.65rem] leading-none font-extrabold">
                  Tailored Pricing
                </p>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  Quoted transparently based on shoot duration, location, and
                  final image count.
                </p>

                <div className="mt-5 border-t border-white/12 pt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    Select What You Need (Optional)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {config.photographyPackage.scopeOptions.map((opt) => {
                      const active = selectedPhotoScopes.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => togglePhotoScope(opt)}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                            active
                              ? "border-[#F2541B] bg-[#F2541B] text-white"
                              : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:text-white"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-white/85">
                  <Clock className="size-3.5 text-[#FF9161]" aria-hidden="true" />
                  <span>{config.photographyPackage.turnaround}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const scopeSuffix =
                      selectedPhotoScopes.length > 0
                        ? ` (${selectedPhotoScopes.join(", ")})`
                        : "";
                    openQuote(
                      `${config.photographyPackage.title}${scopeSuffix}`,
                      "Custom Photography Session"
                    );
                  }}
                  className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-[13px] font-bold text-white transition-colors hover:bg-[#D84310]"
                >
                  <span>Request Custom Photography Quote</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>

                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-xs font-semibold !text-white/90 transition-colors hover:border-white/45"
                >
                  <WhatsAppIcon className="size-3.5 text-[#22C55E]" />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Quiet stills-only shortcut when viewing video/retainer tabs */}
        {!showPhotography && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setPackageFilter("photography")}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#524F49] transition-colors hover:text-[#F2541B]"
            >
              <Camera className="size-3.5 text-[#F2541B]" aria-hidden="true" />
              <span>
                Looking for stills only? Explore Custom Photography Session
              </span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* ─── FREQUENTLY ASKED QUESTIONS (AEO / GEO) ─── */}
      <section
        id="faq"
        className="mx-auto max-w-[1280px] scroll-mt-20 px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
            <span className="h-[2px] w-6 bg-[#F2541B]" aria-hidden="true" />
            FAQ
          </p>
          <h2 className="mt-2.5 text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.1rem]">
            Questions About {config.name} Media
          </h2>
          <p className="mx-auto mt-2 max-w-[640px] text-[13.5px] leading-relaxed text-[#524F49]">
            {config.geoCoverageNote}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {config.faqs.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx < 2}
              className="group overflow-hidden rounded-2xl border border-[#E8E5DF] bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[14px] font-bold text-[#121211] transition-colors hover:text-[#F2541B] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown
                  className="size-4 shrink-0 text-[#F2541B] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="border-t border-[#F0EDE8] px-5 pt-3 pb-4 text-[13px] leading-relaxed text-[#524F49]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 sm:pb-22 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0E0E11] px-6 py-11 text-white sm:px-11 sm:py-14">
          <img
            src="/media-network/cta-horizon-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E0E11] via-[#0E0E11]/88 to-[#2D140A]/55"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#FF9161] uppercase">
                Shoot → Market → Sell
              </p>
              <h2 className="mt-2.5 text-[1.85rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.3rem]">
                {config.closingHeadline}{" "}
                <span className="text-[#F2541B]">{config.closingAccent}</span>
              </h2>
              <p className="mt-2 max-w-[440px] text-[13.5px] text-white/65">
                {config.closingSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openQuote(`${config.name} Strategy Consultation`)
                }
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Book Strategy Call</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
              <a
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-6 text-sm font-semibold !text-white transition-colors hover:border-white/60 hover:bg-white/12"
              >
                <WhatsAppIcon className="size-4 text-[#22C55E]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── QUOTE MODAL ─── */}
      {quoteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Request ${config.name} campaign quote`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-3xl border border-[#E8E5DF] bg-white p-6 text-[#121211] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuoteOpen(false)}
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
                  {config.name} Brief Logged
                </h3>
                <p className="mt-2 text-sm text-[#524F49]">
                  Thank you, <strong>{qName}</strong>. Your inquiry has been
                  added to the live Sales Lead Funnel and prepared for WhatsApp.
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
                    onClick={() => setQuoteOpen(false)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#121211] px-5 text-xs font-bold !text-white hover:bg-[#F2541B]"
                  >
                    <span>View in Sales Lead Funnel</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3ED] px-3 py-1 text-[11px] font-bold text-[#F2541B]">
                  <Sparkles className="size-3.5" />
                  <span>{quotePreset}</span>
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em]">
                  Book Your {config.name} Campaign
                </h3>
                <p className="mt-1 text-xs text-[#7B766E]">
                  Our Colombo studio replies within 1 business day.
                </p>

                <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold">
                        Your Name <span className="text-[#F2541B]">*</span>
                      </label>
                      <input
                        required
                        value={qName}
                        onChange={(e) => setQName(e.target.value)}
                        placeholder="e.g. Nadeesha Silva"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        WhatsApp / Mobile{" "}
                        <span className="text-[#F2541B]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={qPhone}
                        onChange={(e) => setQPhone(e.target.value)}
                        placeholder="07X XXX XXXX"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold">
                        Brand / Business Name
                      </label>
                      <input
                        value={qBrand}
                        onChange={(e) => setQBrand(e.target.value)}
                        placeholder="e.g. Your Brand"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        Plan / Budget
                      </label>
                      <select
                        value={qBudget}
                        onChange={(e) => setQBudget(e.target.value)}
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      >
                        <option>LKR 7,000 — One-Time Day Package 01</option>
                        <option>LKR 8,500 — One-Time Day Package 02</option>
                        <option>LKR 26,999 / mo (Silver)</option>
                        <option>LKR 38,999 / mo (Gold)</option>
                        <option>LKR 55,000 / mo (Platinum)</option>
                        <option>Custom Photography Session</option>
                        <option>One-time Launch Shoot</option>
                        <option>Custom Enterprise Retainer</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold">
                      Location, Timeline &amp; Goals
                    </label>
                    <textarea
                      rows={3}
                      value={qNotes}
                      onChange={(e) => setQNotes(e.target.value)}
                      placeholder="Shoot location, launch date, target inquiries..."
                      className="mt-1 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] p-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-sm font-bold text-white hover:bg-[#D84310]"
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
    </div>
  );
}
