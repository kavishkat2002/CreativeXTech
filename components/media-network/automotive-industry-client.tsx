"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Car,
  Check,
  CheckCircle2,
  ChevronRight,
  Clapperboard,
  Clock,
  Crown,
  Film,
  Gauge,
  Maximize2,
  Megaphone,
  Palette,
  Pause,
  Play,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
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
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

type PillarId = "content" | "brand" | "social" | "digital";

interface AutoPillar {
  id: PillarId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  image: string;
  description: string;
  turnaround: string;
  kpiValue: string;
  kpiLabel: string;
  deliverables: string[];
  formats: string[];
  ctaLabel: string;
  showDashboardLink?: boolean;
}

const AUTO_HERO_STATS = [
  { value: "4.1×", label: "Avg. Test-Drive\nLead Lift" },
  { value: "4.6×", label: "Benchmark Paid\nSocial ROAS" },
  { value: "680K+", label: "Avg. Launch\nReel Reach" },
  { value: "LKR 340", label: "Avg. Qualified\nLead CPL" },
];

const AUTO_PILLARS: AutoPillar[] = [
  {
    id: "content",
    tabLabel: "Content & Production",
    eyebrow: "01 · Cinema & Studio Production",
    title: "Showroom-Stopping Automotive Films & Stills",
    image: "/media-network/case-auto-bmw-colombo.jpg",
    description:
      "Capture every sculpted body line, LED signature, and cabin stitch with commercial 4K cinema rigs, gimbal car-mount tracking shots, FPV drone flythroughs, and moody studio lighting built for high-ticket vehicle buyers.",
    turnaround: "5–7 business days",
    kpiValue: "680K+",
    kpiLabel: "Avg. Launch Video Views",
    deliverables: [
      "4K car-to-car rolling shots & coastal highway films",
      "High-contrast night showroom & studio reveal shoots",
      "Interior stitching, cockpit & ceramic-coat macro stills",
      "Vertical 9:16 launch teasers & feature cutdowns",
    ],
    formats: ["Cinema 4K", "Rolling Mount", "FPV Drone", "Editorial Stills"],
    ctaLabel: "Book Automotive Shoot",
  },
  {
    id: "brand",
    tabLabel: "Automotive Branding",
    eyebrow: "02 · Visual Identity & Positioning",
    title: "High-Trust Branding for Modern Mobility",
    image: "/media-network/automotive-hero.jpg",
    description:
      "From EV launch identities and dealership rebrands to digital spec brochures and showroom display systems, we craft cohesive visual systems that position your inventory above grey-market competitors.",
    turnaround: "10–14 business days",
    kpiValue: "+64%",
    kpiLabel: "Higher Brand Recall",
    deliverables: [
      "Dealership & auto-studio identity systems & guidelines",
      "Model launch key visuals, digital posters & hero banners",
      "Interactive vehicle spec sheets & buyer pitch decks",
      "Showroom wall graphics, number-plate frames & signage",
    ],
    formats: ["Brand System", "Launch Key Visuals", "Spec Decks", "Showroom Collateral"],
    ctaLabel: "Request Branding Proposal",
  },
  {
    id: "social",
    tabLabel: "Social Media & Creators",
    eyebrow: "03 · Always-On Social & Auto Voices",
    title: "Build Daily Desire Across Reels, TikTok & YouTube",
    image: "/media-network/creator-auto.jpg",
    description:
      "Keep your inventory top-of-mind with a disciplined content calendar blending crisp vehicle walkarounds, EV range explainers, owner delivery moments, and vetted Sri Lankan automotive creator reviews.",
    turnaround: "Ongoing monthly cadence",
    kpiValue: "6.4%",
    kpiLabel: "Avg. Auto Reel Engagement",
    deliverables: [
      "Monthly IG, Facebook, TikTok & YouTube Shorts calendar",
      "Feature comparison carousels & spec breakdown graphics",
      "Customer delivery reaction & handover highlight reels",
      "Coordinated Sri Lankan auto reviewer & POV collaborations",
    ],
    formats: ["IG / TikTok Reels", "YT Shorts", "Delivery Stories", "Auto Creators"],
    ctaLabel: "Launch Social Growth Plan",
  },
  {
    id: "digital",
    tabLabel: "Digital Marketing & Funnels",
    eyebrow: "04 · Performance Ads & Lead Attribution",
    title: "Turn Attention Into Booked Test Drives",
    image: "/media-network/industry-automotive.jpg",
    description:
      "We pair eye-catching automotive creative with precision geo-targeted Meta Lead Ads, Google Search intent capture, YouTube pre-roll, and instant WhatsApp booking funnels tracked live inside your dashboard.",
    turnaround: "Campaign live in 4–7 days",
    kpiValue: "38%",
    kpiLabel: "Lead-to-Showroom Visit Rate",
    deliverables: [
      "Meta & TikTok test-drive lead forms with instant WhatsApp routing",
      "High-intent Google Search & Maps campaigns for model buyers",
      "Retargeting sequences for brochure downloads & video viewers",
      "Live cost-per-lead, booking & sales funnel attribution dashboard",
    ],
    formats: ["Meta Lead Ads", "Google Search", "YouTube Pre-Roll", "WhatsApp CRM"],
    ctaLabel: "Scale Paid Lead Funnel",
    showDashboardLink: true,
  },
];

interface AutoVideoReel {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  src: string;
  poster: string;
  duration: string;
  format: string;
  aspect: "portrait" | "landscape";
  highlights: string[];
}

const AUTO_VIDEO_REELS: AutoVideoReel[] = [
  {
    id: "bmw-740le",
    title: "BMW 740Le",
    subtitle: "Independence Square, Colombo location film cut for Reels & Meta lead ads.",
    badge: "Location Cut",
    src: "/media-network/auto-reel-bmw-740le.mp4",
    poster: "/media-network/auto-reel-bmw-740le-poster.jpg",
    duration: "00:32",
    format: "9:16 Vertical Reel",
    aspect: "portrait",
    highlights: ["Colombo Location", "Luxury Sedan", "Ad-Ready Edit"],
  },
  {
    id: "bmw-760e",
    title: "BMW 760e",
    subtitle: "Moody showroom reveal highlighting matte finish, amber LED accents & silhouette.",
    badge: "Showroom Reveal",
    src: "/media-network/auto-reel-bmw-760e.mp4",
    poster: "/media-network/auto-reel-bmw-760e-poster.jpg",
    duration: "00:19",
    format: "9:16 Vertical Reel",
    aspect: "portrait",
    highlights: ["Matte Finish", "LED Details", "Dynamic Angles"],
  },
  {
    id: "benz",
    title: "Mercedes-Benz",
    subtitle: "Outdoor dealership showcase built for high-retention SUV buyer discovery.",
    badge: "Dealership Cut",
    src: "/media-network/auto-reel-benz.mp4",
    poster: "/media-network/auto-reel-benz-poster.jpg",
    duration: "00:28",
    format: "9:16 Vertical Reel",
    aspect: "portrait",
    highlights: ["Outdoor Feature", "SUV Showcase", "Social-First"],
  },
  {
    id: "bentley",
    title: "Bentley",
    subtitle: "Crisp showroom macro & wheel-detail cut crafted for ultra-luxury positioning.",
    badge: "Luxury Detail",
    src: "/media-network/auto-reel-bentley.mp4",
    poster: "/media-network/auto-reel-bentley-poster.jpg",
    duration: "00:21",
    format: "9:16 Vertical Reel",
    aspect: "portrait",
    highlights: ["Macro Details", "Showroom Light", "High-Ticket Tone"],
  },
];

const VERIFIED_AUTO_PROOF_KPIS = [
  {
    value: "$0.43",
    label: "Avg. Cost / WhatsApp Chat",
    sub: "39 conversations · $16.81 total spend",
  },
  {
    value: "+174%",
    label: "Content Interactions Surge",
    sub: "307 interactions in 28 days",
  },
  {
    value: "+80.8%",
    label: "Instagram Views Growth",
    sub: "6.5K targeted views in 28 days",
  },
  {
    value: "300+",
    label: "Monthly Page Visits",
    sub: "Messenger & IG DM buyer flow",
  },
];

interface VerifiedAutoProof {
  id: string;
  tag: string;
  title: string;
  image: string;
  summary: string;
  highlights: string[];
  alt: string;
}

const FEATURED_CAMPAIGN_CREATIVE: VerifiedAutoProof = {
  id: "featured-bmw-colombo",
  tag: "Colombo Location Shoot · Actual Ad Creative",
  title: "BMW 7-Series — Click-to-WhatsApp Lead Campaign",
  image: "/media-network/case-auto-bmw-colombo.jpg",
  summary:
    "The exact Colombo Independence Square location photograph deployed in the live Meta click-to-WhatsApp automotive lead ads verified below.",
  highlights: [
    "8.2K targeted reach across two concurrent ad sets",
    "39 direct WhatsApp buyer conversations started",
    "$0.43 average cost per chat ($16.81 total spend)",
  ],
  alt: "Black BMW 7-Series M Sport photographed on location at Independence Square, Colombo for a CreativeX Media Network click-to-WhatsApp lead campaign",
};

const VERIFIED_AUTO_PROOFS: VerifiedAutoProof[] = [
  {
    id: "whatsapp-ads",
    tag: "7-Day Meta Snapshot",
    title: "39 Direct WhatsApp Conversations for $16.81",
    image: "/media-network/proof-auto-whatsapp-ads.jpg",
    summary:
      "Two concurrent click-to-WhatsApp automotive campaigns delivering warm buyer chats under $0.45 each.",
    highlights: [
      "8.2K Targeted Reach (3.7K + 4.5K)",
      "$0.43–$0.44 Cost per Conversation",
      "Direct api.whatsapp.com buyer routing",
    ],
    alt: "Meta Ads Manager snapshot showing 39 WhatsApp messaging conversations started for $16.81 total spend across 8.2K reach",
  },
  {
    id: "ig-insights",
    tag: "28-Day IG Insights",
    title: "+80.8% Views & +174% Interactions",
    image: "/media-network/proof-auto-ig-insights.jpg",
    summary:
      "Rapid organic and promoted discovery among Sri Lankan automotive enthusiasts within a single 28-day window.",
    highlights: [
      "6.5K views in last 28 days",
      "307 content interactions (+174%)",
      "+100% lift in messaging contacts",
    ],
    alt: "Instagram Insights snapshot showing 6.5K views up 80.8%, 307 content interactions up 174%, and messaging contacts up 100%",
  },
  {
    id: "inbox-visits",
    tag: "Page Visits & DM Inbox",
    title: "300 Monthly Page Visits & Active DM Inbox",
    image: "/media-network/proof-auto-inbox-visits.jpg",
    summary:
      "Consistent buyer intent across Facebook Messenger and Instagram Direct Messages ready for retargeting.",
    highlights: [
      "Anonymized Sri Lankan automotive (Pvt) Ltd client",
      "Active Messenger & Instagram DM buyer replies",
      "Warm audience ready for retargeting ads",
    ],
    alt: "Meta Business Suite inbox showing 300 monthly page visits and active Messenger and Instagram DM buyer replies",
  },
];

const LEAD_GROWTH_SERIES = [
  { month: "Mo 1", leads: 48, visits: 16 },
  { month: "Mo 2", leads: 82, visits: 29 },
  { month: "Mo 3", leads: 124, visits: 46 },
  { month: "Mo 4", leads: 168, visits: 64 },
  { month: "Mo 5", leads: 215, visits: 83 },
  { month: "Mo 6", leads: 268, visits: 104 },
];

const CHANNEL_STATS_SERIES = [
  { channel: "Meta Reels", leads: 184, roas: 4.6 },
  { channel: "Google Search", leads: 112, roas: 4.1 },
  { channel: "YouTube Ads", leads: 64, roas: 3.4 },
  { channel: "Auto Creators", leads: 92, roas: 5.2 },
];

const AUTO_SEGMENTS = [
  {
    key: "dealership",
    title: "EV & New Car Dealerships",
    topHook: "Night reveal films + POV range tests",
    topChannel: "Meta Lead Ads + YouTube Pre-Roll",
    outcome: "4.1× lift in booked test drives",
    cplBase: 480,
    visitRate: 0.36,
    cpm: 360,
  },
  {
    key: "detailing",
    title: "Detailing, PPF & Ceramic Studios",
    topHook: "ASMR macro prep + hydrophobic before/after",
    topChannel: "IG Reels + WhatsApp Direct Ads",
    outcome: "45+ monthly ceramic & PPF bookings",
    cplBase: 310,
    visitRate: 0.44,
    cpm: 290,
  },
  {
    key: "importers",
    title: "Vehicle Importers & Showrooms",
    topHook: "Stock arrival reels + spec comparison carousels",
    topChannel: "Google Search + Facebook Marketplace Retargeting",
    outcome: "2.8× faster inventory turn",
    cplBase: 420,
    visitRate: 0.38,
    cpm: 340,
  },
  {
    key: "rentals",
    title: "Luxury Rentals & Mobility Fleets",
    topHook: "Coastal rolling shots + wedding/VIP lifestyle cuts",
    topChannel: "TikTok Creators + Google Maps Search",
    outcome: "+54% direct booking inquiries",
    cplBase: 280,
    visitRate: 0.48,
    cpm: 270,
  },
] as const;

const AUTO_PACKAGES = [
  {
    id: "silver",
    name: "Silver",
    tagline: "Showroom Presence",
    theme: "light" as const,
    price: 30000,
    features: [
      "Monthly IG, FB & TikTok content management",
      "5 edited showroom / vehicle reels & 10 posts per month",
      "Spec comparison carousels & delivery posts",
      "Monthly reach & engagement summary",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    tagline: "Test-Drive Growth Engine",
    badge: "Most Popular",
    theme: "featured" as const,
    price: 45000,
    features: [
      "8 cinema-grade vertical auto reels & 15 posts per month",
      "Active Meta, Google & TikTok lead campaigns",
      "Instant WhatsApp test-drive booking funnel",
      "Live Client & Sales Lead Funnel Dashboard",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    tagline: "Full Launch Partner",
    theme: "dark" as const,
    price: 65000,
    features: [
      "Dedicated producer + monthly 4K rolling/drone shoot",
      "Dealership branding & launch key visuals",
      "Auto reviewer & creator seeding coordination",
      "Priority SLA, full CRM attribution & scaling",
    ],
  },
];

const AUTO_ONE_TIME_PACKAGES = [
  {
    id: "one-time-01",
    code: "Package 01",
    name: "One-Time Day Package 01",
    tagline: "01 Car Showcase Video · 2 Short Reels",
    theme: "light" as const,
    originalPrice: 8500,
    discountPrice: 7000,
    budgetOption: "LKR 7,000 — One-Time Day Package 01",
    ctaLabel: "Book Day Package 01",
    features: [
      "Character-presenting branding or car showcase — 01 video",
      "2 edited short reels (9:16 vertical, social-ready)",
      "Guaranteed delivery within 24 hours",
      "One-time day shoot — no monthly commitment",
    ],
  },
  {
    id: "one-time-02",
    code: "Package 02",
    name: "One-Time Day Package 02",
    tagline: "02 Car Showcase Videos · 3 Short Reels",
    badge: "Best Value",
    theme: "dark" as const,
    originalPrice: 10000,
    discountPrice: 8500,
    budgetOption: "LKR 8,500 — One-Time Day Package 02",
    ctaLabel: "Book Day Package 02",
    features: [
      "Character-presenting branding or car showcase — 02 videos",
      "3 edited short reels (9:16 vertical, social-ready)",
      "Guaranteed delivery within 24 hours",
      "One-time day shoot — no monthly commitment",
    ],
  },
];

export function AutomotiveIndustryClient() {
  const isClient = useIsClient();
  const [activePillarId, setActivePillarId] = useState<PillarId>("content");
  const [chartView, setChartView] = useState<"growth" | "channels">("growth");
  const [segmentKey, setSegmentKey] = useState<(typeof AUTO_SEGMENTS)[number]["key"]>("dealership");
  const [budgetLkr, setBudgetLkr] = useState<number>(350000);

  // Quote modal
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState("Automotive Growth Campaign");
  const [activeProof, setActiveProof] = useState<VerifiedAutoProof | null>(null);
  const [activeReel, setActiveReel] = useState<AutoVideoReel | null>(null);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [mutedReelIds, setMutedReelIds] = useState<Record<string, boolean>>({});
  const reelVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [qName, setQName] = useState("");
  const [qPhone, setQPhone] = useState("");
  const [qBrand, setQBrand] = useState("");
  const [qBudget, setQBudget] = useState("LKR 45,000 / mo (Gold)");
  const [qNotes, setQNotes] = useState("");
  const [qSubmitted, setQSubmitted] = useState(false);

  const pauseAllInlineReels = () => {
    Object.values(reelVideoRefs.current).forEach((el) => {
      if (el && !el.paused) el.pause();
    });
    setPlayingReelId(null);
  };

  const toggleInlineReel = (id: string) => {
    const target = reelVideoRefs.current[id];
    if (!target) return;
    if (playingReelId === id && !target.paused) {
      target.pause();
      setPlayingReelId(null);
      return;
    }
    Object.entries(reelVideoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) el.pause();
    });
    const playPromise = target.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => { });
    }
    setPlayingReelId(id);
  };

  const toggleMuteReel = (id: string) => {
    setMutedReelIds((prev) => {
      const currentlyMuted = prev[id] ?? true;
      const nextMuted = !currentlyMuted;
      const el = reelVideoRefs.current[id];
      if (el) el.muted = nextMuted;
      return { ...prev, [id]: nextMuted };
    });
  };

  const openReelLightbox = (reel: AutoVideoReel) => {
    pauseAllInlineReels();
    setActiveReel(reel);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setActiveReel(null);
      setActiveProof(null);
      setQuoteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const waDigits = CONTACT_PHONE.replace(/\D/g, "");

  const activePillar = useMemo(
    () => AUTO_PILLARS.find((p) => p.id === activePillarId) ?? AUTO_PILLARS[0],
    [activePillarId]
  );

  const activeSegment = useMemo(
    () => AUTO_SEGMENTS.find((s) => s.key === segmentKey) ?? AUTO_SEGMENTS[0],
    [segmentKey]
  );

  const roiEstimate = useMemo(() => {
    if (budgetLkr === 0) {
      return {
        estReach: 0,
        estLeads: 0,
        estCpl: 0,
        estVisits: 0,
      };
    }
    const estReach = Math.round((budgetLkr / activeSegment.cpm) * 1000);
    const estLeads = Math.max(1, Math.round(budgetLkr / activeSegment.cplBase));
    const estVisits = Math.max(1, Math.round(estLeads * activeSegment.visitRate));
    return {
      estReach,
      estLeads,
      estCpl: activeSegment.cplBase,
      estVisits,
    };
  }, [budgetLkr, activeSegment]);

  const openQuote = (preset: string, budgetOption?: string) => {
    setQuotePreset(preset);
    if (budgetOption) setQBudget(budgetOption);
    setQSubmitted(false);
    setQuoteOpen(true);
  };

  const buildWaUrl = () => {
    const lines = [
      "Hello CreativeX Media Network — Automotive Campaign Inquiry",
      `Topic: ${quotePreset}`,
      `Name: ${qName}`,
      `WhatsApp / Mobile: ${qPhone}`,
      qBrand ? `Dealership / Studio: ${qBrand}` : "",
      `Budget / Plan: ${qBudget}`,
      qNotes ? `Details: ${qNotes}` : "",
    ].filter(Boolean);
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qName.trim() || !qPhone.trim()) return;
    addMediaLead({
      name: qName.trim(),
      company: qBrand.trim() || "Automotive Inquiry",
      workspace: "Apex EV Motors",
      phone: qPhone.trim(),
      email: "",
      industry: "Automotive",
      source: "Website Quote",
      stage: "new",
      dealValueLkr: budgetLkr,
      score: 86,
      assignedTo: "Kavindi P.",
      nextAction: `Follow up on ${quotePreset}`,
      notes: qNotes.trim() || `Segment: ${activeSegment.title}. Budget: ${qBudget}.`,
    });
    setQSubmitted(true);
    window.open(buildWaUrl(), "_blank", "noopener,noreferrer");
  };

  const formatReachShort = (val: number) => {
    if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(2)}M`;
    return `${Math.round(val / 1_000)}K`;
  };

  const pillarIcon = (id: PillarId) => {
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

  return (
    <div className="bg-[#F8F7F4] text-[#121211]">
      {/* ─── 1. CINEMATIC AUTOMOTIVE HERO ─── */}
      <section className="relative overflow-hidden bg-[#0A0A0D] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/media-network/automotive-hero.jpg"
            alt=""
            className="h-full w-full object-cover object-[74%_center] opacity-90 sm:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0D] via-[#0A0A0D]/85 to-[#0A0A0D]/20 sm:via-[#0A0A0D]/74" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0A0D] via-[#0A0A0D]/55 to-transparent" />
          <div className="cx-media-hero-swoosh absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8 lg:pb-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60"
          >
            <Link
              href="/media-network"
              className="inline-flex items-center gap-1.5 !text-white/75 transition-colors hover:!text-[#FF9161]"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Media Network</span>
            </Link>
            <ChevronRight className="size-3.5 opacity-45" aria-hidden="true" />
            <span>Industries</span>
            <ChevronRight className="size-3.5 opacity-45" aria-hidden="true" />
            <span className="text-[#FF9161]">Automotive</span>
          </nav>

          <div className="mt-8 max-w-[660px] sm:mt-11">
            <p className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.2em] text-white/90 uppercase sm:text-xs">
              <span className="h-[2.5px] w-7 bg-[#F2541B]" aria-hidden="true" />
              Automotive Media &amp; Growth Engine
            </p>

            <h1 className="mt-5 text-[2.3rem] leading-[1.03] font-extrabold tracking-[-0.035em] text-white sm:text-[3.3rem] lg:text-[3.85rem]">
              Automotive Content,
              <br />
              Brand &amp;{" "}
              <span className="text-[#F2541B]">Digital Growth</span>
            </h1>

            <p className="mt-5 max-w-[530px] text-[15px] leading-relaxed text-white/80 sm:text-[16.5px]">
              Turn showrooms, EV launches, vehicle importers, and detailing
              studios into category leaders with cinema production, high-trust
              branding, viral reels, and full-funnel test-drive advertising.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openQuote("Automotive Full-Funnel Campaign")}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(242,84,27,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#D84310]"
              >
                <span>Book Automotive Campaign</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>

              <a
                href="#auto-reels"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-black/35 px-6 text-sm font-semibold !text-white backdrop-blur-sm transition-all hover:border-[#F2541B] hover:bg-white/10"
              >
                <Play className="size-4 fill-current text-[#FF9161]" aria-hidden="true" />
                <span>Watch Agency Cuts</span>
              </a>

              <a
                href="#auto-stats"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-black/25 px-6 text-sm font-semibold !text-white/90 backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
              >
                <span>Explore Stats &amp; ROI</span>
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4-Stat Proof Bar */}
          <div className="mt-12 grid grid-cols-2 gap-y-6 border-t border-white/12 pt-8 sm:mt-16 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-white/15">
            {AUTO_HERO_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`flex items-center gap-3 ${idx === 0 ? "sm:pr-6" : "sm:px-6"}`}
              >
                <div>
                  <p className="text-[1.55rem] leading-none font-extrabold tracking-[-0.02em] text-[#FF9161] sm:text-[1.9rem]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 whitespace-pre-line text-[11.5px] leading-tight text-white/75 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 2. INTERACTIVE 4-PILLAR AUTOMOTIVE TABS ─── */}
      <section
        id="auto-pillars"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
              <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
              4-Pillar System
            </p>
            <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.4rem]">
              Built to <span className="text-[#F2541B]">Move Vehicles Faster</span>
            </h2>
          </div>

          <p className="max-w-[420px] text-[14px] text-[#524F49]">
            Switch between disciplines to explore deliverables, turnaround
            times, and benchmark results.
          </p>
        </div>

        {/* Tactile Pill Tabs */}
        <div
          role="tablist"
          aria-label="Automotive marketing disciplines"
          className="cx-media-no-scrollbar mt-7 flex gap-2.5 overflow-x-auto pb-2"
        >
          {AUTO_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillarId;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePillarId(pillar.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition-all sm:text-[13px] ${isActive
                  ? "border-[#121211] bg-[#121211] text-white shadow-[0_10px_22px_-12px_rgba(18,16,14,0.55)]"
                  : "border-[#E8E5DF] bg-white text-[#524F49] hover:border-[#F2541B]/55 hover:text-[#121211]"
                  }`}
              >
                <span className={isActive ? "text-[#FF9161]" : "text-[#F2541B]"}>
                  {pillarIcon(pillar.id)}
                </span>
                <span>{pillar.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Editorial Split Card */}
        <div className="mt-5 overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white shadow-[0_20px_48px_-24px_rgba(18,16,14,0.18)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Visual Side */}
            <div className="relative min-h-[280px] overflow-hidden bg-[#121110] lg:col-span-6 lg:min-h-[420px]">
              <img
                src={activePillar.image}
                alt={activePillar.title}
                className="h-full w-full object-cover object-center transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                <div className="rounded-2xl border border-white/20 bg-black/60 px-4 py-3 text-white backdrop-blur-md">
                  <p className="text-2xl leading-none font-extrabold text-[#FF9161]">
                    {activePillar.kpiValue}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-white/80">
                    {activePillar.kpiLabel}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                  <Clock className="size-3.5 text-[#FF9161]" aria-hidden="true" />
                  {activePillar.turnaround}
                </span>
              </div>
            </div>

            {/* Content Side */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#F2541B] uppercase">
                {activePillar.eyebrow}
              </p>
              <h3 className="mt-2.5 text-2xl leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.9rem]">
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
                      strokeWidth={2.7}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {activePillar.formats.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-[#E8E5DF] bg-[#FAF9F7] px-3 py-1 text-[11px] font-semibold text-[#524F49]"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuote(`Automotive — ${activePillar.tabLabel}`)}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
                >
                  <span>{activePillar.ctaLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
                {activePillar.id === "content" && (
                  <a
                    href="#auto-reels"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E8E5DF] bg-[#FAF9F7] px-5 text-xs font-bold !text-[#121211] transition-colors hover:border-[#F2541B]"
                  >
                    <Play className="size-3.5 fill-current text-[#F2541B]" aria-hidden="true" />
                    <span>Watch Real Cuts</span>
                  </a>
                )}
                {activePillar.showDashboardLink && (
                  <Link
                    href="/media-network/dashboard"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E8E5DF] bg-[#FAF9F7] px-5 text-xs font-bold !text-[#121211] transition-colors hover:border-[#F2541B]"
                  >
                    <BarChart3 className="size-3.5 text-[#F2541B]" />
                    <span>Open Lead Funnel</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2.25 AUTOMOTIVE FILMS & AGENCY CUTS ─── */}
      <section
        id="auto-reels"
        className="scroll-mt-24 border-y border-white/10 bg-[#0A0A0D] py-16 text-white sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#FF9161] uppercase">
                <Film className="size-3.5" aria-hidden="true" />
                Agency Cuts · Real Production Reels
              </p>
              <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.35rem]">
                Automotive Films &amp;{" "}
                <span className="text-[#F2541B]">Showroom Reels</span>
              </h2>
              <p className="mt-2.5 max-w-[580px] text-[14.5px] leading-relaxed text-white/70">
                Real 9:16 vertical cuts produced by CreativeX Media Network for
                luxury dealerships and showrooms — tap any reel to preview inline
                or expand for full cinema playback with sound.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openQuote("Automotive Video Production Shoot")}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold text-white shadow-[0_12px_28px_-12px_rgba(242,84,27,0.85)] transition-colors hover:bg-[#D84310]"
            >
              <span>Book a Video Shoot</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUTO_VIDEO_REELS.map((reel) => {
              const isPlaying = playingReelId === reel.id;
              const isMuted = mutedReelIds[reel.id] ?? true;

              return (
                <article
                  key={reel.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#121110] transition-all hover:-translate-y-1 hover:border-[#F2541B]/60 hover:shadow-[0_24px_48px_-22px_rgba(242,84,27,0.3)]"
                >
                  {/* 9:16 Portrait Video Stage */}
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
                    <video
                      ref={(el) => {
                        reelVideoRefs.current[reel.id] = el;
                      }}
                      src={reel.src}
                      poster={reel.poster}
                      preload="metadata"
                      playsInline
                      loop
                      muted={isMuted}
                      onPlay={() => setPlayingReelId(reel.id)}
                      onPause={() =>
                        setPlayingReelId((prev) => (prev === reel.id ? null : prev))
                      }
                      onClick={() => toggleInlineReel(reel.id)}
                      className="h-full w-full cursor-pointer object-cover"
                    />

                    {/* Top Metadata Pills */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white backdrop-blur-sm">
                        {reel.badge}
                      </span>
                      <span className="rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold text-white/90 backdrop-blur-sm">
                        {reel.duration} · 9:16
                      </span>
                    </div>

                    {/* Center Play Trigger (hidden while playing) */}
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => toggleInlineReel(reel.id)}
                        aria-label={`Play ${reel.title} reel`}
                        className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#F2541B]/90 text-white shadow-[0_12px_32px_rgba(242,84,27,0.65)] backdrop-blur-sm transition-transform group-hover:scale-105 hover:bg-[#F2541B]"
                      >
                        <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
                      </button>
                    )}

                    {/* Custom Bottom Playback Controls */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleInlineReel(reel.id)}
                          aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-[#F2541B] hover:bg-[#F2541B]"
                        >
                          {isPlaying ? (
                            <Pause className="size-3.5 fill-current" aria-hidden="true" />
                          ) : (
                            <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMuteReel(reel.id)}
                          aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-[#F2541B]"
                        >
                          {isMuted ? (
                            <VolumeX className="size-3.5 text-white/80" aria-hidden="true" />
                          ) : (
                            <Volume2 className="size-3.5 text-[#FF9161]" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => openReelLightbox(reel)}
                        aria-label={`Expand ${reel.title} reel with sound`}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2.5 text-[10.5px] font-bold text-white backdrop-blur-sm transition-colors hover:border-[#F2541B] hover:bg-[#F2541B]"
                      >
                        <Maximize2 className="size-3" aria-hidden="true" />
                        <span>Expand</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[16px] font-extrabold text-white">
                        {reel.title}
                      </h3>
                      <span className="font-mono text-[10px] font-semibold text-[#FF9161]">
                        {reel.format.replace(" Vertical Reel", "")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-white/65">
                      {reel.subtitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {reel.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openReelLightbox(reel)}
                      className="mt-4 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-[11px] font-bold text-white transition-colors hover:border-[#F2541B] hover:bg-[#F2541B]"
                    >
                      <Volume2 className="size-3.5" aria-hidden="true" />
                      <span>Watch with Sound</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 2.5 VERIFIED AUTOMOTIVE GROWTH PROOF ─── */}
      <section
        id="verified-proof"
        className="scroll-mt-24 border-y border-[#E8E5DF] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
                  <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
                  Verified Target Audience Results
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.1em] text-emerald-700 uppercase">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  Meta Business Suite Verified
                </span>
              </div>

              <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
                Verified Automotive Growth in{" "}
                <span className="text-[#F2541B]">Target Audiences</span>
              </h2>
              <p className="mt-2.5 max-w-[600px] text-[14.5px] leading-relaxed text-[#524F49]">
                Unedited screenshots captured directly from an active Sri Lankan
                automotive client&apos;s Meta Business Suite &amp; Instagram
                Insights (identity anonymized for client confidentiality).
              </p>
            </div>

            <button
              type="button"
              onClick={() => openQuote("Automotive — Replicate Verified Results")}
              className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#121211] px-6 text-xs font-bold text-white transition-colors hover:bg-[#F2541B]"
            >
              <span>Replicate These Results</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* 4 Verified KPI Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {VERIFIED_AUTO_PROOF_KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-4 sm:p-5"
              >
                <p className="text-[1.6rem] leading-none font-extrabold tracking-[-0.025em] text-[#F2541B] sm:text-[1.85rem]">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[13px] font-bold text-[#121211]">
                  {kpi.label}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#7B766E]">{kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Featured Real Campaign Creative Banner */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#2A2826] bg-[#121110] text-white shadow-[0_24px_52px_-24px_rgba(18,16,14,0.48)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setActiveProof(FEATURED_CAMPAIGN_CREATIVE)}
                aria-label="Inspect full BMW 7-Series Colombo campaign creative"
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-black lg:col-span-5 lg:aspect-auto lg:min-h-[310px]"
              >
                <img
                  src={FEATURED_CAMPAIGN_CREATIVE.image}
                  alt={FEATURED_CAMPAIGN_CREATIVE.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1 text-[10.5px] font-bold text-white backdrop-blur-sm">
                  <ZoomIn className="size-3.5 text-[#FF9161]" aria-hidden="true" />
                  <span>Colombo Location Shoot · Actual Ad Creative</span>
                </span>
              </button>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                <p className="font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#FF9161] uppercase">
                  Real Campaign Creative · Colombo
                </p>
                <h3 className="mt-2 text-2xl leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-[1.75rem]">
                  {FEATURED_CAMPAIGN_CREATIVE.title}
                </h3>
                <p className="mt-2.5 max-w-[540px] text-[13.5px] leading-relaxed text-white/75">
                  {FEATURED_CAMPAIGN_CREATIVE.summary}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ["8.2K", "Targeted Reach"],
                    ["39", "WhatsApp Chats"],
                    ["$0.43", "Avg. Cost / Chat"],
                    ["$16.81", "Total Spend"],
                  ].map(([val, lbl]) => (
                    <div
                      key={lbl}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                    >
                      <p className="font-mono text-lg font-extrabold text-[#FF9161]">
                        {val}
                      </p>
                      <p className="text-[10.5px] text-white/65">{lbl}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {["Location Shoot", "Color Graded", "Meta Lead Ad", "WhatsApp Funnel"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold text-white/85"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Mobile-Framed Screenshot Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_AUTO_PROOFS.map((proof) => (
              <article
                key={proof.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8E5DF] bg-[#FAF9F7] p-5 transition-all hover:-translate-y-1 hover:border-[#F2541B]/55 hover:bg-white hover:shadow-[0_20px_42px_-22px_rgba(18,16,14,0.2)]"
              >
                {/* Phone Bezel Frame */}
                <button
                  type="button"
                  onClick={() => setActiveProof(proof)}
                  aria-label={`Inspect full screenshot: ${proof.title}`}
                  className="relative mx-auto flex h-[340px] w-full max-w-[260px] cursor-pointer items-center justify-center overflow-hidden rounded-[24px] border-[6px] border-[#1A1918] bg-white shadow-[0_16px_34px_-18px_rgba(18,16,14,0.45)]"
                >
                  <img
                    src={proof.image}
                    alt={proof.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/65 via-transparent to-transparent pb-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm">
                      <ZoomIn className="size-3.5 text-[#FF9161]" aria-hidden="true" />
                      <span>Inspect Full Proof</span>
                    </span>
                  </div>
                </button>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FFF3ED] px-2.5 py-1 text-[10.5px] font-bold text-[#F2541B]">
                      {proof.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProof(proof)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#524F49] hover:text-[#F2541B]"
                    >
                      <ZoomIn className="size-3.5" aria-hidden="true" />
                      <span>Zoom</span>
                    </button>
                  </div>

                  <h3 className="mt-3 text-[16.5px] leading-snug font-extrabold text-[#121211]">
                    {proof.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#524F49]">
                    {proof.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#ECEAE4] pt-3.5 text-[12px] text-[#121211]">
                    {proof.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-[#F2541B]"
                          strokeWidth={2.7}
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. INTERACTIVE PERFORMANCE STATS & ROI ESTIMATOR ─── */}
      <section
        id="auto-stats"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
      >
        <div className="overflow-hidden rounded-3xl border border-[#2A2826] bg-[#121110] p-6 text-white shadow-[0_28px_60px_-24px_rgba(18,16,14,0.5)] sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="flex items-center gap-2 font-mono text-[10.5px] font-bold tracking-[0.18em] text-[#FF9161] uppercase">
                <Gauge className="size-3.5" aria-hidden="true" />
                Performance Benchmarks &amp; Estimator
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                Data-Backed Growth You Can Forecast
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setChartView("growth")}
                className={`cursor-pointer rounded-full px-4 py-1.5 transition-colors ${chartView === "growth"
                  ? "bg-[#F2541B] text-white"
                  : "text-white/65 hover:text-white"
                  }`}
              >
                6-Month Growth
              </button>
              <button
                type="button"
                onClick={() => setChartView("channels")}
                className={`cursor-pointer rounded-full px-4 py-1.5 transition-colors ${chartView === "channels"
                  ? "bg-[#F2541B] text-white"
                  : "text-white/65 hover:text-white"
                  }`}
              >
                By Channel
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Live Recharts Visualization */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-white">
                    {chartView === "growth"
                      ? "Qualified Leads vs Showroom Visits"
                      : "Leads & ROAS by Acquisition Channel"}
                  </h3>
                  <p className="text-xs text-white/55">
                    {chartView === "growth"
                      ? "Representative Sri Lankan dealership scaling curve (illustrative)"
                      : "Benchmark performance across Meta, Google, YouTube & Creators"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10.5px] font-bold text-emerald-300">
                  <TrendingUp className="size-3" />
                  +458% in 6 mo
                </span>
              </div>

              <div className="mt-5 h-[270px] w-full">
                {isClient ? (
                  chartView === "growth" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={LEAD_GROWTH_SERIES} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="autoLeadsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#F2541B" stopOpacity={0.5} />
                            <stop offset="95%" stopColor="#F2541B" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="autoVisitsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22C55E" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis
                          dataKey="month"
                          tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={38}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1A1A20",
                            border: "1px solid rgba(255,255,255,0.15)",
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
                          strokeWidth={2.75}
                          fill="url(#autoLeadsGrad)"
                        />
                        <Area
                          type="monotone"
                          dataKey="visits"
                          name="Showroom Visits"
                          stroke="#22C55E"
                          strokeWidth={2.5}
                          fill="url(#autoVisitsGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CHANNEL_STATS_SERIES} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis
                          dataKey="channel"
                          tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={38}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1A1A20",
                            border: "1px solid rgba(255,255,255,0.15)",
                            borderRadius: "12px",
                            fontSize: "12px",
                            color: "#fff",
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: "11px" }} />
                        <Bar dataKey="leads" name="Leads / Month" fill="#F2541B" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )
                ) : (
                  <div className="flex h-full items-center justify-center rounded-xl bg-white/[0.03] text-xs text-white/40">
                    Loading automotive benchmarks...
                  </div>
                )}
              </div>
            </div>

            {/* Right: Interactive ROI Estimator */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:col-span-5">
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Dealership &amp; Studio ROI Estimator
                </h3>
                <p className="mt-1 text-xs text-white/55">
                  Adjust your segment and monthly ad budget to preview expected
                  funnel volume.
                </p>

                <label className="mt-4 block text-[11px] font-bold text-white/70 uppercase">
                  Business Segment
                </label>
                <select
                  value={segmentKey}
                  onChange={(e) =>
                    setSegmentKey(e.target.value as (typeof AUTO_SEGMENTS)[number]["key"])
                  }
                  className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-[#1B1A1E] px-3 text-xs font-semibold text-white focus:border-[#F2541B] focus:outline-none"
                >
                  {AUTO_SEGMENTS.map((seg) => (
                    <option key={seg.key} value={seg.key}>
                      {seg.title}
                    </option>
                  ))}
                </select>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white/70 uppercase text-[11px]">
                      Monthly Ad Spend
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#FF9161]">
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
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-white/40">
                    <span>LKR 0</span>
                    <span>LKR 1.5M</span>
                  </div>
                </div>

                {/* Live Output Tiles */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-[#121110] p-3">
                    <p className="text-[10.5px] text-white/55">Est. Monthly Reach</p>
                    <p className="mt-1 font-mono text-lg font-extrabold text-white">
                      {roiEstimate.estReach === 0 ? "0" : `${formatReachShort(roiEstimate.estReach)}+`}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#121110] p-3">
                    <p className="text-[10.5px] text-white/55">Qualified Leads</p>
                    <p className="mt-1 font-mono text-lg font-extrabold text-[#FF9161]">
                      {roiEstimate.estLeads}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#121110] p-3">
                    <p className="text-[10.5px] text-white/55">Est. Cost / Lead</p>
                    <p className="mt-1 font-mono text-lg font-extrabold text-white">
                      {formatLkr(roiEstimate.estCpl)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#121110] p-3">
                    <p className="text-[10.5px] text-white/55">Visits / Bookings</p>
                    <p className="mt-1 font-mono text-lg font-extrabold text-emerald-400">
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

      {/* ─── 4. BUILT FOR EVERY AUTOMOTIVE SEGMENT ─── */}
      <section className="border-y border-[#E8E5DF] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[580px]">
            <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
              <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
              Specialised Playbooks
            </p>
            <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
              Tailored for Every{" "}
              <span className="text-[#F2541B]">Automotive Business</span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUTO_SEGMENTS.map((seg) => (
              <article
                key={seg.key}
                className="flex flex-col rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-5 transition-all hover:-translate-y-0.5 hover:border-[#F2541B]/50 hover:bg-white hover:shadow-[0_14px_30px_-18px_rgba(18,16,14,0.16)]"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#FFF3ED] text-[#F2541B]">
                  <Car className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[16.5px] leading-snug font-extrabold text-[#121211]">
                  {seg.title}
                </h3>
                <div className="mt-3 space-y-2 text-[12.5px] text-[#524F49]">
                  <p>
                    <strong className="text-[#121211]">Hook:</strong> {seg.topHook}
                  </p>
                  <p>
                    <strong className="text-[#121211]">Channel:</strong>{" "}
                    {seg.topChannel}
                  </p>
                </div>
                <p className="mt-auto border-t border-[#ECEAE4] pt-4 text-xs font-extrabold text-[#F2541B]">
                  {seg.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. AUTOMOTIVE MEDIA PACKAGES ─── */}
      <section
        id="auto-packages"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[#F2541B] uppercase">
            <span className="h-[2px] w-6 bg-[#F2541B]" aria-hidden="true" />
            Automotive Packages
          </p>
          <h2 className="mt-2.5 text-[1.95rem] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
            Plans Ready for Your Showroom
          </h2>
          <p className="mx-auto mt-2 max-w-[500px] text-[14px] text-[#524F49]">
            Monthly retainer plans covering production, branding, social
            management, and paid lead generation. Ad spend is billed directly to
            your account.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {AUTO_PACKAGES.map((pkg) => {
            const cardClasses =
              pkg.theme === "featured"
                ? "cx-media-gold-card border-[#D96926]/50 text-white shadow-[0_24px_48px_-20px_rgba(140,46,5,0.55)]"
                : pkg.theme === "dark"
                  ? "cx-media-platinum-card border-[#2E2A27] text-white shadow-[0_24px_48px_-22px_rgba(18,16,14,0.6)]"
                  : "border-[#E8E5DF] bg-white text-[#121211] shadow-[0_14px_34px_-20px_rgba(18,16,14,0.14)]";

            const btnClasses =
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
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#F2541B] px-4 py-1 text-[11px] font-extrabold whitespace-nowrap text-white shadow-[0_6px_16px_rgba(242,84,27,0.5)]">
                    {pkg.badge}
                  </span>
                )}
                <div className="flex items-start gap-3">
                  <Crown
                    className={`mt-0.5 size-7 shrink-0 ${pkg.theme === "light" ? "text-[#A8A29E]" : "text-[#FFA14A]"
                      }`}
                  />
                  <div>
                    <h3 className="text-[1.35rem] leading-tight font-extrabold">
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-xs ${pkg.theme === "light" ? "text-[#7B766E]" : "text-white/75"
                        }`}
                    >
                      {pkg.tagline}
                    </p>
                  </div>
                </div>
                <p
                  className={`mt-5 border-y py-4 ${pkg.theme === "light" ? "border-[#ECEAE4]" : "border-white/15"
                    }`}
                >
                  <span
                    className={`text-xs ${pkg.theme === "light" ? "text-[#7B766E]" : "text-white/75"
                      }`}
                  >
                    From{" "}
                  </span>
                  <span className="text-[1.35rem] font-extrabold">
                    {formatLkr(pkg.price)}
                  </span>
                  <span
                    className={`text-xs ${pkg.theme === "light" ? "text-[#7B766E]" : "text-white/70"
                      }`}
                  >
                    {" "}
                    / Month
                  </span>
                </p>
                <ul className="mt-5 space-y-2.5 text-[13px]">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${pkg.theme === "light" ? "text-[#F2541B]" : "text-[#FF8D47]"
                          }`}
                        strokeWidth={2.7}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() =>
                      openQuote(
                        `Automotive ${pkg.name} Plan`,
                        `${formatLkr(pkg.price)} / mo (${pkg.name})`
                      )
                    }
                    className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-[13px] font-bold transition-colors ${btnClasses}`}
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="size-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* One-Time Day Packages Subsection */}
        <div className="mt-14 border-t border-[#E8E5DF] pt-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[#F2541B] uppercase">
                <span className="h-[2px] w-6 bg-[#F2541B]" aria-hidden="true" />
                One-Time Day Packages
              </p>
              <h3 className="mt-2 text-[1.6rem] font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.95rem]">
                Fast One-Day Shoot Packages
              </h3>
              <p className="mt-1.5 max-w-[540px] text-[13.5px] text-[#524F49]">
                Ideal for single vehicle arrivals, quick showroom showcases, or
                brand promos without a monthly retainer.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-extrabold text-emerald-700 lg:self-auto">
              <Clock className="size-4" aria-hidden="true" />
              <span>Guaranteed Delivery Within 24 Hours</span>
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {AUTO_ONE_TIME_PACKAGES.map((pkg) => {
              const isDark = pkg.theme === "dark";
              const savings = pkg.originalPrice - pkg.discountPrice;
              const cardClasses = isDark
                ? "cx-media-platinum-card border-[#2E2A27] text-white shadow-[0_24px_48px_-22px_rgba(18,16,14,0.6)]"
                : "border-[#E8E5DF] bg-white text-[#121211] shadow-[0_14px_34px_-20px_rgba(18,16,14,0.14)]";
              const btnClasses = isDark
                ? "bg-[#F2541B] text-white hover:bg-[#D84310]"
                : "border border-[#F2541B] bg-white text-[#D84310] hover:bg-[#F2541B] hover:text-white";

              return (
                <article
                  key={pkg.id}
                  className={`relative flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-1 sm:p-7 ${cardClasses}`}
                >
                  {pkg.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#F2541B] px-4 py-1 text-[11px] font-extrabold whitespace-nowrap text-white shadow-[0_6px_16px_rgba(242,84,27,0.5)]">
                      {pkg.badge}
                    </span>
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${
                          isDark
                            ? "bg-white/10 text-[#FF9161]"
                            : "bg-[#FFF3ED] text-[#F2541B]"
                        }`}
                      >
                        {pkg.code}
                      </span>
                      <h4 className="mt-2 text-[1.25rem] leading-tight font-extrabold sm:text-[1.35rem]">
                        {pkg.name}
                      </h4>
                      <p
                        className={`mt-1 text-xs ${
                          isDark ? "text-white/75" : "text-[#7B766E]"
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-y py-4 ${
                      isDark ? "border-white/15" : "border-[#ECEAE4]"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span
                        className={`text-sm font-semibold line-through ${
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
                          isDark ? "text-white/70" : "text-[#7B766E]"
                        }`}
                      >
                        / One-Time
                      </span>
                    </div>

                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10.5px] font-extrabold ${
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
                          strokeWidth={2.7}
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mt-5 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
                      isDark
                        ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    <Clock className="size-4 shrink-0" aria-hidden="true" />
                    <span>Guaranteed delivery within 24 hours</span>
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
      </section>

      {/* ─── 6. BOTTOM CTA BANNER ─── */}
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
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
            <h2 className="text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-white sm:text-[2.1rem]">
              Ready to Accelerate Your
              <br />
              <span className="text-[#F2541B]">Automotive Brand?</span>
            </h2>

            <div className="flex items-center gap-4 border-y border-white/15 py-4 sm:gap-7 lg:border-x lg:border-y-0 lg:px-10 lg:py-2">
              <div className="flex flex-col items-center gap-1">
                <Clapperboard className="size-6 text-[#F2541B]" />
                <span className="text-xs font-bold">Shoot</span>
              </div>
              <ChevronRight className="size-4 text-white/45" />
              <div className="flex flex-col items-center gap-1">
                <Megaphone className="size-6 text-[#F2541B]" />
                <span className="text-xs font-bold">Market</span>
              </div>
              <ChevronRight className="size-4 text-white/45" />
              <div className="flex flex-col items-center gap-1">
                <TrendingUp className="size-6 text-[#F2541B]" />
                <span className="text-xs font-bold">Sell</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuote("Automotive Strategy Consultation")}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white hover:bg-[#D84310]"
              >
                <span>Book Strategy Call</span>
                <ArrowUpRight className="size-4" />
              </button>
              <Link
                href="/media-network/dashboard"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 text-sm font-semibold !text-white hover:border-white"
              >
                <span>Sales Funnel</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CINEMA VIDEO LIGHTBOX MODAL ─── */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Automotive agency cut: ${activeReel.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-[780px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121110] p-4 text-white shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-3">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#FF9161] uppercase">
                  Agency Cut · {activeReel.format} · {activeReel.duration}
                </p>
                <h3 className="mt-0.5 text-lg font-extrabold text-white sm:text-xl">
                  {activeReel.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close video lightbox"
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Clean Video Frame (no overlay over native controls) */}
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video
                key={activeReel.id}
                src={activeReel.src}
                poster={activeReel.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[64vh] w-full rounded-2xl bg-black object-contain"
              />
            </div>

            {/* Switcher Pills + CTA */}
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="cx-media-no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                {AUTO_VIDEO_REELS.map((reel) => {
                  const selected = reel.id === activeReel.id;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReel(reel)}
                      className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition-colors ${selected
                        ? "border-[#F2541B] bg-[#F2541B] text-white"
                        : "border-white/15 bg-white/[0.04] text-white/75 hover:border-white/40 hover:text-white"
                        }`}
                    >
                      {reel.title}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = activeReel.title;
                  setActiveReel(null);
                  openQuote(`Automotive Shoot Like: ${title}`);
                }}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Book Similar Shoot</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── VERIFIED PROOF LIGHTBOX MODAL ─── */}
      {activeProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Verified Meta proof: ${activeProof.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
          onClick={() => setActiveProof(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-[780px] overflow-y-auto rounded-3xl border border-white/15 bg-[#121110] p-5 text-white shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProof(null)}
              aria-label="Close proof lightbox"
              className="absolute top-4 right-4 z-10 inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="size-4" />
            </button>

            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="flex items-center justify-center rounded-2xl bg-black/45 p-3 md:col-span-6">
                <img
                  src={activeProof.image}
                  alt={activeProof.alt}
                  className="max-h-[70vh] w-auto rounded-xl object-contain"
                />
              </div>

              <div className="md:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-emerald-300 uppercase">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  {activeProof.tag} · Verified
                </span>

                <h3 className="mt-3 text-xl leading-tight font-extrabold text-white sm:text-2xl">
                  {activeProof.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/75">
                  {activeProof.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-y border-white/10 py-4 text-[13px] text-white/90">
                  {activeProof.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-[#FF9161]"
                        strokeWidth={2.7}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-[11px] text-white/50">
                  Client identity anonymized for confidentiality. Figures shown
                  directly match the unedited Meta Business Suite / Instagram
                  Insights capture.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const title = activeProof.title;
                    setActiveProof(null);
                    openQuote(`Replicate Automotive Result: ${title}`);
                  }}
                  className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold text-white hover:bg-[#D84310]"
                >
                  <span>Replicate These Results</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── AUTOMOTIVE QUOTE MODAL ─── */}
      {quoteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request automotive campaign quote"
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
                  Automotive Brief Logged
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
                  Book Your Automotive Campaign
                </h3>
                <p className="mt-1 text-xs text-[#7B766E]">
                  Our Colombo automotive media team replies within 1 business day.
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
                        placeholder="e.g. Kasun Perera"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">
                        WhatsApp / Mobile <span className="text-[#F2541B]">*</span>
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
                        Dealership / Studio Name
                      </label>
                      <input
                        value={qBrand}
                        onChange={(e) => setQBrand(e.target.value)}
                        placeholder="e.g. Apex EV Gallery"
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold">Plan / Budget</label>
                      <select
                        value={qBudget}
                        onChange={(e) => setQBudget(e.target.value)}
                        className="mt-1 h-11 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] px-3 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                      >
                        <option>LKR 30,000 / mo (Silver)</option>
                        <option>LKR 45,000 / mo (Gold)</option>
                        <option>LKR 65,000 / mo (Platinum)</option>
                        <option>LKR 7,000 — One-Time Day Package 01</option>
                        <option>LKR 8,500 — One-Time Day Package 02</option>
                        <option>One-time Launch Shoot</option>
                        <option>Custom Enterprise Retainer</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold">
                      Vehicles, Launch Date &amp; Goals
                    </label>
                    <textarea
                      rows={3}
                      value={qNotes}
                      onChange={(e) => setQNotes(e.target.value)}
                      placeholder="Model launches, showroom location, monthly booking target..."
                      className="mt-1 w-full rounded-xl border border-[#D5D0C7] bg-[#FAF9F7] p-3.5 text-sm focus:border-[#F2541B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-sm font-bold text-white hover:bg-[#D84310]"
                  >
                    <WhatsAppIcon className="size-4" />
                    <span>Send Automotive Brief via WhatsApp</span>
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
