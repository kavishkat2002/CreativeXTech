"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  ImagePlus,
  Leaf,
  Moon,
  Pencil,
  PlayCircle,
  QrCode,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Sun,
  Trash2,
  Upload,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";
import { getProductById, getProductsByCategory } from "@/lib/store/catalog";
import { useCatalogSync } from "@/lib/store/use-catalog-sync";
import { formatStorePrice } from "@/lib/store/currency";
import type { StoreProduct } from "@/lib/store/types";
import {
  getFinishMeta,
  NfcCardPreview,
  type NfcCardFinish,
} from "@/components/store/nfc-card-preview";
import { XCARD_FAQS } from "@/lib/store/xcard-data";
import { XCARD_COMPARISON_MATRIX } from "@/lib/store/seo-data";
import { useStore } from "@/components/store/store-provider";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { XCardPhoneMockup } from "./xcard-phone-mockup";
import {
  LIGHT_SHOWCASE_PATHS,
  XCardLightShowcase,
} from "./xcard-light-showcase";
import { XCardOrderModal } from "./xcard-order-modal";

const CAPABILITIES = [
  {
    icon: Wifi,
    title: "Tap Once. Share Everything.",
    desc: "Built-in NXP NTAG215 NFC chip opens your digital profile on any compatible smartphone with a single tap.",
  },
  {
    icon: Smartphone,
    title: "No App Required",
    desc: "Recipients never need an app or an XCard. Your profile opens straight inside Safari or Chrome.",
  },
  {
    icon: QrCode,
    title: "Built-In Backup QR Code",
    desc: "Every XCard includes a precision-printed or laser-etched QR code for older devices without NFC.",
  },
  {
    icon: RefreshCw,
    title: "Real-Time Profile Updates",
    desc: "Changed your number, job title, or portfolio link? Update online in seconds without reprinting cards.",
  },
  {
    icon: Leaf,
    title: "One Card for a Lifetime",
    desc: "Replace thousands of disposable paper cards with durable matte metal, laminated PVC, or natural bamboo.",
  },
  {
    icon: BarChart3,
    title: "Team Portal & Tap Analytics",
    desc: "Centralized control for corporate teams to manage employee profiles, lock brand assets, and track leads.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Pick Your XCard Material",
    desc: "Choose Matte Obsidian Metal, Custom PVC, or Natural Bamboo and submit your brand details.",
  },
  {
    step: "02",
    title: "Tap NFC or Scan QR",
    desc: "Hold your XCard near any iPhone (2016+) or Android phone — or scan the dynamic QR on the back.",
  },
  {
    step: "03",
    title: "Save Contact in One Click",
    desc: "Clients save your vCard, WhatsApp, website, and location straight into their phonebook.",
  },
];

const FINISH_CHOICES: Array<{
  id: NfcCardFinish;
  label: string;
  sublabel: string;
  swatch: string;
}> = [
    {
      id: "metal",
      label: "Matte Metal",
      sublabel: "Stainless Steel",
      swatch: "bg-[#171716]",
    },
    {
      id: "pvc",
      label: "Custom PVC",
      sublabel: "Full-Color Matte",
      swatch: "bg-white border border-[#D6D3D1]",
    },
    {
      id: "bamboo",
      label: "Bamboo",
      sublabel: "Laser Engraved",
      swatch: "bg-[#D5B895]",
    },
    {
      id: "orange",
      label: "Brand Orange",
      sublabel: "Signature PVC",
      swatch: "bg-[#EA580C]",
    },
  ];

const STAND_FINISHES = [
  {
    id: "black" as const,
    label: "Matte Black",
    sublabel: "UV Acrylic Stand",
    swatch: "bg-[#171716]",
    productId: "cx-nfc-black-stand-custom",
  },
  {
    id: "white" as const,
    label: "Gloss White",
    sublabel: "UV Acrylic Stand",
    swatch: "bg-white border border-[#D6D3D1]",
    productId: "cx-nfc-white-stand-custom",
  },
  {
    id: "orange" as const,
    label: "Obsidian Orange",
    sublabel: "Signature Edition",
    swatch: "bg-[#EA580C]",
    productId: "cx-nfc-black-stand-custom",
  },
];

const STAND_PURPOSES = [
  {
    id: "google-review" as const,
    label: "Google Reviews",
    defaultHeadline: "Review us on Google",
    defaultSubtitle: "Tap your phone or scan QR to leave a 5-star review",
  },
  {
    id: "menu" as const,
    label: "Digital Menu",
    defaultHeadline: "Tap for Digital Menu",
    defaultSubtitle: "Instant contactless menu & ordering — no app needed",
  },
  {
    id: "socials" as const,
    label: "Follow & Wi-Fi",
    defaultHeadline: "Connect & Follow Us",
    defaultSubtitle: "Tap for Instagram, WhatsApp, Website & Guest Wi-Fi",
  },
  {
    id: "custom" as const,
    label: "Custom CTA",
    defaultHeadline: "Tap to Connect",
    defaultSubtitle: "Hold your smartphone near the stand or scan QR",
  },
];

// XCARD_FAQS is imported from @/lib/store/xcard-data for RSC compatibility

export function XCardLandingClient() {
  const { currency, addToCart } = useStore();
  const [studioMode, setStudioMode] = useState<"card" | "stand">("card");
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [howItWorksTab, setHowItWorksTab] = useState<"card" | "stand">("card");
  const [finish, setFinish] = useState<NfcCardFinish>("metal");
  const [standFinish, setStandFinish] = useState<"black" | "white" | "orange">(
    "black"
  );
  const [standPurpose, setStandPurpose] = useState<
    "google-review" | "menu" | "socials" | "custom"
  >("google-review");
  const [standBusinessName, setStandBusinessName] = useState(
    "CreativeX Technology"
  );
  const [standHeadline, setStandHeadline] = useState("Review us on Google");
  const [standSubtitle, setStandSubtitle] = useState(
    "Tap your phone or scan QR to leave a 5-star review"
  );
  const [standUrl, setStandUrl] = useState("https://creativextechnology.com");
  const [fullName, setFullName] = useState("Kavishka Perera");
  const [jobTitle, setJobTitle] = useState("Executive Director");
  const [company, setCompany] = useState("CreativeX Technology");
  const [phone, setPhone] = useState(CONTACT_PHONE);
  const [email, setEmail] = useState(CONTACT_EMAIL);
  const [flipped, setFlipped] = useState(false);
  const [lineupTab, setLineupTab] = useState<
    "all" | "cards" | "stands" | "bundles"
  >("all");
  const [selectedOrderProduct, setSelectedOrderProduct] =
    useState<StoreProduct | null>(null);
  const [customDesignUrl, setCustomDesignUrl] = useState<string | null>(null);
  const [customDesignName, setCustomDesignName] = useState("");
  const [customDesignMode, setCustomDesignMode] = useState<"full" | "logo">(
    "full"
  );
  const [showTextOnCustomDesign, setShowTextOnCustomDesign] = useState(true);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (customDesignUrl) {
        URL.revokeObjectURL(customDesignUrl);
      }
    };
  }, [customDesignUrl]);

  const handleDesignUpload = (file: File | null) => {
    if (!file) return;
    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/svg+xml",
    ];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Please upload a PNG, JPG, WebP, or SVG image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be under 5 MB.");
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    setCustomDesignUrl(nextUrl);
    setCustomDesignName(file.name);
    setFlipped(false);
    toast.success("Custom design applied to live card preview");
  };

  const handleRemoveDesign = () => {
    setCustomDesignUrl(null);
    setCustomDesignName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.info("Custom design removed");
  };

  const catalogTick = useCatalogSync();
  const [xcardTheme, setXcardTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("cx_xcard_theme_v1");
      if (saved === "light" || saved === "dark") {
        setXcardTheme(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.xcardTheme = xcardTheme;
    try {
      window.localStorage.setItem("cx_xcard_theme_v1", xcardTheme);
    } catch {
      // ignore storage errors
    }
    return () => {
      delete document.documentElement.dataset.xcardTheme;
    };
  }, [xcardTheme]);

  const nfcProducts = useMemo(() => {
    void catalogTick;
    return getProductsByCategory("nfc-business-cards");
  }, [catalogTick]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.has("card")) return;
    params.delete("card");
    const nextSearch = params.toString();
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, []);

  const filteredLineup = useMemo(() => {
    const bundleIds = new Set([
      "cx-nfc-white-bundle",
      "cx-nfc-black-bundle",
    ]);
    const standAndTeamIds = new Set([
      "cx-nfc-review-stand-white",
      "cx-nfc-review-stand",
      "cx-nfc-review-sticker",
      "cx-nfc-white-stand-custom",
      "cx-nfc-black-stand-custom",
      "cx-nfc-team-pack",
    ]);
    // Keep bundle offers at the bottom of the collection
    const ordered = [
      ...nfcProducts.filter((p) => !bundleIds.has(p.id)),
      ...nfcProducts.filter((p) => bundleIds.has(p.id)),
    ];
    if (lineupTab === "bundles") {
      return ordered.filter((p) => bundleIds.has(p.id));
    }
    if (lineupTab === "cards") {
      return ordered.filter(
        (p) => !standAndTeamIds.has(p.id) && !bundleIds.has(p.id)
      );
    }
    if (lineupTab === "stands") {
      return ordered.filter((p) => standAndTeamIds.has(p.id));
    }
    return ordered;
  }, [lineupTab, nfcProducts]);
  const finishMeta = getFinishMeta(finish);
  const selectedProduct = getProductById(finishMeta.productId);
  const selectedStandMeta =
    STAND_FINISHES.find((s) => s.id === standFinish) ?? STAND_FINISHES[0];
  const selectedStandProduct =
    getProductById(selectedStandMeta.productId) ??
    getProductById("cx-nfc-review-stand");

  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");
  const whatsappDesignHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello CreativeX XCard Team,\nI'd like to order a custom XCard:\n• Finish: ${finishMeta.label}\n• Name: ${fullName}\n• Role: ${jobTitle}\n• Company: ${company}\n• Phone: ${phone}\n• Email: ${email}${customDesignName
      ? `\n• Custom Design (${customDesignMode === "full" ? "Full Card" : "Logo Only"}): ${customDesignName}`
      : ""
    }`
  )}`;
  const whatsappStandHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello CreativeX XCard Team,\nI'd like to order a Custom NFC Stand:\n• Finish: ${selectedStandMeta.label}\n• Purpose: ${standPurpose}\n• Business Name: ${standBusinessName}\n• Headline: ${standHeadline}\n• Subtitle: ${standSubtitle}\n• Link: ${standUrl}${customDesignName
      ? `\n• Custom Logo/Artwork: ${customDesignName}`
      : ""
    }`
  )}`;

  return (
    <div className="overflow-x-clip bg-[#080808] text-white">
      {/* HERO SECTION */}
      <section
        className={`relative overflow-hidden transition-colors duration-300 ${
          xcardTheme === "light"
            ? "bg-white text-[#141413]"
            : "bg-[#080808] text-white"
        }`}
      >
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-8 pb-8 sm:px-5 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold sm:px-4 sm:text-xs ${
                    xcardTheme === "light"
                      ? "bg-[#FFF2EB] text-[#141413]"
                      : "border border-white/12 bg-white/[0.04] text-[#E7E5E4]"
                  }`}
                >
                  <Wifi className="size-3.5 rotate-90 text-[#EA580C]" />
                  <span>NFC Business Card</span>
                </div>

                {/* Professional Light / Dark Theme Switcher — hidden per request */}
                <div
                  role="group"
                  aria-label="XCard color theme"
                  className="hidden items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-[11px] font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => setXcardTheme("dark")}
                    aria-pressed={xcardTheme === "dark"}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${xcardTheme === "dark"
                      ? "bg-[#EA580C] text-white"
                      : "text-[#A8A29E] hover:text-white"
                      }`}
                  >
                    <Moon className="size-3" />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setXcardTheme("light")}
                    aria-pressed={xcardTheme === "light"}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${xcardTheme === "light"
                      ? "bg-[#EA580C] text-white"
                      : "text-[#A8A29E] hover:text-white"
                      }`}
                  >
                    <Sun className="size-3" />
                    <span>Light</span>
                  </button>
                </div>
              </div>

              <h1 className="mt-5 text-[34px] leading-[1.08] font-extrabold tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-[3.6rem]">
                Sri Lanka&apos;s No. 1
                <br />
                Smart <span className="text-[#EA580C]">Business Card</span>
              </h1>

              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#A8A29E] sm:mt-5 sm:text-[15.5px]">
                Share your contact details, social links, portfolio and more
                with a single tap or scan. No app needed.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href="#lineup"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-7 text-sm font-semibold !text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C2410C] focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
                >
                  <span>Get Your XCard</span>
                  <ArrowRight className="size-4 text-white" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setHowItWorksTab("card");
                    setHowItWorksOpen(true);
                  }}
                  className={`inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold transition-all hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none sm:w-auto ${
                    xcardTheme === "light"
                      ? "border-[#D6D3D1] bg-white text-[#141413] hover:border-[#141413]"
                      : "border-white/20 bg-white/[0.04] text-white hover:border-white/50 hover:bg-white/[0.08]"
                  }`}
                >
                  <PlayCircle
                    className={`size-4 ${
                      xcardTheme === "light" ? "text-[#141413]" : "text-[#EA580C]"
                    }`}
                  />
                  <span>See How It Works</span>
                </button>
              </div>

              {/* 3 Clean Interactive Feature Highlights with Vertical Dividers */}
              <div className="mt-8 grid max-w-md grid-cols-3 divide-x divide-white/10 sm:mt-10">
                <a
                  href="#how-it-works"
                  className="group flex flex-col items-center pr-2 text-center transition-opacity hover:opacity-100 sm:pr-4"
                >
                  <div
                    className={`flex size-10 items-center justify-center text-[#EA580C] transition-colors sm:size-11 ${
                      xcardTheme === "light"
                        ? ""
                        : "rounded-xl border border-white/10 bg-[#141414] group-hover:border-[#EA580C]/50"
                    }`}
                  >
                    <Wifi className="size-5 rotate-90 sm:size-6" />
                  </div>
                  <p className="mt-2 text-[11px] leading-snug font-semibold text-[#E7E5E4] transition-colors group-hover:text-white sm:mt-2.5 sm:text-xs">
                    Tap &amp; Share
                    <br />
                    with NFC
                  </p>
                </a>
                <a
                  href="#lineup"
                  className="group flex flex-col items-center px-2 text-center transition-opacity hover:opacity-100 sm:px-4"
                >
                  <div
                    className={`flex size-10 items-center justify-center text-[#EA580C] transition-colors sm:size-11 ${
                      xcardTheme === "light"
                        ? ""
                        : "rounded-xl border border-white/10 bg-[#141414] group-hover:border-[#EA580C]/50"
                    }`}
                  >
                    <Pencil className="size-5 sm:size-6" />
                  </div>
                  <p className="mt-2 text-[11px] leading-snug font-semibold text-[#E7E5E4] transition-colors group-hover:text-white sm:mt-2.5 sm:text-xs">
                    Update Anytime
                    <br />
                    in Real-Time
                  </p>
                </a>
                <a
                  href="#lineup"
                  className="group flex flex-col items-center pl-2 text-center transition-opacity hover:opacity-100 sm:pl-4"
                >
                  <div
                    className={`flex size-10 items-center justify-center text-[#EA580C] transition-colors sm:size-11 ${
                      xcardTheme === "light"
                        ? ""
                        : "rounded-xl border border-white/10 bg-[#141414] group-hover:border-[#EA580C]/50"
                    }`}
                  >
                    <BarChart3 className="size-5 sm:size-6" />
                  </div>
                  <p className="mt-2 text-[11px] leading-snug font-semibold text-[#E7E5E4] transition-colors group-hover:text-white sm:mt-2.5 sm:text-xs">
                    Professional &amp;
                    <br />
                    Modern
                  </p>
                </a>
              </div>
            </div>

            {/* Right Product Showcase */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              {xcardTheme === "dark" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[64%] w-[64%] rounded-full bg-[#EA580C]/6 blur-3xl"
                />
              )}
              <img
                src={
                  xcardTheme === "light"
                    ? "/store/xcard-hero-light.png"
                    : "/store/xcard-hero-dark.jpg"
                }
                alt="XCard Smart NFC Business Card and Digital Profile on iPhone"
                loading="eager"
                fetchPriority="high"
                style={
                  xcardTheme === "dark"
                    ? {
                      maskImage:
                        "radial-gradient(ellipse 82% 84% at 50% 50%, #000 58%, transparent 98%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 82% 84% at 50% 50%, #000 58%, transparent 98%)",
                    }
                    : {
                      maskImage:
                        "linear-gradient(to right, transparent 0%, #000 8%, #000 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to right, transparent 0%, #000 8%, #000 100%)",
                    }
                }
                className="relative z-10 mx-auto h-auto w-full max-w-[680px] object-contain transition-all duration-300"
              />
            </div>
          </div>

          {/* Bottom Clean Trust Bar */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#121312] px-6 py-3.5 lg:mt-12 sm:rounded-full">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-xs font-semibold text-[#E7E5E4] sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-[#EA580C]" />
                No App Required
              </span>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-white/15 sm:inline-block"
              />
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-[#EA580C]" />
                iOS &amp; Android Compatible
              </span>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-white/15 sm:inline-block"
              />
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-[#EA580C]" />
                Islandwide Sri Lanka Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SEE HOW IT WORKS VIDEO MODAL (Business Cards & Review Stand) */}
      {howItWorksOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="See How XCard Works"
          onClick={() => setHowItWorksOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#121312] p-5 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                  See How It Works
                </p>
                <h3 className="text-base font-bold text-white">
                  {howItWorksTab === "card"
                    ? "XCard NFC Business Cards"
                    : "XCard Google Review Stand"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setHowItWorksOpen(false)}
                aria-label="Close video modal"
                className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Separate Tabs: Business Cards vs Review Stand */}
            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-[#080808] p-1">
              <button
                type="button"
                onClick={() => setHowItWorksTab("card")}
                className={`rounded-full py-2 text-xs font-semibold transition-colors ${howItWorksTab === "card"
                  ? "bg-[#EA580C] text-white"
                  : "text-[#A8A29E] hover:text-white"
                  }`}
              >
                Business Cards
              </button>
              <button
                type="button"
                onClick={() => setHowItWorksTab("stand")}
                className={`rounded-full py-2 text-xs font-semibold transition-colors ${howItWorksTab === "stand"
                  ? "bg-[#EA580C] text-white"
                  : "text-[#A8A29E] hover:text-white"
                  }`}
              >
                Review Stand
              </button>
            </div>

            {/* 9:16 Vertical Video Player */}
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video
                key={howItWorksTab}
                src={
                  howItWorksTab === "card"
                    ? "/store/xcard-demo-card.mp4"
                    : "/store/xcard-demo-stand.mp4"
                }
                controls
                autoPlay
                playsInline
                className="mx-auto max-h-[60vh] w-full object-contain"
              />
            </div>

            {/* Quick Action CTA */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-[11px] text-[#A8A29E]">
                {howItWorksTab === "card"
                  ? "Tap any smartphone — no app required."
                  : "Boost Google reviews with 1-tap NFC + QR."}
              </p>
              <a
                href="#customize"
                onClick={() => {
                  setStudioMode(howItWorksTab);
                  setHowItWorksOpen(false);
                }}
                style={{ color: "#FFFFFF" }}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#EA580C] px-4 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
              >
                <span>
                  {howItWorksTab === "card"
                    ? "Customize Card"
                    : "Customize Stand"}
                </span>
                <ArrowRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CORE CAPABILITIES */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16">
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Why Choose XCard
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Engineered for modern networking
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-white/10 bg-[#121312] p-6 transition-colors hover:border-[#EA580C]/50"
                >
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#EA580C]/15 text-[#EA580C]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-t border-white/10 bg-[#080808] py-16"
      >
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                How It Works
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Connect in three seconds flat
              </h2>
            </div>
            <p className="text-xs text-[#A8A29E]">
              Dual NFC + QR compatibility on every physical XCard.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#121312] p-6"
              >
                <span className="inline-flex rounded-full bg-[#EA580C]/15 px-3 py-1 text-xs font-bold text-[#EA580C]">
                  Step {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE CARD CUSTOMIZER (#customize) — hidden per request */}
      <section
        id="customize"
        className="hidden border-t border-white/10 bg-[#0D0E0D] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-5">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/10 bg-[#121312] p-4 sm:gap-10 sm:rounded-3xl sm:p-10 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                  Live XCard Studio
                </p>
                <div className="inline-flex rounded-full border border-white/15 bg-[#080808] p-1">
                  <button
                    type="button"
                    onClick={() => setStudioMode("card")}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${studioMode === "card"
                      ? "bg-[#EA580C] text-white"
                      : "text-[#A8A29E] hover:text-white"
                      }`}
                  >
                    Smart Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioMode("stand")}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${studioMode === "stand"
                      ? "bg-[#EA580C] text-white"
                      : "text-[#A8A29E] hover:text-white"
                      }`}
                  >
                    Custom NFC Stand
                  </button>
                </div>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {studioMode === "card"
                  ? "Customize Your Smart Card"
                  : "Customize Your NFC Stand"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                {studioMode === "card"
                  ? "Changes preview live on the physical XCard — choose a finish, enter your details, or upload your artwork."
                  : "Design your countertop NFC + QR stand for Google Reviews, digital menus, Wi-Fi, or social links with live preview."}
              </p>

              {/* Shared hidden file input for both Card & Stand modes */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                aria-label="Upload custom card design or business logo"
                onChange={(e) =>
                  handleDesignUpload(e.target.files?.[0] ?? null)
                }
                className="sr-only"
              />

              {studioMode === "stand" ? (
                <>
                  {/* 1. Stand Finish */}
                  <div className="mt-6">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      1. Select Stand Finish
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {STAND_FINISHES.map((choice) => {
                        const active = standFinish === choice.id;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => setStandFinish(choice.id)}
                            className={`flex flex-col items-start rounded-xl border p-3 text-left transition-colors ${active
                              ? "border-[#EA580C] bg-[#EA580C]/15"
                              : "border-white/10 bg-[#080808] hover:border-white/25"
                              }`}
                          >
                            <span
                              className={`mb-2 size-4 rounded-full ${choice.swatch}`}
                            />
                            <span className="text-xs font-bold text-white">
                              {choice.label}
                            </span>
                            <span className="text-[10px] text-[#A8A29E]">
                              {choice.sublabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Stand Purpose */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      2. Select Stand Purpose
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {STAND_PURPOSES.map((p) => {
                        const active = standPurpose === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setStandPurpose(p.id);
                              setStandHeadline(p.defaultHeadline);
                              setStandSubtitle(p.defaultSubtitle);
                            }}
                            className={`rounded-xl border px-3 py-2 text-center text-[11px] font-semibold transition-colors ${active
                              ? "border-[#EA580C] bg-[#EA580C]/15 text-white"
                              : "border-white/10 bg-[#080808] text-[#A8A29E] hover:border-white/25 hover:text-white"
                              }`}
                          >
                            {p.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Stand Details */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      3. Enter Business Details
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={standBusinessName}
                        onChange={(e) => setStandBusinessName(e.target.value)}
                        placeholder="Business / Brand Name"
                        aria-label="Business Name"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={standHeadline}
                        onChange={(e) => setStandHeadline(e.target.value)}
                        placeholder="Stand Headline"
                        aria-label="Stand Headline"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={standSubtitle}
                        onChange={(e) => setStandSubtitle(e.target.value)}
                        placeholder="Short Instruction / Tagline"
                        aria-label="Stand Subtitle"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none sm:col-span-2"
                      />
                      <input
                        type="url"
                        value={standUrl}
                        onChange={(e) => setStandUrl(e.target.value)}
                        placeholder="Google Review / Menu / Website URL"
                        aria-label="Destination URL"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none sm:col-span-2"
                      />
                    </div>
                  </div>

                  {/* 4. Upload Logo */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      4. Upload Business Logo (Optional)
                    </p>
                    {!customDesignUrl ? (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex w-full items-center gap-3.5 rounded-xl border border-dashed border-white/20 bg-[#080808] px-4 py-3 text-left transition-colors hover:border-[#EA580C]/70"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141518] text-[#EA580C]">
                          <Upload className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold text-white">
                            Upload your business logo
                          </span>
                          <span className="mt-0.5 block text-[10.5px] text-[#A1A1AA]">
                            PNG, JPG, WebP, SVG &middot; Displays on your stand
                            header
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-3 rounded-xl border border-[#EA580C]/40 bg-[#080808] p-3">
                        <img
                          src={customDesignUrl}
                          alt={customDesignName || "Uploaded business logo"}
                          className="size-10 shrink-0 rounded-lg border border-white/10 bg-[#141518] object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-white">
                            {customDesignName}
                          </p>
                          <p className="text-[10.5px] text-[#EA580C]">
                            Applied to stand header
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-[#141518] px-2.5 text-white transition-colors hover:border-[#EA580C]"
                          >
                            <ImagePlus className="size-3.5 shrink-0" />
                            <span className="text-[10.5px] font-semibold leading-none">
                              Replace
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveDesign}
                            aria-label="Remove uploaded logo"
                            className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-[#141518] text-[#A1A1AA] transition-colors hover:border-[#EF4444]/60 hover:text-[#F87171]"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {selectedStandProduct && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(
                            selectedStandProduct.id,
                            1,
                            true,
                            `Custom NFC Stand (${selectedStandMeta.label}) · ${standBusinessName.trim() || "Business"} · ${standHeadline.trim() || standPurpose}`
                          )
                        }
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-white transition-colors hover:bg-[#C2410C]"
                      >
                        <ShoppingCart className="size-4 shrink-0" />
                        <span className="text-xs font-semibold leading-none">
                          Add {selectedStandMeta.label} Stand &middot;{" "}
                          {formatStorePrice(
                            selectedStandProduct.priceLkr,
                            currency
                          )}
                        </span>
                      </button>
                      <a
                        href={whatsappStandHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold text-white transition-colors hover:border-[#16A34A] hover:text-[#4ADE80]"
                      >
                        <WhatsAppIcon className="size-4 text-[#25D366]" />
                        Order Custom Stand via WhatsApp
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <>

                  {/* Material Picker */}
                  <div className="mt-6">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      1. Select Material Finish
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {FINISH_CHOICES.map((choice) => {
                        const active = finish === choice.id;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => setFinish(choice.id)}
                            className={`flex flex-col items-start rounded-xl border p-3 text-left transition-colors ${active
                              ? "border-[#EA580C] bg-[#EA580C]/15"
                              : "border-white/10 bg-[#080808] hover:border-white/25"
                              }`}
                          >
                            <span
                              className={`mb-2 size-4 rounded-full ${choice.swatch}`}
                            />
                            <span className="text-xs font-bold text-white">
                              {choice.label}
                            </span>
                            <span className="text-[10px] text-[#A8A29E]">
                              {choice.sublabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cardholder Details */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      2. Enter Your Details
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name"
                        aria-label="Full Name"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="Role / Designation"
                        aria-label="Role"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company Name"
                        aria-label="Company"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Mobile Number"
                        aria-label="Mobile Number"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email"
                        aria-label="Work Email"
                        className="h-10 rounded-xl border border-white/15 bg-[#080808] px-3.5 text-xs text-white placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none sm:col-span-2"
                      />
                    </div>
                  </div>

                  {/* Custom Artwork / Logo Upload */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-xs font-semibold text-white">
                      3. Upload Custom Design (Optional)
                    </p>

                    {!customDesignUrl ? (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragActive(true);
                        }}
                        onDragLeave={() => setIsDragActive(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragActive(false);
                          handleDesignUpload(e.dataTransfer.files?.[0] ?? null);
                        }}
                        className={`flex w-full items-center gap-3.5 rounded-xl border border-dashed px-4 py-3 text-left transition-colors ${isDragActive
                          ? "border-[#EA580C] bg-[#EA580C]/10"
                          : "border-white/20 bg-[#080808] hover:border-[#EA580C]/70"
                          }`}
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#141518] text-[#EA580C]">
                          <Upload className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold text-white">
                            Upload your card design or logo
                          </span>
                          <span className="mt-0.5 block text-[10.5px] text-[#A1A1AA]">
                            PNG, JPG, WebP, SVG &middot; Auto-adapts to{" "}
                            {finishMeta.label}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div className="rounded-xl border border-[#EA580C]/40 bg-[#080808] p-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={customDesignUrl}
                            alt={customDesignName || "Uploaded custom design"}
                            className="size-11 shrink-0 rounded-lg border border-white/10 bg-[#141518] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-white">
                              {customDesignName}
                            </p>
                            <p className="text-[10.5px] text-[#EA580C]">
                              Applied to {finishMeta.label}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              aria-label="Replace custom design"
                              className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/15 bg-[#141518] px-2.5 text-white transition-colors hover:border-[#EA580C]"
                            >
                              <ImagePlus className="size-3.5 shrink-0" />
                              <span className="text-[10.5px] font-semibold leading-none">
                                Replace
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={handleRemoveDesign}
                              aria-label="Remove custom design"
                              className="flex size-8 items-center justify-center rounded-lg border border-white/15 bg-[#141518] text-[#A1A1AA] transition-colors hover:border-[#EF4444]/60 hover:text-[#F87171]"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                          <div className="inline-flex overflow-hidden rounded-lg border border-white/10 bg-[#141518]">
                            {(
                              [
                                { id: "full", label: "Full Card" },
                                { id: "logo", label: "Logo Only" },
                              ] as const
                            ).map((mode, idx) => (
                              <button
                                key={mode.id}
                                type="button"
                                onClick={() => setCustomDesignMode(mode.id)}
                                className={`flex h-7 items-center px-2.5 transition-colors ${idx === 0 ? "border-r border-white/10" : ""
                                  } ${customDesignMode === mode.id
                                    ? "bg-[#3A3B40] text-white"
                                    : "text-[#A1A1AA] hover:text-white"
                                  }`}
                              >
                                <span className="text-[10px] leading-none font-bold">
                                  {mode.label}
                                </span>
                              </button>
                            ))}
                          </div>

                          {customDesignMode === "full" && (
                            <button
                              type="button"
                              onClick={() =>
                                setShowTextOnCustomDesign((prev) => !prev)
                              }
                              className={`inline-flex h-7 items-center rounded-lg border px-2.5 transition-colors ${showTextOnCustomDesign
                                ? "border-[#EA580C]/60 bg-[#EA580C]/15 text-white"
                                : "border-white/10 bg-[#141518] text-[#A1A1AA] hover:text-white"
                                }`}
                            >
                              <span className="text-[10px] leading-none font-semibold">
                                Overlay Details: {showTextOnCustomDesign ? "On" : "Off"}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {selectedProduct && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(
                            selectedProduct.id,
                            1,
                            true,
                            `${finishMeta.label} · ${fullName.trim() || "Custom"}${customDesignName
                              ? ` · Custom ${customDesignMode === "full" ? "Artwork" : "Logo"
                              } (${customDesignName})`
                              : ""
                            }`
                          )
                        }
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-white transition-colors hover:bg-[#C2410C]"
                      >
                        <ShoppingCart className="size-4 shrink-0" />
                        <span className="text-xs font-semibold leading-none">
                          Add {finishMeta.label} &middot;{" "}
                          {formatStorePrice(selectedProduct.priceLkr, currency)}
                        </span>
                      </button>
                      <a
                        href={whatsappDesignHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold text-white transition-colors hover:border-[#16A34A] hover:text-[#4ADE80]"
                      >
                        <WhatsAppIcon className="size-4 text-[#25D366]" />
                        Order Custom Design via WhatsApp
                      </a>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right Card / Stand Stage */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B0C] p-6 text-white sm:p-8 lg:col-span-6">
              {/* Architectural Dot Matrix Surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {studioMode === "stand" ? (
                <>
                  {/* Stand Stage Header */}
                  <div className="relative z-10 flex items-center justify-between gap-2 pb-5">
                    <span className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.18em] text-[#A1A1AA] uppercase">
                      <span className="size-2 rounded-full bg-[#EA580C]" />
                      Live Physical Stand
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-wider text-[#A1A1AA] uppercase">
                      110 &times; 150 MM ACRYLIC
                    </span>
                  </div>

                  {/* Live 3D Angled Acrylic Countertop Stand Mockup */}
                  <div
                    className="relative z-10 my-auto flex flex-col items-center py-4"
                    style={{ perspective: "900px" }}
                  >
                    {/* 3D Slanted Acrylic Plaque */}
                    <div
                      className={`relative flex w-[235px] flex-col items-center justify-between overflow-hidden rounded-t-[20px] rounded-b-[6px] border-t-2 border-r border-l-2 px-5 pt-4 pb-5 text-center transition-all duration-300 sm:w-[255px] ${standFinish === "white"
                        ? "border-t-white border-r-[#D6D3D1] border-l-white bg-gradient-to-b from-[#FFFFFF] via-[#F8F8F7] to-[#EFEFED] text-[#141413] shadow-[0_24px_45px_-12px_rgba(0,0,0,0.45)]"
                        : "border-t-white/30 border-r-white/10 border-l-white/25 bg-gradient-to-br from-[#232326] via-[#131315] to-[#09090B] text-white shadow-[0_28px_55px_-12px_rgba(0,0,0,0.8)]"
                        }`}
                      style={{
                        minHeight: "340px",
                        transform: "rotateX(8deg) rotateY(-4deg)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Glossy acrylic diagonal light reflection */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -left-16 h-56 w-48 rotate-[28deg] bg-gradient-to-r from-white/12 via-white/5 to-transparent"
                      />

                      {standFinish === "orange" && (
                        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#F97316] to-[#EA580C]" />
                      )}

                      {/* Top NFC Tap Target + Brand */}
                      <div className="relative z-10 flex w-full flex-col items-center">
                        <div className="flex items-center gap-1.5 rounded-full border border-[#EA580C]/35 bg-[#EA580C]/12 px-2.5 py-0.5 text-[9.5px] font-bold tracking-wider text-[#EA580C] uppercase">
                          <Wifi className="size-3 rotate-90" />
                          <span>Tap Here</span>
                        </div>

                        {customDesignUrl ? (
                          <img
                            src={customDesignUrl}
                            alt="Uploaded brand logo"
                            className="mt-2.5 h-8 max-w-[140px] object-contain"
                          />
                        ) : (
                          <p
                            className={`mt-2.5 text-[11px] font-extrabold tracking-[0.14em] uppercase ${standFinish === "white"
                              ? "text-[#171716]"
                              : "text-white/90"
                              }`}
                          >
                            {standBusinessName.trim() || "YOUR BUSINESS"}
                          </p>
                        )}
                      </div>

                      {/* Middle Headline + 5-Star Google Badge */}
                      <div className="relative z-10 my-2.5">
                        {standPurpose === "google-review" && (
                          <div className="mb-1 flex flex-col items-center">
                            <span className="text-[11px] font-extrabold tracking-tight">
                              <span className="text-[#4285F4]">G</span>
                              <span className="text-[#EA4335]">o</span>
                              <span className="text-[#FBBC05]">o</span>
                              <span className="text-[#4285F4]">g</span>
                              <span className="text-[#34A853]">l</span>
                              <span className="text-[#EA4335]">e</span>
                            </span>
                            <div className="flex items-center justify-center gap-0.5 text-sm leading-none text-[#F59E0B]">
                              <span>★</span>
                              <span>★</span>
                              <span>★</span>
                              <span>★</span>
                              <span>★</span>
                            </div>
                          </div>
                        )}
                        <h3 className="text-[15px] leading-tight font-extrabold tracking-tight">
                          {standHeadline.trim() || "Review us on Google"}
                        </h3>
                        <p
                          className={`mt-1 text-[10px] leading-snug ${standFinish === "white"
                            ? "text-[#57534E]"
                            : "text-[#A1A1AA]"
                            }`}
                        >
                          {standSubtitle.trim() || "Tap your phone or scan QR"}
                        </p>
                      </div>

                      {/* Large Center QR Code Plaque (Authentic Review Stand Centerpiece) */}
                      <div className="relative z-10 my-1.5 flex flex-col items-center">
                        <div className="rounded-xl border border-black/10 bg-white p-2.5 shadow-md">
                          <QrCode className="size-[76px] text-[#111111]" />
                        </div>
                      </div>

                      {/* Bottom Instruction + XCard Mark */}
                      <div className="relative z-10 mt-2 flex w-full items-center justify-between border-t border-current/10 pt-2.5 text-[9px] font-bold tracking-wider uppercase opacity-80">
                        <span className="inline-flex items-center gap-1">
                          <Wifi className="size-3 rotate-90 text-[#EA580C]" />
                          NFC + QR
                        </span>
                        <span>
                          <span className="text-[#EA580C]">X</span>Card
                        </span>
                      </div>
                    </div>

                    {/* 3D Slotted Acrylic Pedestal Base (Realistic Tabletop Foot) */}
                    <div className="relative -mt-1.5 flex flex-col items-center">
                      {/* Slot groove where acrylic plaque inserts */}
                      <div
                        className={`h-2 w-[238px] rounded-t-sm sm:w-[258px] ${standFinish === "white"
                          ? "bg-[#D6D3D1]"
                          : "bg-[#27272A]"
                          }`}
                      />
                      {/* Angled 3D trapezoidal acrylic base */}
                      <div
                        className={`h-5 w-[262px] rounded-b-xl border-x border-b shadow-[0_18px_30px_-6px_rgba(0,0,0,0.85)] sm:w-[284px] ${standFinish === "white"
                          ? "border-[#D6D3D1] bg-gradient-to-b from-[#F5F5F4] to-[#D6D3D1]"
                          : "border-white/15 bg-gradient-to-b from-[#2E2E32] to-[#141416]"
                          }`}
                        style={{
                          transform: "perspective(300px) rotateX(35deg)",
                        }}
                      />
                      {/* Soft tabletop contact shadow */}
                      <div
                        aria-hidden="true"
                        className="-mt-1 h-3 w-[240px] rounded-full bg-black/75 blur-md sm:w-[260px]"
                      />
                    </div>
                  </div>

                  {/* Bottom Hardware Spec Strip */}
                  <div className="relative z-10 mt-5 flex items-center justify-center border-t border-white/[0.08] pt-3.5 text-center text-[10.5px] font-medium tracking-wide text-[#71717A]">
                    Dual NXP NTAG215 NFC + QR &middot; UV Printed Acrylic &middot; Countertop Ready
                  </div>
                </>
              ) : (
                <>
                  {/* Studio Stage Header */}
                  <div className="relative z-10 mb-5 flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
                    <span className="inline-flex items-center gap-2 text-[#D4D4D8]">
                      <span className="size-2 rounded-full bg-[#EA580C]" />
                      Live Physical Card
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#141518] px-2.5 py-1 text-[9.5px] font-medium tracking-wider text-[#A1A1AA]">
                      ISO CR80 &middot; 85.6 &times; 54 mm
                    </span>
                  </div>

                  {/* 3D Interactive Physical Card */}
                  <div className="relative z-10 my-auto py-1">
                    <NfcCardPreview
                      finish={finish}
                      fullName={fullName}
                      jobTitle={jobTitle}
                      company={company}
                      flipped={flipped}
                      onToggleFlip={() => setFlipped((f) => !f)}
                      theme={xcardTheme}
                      customDesignUrl={customDesignUrl}
                      customDesignMode={customDesignMode}
                      showTextOnCustomDesign={showTextOnCustomDesign}
                    />
                  </div>

                  {/* Bottom Hardware Spec Strip */}
                  <div className="relative z-10 mt-5 flex items-center justify-center border-t border-white/[0.08] pt-3.5 text-center text-[10.5px] font-medium tracking-wide text-[#71717A]">
                    NXP NTAG215 Chip &middot; Waterproof &middot; Tap or Scan Ready
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT LINEUP (#lineup) */}
      <section
        id="lineup"
        className="border-t border-white/10 bg-[#080808] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-5">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                XCard Collection
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Choose your card, stand, or team pack
              </h2>
            </div>

            <div className="cx-no-scrollbar -mx-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:rounded-full sm:border sm:border-white/10 bg-[#111214] sm:p-1 sm:px-1 sm:pb-1">
              {(
                [
                  { id: "all", label: "All Collection", count: nfcProducts.length },
                  {
                    id: "cards",
                    label: "Smart Cards",
                    count: nfcProducts.filter(
                      (p) =>
                        !p.id.includes("stand") &&
                        !p.id.includes("sticker") &&
                        !p.id.includes("team") &&
                        !p.id.includes("bundle")
                    ).length,
                  },
                  {
                    id: "stands",
                    label: "Stands & Teams",
                    count: nfcProducts.filter(
                      (p) =>
                        (p.id.includes("stand") ||
                          p.id.includes("sticker") ||
                          p.id.includes("team")) &&
                        !p.id.includes("bundle")
                    ).length,
                  },
                  {
                    id: "bundles",
                    label: "Bundle Offers",
                    count: nfcProducts.filter((p) => p.id.includes("bundle"))
                      .length,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLineupTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${lineupTab === tab.id
                    ? "bg-[#EA580C] text-white shadow-sm"
                    : "text-[#A1A1AA] hover:text-white"
                    }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      lineupTab === tab.id
                        ? "bg-white/20 text-white"
                        : "bg-white/10 text-[#A1A1AA]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredLineup.map((product) => {
              const discountPct =
                product.compareAtPriceLkr &&
                  product.compareAtPriceLkr > product.priceLkr
                  ? Math.round(
                    (1 - product.priceLkr / product.compareAtPriceLkr) * 100
                  )
                  : null;
              const installmentLkr = Math.round(product.priceLkr / 3);
              const specsList =
                product.collectionHighlights ?? product.highlights.slice(0, 2);

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col items-center rounded-[26px] border border-white/[0.08] bg-[#111214] px-5 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C]/50 hover:shadow-xl sm:px-6 sm:py-7"
                >
                  {/* Top Meta Row: Free Profile Tag + Savings Badge */}
                  <div className="mb-3 flex w-full items-center justify-between gap-2">
                    {![
                      "cx-nfc-classic-white",
                      "cx-nfc-classic-black",
                      "cx-nfc-review-stand-white",
                      "cx-nfc-review-stand",
                    ].includes(product.id) ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E7E5E4] bg-[#F4F3F1] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#44403C]">
                        {product.id === "cx-nfc-team-pack"
                          ? "Free Team Dashboard"
                          : product.id === "cx-nfc-white-bundle" ||
                              product.id === "cx-nfc-black-bundle"
                            ? "Bundle Offer"
                            : "Free Profile"}
                      </span>
                    ) : (
                      <span />
                    )}
                    {discountPct ? (
                      <span className="rounded-full bg-[#EF4444] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">
                        SAVE {discountPct}%
                      </span>
                    ) : product.badge ? (
                      <span className="rounded-full bg-[#EA580C]/15 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#EA580C] uppercase">
                        {product.badge}
                      </span>
                    ) : (
                      <span />
                    )}
                  </div>

                  {/* Card Title & Subtitle */}
                  <Link
                    href={`/store/products/${product.slug}`}
                    className="text-lg font-bold tracking-tight text-white transition-colors hover:text-[#EA580C] sm:text-xl"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-xs font-medium text-[#A1A1AA] sm:text-sm">
                    {product.cardSubtitle ?? "Smart Business Card"}
                  </p>

                  {/* Floating Photorealistic Card Visual */}
                  {(() => {
                    const lightMap: Record<string, string> = {
                      "/store/xcard-classic-white.png":
                        "/store/xcard-classic-white-light.png",
                      "/store/xcard-classic-black.png":
                        "/store/xcard-classic-black-light.png",
                      "/store/xcard-company-card.png":
                        "/store/xcard-company-card-light.png",
                      "/store/xcard-metal.png":
                        "/store/xcard-metal-light.png",
                      "/store/xcard-custom-pvc.png":
                        "/store/xcard-custom-pvc-light.png",
                      "/store/xcard-bamboo.png":
                        "/store/xcard-bamboo-light.png",
                      "/store/xcard-review-stand.png":
                        "/store/xcard-review-stand-light.png",
                      "/store/xcard-review-stand-white.png":
                        "/store/xcard-review-stand-white-light.png",
                      "/store/xcard-review-sticker.png":
                        "/store/xcard-review-sticker-light.png",
                      "/store/xcard-white-stand-custom.png":
                        "/store/xcard-white-stand-custom-light.png",
                      "/store/xcard-black-stand-custom.png":
                        "/store/xcard-black-stand-custom-light.png",
                      "/store/xcard-team-pack.png":
                        "/store/xcard-team-pack-light-v2.png",
                    };
                    const lightMapById: Record<string, string> = {
                      "cx-nfc-classic-white": "/store/xcard-classic-white-light.png",
                      "cx-nfc-classic-black": "/store/xcard-classic-black-light.png",
                      "cx-nfc-company-card": "/store/xcard-company-card-light.png",
                      "cx-nfc-matte-metal": "/store/xcard-metal-light.png",
                      "cx-nfc-custom-pvc": "/store/xcard-custom-pvc-light.png",
                      "cx-nfc-bamboo": "/store/xcard-bamboo-light.png",
                      "cx-nfc-review-stand": "/store/xcard-review-stand-light.png",
                      "cx-nfc-review-stand-white": "/store/xcard-review-stand-white-light.png",
                      "cx-nfc-review-sticker": "/store/xcard-review-sticker-light.png",
                      "cx-nfc-white-stand-custom": "/store/xcard-white-stand-custom-light.png",
                      "cx-nfc-black-stand-custom": "/store/xcard-black-stand-custom-light.png",
                      "cx-nfc-team-pack": "/store/xcard-team-pack-light-v2.png",
                    };
                    const lightAsset =
                      lightMap[product.image] ?? lightMapById[product.id];
                    const useLightShowcase =
                      xcardTheme === "light" &&
                      !lightAsset &&
                      LIGHT_SHOWCASE_PATHS.has(product.image);
                    const hasPureLightAsset =
                      xcardTheme === "light" && Boolean(lightAsset);
                    const imgSrc =
                      xcardTheme === "light"
                        ? lightAsset ?? product.image
                        : product.darkVisual || product.image;

                    const isBundleProduct =
                      product.id === "cx-nfc-white-bundle" ||
                      product.id === "cx-nfc-black-bundle";
                    const bundleStandImg =
                      product.id === "cx-nfc-white-bundle"
                        ? "/store/xcard-white-stand-custom-light.png"
                        : "/store/xcard-black-stand-custom-light.png";
                    const bundleCardImg =
                      product.id === "cx-nfc-white-bundle"
                        ? "/store/xcard-classic-white-light.png"
                        : "/store/xcard-classic-black-light.png";

                    return (
                      <Link
                        href={`/store/products/${product.slug}`}
                        className={`my-4 flex h-48 sm:h-52 w-full items-center justify-center overflow-hidden rounded-2xl ${hasPureLightAsset || useLightShowcase || isBundleProduct
                          ? "bg-white"
                          : xcardTheme === "light"
                            ? "border border-[#E7E5E4] bg-[#F4F3F1]"
                            : ""
                          }`}
                      >
                        {isBundleProduct ? (
                          <div className="flex h-full w-full items-center justify-center gap-1.5 px-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]">
                            <img
                              src={bundleStandImg}
                              alt={`${product.name} Stand`}
                              className="h-40 w-[44%] object-contain sm:h-44"
                            />
                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#EA580C] text-sm font-extrabold text-white shadow-sm">
                              +
                            </span>
                            <img
                              src={bundleCardImg}
                              alt={`${product.name} Card`}
                              className="h-36 w-[46%] object-contain sm:h-40"
                            />
                          </div>
                        ) : useLightShowcase ? (
                          <div className="h-full w-full transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]">
                            <XCardLightShowcase imagePath={product.image} />
                          </div>
                        ) : (
                          <img
                            src={imgSrc}
                            alt={product.name}
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]"
                            style={
                              xcardTheme === "dark"
                                ? {
                                  maskImage:
                                    "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)",
                                  WebkitMaskImage:
                                    "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)",
                                }
                                : undefined
                            }
                          />
                        )}
                      </Link>
                    );
                  })()}

                  {/* Balanced Pricing Stack (aligned across all cards in row) */}
                  <div className="mt-1 flex w-full flex-col items-center">
                    <div className="flex min-h-[38px] flex-wrap items-baseline justify-center gap-2">
                      <p className="text-[28px] leading-none font-extrabold tracking-tight text-white">
                        {formatStorePrice(product.priceLkr, currency)}
                      </p>
                      {product.compareAtPriceLkr &&
                        product.compareAtPriceLkr > product.priceLkr && (
                          <span className="text-sm font-semibold text-[#F87171] line-through">
                            {formatStorePrice(
                              product.compareAtPriceLkr,
                              currency
                            )}
                          </span>
                        )}
                    </div>

                    <div className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-3.5 py-1.5 text-[11px] text-[#A1A1AA] shadow-2xs">
                      <span>
                        Pay in{" "}
                        <strong className="font-bold text-white">
                          3 &times; {formatStorePrice(installmentLkr, currency)}
                        </strong>
                      </span>
                      <span aria-hidden="true" className="text-[#D6D3D1]">
                        |
                      </span>
                      <span className="inline-flex items-center gap-1 font-extrabold tracking-wide text-white">
                        <img
                          src="/store/koko-icon.png"
                          alt="Koko"
                          className="h-3.5 w-auto object-contain mix-blend-multiply"
                        />
                        <span>KOKO</span>
                      </span>
                      <span className="rounded-full bg-[#16A34A]/10 px-1.5 py-0.5 text-[9.5px] font-bold text-[#15803D]">
                        0% Interest
                      </span>
                    </div>
                  </div>

                  {/* Clean Divided Highlights */}
                  <div className="mt-5 w-full border-t border-white/10 pt-4">
                    <ul className="mx-auto w-fit space-y-2 text-left text-xs font-medium text-[#D4D4D8] sm:text-[13px]">
                      {specsList.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-[#EA580C]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Full-Width CTA */}
                  <div className="mt-auto w-full pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderProduct(product)}
                      className={`flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold shadow-sm transition-all ${
                        xcardTheme === "light"
                          ? "bg-[#EA580C] text-white hover:bg-[#C2410C] hover:shadow-md"
                          : "bg-white text-[#0B0C0B] hover:bg-[#EA580C] hover:text-white"
                      }`}
                    >
                      <span>Place Order</span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* XCARD FOR TEAMS & ENTERPRISE (#enterprise) */}
      <section
        id="enterprise"
        className="border-t border-white/10 bg-[#0D0E0D] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-5">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#121312] p-5 sm:gap-8 sm:rounded-3xl sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                <Users className="size-4" />
                XCard for Teams &amp; Enterprise
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Centralized smart networking for your entire company
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A8A29E]">
                Eliminate recurring paper card reprinting. Manage employee
                profiles from one dashboard, track tap analytics, capture leads,
                and reassign physical cards anytime staff roles change.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                href="/xcard/teams"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] sm:w-auto"
              >
                Explore XCard for Teams
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/store/checkout?mode=quote&product=cx-nfc-team-pack"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/20 px-6 text-xs font-semibold text-white transition-colors hover:border-white sm:w-auto"
              >
                Request Team Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MODEL COMPARISON TABLE FOR AEO / BUYER CLARITY */}
      <section
        id="compare"
        className="border-t border-white/10 bg-[#080808] py-12 sm:py-16"
        aria-labelledby="compare-xcard-heading"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Side-by-Side Comparison
            </p>
            <h2
              id="compare-xcard-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Compare XCard Models
            </h2>
            <p className="mt-2.5 text-sm text-[#A8A29E]">
              Every XCard is a one-time purchase with zero mandatory monthly
              fees and universal iPhone &amp; Android compatibility.
            </p>
          </div>

          {/* Mobile Card Stack (no horizontal scroll) */}
          <div className="mt-6 grid grid-cols-1 gap-3 md:hidden">
            {XCARD_COMPARISON_MATRIX.map((row) => {
              const liveProduct = nfcProducts.find((p) => p.slug === row.slug);
              const livePriceLkr = liveProduct?.priceLkr ?? row.priceLkr;
              const liveCompareAtLkr = liveProduct?.compareAtPriceLkr;
              return (
                <div
                  key={`mobile-${row.slug}`}
                  className="rounded-2xl border border-white/10 bg-[#111214] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {row.model}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#A8A29E]">
                        {row.material}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-[#EA580C]">
                        {formatStorePrice(livePriceLkr, currency)}
                      </div>
                      {liveCompareAtLkr && liveCompareAtLkr > livePriceLkr && (
                        <div className="mt-0.5 flex items-center justify-end gap-1">
                          <span className="text-[11px] text-[#EF4444] line-through">
                            {formatStorePrice(liveCompareAtLkr, currency)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px]">
                    <span className="text-[#A1A1AA]">
                      <strong className="text-white">Best for:</strong>{" "}
                      {row.bestFor}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (liveProduct) {
                          setSelectedOrderProduct(liveProduct);
                        } else {
                          document
                            .getElementById("lineup")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-white transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <span className="font-semibold">View</span>
                      <ArrowRight className="size-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-white/10 bg-[#111214] md:block">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#0D0E0D] text-[11px] font-bold tracking-wider text-[#A8A29E] uppercase">
                  <th className="px-5 py-4">Model</th>
                  <th className="px-5 py-4">Material</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Monthly Fee</th>
                  <th className="px-5 py-4">Best For</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {XCARD_COMPARISON_MATRIX.map((row) => {
                  const liveProduct = nfcProducts.find(
                    (p) => p.slug === row.slug
                  );
                  const livePriceLkr = liveProduct?.priceLkr ?? row.priceLkr;
                  const liveCompareAtLkr = liveProduct?.compareAtPriceLkr;
                  return (
                    <tr
                      key={row.slug}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-5 py-4 font-bold text-white">
                        {row.model}
                      </td>
                      <td className="px-5 py-4 text-[#D6D3D1]">
                        {row.material}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#EA580C]">
                        <div>{formatStorePrice(livePriceLkr, currency)}</div>
                        {liveCompareAtLkr && liveCompareAtLkr > livePriceLkr && (
                          <div className="mt-0.5 flex items-center gap-1.5">
                            <span className="text-[11px] font-medium text-[#EF4444] line-through">
                              {formatStorePrice(liveCompareAtLkr, currency)}
                            </span>
                            <span className="rounded bg-[#EF4444] px-1 py-0.5 text-[9.5px] font-bold text-white">
                              -
                              {Math.round(
                                ((liveCompareAtLkr - livePriceLkr) /
                                  liveCompareAtLkr) *
                                100
                              )}
                              %
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4 text-[#A8A29E]">
                        {row.monthlyFee}
                      </td>
                      <td className="px-5 py-4 text-[#A1A1AA]">
                        {row.bestFor}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            if (liveProduct) {
                              setSelectedOrderProduct(liveProduct);
                            } else {
                              document
                                .getElementById("lineup")
                                ?.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-white transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
                        >
                          <span className="text-xs font-semibold">View</span>
                          <ArrowRight className="size-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ (#faq) */}
      <section id="faq" className="border-t border-white/10 bg-[#080808] py-16">
        <div className="mx-auto max-w-[840px] px-5">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {XCARD_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-white/10 bg-[#121312] px-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-white transition-colors hover:text-[#EA580C] [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-base leading-none text-zinc-400 transition-transform duration-200 group-open:rotate-45 group-open:text-[#EA580C]"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-4 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <XCardOrderModal
        product={selectedOrderProduct}
        open={Boolean(selectedOrderProduct)}
        onOpenChange={(open) => {
          if (!open) setSelectedOrderProduct(null);
        }}
      />
    </div>
  );
}
