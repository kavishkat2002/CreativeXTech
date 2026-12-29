"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  Clock,
  Crown,
  KeyRound,
  Maximize2,
  Megaphone,
  Palette,
  Pause,
  Play,
  Share2,
  Shield,
  Sparkles,
  Store,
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
import { AUTOMOTIVE_FAQS } from "@/lib/media-industry-seo";
import {
  INDUSTRY_MONTHLY_PACKAGES,
  INDUSTRY_PHOTOGRAPHY_PACKAGES,
} from "@/lib/media-industry-pages";
import { addMediaLead, useIsClient } from "@/lib/media-dashboard-store";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

type PillarId = "content" | "brand" | "social" | "digital";
type SectionNavId = "auto-reels" | "auto-pillars" | "verified-proof" | "auto-stats" | "auto-packages";
type PackageFilter = "onetime" | "monthly" | "photography";

interface AutoPillar {
  id: PillarId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  image: string;
  video?: string;
  videoPoster?: string;
  videoDuration?: string;
  description: string;
  turnaround: string;
  kpiValue: string;
  kpiLabel: string;
  deliverables: string[];
  formats: string[];
  ctaLabel: string;
  showDashboardLink?: boolean;
}

interface AutoVideoReel {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
  duration: string;
  format: string;
}

interface VerifiedAutoProof {
  id: string;
  tag: string;
  title: string;
  image: string;
  summary: string;
  highlights: string[];
  alt: string;
}

const SECTION_NAV: Array<{ id: SectionNavId; label: string }> = [
  { id: "auto-reels", label: "Reels" },
  { id: "auto-pillars", label: "Services" },
  { id: "verified-proof", label: "Proof" },
  { id: "auto-stats", label: "Estimator" },
  { id: "auto-packages", label: "Packages" },
];

const AUTO_HERO_STATS = [
  { value: "4.1×", label: "Avg. test-drive lead lift" },
  { value: "4.6×", label: "Benchmark paid ROAS" },
  { value: "680K+", label: "Avg. launch reel reach" },
  { value: "LKR 340", label: "Avg. qualified lead CPL" },
];

const AUTO_VIDEO_REELS: AutoVideoReel[] = [
  {
    id: "bmw-740le",
    title: "BMW 740Le",
    subtitle: "Independence Square, Colombo location cut for Reels & Meta lead ads.",
    src: "/media-network/auto-reel-bmw-740le.mp4",
    poster: "/media-network/auto-reel-bmw-740le-poster.jpg",
    duration: "00:32",
    format: "9:16 Vertical Reel",
  },
  {
    id: "bmw-760e",
    title: "BMW 760e",
    subtitle: "Moody showroom reveal highlighting matte finish and LED accents.",
    src: "/media-network/auto-reel-bmw-760e.mp4",
    poster: "/media-network/auto-reel-bmw-760e-poster.jpg",
    duration: "00:19",
    format: "9:16 Vertical Reel",
  },
  {
    id: "benz",
    title: "Mercedes-Benz",
    subtitle: "Outdoor dealership feature built for SUV buyer discovery.",
    src: "/media-network/auto-reel-benz.mp4",
    poster: "/media-network/auto-reel-benz-poster.jpg",
    duration: "00:28",
    format: "9:16 Vertical Reel",
  },
  {
    id: "bentley",
    title: "Bentley",
    subtitle: "Crisp showroom macro and wheel-detail cut for luxury positioning.",
    src: "/media-network/auto-reel-bentley.mp4",
    poster: "/media-network/auto-reel-bentley-poster.jpg",
    duration: "00:21",
    format: "9:16 Vertical Reel",
  },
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
    kpiLabel: "Avg. launch video views",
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
    eyebrow: "02 · Real-Life Automotive Branding",
    title: "Premium Branding Buyers See, Touch & Remember",
    image: "/media-network/automotive-branding-showcase.jpg",
    description:
      "Real automotive branding goes far beyond a social media logo. We design the physical showroom details, vehicle presentation pieces, and VIP handover rituals that elevate your dealership into a trusted luxury brand.",
    turnaround: "10–14 business days",
    kpiValue: "+64%",
    kpiLabel: "Higher brand recall",
    deliverables: [
      "Matte showroom display plates, dealer plate frames & subtle vehicle badges",
      "VIP handover kit: embossed key box, owner document folder & cabin scent tag",
      "Showroom acrylic spec stands (with QR), delivery reveal wall & lighting bay",
      "Advisor uniforms, Smart NFC XCards & branded WhatsApp quote templates",
    ],
    formats: ["Showroom Plates", "VIP Key Box", "Acrylic Spec Stands", "Advisor NFC Cards"],
    ctaLabel: "Design Your Brand Kit",
  },
  {
    id: "social",
    tabLabel: "Social Media & Creators",
    eyebrow: "03 · Presenter Reels & Creator Voices",
    title: "Real Human Car Showcases That Build Instant Trust",
    image: "/media-network/auto-presenter-showcase-poster.jpg",
    video: "/media-network/auto-presenter-showcase.mp4",
    videoPoster: "/media-network/auto-presenter-showcase-poster.jpg",
    videoDuration: "00:10",
    description:
      "People buy vehicles from people they trust. We film natural, on-camera host walkarounds, showroom explainers, and creator reviews that make your dealership feel approachable and credible across Reels, TikTok, and YouTube.",
    turnaround: "Ongoing monthly cadence",
    kpiValue: "6.4%",
    kpiLabel: "Avg. auto reel engagement",
    deliverables: [
      "Natural on-camera presenter car walkarounds & showroom showcase videos",
      "Monthly IG, Facebook, TikTok & YouTube Shorts content calendar",
      "Customer delivery handover highlights & real buyer stories",
      "Coordinated Sri Lankan automotive creator & POV collaborations",
    ],
    formats: ["Presenter Walkarounds", "IG / TikTok Reels", "Delivery Stories", "Auto Creators"],
    ctaLabel: "Launch Social Growth Plan",
  },
  {
    id: "digital",
    tabLabel: "Digital Marketing & Funnels",
    eyebrow: "04 · Paid Ads & WhatsApp Leads",
    title: "Turn Views Into Real WhatsApp Buyers & Showroom Visits",
    image: "/media-network/industry-automotive.jpg",
    description:
      "We put your car videos and offers directly in front of serious local buyers on Facebook, Instagram, TikTok, and Google — sending ready-to-buy inquiries straight to your WhatsApp while tracking every rupee spent.",
    turnaround: "Campaign live in 4–7 days",
    kpiValue: "38%",
    kpiLabel: "Lead-to-showroom visit rate",
    deliverables: [
      "Click-to-WhatsApp car ads on Facebook, Instagram & TikTok",
      "Google Search & Maps ads when buyers actively search for your models",
      "Smart reminder ads shown again to people who watched your car videos",
      "Simple live dashboard showing ad spend, cost per message & booked visits",
    ],
    formats: ["WhatsApp Lead Ads", "Google Search & Maps", "Video Reminders", "Live Results Dashboard"],
    ctaLabel: "Start Getting Buyer Leads",
    showDashboardLink: true,
  },
];

const AUTO_BRANDING_TOUCHPOINTS = [
  {
    step: "01",
    tag: "First Impression",
    title: "Showroom & Arrival",
    method:
      "Minimalist illuminated signage, dark-matte photo bay, and QR-linked acrylic spec stands beside every vehicle.",
    impact:
      "Buyers trust your pricing and professionalism before a single word is spoken.",
    items: [
      "Architectural fascia & reception logo",
      "Acrylic spec stands with QR",
      "Dedicated reel & delivery lighting bay",
    ],
  },
  {
    step: "02",
    tag: "Street & Camera Presence",
    title: "On the Vehicle",
    method:
      "Matte-black showroom shoot plates, precision dealer plate frames, and subtle ceramic/warranty window emblems.",
    impact:
      "Every reel, showroom photo, and road sighting carries your name cleanly — zero cheap stickers.",
    items: [
      "Matte-black shoot & display plates",
      "Minimal dealer number-plate frames",
      "Subtle detailing & authenticity badges",
    ],
  },
  {
    step: "03",
    tag: "The Shareable Moment",
    title: "VIP Delivery & Handover",
    method:
      "Velvet reveal drape, branded handover wall, embossed key presentation box, owner document folder & cabin scent tag.",
    impact:
      "Turns every customer pickup into a proud Instagram story that brings organic referrals.",
    items: [
      "Embossed key presentation box",
      "Leatherette owner & warranty folder",
      "Branded delivery wall & velvet cover",
    ],
  },
  {
    step: "04",
    tag: "Lasting Authority",
    title: "Team & Follow-Up",
    method:
      "Tailored monochrome showroom polos, Smart NFC XCards for advisors, and clean branded WhatsApp quote PDFs.",
    impact:
      "Every handshake and quote feels like an authorized flagship dealer, protecting your margins.",
    items: [
      "Monochrome advisor uniforms",
      "Smart NFC business cards (XCard)",
      "Branded digital spec & quote PDFs",
    ],
  },
];

const AUTO_FUNNEL_STEPS = [
  {
    step: "01",
    tag: "Facebook · IG · TikTok · Google",
    title: "Local Buyer Sees Your Car",
    shortDesc:
      "Targeted car ads shown to real buyers in Colombo, Kandy, Galle & island-wide — not random likes.",
    metric: "8.2K local buyers",
    detail:
      "We show your vehicle reels and offers directly to people actively looking for cars, rentals, or detailing.",
  },
  {
    step: "02",
    tag: "Zero Long Forms",
    title: "1-Tap WhatsApp Message",
    shortDesc:
      "Buyers tap once on the ad to message your sales team directly on WhatsApp.",
    metric: "$0.43 avg. / chat",
    detail:
      "Pre-filled inquiry messages let serious buyers ask price, availability, or test-drive times in seconds.",
  },
  {
    step: "03",
    tag: "Smart Follow-Up",
    title: "Automatic Reminder Ads",
    shortDesc:
      "People who watched your car video keep seeing your stock until they are ready to buy.",
    metric: "Warm viewers return",
    detail:
      "Most vehicle buyers compare for days — gentle reminder ads keep your showroom top of mind.",
  },
  {
    step: "04",
    tag: "Full Clarity",
    title: "Showroom Visit & Live Tracking",
    shortDesc:
      "Track every rupee spent, total WhatsApp chats, and booked showroom visits in one simple view.",
    metric: "38% visit rate",
    detail:
      "No confusing spreadsheets — see clearly which car ad brought the most real buyers.",
  },
];

const VERIFIED_AUTO_PROOF_KPIS = [
  {
    value: "$0.43",
    label: "Avg. Cost / WhatsApp Chat",
    sub: "39 conversations · $16.81 spend",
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

const FEATURED_CAMPAIGN_CREATIVE: VerifiedAutoProof = {
  id: "featured-bmw-colombo",
  tag: "Colombo Location Shoot · Actual Ad Creative",
  title: "BMW 7-Series — Click-to-WhatsApp Lead Campaign",
  image: "/media-network/case-auto-bmw-colombo.jpg",
  summary:
    "The exact Colombo Independence Square photograph deployed in the live Meta click-to-WhatsApp automotive lead ads verified below.",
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
    title: "39 WhatsApp Chats for $16.81",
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
      "Rapid organic and promoted discovery among Sri Lankan automotive enthusiasts within 28 days.",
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
    title: "300 Monthly Page Visits",
    image: "/media-network/proof-auto-inbox-visits.jpg",
    summary:
      "Consistent buyer intent across Facebook Messenger and Instagram DMs ready for retargeting.",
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
    shortLabel: "Dealerships",
    title: "EV & New Car Dealerships",
    plainSummary:
      "Bring serious car buyers into your showroom for test drives instead of chasing cold inquiries.",
    whatWeShoot:
      "New model reveal films, walkaround reels & real-world driving clips",
    whereBuyersFindYou: "Facebook, Instagram & YouTube test-drive ads",
    topHook: "New arrival reveal films + walkaround reels",
    topChannel: "Meta Lead Ads + YouTube Pre-Roll",
    outcome: "4.1× more booked test drives",
    recommendedPlan: "Gold Plan or One-Time Day Shoot",
    cplBase: 480,
    visitRate: 0.36,
    cpm: 360,
  },
  {
    key: "detailing",
    shortLabel: "Detailing & PPF",
    title: "Detailing, PPF & Ceramic Studios",
    plainSummary:
      "Show off your paint finish and craftsmanship clearly so car owners trust you with their vehicles.",
    whatWeShoot:
      "Close-up glossy finish reels, PPF & ceramic before/after transformations",
    whereBuyersFindYou: "Instagram Reels, TikTok & direct WhatsApp ads",
    topHook: "Before/after gloss reels + close-up detailing cuts",
    topChannel: "IG Reels + WhatsApp Direct Ads",
    outcome: "45+ monthly ceramic & PPF bookings",
    recommendedPlan: "Silver / Gold Monthly Plan",
    cplBase: 310,
    visitRate: 0.44,
    cpm: 290,
  },
  {
    key: "importers",
    shortLabel: "Importers",
    title: "Vehicle Importers & Showrooms",
    plainSummary:
      "Move fresh stock faster by turning every newly landed vehicle into an attention-grabbing showcase.",
    whatWeShoot:
      "Quick stock-arrival car showcase videos & easy-to-read spec posts",
    whereBuyersFindYou: "Facebook, Instagram & Google Search buyer ads",
    topHook: "Stock-arrival showcase videos + spec posts",
    topChannel: "Google Search + Facebook Retargeting",
    outcome: "2.8× faster vehicle stock sales",
    recommendedPlan: "One-Time Day Package (24h) or Gold",
    cplBase: 420,
    visitRate: 0.38,
    cpm: 340,
  },
  {
    key: "rentals",
    shortLabel: "Luxury Rentals",
    title: "Luxury Rentals & Wedding Fleets",
    plainSummary:
      "Keep your fleet booked across weddings, VIP transfers, and tourists with aspirational visuals.",
    whatWeShoot:
      "Wedding, VIP & scenic coastal driving reels featuring your fleet",
    whereBuyersFindYou: "TikTok, Instagram & Google Maps booking search",
    topHook: "Wedding & VIP lifestyle reels + scenic rolling cuts",
    topChannel: "TikTok Creators + Google Maps Search",
    outcome: "+54% direct WhatsApp booking inquiries",
    recommendedPlan: "Silver Plan or One-Time Day Shoot",
    cplBase: 280,
    visitRate: 0.48,
    cpm: 270,
  },
] as const;

const BUDGET_PRESETS = [
  { label: "LKR 100K", value: 100000 },
  { label: "LKR 350K", value: 350000 },
  { label: "LKR 750K", value: 750000 },
  { label: "LKR 1.5M", value: 1500000 },
];

const AUTO_MONTHLY_PACKAGES = INDUSTRY_MONTHLY_PACKAGES.automotive;
const AUTO_PHOTOGRAPHY_PACKAGE = INDUSTRY_PHOTOGRAPHY_PACKAGES.automotive;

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

function GuaranteedDeliverySeal({
  size = "md",
  variant = "light",
}: {
  size?: "sm" | "md";
  variant?: "light" | "dark";
}) {
  const gradId = `cx-seal-gold-${size}-${variant}`;
  const innerGradId = `cx-seal-core-${size}-${variant}`;
  const cls = size === "sm" ? "size-7 shrink-0" : "size-12 shrink-0";

  // 16-point scalloped foil seal path centered at (40, 40)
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
          <stop offset="0%" stopColor={variant === "dark" ? "#262320" : "#23211E"} />
          <stop offset="100%" stopColor="#0E0E0D" />
        </radialGradient>
      </defs>

      {/* Outer scalloped metallic gold seal */}
      <path d={sealPath} fill={`url(#${gradId})`} />
      {/* Precision inner gold rim */}
      <circle cx="40" cy="40" r="27" fill="none" stroke="#FFF6D6" strokeOpacity="0.65" strokeWidth="1" />
      {/* Obsidian medallion core */}
      <circle cx="40" cy="40" r="24.5" fill={`url(#${innerGradId})`} stroke={`url(#${gradId})`} strokeWidth="1.2" />
      {/* Fine dashed certification ring */}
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
      {/* Top verified checkmark */}
      <path
        d="M34.5 23.2 L38.2 26.9 L45.8 19.6"
        fill="none"
        stroke="#F6CE6F"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bold 24H focal mark */}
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
      {/* Guaranteed stamp label */}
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

export function AutomotiveIndustryClient() {
  const isClient = useIsClient();
  const [activeSection, setActiveSection] = useState<SectionNavId>("auto-reels");
  const [activePillarId, setActivePillarId] = useState<PillarId>("content");
  const [chartView, setChartView] = useState<"growth" | "channels">("growth");
  const [segmentKey, setSegmentKey] = useState<(typeof AUTO_SEGMENTS)[number]["key"]>("dealership");
  const [budgetLkr, setBudgetLkr] = useState<number>(350000);
  const [packageFilter, setPackageFilter] = useState<PackageFilter>("onetime");
  const [selectedPhotoScopes, setSelectedPhotoScopes] = useState<string[]>([]);

  const togglePhotoScope = (scope: string) => {
    setSelectedPhotoScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  // Modals & Reels state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePreset, setQuotePreset] = useState("Automotive Growth Campaign");
  const [activeProof, setActiveProof] = useState<VerifiedAutoProof | null>(null);
  const [activeReel, setActiveReel] = useState<AutoVideoReel | null>(null);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [mutedReelIds, setMutedReelIds] = useState<Record<string, boolean>>({});
  const reelVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const pillarVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const [pastHero, setPastHero] = useState(false);
  const [pillarVideoPlaying, setPillarVideoPlaying] = useState(true);

  // Quote Form State
  const [qName, setQName] = useState("");
  const [qPhone, setQPhone] = useState("");
  const [qBrand, setQBrand] = useState("");
  const [qBudget, setQBudget] = useState("LKR 38,999 / mo (Gold)");
  const [qNotes, setQNotes] = useState("");
  const [qSubmitted, setQSubmitted] = useState(false);

  const waDigits = CONTACT_PHONE.replace(/\D/g, "");
  const directWaHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    "Hello CreativeX Media Network — I'd like to discuss an automotive video shoot or campaign."
  )}`;

  const openQuote = (preset: string, budgetOption?: string) => {
    setQuotePreset(preset);
    if (budgetOption) setQBudget(budgetOption);
    setQSubmitted(false);
    setQuoteOpen(true);
  };

  // Listen to global MediaHeader "Get a Free Quote" button
  useEffect(() => {
    const onHeaderQuote = (event: Event) => {
      const detail = (event as CustomEvent<{ preset?: string }>).detail;
      openQuote(detail?.preset || "Automotive Campaign Inquiry");
    };
    window.addEventListener("cx-media-open-quote", onHeaderQuote);
    return () => window.removeEventListener("cx-media-open-quote", onHeaderQuote);
  }, []);

  // Track active section for minimalist sticky bar
  useEffect(() => {
    const ids: SectionNavId[] = [
      "auto-reels",
      "auto-pillars",
      "verified-proof",
      "auto-stats",
      "auto-packages",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionNavId);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Fade out main MediaHeader on desktop once user scrolls past Hero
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

  // Escape closes modals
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
    if (pillarVideoRef.current && !pillarVideoRef.current.paused) {
      pillarVideoRef.current.pause();
      setPillarVideoPlaying(false);
    }
    setActiveReel(reel);
  };

  const togglePillarVideo = () => {
    const el = pillarVideoRef.current;
    if (!el) return;
    if (el.paused) {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => { });
      setPillarVideoPlaying(true);
    } else {
      el.pause();
      setPillarVideoPlaying(false);
    }
  };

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
      return { estReach: 0, estLeads: 0, estCpl: 0, estVisits: 0 };
    }
    const estReach = Math.round((budgetLkr / activeSegment.cpm) * 1000);
    const estLeads = Math.max(1, Math.round(budgetLkr / activeSegment.cplBase));
    const estVisits = Math.max(1, Math.round(estLeads * activeSegment.visitRate));
    return { estReach, estLeads, estCpl: activeSegment.cplBase, estVisits };
  }, [budgetLkr, activeSegment]);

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

  const segmentIcon = (key: (typeof AUTO_SEGMENTS)[number]["key"]) => {
    switch (key) {
      case "dealership":
        return <Car className="size-5" aria-hidden="true" />;
      case "detailing":
        return <Shield className="size-5" aria-hidden="true" />;
      case "importers":
        return <Store className="size-5" aria-hidden="true" />;
      case "rentals":
        return <KeyRound className="size-5" aria-hidden="true" />;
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
            src="/media-network/automotive-hero.jpg"
            alt=""
            className="h-full w-full object-cover object-[74%_center] opacity-85 sm:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0D] via-[#0A0A0D]/82 to-[#0A0A0D]/15 sm:via-[#0A0A0D]/72" />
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
            <span className="text-white/90">Automotive</span>
          </nav>

          <div className="mt-10 max-w-[640px] sm:mt-14">
            <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#FF9161] uppercase">
              CreativeX Automotive Studio
            </p>

            <h1 className="mt-4 text-[2.4rem] leading-[1.03] font-extrabold tracking-[-0.035em] text-white sm:text-[3.5rem] lg:text-[4rem]">
              Automotive Films,
              <br />
              Brand &amp; <span className="text-[#F2541B]">Growth.</span>
            </h1>

            <p className="mt-5 max-w-[490px] text-[15px] leading-relaxed text-white/75 sm:text-[16.5px]">
              Minimalist showroom storytelling and high-intent Meta lead funnels
              for Sri Lankan dealerships, importers, and detailing studios.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openQuote("Automotive Campaign Inquiry")}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-7 text-sm font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Book a Shoot</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>

              <a
                href="#auto-reels"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.06] px-6 text-sm font-semibold !text-white backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/12"
              >
                <Play className="size-3.5 fill-current text-[#FF9161]" aria-hidden="true" />
                <span>Watch Agency Cuts</span>
              </a>

              <a
                href="#auto-packages"
                className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-semibold !text-white/80 transition-colors hover:!text-[#FF9161]"
              >
                <span>View Packages</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/12 pt-8 sm:mt-16 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-white/12">
            {AUTO_HERO_STATS.map((stat, idx) => (
              <div
                key={stat.value}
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

      {/* ─── STICKY IN-PAGE SECTION NAV ─── */}
      <div
        className={`sticky top-0 z-[45] border-b border-[#E8E5DF] bg-[#F8F7F4]/95 backdrop-blur-md transition-shadow duration-300 ${pastHero ? "shadow-[0_6px_24px_-14px_rgba(18,16,14,0.22)]" : ""
          }`}
      >
        <div className="mx-auto flex h-[52px] max-w-[1280px] items-center justify-between gap-2.5 px-3.5 sm:h-14 sm:gap-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Automotive page sections"
            className="cx-media-no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {SECTION_NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors sm:px-3.5 sm:text-xs ${isActive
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
              onClick={() => openQuote("Automotive Quick Booking")}
              className="inline-flex h-8 cursor-pointer items-center rounded-full bg-[#F2541B] px-3 text-[11px] font-bold text-white transition-colors hover:bg-[#D84310]"
            >
              Book
            </button>
          </div>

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
              onClick={() => openQuote("Automotive Quick Booking")}
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-[#F2541B] px-3.5 text-[11.5px] font-bold text-white transition-colors hover:bg-[#D84310]"
            >
              <span>Book Shoot</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── 2. REAL AGENCY CUTS (REELS SHOWCASE) ─── */}
      <section
        id="auto-reels"
        className="scroll-mt-16 bg-[#0A0A0D] py-16 text-white sm:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#FF9161] uppercase">
                Agency Cuts · 9:16 Reels
              </p>
              <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.4rem]">
                Recent Showroom Films
              </h2>
              <p className="mt-2 max-w-[460px] text-[14px] text-white/60">
                Tap any reel to preview inline, or open fullscreen with sound.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openQuote("Automotive Video Production Shoot")}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-full border border-white/25 bg-white/[0.04] px-5 text-xs font-semibold text-white transition-colors hover:border-[#F2541B] hover:bg-[#F2541B] sm:self-auto"
            >
              <span>Book Similar Shoot</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AUTO_VIDEO_REELS.map((reel) => {
              const isPlaying = playingReelId === reel.id;
              const isMuted = mutedReelIds[reel.id] ?? true;

              return (
                <article key={reel.id} className="group flex flex-col">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121110]">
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

                    {/* Subtle Top-Right Duration */}
                    <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 tabular-nums backdrop-blur-sm">
                      {reel.duration}
                    </span>

                    {/* Centered Glass Play Trigger (paused state) */}
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => toggleInlineReel(reel.id)}
                        aria-label={`Play ${reel.title} reel`}
                        className="absolute top-1/2 left-1/2 flex size-13 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-all group-hover:scale-105 group-hover:border-[#F2541B] group-hover:bg-[#F2541B]"
                      >
                        <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
                      </button>
                    )}

                    {/* Minimal Bottom Controls (always reachable when playing, revealed on hover otherwise) */}
                    <div
                      className={`absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 transition-opacity duration-200 ${isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"
                        }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleInlineReel(reel.id)}
                          aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-[#F2541B]"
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
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-[#F2541B]"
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
                        aria-label={`Expand ${reel.title} fullscreen with sound`}
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-[#F2541B]"
                      >
                        <Maximize2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[15.5px] font-bold text-white">
                        {reel.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-[12px] leading-relaxed text-white/55">
                        {reel.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openReelLightbox(reel)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 pt-0.5 text-[11px] font-semibold text-[#FF9161] transition-opacity hover:opacity-80"
                    >
                      <span>Fullscreen</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 3. MINIMALIST 4-PILLAR SERVICES ─── */}
      <section
        id="auto-pillars"
        className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
              4-Pillar System
            </p>
            <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
              Built to Move Vehicles Faster
            </h2>
          </div>
          <p className="max-w-[380px] text-[13.5px] text-[#524F49]">
            Select a discipline to explore deliverables, turnaround, and
            benchmark results.
          </p>
        </div>

        {/* Underline Tab Strip */}
        <div
          role="tablist"
          aria-label="Automotive marketing disciplines"
          className="cx-media-no-scrollbar mt-8 flex gap-6 overflow-x-auto border-b border-[#E8E5DF]"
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
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 pb-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${isActive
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

        {/* Calm Split Card */}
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
                      <Clock className="size-3 text-[#FF9161]" aria-hidden="true" />
                      {activePillar.turnaround}
                    </span>
                  </div>

                  <div className="relative my-6 space-y-4">
                    <span
                      aria-hidden="true"
                      className="absolute top-4 bottom-4 left-[15px] w-px bg-white/12"
                    />
                    {AUTO_FUNNEL_STEPS.map((step, idx) => (
                      <div
                        key={step.step}
                        className="relative flex items-start gap-3.5 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5"
                      >
                        <span
                          className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold tabular-nums ${idx === 1 || idx === 3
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
              ) : activePillar.video ? (
                <>
                  <video
                    ref={pillarVideoRef}
                    key={activePillar.video}
                    src={activePillar.video}
                    poster={activePillar.videoPoster ?? activePillar.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => setPillarVideoPlaying(true)}
                    onPause={() => setPillarVideoPlaying(false)}
                    onClick={togglePillarVideo}
                    className="h-full w-full cursor-pointer object-cover object-center"
                  />
                  <div className="pointer-events-none absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] font-semibold text-white/95 backdrop-blur-md">
                      Presenter Showcase · {activePillar.videoDuration ?? "00:10"}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={togglePillarVideo}
                      aria-label={pillarVideoPlaying ? "Pause presenter video" : "Play presenter video"}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-[#F2541B]"
                    >
                      {pillarVideoPlaying ? (
                        <Pause className="size-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openReelLightbox({
                          id: "pillar-presenter",
                          title: "Showroom Presenter Showcase",
                          subtitle: activePillar.title,
                          src: activePillar.video!,
                          poster: activePillar.videoPoster ?? activePillar.image,
                          duration: activePillar.videoDuration ?? "00:10",
                          format: "16:9 Full HD",
                        })
                      }
                      aria-label="Open presenter video fullscreen"
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-[#F2541B]"
                    >
                      <Maximize2 className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </>
              ) : (
                <img
                  src={activePillar.image}
                  alt={activePillar.title}
                  className="h-full w-full object-cover object-center"
                />
              )}
              {activePillar.id !== "digital" && (
                <>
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
                      <Clock className="size-3.5 text-[#FF9161]" aria-hidden="true" />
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
                  onClick={() => openQuote(`Automotive — ${activePillar.tabLabel}`)}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#121211] px-6 text-xs font-bold text-white transition-colors hover:bg-[#F2541B]"
                >
                  <span>{activePillar.ctaLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
                {activePillar.id === "content" && (
                  <a
                    href="#auto-reels"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E8E5DF] px-5 text-xs font-semibold !text-[#121211] transition-colors hover:border-[#F2541B]"
                  >
                    <Play className="size-3.5 fill-current text-[#F2541B]" aria-hidden="true" />
                    <span>Watch Real Cuts</span>
                  </a>
                )}
                {activePillar.showDashboardLink && (
                  <Link
                    href="/media-network/dashboard"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E8E5DF] px-5 text-xs font-semibold !text-[#121211] transition-colors hover:border-[#F2541B]"
                  >
                    <BarChart3 className="size-3.5 text-[#F2541B]" aria-hidden="true" />
                    <span>See Live Dashboard</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Real-Life Premium Branding Touchpoints Panel (Pillar 02) */}
        {activePillar.id === "brand" && (
          <div className="mt-6 rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#F2541B] uppercase">
                  In Actual Life · 4 Luxury Touchpoints
                </p>
                <h3 className="mt-1.5 text-[1.35rem] leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.6rem]">
                  How Premium Automotive Branding Works Inside Your Showroom
                </h3>
              </div>
              <Link
                href="/xcard"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold !text-[#121211] transition-colors hover:!text-[#F2541B]"
              >
                <span>Explore Advisor NFC XCards</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 divide-y divide-[#E8E5DF] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {AUTO_BRANDING_TOUCHPOINTS.map((tp, idx) => (
                <div
                  key={tp.step}
                  className={`flex flex-col py-6 first:pt-0 last:pb-0 sm:py-5 lg:py-0 ${idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"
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
                Start with a single showroom touchpoint or roll out the complete
                dealership brand system.
              </p>
              <button
                type="button"
                onClick={() => openQuote("Automotive Real-Life Brand Kit")}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Request Real-Life Brand Kit</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Step-by-Step Plain-English Buyer Journey Panel (Pillar 04) */}
        {activePillar.id === "digital" && (
          <div className="mt-6 rounded-3xl border border-[#E8E5DF] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#F2541B] uppercase">
                  Step-by-Step · No Marketing Jargon
                </p>
                <h3 className="mt-1.5 text-[1.35rem] leading-tight font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.6rem]">
                  How Online Ads Bring Real Buyers to Your Showroom
                </h3>
              </div>
              <a
                href="#verified-proof"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold !text-[#121211] transition-colors hover:!text-[#F2541B]"
              >
                <span>See Verified Client Results</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 divide-y divide-[#E8E5DF] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {AUTO_FUNNEL_STEPS.map((step, idx) => (
                <div
                  key={step.step}
                  className={`flex flex-col py-6 first:pt-0 last:pb-0 sm:py-5 lg:py-0 ${idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"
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
                onClick={() => openQuote("Automotive Paid Ads & WhatsApp Leads")}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#F2541B] px-5 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
              >
                <span>Launch My Ad Campaign</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ─── 4. VERIFIED AUTOMOTIVE GROWTH PROOF ─── */}
      <section
        id="verified-proof"
        className="scroll-mt-16 border-y border-[#E8E5DF] bg-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#524F49] uppercase">
                  Verified Results
                </p>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1849F0]/20 bg-[#EFF4FF] py-1 pr-3 pl-1.5 font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#1849F0] uppercase">
                  <img
                    src="/media-network/meta-verified-badge.png"
                    alt="Meta Verified"
                    className="size-6 shrink-0 object-contain"
                  />
                  <span>Meta Verified</span>
                </span>
              </div>
              <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
                Real Client Numbers, Unedited
              </h2>
              <p className="mt-2 max-w-[540px] text-[14px] text-[#524F49]">
                Captured directly from an active Sri Lankan automotive
                client&apos;s Meta Business Suite &amp; Instagram Insights
                (identity anonymized).
              </p>
            </div>

            <button
              type="button"
              onClick={() => openQuote("Automotive — Replicate Verified Results")}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#121211] px-5 text-xs font-bold text-[#121211] transition-colors hover:bg-[#121211] hover:text-white lg:self-auto"
            >
              <span>Replicate These Results</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Unified Minimalist 4-Column Metric Strip */}
          <div className="mt-8 grid grid-cols-2 divide-y divide-[#E8E5DF] overflow-hidden rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {VERIFIED_AUTO_PROOF_KPIS.map((kpi) => (
              <div key={kpi.label} className="p-5 sm:p-6">
                <p className="text-[1.6rem] leading-none font-extrabold tracking-[-0.025em] text-[#F2541B] tabular-nums sm:text-[1.85rem]">
                  {kpi.value}
                </p>
                <p className="mt-2 text-[12.5px] font-bold text-[#121211]">
                  {kpi.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#7B766E]">{kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Streamlined Featured Campaign Banner */}
          <div className="mt-7 overflow-hidden rounded-3xl bg-[#121110] text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setActiveProof(FEATURED_CAMPAIGN_CREATIVE)}
                aria-label="Inspect full BMW 7-Series Colombo campaign creative"
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-black lg:col-span-5 lg:aspect-auto lg:min-h-[280px]"
              >
                <img
                  src={FEATURED_CAMPAIGN_CREATIVE.image}
                  alt={FEATURED_CAMPAIGN_CREATIVE.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[10.5px] font-semibold text-white backdrop-blur-sm">
                  <ZoomIn className="size-3.5 text-[#FF9161]" aria-hidden="true" />
                  <span>Inspect Creative</span>
                </span>
              </button>

              <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#FF9161] uppercase">
                  Colombo Campaign Creative
                </p>
                <h3 className="mt-2 text-[1.45rem] leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-[1.7rem]">
                  {FEATURED_CAMPAIGN_CREATIVE.title}
                </h3>
                <p className="mt-2 max-w-[500px] text-[13.5px] leading-relaxed text-white/70">
                  {FEATURED_CAMPAIGN_CREATIVE.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:grid-cols-4">
                  {[
                    ["8.2K", "Targeted reach"],
                    ["39", "WhatsApp chats"],
                    ["$0.43", "Avg. cost / chat"],
                    ["$16.81", "Total spend"],
                  ].map(([val, lbl]) => (
                    <div key={lbl}>
                      <p className="font-mono text-lg font-extrabold text-[#FF9161] tabular-nums">
                        {val}
                      </p>
                      <p className="text-[11px] text-white/55">{lbl}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Airy 3-Card Screenshot Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_AUTO_PROOFS.map((proof) => (
              <article
                key={proof.id}
                className="group flex flex-col rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] p-5 transition-colors hover:border-[#F2541B]/50 hover:bg-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveProof(proof)}
                  aria-label={`Inspect full screenshot: ${proof.title}`}
                  className="relative mx-auto flex h-[310px] w-full max-w-[240px] cursor-pointer items-center justify-center overflow-hidden rounded-[22px] border-[5px] border-[#1A1918] bg-white shadow-[0_14px_28px_-18px_rgba(18,16,14,0.35)]"
                >
                  <img
                    src={proof.image}
                    alt={proof.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-5 flex flex-1 flex-col">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#F2541B] uppercase">
                    {proof.tag}
                  </span>
                  <h3 className="mt-1.5 text-[15.5px] leading-snug font-bold text-[#121211]">
                    {proof.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#524F49]">
                    {proof.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveProof(proof)}
                    className="mt-auto inline-flex cursor-pointer items-center gap-1 pt-4 text-xs font-bold text-[#121211] transition-colors hover:text-[#F2541B]"
                  >
                    <span>Inspect Screenshot</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. BENCHMARKS & INTERACTIVE ROI ESTIMATOR ─── */}
      <section
        id="auto-stats"
        className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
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
                className={`cursor-pointer rounded-full px-4 py-1.5 transition-colors ${chartView === "growth"
                  ? "bg-[#F2541B] text-white"
                  : "text-white/60 hover:text-white"
                  }`}
              >
                6-Month Growth
              </button>
              <button
                type="button"
                onClick={() => setChartView("channels")}
                className={`cursor-pointer rounded-full px-4 py-1.5 transition-colors ${chartView === "channels"
                  ? "bg-[#F2541B] text-white"
                  : "text-white/60 hover:text-white"
                  }`}
              >
                By Channel
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Chart */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    {chartView === "growth"
                      ? "Qualified Leads vs Showroom Visits"
                      : "Leads by Acquisition Channel"}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/50">
                    {chartView === "growth"
                      ? "Representative Sri Lankan dealership scaling curve (illustrative)"
                      : "Benchmark monthly performance across Meta, Google, YouTube & Creators"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-emerald-300">
                  <TrendingUp className="size-3" aria-hidden="true" />
                  +458% in 6 mo
                </span>
              </div>

              <div className="mt-5 h-[280px] w-full">
                {isClient ? (
                  chartView === "growth" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={LEAD_GROWTH_SERIES}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="autoLeadsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#F2541B" stopOpacity={0.45} />
                            <stop offset="95%" stopColor="#F2541B" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="autoVisitsGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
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
                          fill="url(#autoLeadsGrad)"
                        />
                        <Area
                          type="monotone"
                          dataKey="visits"
                          name="Showroom Visits"
                          stroke="#22C55E"
                          strokeWidth={2.25}
                          fill="url(#autoVisitsGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={CHANNEL_STATS_SERIES}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis
                          dataKey="channel"
                          tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }}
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
                    Loading automotive benchmarks...
                  </div>
                )}
              </div>
            </div>

            {/* Right: Tactile ROI Estimator */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
              <div>
                <h3 className="text-base font-bold text-white">
                  ROI Estimator
                </h3>

                {/* 1-Click Segment Pills */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {AUTO_SEGMENTS.map((seg) => {
                    const selected = seg.key === segmentKey;
                    return (
                      <button
                        key={seg.key}
                        type="button"
                        onClick={() => setSegmentKey(seg.key)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${selected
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
                  <span className="font-semibold text-white/80">Winning hook:</span>{" "}
                  {activeSegment.topHook} ·{" "}
                  <span className="font-semibold text-[#FF9161]">
                    {activeSegment.outcome}
                  </span>
                </p>

                {/* Monthly Spend Slider + Quick Presets */}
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
                    {BUDGET_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setBudgetLkr(preset.value)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${budgetLkr === preset.value
                          ? "bg-white text-[#121211]"
                          : "bg-white/[0.06] text-white/60 hover:text-white"
                          }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Output Tiles */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-[11px] text-white/50">Est. monthly reach</p>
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
                    <p className="text-[11px] text-white/50">Visits / bookings</p>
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

      {/* ─── WHO WE WORK WITH (CUSTOMER-FRIENDLY SEGMENTS) ─── */}
      <section className="border-y border-[#E8E5DF] bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[580px]">
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
              Who We Work With
            </p>
            <h2 className="mt-2 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
              Tailored for Your Automotive Business
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#524F49]">
              Find your business type below to see exactly what we film, how we
              reach your buyers, and the results we target.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUTO_SEGMENTS.map((seg, idx) => (
              <article
                key={seg.key}
                className="flex flex-col rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7]/70 p-6 transition-all hover:border-[#F2541B]/50 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#FFF3ED] text-[#F2541B]">
                    {segmentIcon(seg.key)}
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

      {/* ─── 6. PACKAGES (WITH CLEAN FILTER SWITCHER) ─── */}
      <section
        id="auto-packages"
        className="mx-auto max-w-[1280px] scroll-mt-16 px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
            Transparent Pricing
          </p>
          <h2 className="mt-2 text-[1.95rem] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.35rem]">
            Plans Ready for Your Showroom
          </h2>
          <p className="mt-2 max-w-[500px] text-[14px] text-[#524F49]">
            Choose a monthly growth retainer or book a fast one-day shoot with
            guaranteed 24-hour delivery.
          </p>

          {/* Minimalist Filter Switcher */}
          <div
            role="tablist"
            aria-label="Filter automotive packages"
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
                className={`cursor-pointer rounded-full px-4 py-2 transition-colors ${packageFilter === id
                  ? "bg-[#121211] text-white"
                  : "text-[#524F49] hover:text-[#121211]"
                  }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Monthly Retainer Packages */}
        {showMonthly && (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {AUTO_MONTHLY_PACKAGES.map((pkg) => {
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
                      className={`mt-0.5 size-6 shrink-0 ${pkg.theme === "light" ? "text-[#A8A29E]" : "text-[#FFA14A]"
                        }`}
                    />
                    <div>
                      <h3 className="text-[1.3rem] leading-tight font-extrabold">
                        {pkg.name}
                      </h3>
                      <p
                        className={`text-xs ${pkg.theme === "light" ? "text-[#7B766E]" : "text-white/70"
                          }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-5 flex flex-wrap items-center justify-between gap-2.5 border-y py-4 tabular-nums ${pkg.theme === "light" ? "border-[#ECEAE4]" : "border-white/15"
                      }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span
                        className={`text-xs font-medium line-through ${pkg.theme === "light" ? "text-[#7B766E]" : "text-white/55"
                          }`}
                      >
                        {formatLkr(pkg.originalPrice)}
                      </span>
                      <span className="text-[1.45rem] leading-none font-extrabold">
                        {formatLkr(pkg.price)}
                      </span>
                      <span
                        className={`text-xs ${pkg.theme === "light" ? "text-[#7B766E]" : "text-white/65"
                          }`}
                      >
                        / Month
                      </span>
                    </div>

                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${pkg.theme === "featured"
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
                          className={`mt-0.5 size-4 shrink-0 ${pkg.theme === "light"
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
                    className={`mt-4 border-t pt-4 ${pkg.theme === "light"
                      ? "border-[#ECEAE4]"
                      : "border-white/15"
                      }`}
                  >
                    <p
                      className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${pkg.theme === "light"
                        ? "text-[#7B766E]"
                        : "text-white/60"
                        }`}
                    >
                      Included Deliverables
                    </p>
                    <ul
                      className={`mt-2.5 space-y-2 text-[12.5px] ${pkg.theme === "light"
                        ? "text-[#524F49]"
                        : "text-white/80"
                        }`}
                    >
                      {pkg.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 size-3.5 shrink-0 ${pkg.theme === "light"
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
                          `Automotive ${pkg.name} Plan`,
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

        {/* One-Time Day Packages Subsection */}
        {showOneTime && (
          <div
            className={
              showMonthly
                ? "mt-14 border-t border-[#E8E5DF] pt-12"
                : "mt-10"
            }
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#F2541B] uppercase">
                  One-Time Day Packages
                </p>
                <h3 className="mt-2 text-[1.55rem] font-extrabold tracking-[-0.025em] text-[#121211] sm:text-[1.85rem]">
                  Fast One-Day Shoot Packages
                </h3>
                <p className="mt-1.5 max-w-[520px] text-[13.5px] text-[#524F49]">
                  Ideal for single vehicle arrivals, quick showroom showcases, or
                  brand promos without a monthly retainer.
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-[#DFC797] bg-[#FDF9F0] py-1.5 pr-4 pl-2 text-xs font-extrabold text-[#121211] lg:self-auto">
                <GuaranteedDeliverySeal size="sm" variant="light" />
                <span className="flex flex-col leading-tight">
                  <span>24-Hour Delivery Guarantee</span>
                  <span className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#9A6510] uppercase">
                    Certified · Guaranteed within 24h
                  </span>
                </span>
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              {AUTO_ONE_TIME_PACKAGES.map((pkg) => {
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

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span
                          className={`font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${isDark ? "text-[#FF9161]" : "text-[#F2541B]"
                            }`}
                        >
                          {pkg.code}
                        </span>
                        <h4 className="mt-1 text-[1.25rem] leading-tight font-extrabold sm:text-[1.35rem]">
                          {pkg.name}
                        </h4>
                        <p
                          className={`mt-1 text-xs ${isDark ? "text-white/70" : "text-[#7B766E]"
                            }`}
                        >
                          {pkg.tagline}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-y py-4 tabular-nums ${isDark ? "border-white/15" : "border-[#ECEAE4]"
                        }`}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className={`text-sm font-medium line-through ${isDark ? "text-white/45" : "text-[#7B766E]"
                            }`}
                        >
                          {formatLkr(pkg.originalPrice)}
                        </span>
                        <span className="text-[1.6rem] leading-none font-extrabold">
                          {formatLkr(pkg.discountPrice)}
                        </span>
                        <span
                          className={`text-xs ${isDark ? "text-white/65" : "text-[#7B766E]"
                            }`}
                        >
                          / One-Time
                        </span>
                      </div>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[10.5px] font-bold ${isDark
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
                            className={`mt-0.5 size-4 shrink-0 ${isDark ? "text-[#FF8D47]" : "text-[#F2541B]"
                              }`}
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`mt-5 flex items-center gap-3.5 rounded-2xl border p-3.5 ${isDark
                        ? "border-[#D99B26]/35 bg-[#D99B26]/[0.09] text-white"
                        : "border-[#E5D3AD] bg-[#FDF9F0] text-[#121211]"
                        }`}
                    >
                      <GuaranteedDeliverySeal
                        size="md"
                        variant={isDark ? "dark" : "light"}
                      />
                      <div className="min-w-0">
                        <p
                          className={`font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase ${isDark ? "text-[#F6CE6F]" : "text-[#B07612]"
                            }`}
                        >
                          24-Hour Delivery Guarantee
                        </p>
                        <p className="mt-0.5 text-[13px] leading-snug font-extrabold">
                          Guaranteed delivery within 24 hours
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] leading-snug ${isDark ? "text-white/65" : "text-[#524F49]"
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
                  {AUTO_PHOTOGRAPHY_PACKAGE.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#7B766E]">
                  {AUTO_PHOTOGRAPHY_PACKAGE.tagline}
                </p>
                <p className="mt-3 max-w-[540px] text-[14px] leading-relaxed text-[#524F49]">
                  {AUTO_PHOTOGRAPHY_PACKAGE.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 text-[13px] text-[#121211] sm:grid-cols-2">
                  {AUTO_PHOTOGRAPHY_PACKAGE.deliverables.map((item) => (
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
                  {AUTO_PHOTOGRAPHY_PACKAGE.idealFor}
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
                  Quoted transparently based on vehicle count, location, and
                  final image count.
                </p>

                <div className="mt-5 border-t border-white/12 pt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    Select What You Need (Optional)
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {AUTO_PHOTOGRAPHY_PACKAGE.scopeOptions.map((opt) => {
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
                  <span>{AUTO_PHOTOGRAPHY_PACKAGE.turnaround}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const scopeSuffix =
                      selectedPhotoScopes.length > 0
                        ? ` (${selectedPhotoScopes.join(", ")})`
                        : "";
                    openQuote(
                      `${AUTO_PHOTOGRAPHY_PACKAGE.title}${scopeSuffix}`,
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
            Questions About Automotive Media
          </h2>
          <p className="mx-auto mt-2 max-w-[640px] text-[13.5px] leading-relaxed text-[#524F49]">
            Island-wide Sri Lanka dealership shoots &amp; campaigns — Colombo,
            Rajagiriya, Dehiwala, Negombo, Gampaha, Kandy, Galle &amp;
            Kurunegala.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {AUTOMOTIVE_FAQS.map((faq, idx) => (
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

      {/* ─── 7. MINIMALIST CLOSING CTA ─── */}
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
                Shoot  →  Market  →  Sell
              </p>
              <h2 className="mt-2.5 text-[1.85rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[2.3rem]">
                Ready to elevate your{" "}
                <span className="text-[#F2541B]">showroom?</span>
              </h2>
              <p className="mt-2 max-w-[440px] text-[13.5px] text-white/65">
                Speak directly with our Colombo automotive team for shoot dates,
                day packages, or monthly retainers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuote("Automotive Strategy Consultation")}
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
            className="relative flex max-h-[94vh] w-full max-w-[760px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121110] p-4 text-white shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-3">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#FF9161] uppercase">
                  {activeReel.format} · {activeReel.duration}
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

            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="cx-media-no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:pb-0">
                {AUTO_VIDEO_REELS.map((reel) => {
                  const selected = reel.id === activeReel.id;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReel(reel)}
                      className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${selected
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
                <span className="inline-flex items-center gap-2 rounded-full border border-[#4F7CFF]/35 bg-[#1849F0]/20 py-1 pr-3 pl-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#A5C0FF] uppercase">
                  <img
                    src="/media-network/meta-verified-badge.png"
                    alt="Meta Verified"
                    className="size-5 shrink-0 object-contain"
                  />
                  <span>{activeProof.tag} · Verified</span>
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
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-[11px] text-white/50">
                  Client identity anonymized for confidentiality. Figures match
                  the unedited Meta Business Suite / Instagram Insights capture.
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
                        <option>LKR 26,999 / mo (Silver)</option>
                        <option>LKR 38,999 / mo (Gold)</option>
                        <option>LKR 55,000 / mo (Platinum)</option>
                        <option>Custom Photography Session</option>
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
