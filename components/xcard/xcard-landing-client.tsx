"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  ImagePlus,
  Leaf,
  MessageCircle,
  Pencil,
  PlayCircle,
  QrCode,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Trash2,
  Upload,
  Users,
  Wifi,
} from "lucide-react";
import { toast } from "sonner";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";
import { getProductById, getProductsByCategory } from "@/lib/store/catalog";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { XCardPhoneMockup } from "./xcard-phone-mockup";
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

// XCARD_FAQS is imported from @/lib/store/xcard-data for RSC compatibility

export function XCardLandingClient() {
  const { currency, addToCart } = useStore();
  const [finish, setFinish] = useState<NfcCardFinish>("metal");
  const [fullName, setFullName] = useState("Kavishka Perera");
  const [jobTitle, setJobTitle] = useState("Executive Director");
  const [company, setCompany] = useState("CreativeX Technology");
  const [phone, setPhone] = useState(CONTACT_PHONE);
  const [email, setEmail] = useState(CONTACT_EMAIL);
  const [flipped, setFlipped] = useState(false);
  const [lineupTab, setLineupTab] = useState<"all" | "cards" | "stands">("all");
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

  const nfcProducts = useMemo(
    () => getProductsByCategory("nfc-business-cards"),
    []
  );

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("card");
    if (!slug) return;
    const match = nfcProducts.find((p) => p.slug === slug);
    if (!match) return;
    const timer = window.setTimeout(() => {
      setLineupTab("all");
      setSelectedOrderProduct(match);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [nfcProducts]);

  const filteredLineup = useMemo(() => {
    const standAndTeamIds = new Set([
      "cx-nfc-review-stand-white",
      "cx-nfc-review-stand",
      "cx-nfc-review-sticker",
      "cx-nfc-white-stand-custom",
      "cx-nfc-black-stand-custom",
      "cx-nfc-team-pack",
    ]);
    if (lineupTab === "cards") {
      return nfcProducts.filter((p) => !standAndTeamIds.has(p.id));
    }
    if (lineupTab === "stands") {
      return nfcProducts.filter((p) => standAndTeamIds.has(p.id));
    }
    return nfcProducts;
  }, [lineupTab, nfcProducts]);
  const finishMeta = getFinishMeta(finish);
  const selectedProduct = getProductById(finishMeta.productId);

  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");
  const whatsappDesignHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello CreativeX XCard Team,\nI'd like to order a custom XCard:\n• Finish: ${finishMeta.label}\n• Name: ${fullName}\n• Role: ${jobTitle}\n• Company: ${company}\n• Phone: ${phone}\n• Email: ${email}${
      customDesignName
        ? `\n• Custom Design (${customDesignMode === "full" ? "Full Card" : "Logo Only"}): ${customDesignName}`
        : ""
    }`
  )}`;

  return (
    <div className="bg-[#080808] text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-l from-[#F8F9FB] via-[#F2F3F5] to-[#E7E8EA] text-[#111111]">
        {/* Full-bleed Studio Product Photograph on Desktop Left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[60%] lg:block"
        >
          <img
            src="/store/xcard-hero-studio.jpg"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          {/* Seamless right fade into hero copy background */}
          <div className="absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-[#F4F5F7] via-[#F4F5F7]/80 to-transparent" />
          {/* Subtle bottom fade for trust bar readability */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/15 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-10 pb-8 lg:pt-16 lg:pb-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Mobile / Tablet Studio Product Image (Top / Left) */}
            <div className="lg:hidden">
              <div className="overflow-hidden rounded-3xl border border-black/8 shadow-xl">
                <img
                  src="/store/xcard-hero-studio.jpg"
                  alt="XCard Smart NFC Business Card and Digital Profile on iPhone"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Right Copy Column */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FED7AA] bg-[#FFF1E6] px-4 py-1.5 text-xs font-semibold text-[#171716] shadow-xs">
                <Wifi className="size-3.5 rotate-90 text-[#EA580C]" />
                <span>NFC Business Card</span>
              </div>

              <h1 className="mt-5 text-4xl leading-[1.06] font-extrabold tracking-tight text-[#111111] sm:text-5xl lg:text-[3.5rem]">
                Sri Lanka&apos;s No. 1
                <br />
                Smart <span className="text-[#EA580C]">Business Card</span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#44403C] sm:text-[15px]">
                Share your contact details, social links, portfolio and more
                with a single tap or scan. No app needed. Update anytime and
                impress every time with one XCard.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#customize"
                  style={{ color: "#FFFFFF" }}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#EA580C] px-7 text-sm font-semibold !text-white shadow-[0_12px_26px_-8px_rgba(234,88,12,0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105"
                >
                  <span>Get Your XCard</span>
                  <ArrowRight className="size-4 text-white" />
                </a>
                <a
                  href="#how-it-works"
                  style={{ color: "#111111" }}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[#171716]/25 bg-white/90 px-6 text-sm font-semibold !text-[#111111] shadow-xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#171716] hover:bg-white"
                >
                  <PlayCircle className="size-4 text-[#EA580C]" />
                  <span>See How It Works</span>
                </a>
              </div>

              {/* 3 Feature Highlights */}
              <div className="mt-9 grid max-w-md grid-cols-3 gap-3">
                <div className="flex flex-col items-center rounded-2xl border border-black/6 bg-white/80 px-2.5 py-3.5 text-center shadow-xs backdrop-blur-sm">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#EA580C]">
                    <Wifi className="size-5" />
                  </div>
                  <p className="mt-2.5 text-[11px] leading-snug font-semibold text-[#171716] sm:text-xs">
                    Tap &amp; Share
                    <br />
                    with NFC
                  </p>
                </div>
                <div className="flex flex-col items-center rounded-2xl border border-black/6 bg-white/80 px-2.5 py-3.5 text-center shadow-xs backdrop-blur-sm">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#EA580C]">
                    <Pencil className="size-5" />
                  </div>
                  <p className="mt-2.5 text-[11px] leading-snug font-semibold text-[#171716] sm:text-xs">
                    Update Anytime
                    <br />
                    in Real-Time
                  </p>
                </div>
                <div className="flex flex-col items-center rounded-2xl border border-black/6 bg-white/80 px-2.5 py-3.5 text-center shadow-xs backdrop-blur-sm">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#EA580C]">
                    <BarChart3 className="size-5" />
                  </div>
                  <p className="mt-2.5 text-[11px] leading-snug font-semibold text-[#171716] sm:text-xs">
                    Professional &amp;
                    <br />
                    Modern
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Frosted Trust Bar */}
          <div className="mt-10 rounded-2xl border border-white/60 bg-white/80 px-6 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-md lg:mt-14 sm:rounded-full">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-xs font-semibold text-[#171716] sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-[#EA580C]" />
                No App Required
              </span>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-black/15 sm:inline-block"
              />
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-[#EA580C]" />
                iOS &amp; Android Compatible
              </span>
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-black/15 sm:inline-block"
              />
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-[#EA580C]" />
                Islandwide Sri Lanka Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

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

      {/* LIVE CARD CUSTOMIZER (#customize) */}
      <section
        id="customize"
        className="border-t border-white/10 bg-[#0D0E0D] py-16"
      >
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/10 bg-[#121312] p-6 sm:p-10 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                Live XCard Studio
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Customize Your Smart Card
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                Changes preview live on both the physical XCard and the
                interactive mobile profile above.
              </p>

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
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  aria-label="Upload custom card design or logo"
                  onChange={(e) =>
                    handleDesignUpload(e.target.files?.[0] ?? null)
                  }
                  className="sr-only"
                />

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
                    className={`flex w-full items-center gap-3.5 rounded-xl border border-dashed px-4 py-3 text-left transition-colors ${
                      isDragActive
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
                            className={`flex h-7 items-center px-2.5 transition-colors ${
                              idx === 0 ? "border-r border-white/10" : ""
                            } ${
                              customDesignMode === mode.id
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
                          className={`inline-flex h-7 items-center rounded-lg border px-2.5 transition-colors ${
                            showTextOnCustomDesign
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
                        `${finishMeta.label} · ${fullName.trim() || "Custom"}${
                          customDesignName
                            ? ` · Custom ${
                                customDesignMode === "full" ? "Artwork" : "Logo"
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
                    <MessageCircle className="size-4 text-[#22C55E]" />
                    Order Custom Design via WhatsApp
                  </a>
                </div>
              )}
            </div>

            {/* Right Card Stage */}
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
                  theme="dark"
                  customDesignUrl={customDesignUrl}
                  customDesignMode={customDesignMode}
                  showTextOnCustomDesign={showTextOnCustomDesign}
                />
              </div>

              {/* Bottom Hardware Spec Strip */}
              <div className="relative z-10 mt-5 flex items-center justify-center border-t border-white/[0.08] pt-3.5 text-center text-[10.5px] font-medium tracking-wide text-[#71717A]">
                NXP NTAG215 Chip &middot; Waterproof &middot; Tap or Scan Ready
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT LINEUP (#lineup) */}
      <section
        id="lineup"
        className="border-t border-white/10 bg-[#080808] py-16"
      >
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                XCard Collection
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Choose your card, stand, or team pack
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "All Collection" },
                  { id: "cards", label: "Smart Cards" },
                  { id: "stands", label: "Stands & Teams" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLineupTab(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${lineupTab === tab.id
                    ? "bg-[#EA580C] text-white"
                    : "border border-white/10 bg-[#111214] text-[#A1A1AA] hover:text-white"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="group flex flex-col items-center rounded-[24px] border border-white/[0.08] bg-[#111214] px-6 py-8 text-center transition-colors hover:border-[#EA580C]/50"
                >
                  {/* Card Title & Subtitle */}
                  <Link
                    href={`/store/products/${product.slug}`}
                    className="text-xl font-bold tracking-tight text-white transition-colors hover:text-[#EA580C]"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {product.cardSubtitle ?? "Smart Business Card"}
                  </p>

                  {/* Floating Photorealistic Card Visual */}
                  <Link
                    href={`/store/products/${product.slug}`}
                    className="my-4 flex h-48 sm:h-52 w-full items-center justify-center overflow-hidden rounded-xl"
                  >
                    <img
                      src={product.darkVisual || product.image}
                      alt={product.name}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]"
                      style={{
                        maskImage:
                          "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)",
                        WebkitMaskImage:
                          "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)",
                      }}
                    />
                  </Link>

                  {/* Pricing Stack */}
                  <div className="mt-1">
                    <p className="text-3xl font-extrabold tracking-tight text-white">
                      {formatStorePrice(product.priceLkr, currency)}
                    </p>

                    {product.compareAtPriceLkr && (
                      <div className="mt-1.5 flex items-center justify-center gap-2">
                        <span className="text-sm font-semibold text-[#F87171] line-through">
                          {formatStorePrice(
                            product.compareAtPriceLkr,
                            currency
                          )}
                        </span>
                        {discountPct && (
                          <span className="rounded-md bg-[#EF4444] px-2 py-0.5 text-[11px] font-bold text-white">
                            -{discountPct}%
                          </span>
                        )}
                      </div>
                    )}

                    <p className="mt-2 text-xs text-[#A1A1AA]">
                      or 3 &times; {formatStorePrice(installmentLkr, currency)}{" "}
                      <span className="text-[#71717A]">
                        &middot; COD / Bank Transfer
                      </span>
                    </p>
                  </div>

                  {/* Concise Centered Highlights */}
                  <ul className="mt-5 space-y-1.5 text-sm text-[#D4D4D8]">
                    {specsList.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center justify-center gap-2"
                      >
                        <Check className="size-4 shrink-0 text-[#A1A1AA]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Full-Width Crisp White CTA */}
                  <div className="mt-auto w-full pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderProduct(product)}
                      className="flex h-12 w-full items-center justify-center rounded-xl bg-white text-sm font-bold text-[#0B0C0B] transition-colors hover:bg-[#EA580C] hover:text-white"
                    >
                      Place Order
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
        className="border-t border-white/10 bg-[#0D0E0D] py-16"
      >
        <div className="mx-auto max-w-[1280px] px-5">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-[#121312] p-8 lg:flex-row lg:items-center">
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
            <div className="flex flex-wrap gap-3">
              <Link
                href="/xcard/teams"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Explore XCard for Teams
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/store/checkout?mode=quote&product=cx-nfc-team-pack"
                className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-xs font-semibold text-white transition-colors hover:border-white"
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
        className="border-t border-white/10 bg-[#080808] py-16"
        aria-labelledby="compare-xcard-heading"
      >
        <div className="mx-auto max-w-[1280px] px-5">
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

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#111214]">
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
                {XCARD_COMPARISON_MATRIX.map((row) => (
                  <tr
                    key={row.slug}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-bold text-white">
                      {row.model}
                    </td>
                    <td className="px-5 py-4 text-[#D6D3D1]">{row.material}</td>
                    <td className="px-5 py-4 font-semibold text-[#EA580C]">
                      {formatStorePrice(row.priceLkr, currency)}
                    </td>
                    <td className="px-5 py-4 text-[#A8A29E]">
                      {row.monthlyFee}
                    </td>
                    <td className="px-5 py-4 text-[#A1A1AA]">{row.bestFor}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          const target = nfcProducts.find(
                            (p) => p.slug === row.slug
                          );
                          if (target) {
                            setSelectedOrderProduct(target);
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
                ))}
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

          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {XCARD_FAQS.map((item, idx) => (
              <AccordionItem
                key={item.q}
                value={`faq-${idx}`}
                className="rounded-2xl border border-white/10 bg-[#121312] px-5"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-semibold text-white hover:text-[#EA580C] hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-xs leading-relaxed text-[#A8A29E] sm:text-sm">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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
