"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
  Link2,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Share2,
  Smartphone,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { formatStorePrice } from "@/lib/store/currency";
import type { StoreProduct } from "@/lib/store/types";
import { useStore } from "@/components/store/store-provider";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const XCARD_LIGHT_ASSET_MAP: Record<string, string> = {
  "/store/xcard-classic-white.png": "/store/xcard-classic-white-light.png",
  "/store/xcard-classic-black.png": "/store/xcard-classic-black-light.png",
  "/store/xcard-company-card.png": "/store/xcard-company-card-light.png",
  "/store/xcard-metal.png": "/store/xcard-metal-light.png",
  "/store/xcard-custom-pvc.png": "/store/xcard-custom-pvc-light.png",
  "/store/xcard-bamboo.png": "/store/xcard-bamboo-light.png",
  "/store/xcard-review-stand.png": "/store/xcard-review-stand-light.png",
  "/store/xcard-review-stand-white.png": "/store/xcard-review-stand-white-light.png",
  "/store/xcard-review-sticker.png": "/store/xcard-review-sticker-light.png",
  "/store/xcard-white-stand-custom.png": "/store/xcard-white-stand-custom-light.png",
  "/store/xcard-black-stand-custom.png": "/store/xcard-black-stand-custom-light.png",
  "/store/xcard-team-pack.png": "/store/xcard-team-pack-light-v2.png",
};

function resolveModalCardImage(src: string): string {
  if (
    typeof document !== "undefined" &&
    document.documentElement.dataset.xcardTheme === "dark"
  ) {
    return src;
  }
  return XCARD_LIGHT_ASSET_MAP[src] ?? src;
}

interface SwatchOption {
  label: string;
  hex: string;
  image?: string;
}

function getProductSwatches(product: StoreProduct): SwatchOption[] {
  switch (product.id) {
    case "cx-nfc-classic-white":
      return [{ label: "White", hex: "#E5E4DF", image: "/store/xcard-classic-white.png" }];
    case "cx-nfc-classic-black":
      return [{ label: "Matte Black", hex: "#1C1C1E", image: "/store/xcard-classic-black.png" }];
    case "cx-nfc-company-card":
      return [
        { label: "Matte Black", hex: "#1C1C1E", image: "/store/xcard-company-card.png" },
      ];
    case "cx-nfc-custom-pvc":
      return [
        { label: "Brand Orange", hex: "#EA580C", image: "/store/xcard-custom-pvc.png" },
        { label: "Obsidian Black", hex: "#171716", image: "/store/xcard-custom-pvc-black.png" },
        { label: "Clean White", hex: "#F5F4F2", image: "/store/xcard-custom-pvc-white.png" },
      ];
    case "cx-nfc-bamboo-eco":
      return [{ label: "Natural Bamboo", hex: "#D5B895", image: "/store/xcard-bamboo.png" }];
    case "cx-nfc-matte-metal":
      return [{ label: "Brushed Obsidian", hex: "#18181B", image: "/store/xcard-metal.png" }];
    case "cx-nfc-review-stand-white":
      return [
        { label: "Clean White", hex: "#F5F4F2", image: "/store/xcard-review-stand-white.png" },
        { label: "Matte Black", hex: "#18181B", image: "/store/xcard-review-stand.png" },
      ];
    case "cx-nfc-review-stand":
      return [
        { label: "Matte Black", hex: "#18181B", image: "/store/xcard-review-stand.png" },
        { label: "Clean White", hex: "#F5F4F2", image: "/store/xcard-review-stand-white.png" },
      ];
    case "cx-nfc-review-sticker":
      return [
        { label: "White & Black Set", hex: "#F5F4F2", image: "/store/xcard-review-sticker.png" },
      ];
    case "cx-nfc-white-stand-custom":
      return [
        { label: "Clean White", hex: "#F5F4F2", image: "/store/xcard-white-stand-custom.png" },
        { label: "Matte Black", hex: "#18181B", image: "/store/xcard-black-stand-custom.png" },
      ];
    case "cx-nfc-black-stand-custom":
      return [
        { label: "Matte Black", hex: "#18181B", image: "/store/xcard-black-stand-custom.png" },
        { label: "Clean White", hex: "#F5F4F2", image: "/store/xcard-white-stand-custom.png" },
      ];
    case "cx-nfc-team-pack":
      return [
        { label: "Mixed Corporate", hex: "#EA580C", image: "/store/xcard-team-pack.png" },
        { label: "All Matte Black", hex: "#18181B", image: "/store/xcard-classic-black.png" },
      ];
    default:
      return [{ label: "Standard", hex: "#18181B" }];
  }
}

interface GallerySlide {
  id: string;
  kind: "image" | "photo" | "profile" | "pro-profile";
  src?: string;
  label: string;
}

interface ProfileThemeConfig {
  id: "orange" | "obsidian" | "sage";
  caption: string;
  frameBg: string;
  headerGradient: string;
  accentBg: string;
  accentText: string;
}

const PROFILE_THEMES: Record<ProfileThemeConfig["id"], ProfileThemeConfig> = {
  orange: {
    id: "orange",
    caption: "Standard Profile · Burnt Orange",
    frameBg: "#EA580C",
    headerGradient: "linear-gradient(135deg, #FB923C 0%, #EA580C 100%)",
    accentBg: "#EA580C",
    accentText: "#FFFFFF",
  },
  obsidian: {
    id: "obsidian",
    caption: "Executive Profile · Obsidian",
    frameBg: "#27272A",
    headerGradient: "linear-gradient(135deg, #3F3F46 0%, #18181B 100%)",
    accentBg: "#18181B",
    accentText: "#FFFFFF",
  },
  sage: {
    id: "sage",
    caption: "Eco Profile · Forest Sage",
    frameBg: "#15803D",
    headerGradient: "linear-gradient(135deg, #22C55E 0%, #15803D 100%)",
    accentBg: "#15803D",
    accentText: "#FFFFFF",
  },
};

export function XCardOrderModal({
  product,
  open,
  onOpenChange,
}: {
  product: StoreProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { currency, addToCart } = useStore();

  const [prevProductId, setPrevProductId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [cardFinish, setCardFinish] = useState<"gloss" | "matte">("gloss");
  const [hasDesign, setHasDesign] = useState<"no" | "yes">("yes");
  const [reviewType, setReviewType] = useState<"sticker" | "card">("card");
  const [profileTab, setProfileTab] = useState<"about" | "company" | "gallery">(
    "about"
  );
  const [profileTheme, setProfileTheme] =
    useState<ProfileThemeConfig["id"]>("orange");

  if ((product?.id ?? null) !== prevProductId) {
    setPrevProductId(product?.id ?? null);
    setQuantity(1);
    setActiveSlideIndex(0);
    setSelectedColorIndex(0);
    setCardFinish("gloss");
    setHasDesign("yes");
    setReviewType("card");
    setProfileTab("about");
    setProfileTheme("orange");
  }

  const swatches = useMemo(
    () => (product ? getProductSwatches(product) : []),
    [product]
  );
  const activeSwatch = swatches[selectedColorIndex] ?? swatches[0];

  const slides = useMemo<GallerySlide[]>(() => {
    if (!product) return [];
    if (product.id === "cx-nfc-review-sticker") {
      return [
        {
          id: "primary",
          kind: "image",
          src: "/store/xcard-review-sticker.png",
          label: "XCard Review Card & 3M Sticker",
        },
        {
          id: "google",
          kind: "photo",
          src: "/store/xcard-review-google.png",
          label: "Google Review Card Preview",
        },
        {
          id: "tripadvisor",
          kind: "photo",
          src: "/store/xcard-review-tripadvisor.png",
          label: "Tripadvisor Review Card Preview",
        },
        {
          id: "trustpilot",
          kind: "photo",
          src: "/store/xcard-review-trustpilot.png",
          label: "Trustpilot Review Card Preview",
        },
      ];
    }
    if (
      product.id === "cx-nfc-review-stand-white" ||
      product.id === "cx-nfc-review-stand"
    ) {
      return [
        {
          id: "primary",
          kind: "image",
          src: activeSwatch?.image || product.darkVisual || product.image,
          label: activeSwatch
            ? `${product.name} — ${activeSwatch.label}`
            : product.name,
        },
        {
          id: "stand-detail",
          kind: "photo",
          src: "/store/xcard-stand-detail.png",
          label: "XCard Review Stand — Angled View",
        },
        {
          id: "stand-tap-scan",
          kind: "photo",
          src: "/store/xcard-stand-tap-scan.png",
          label: "No App Required — Tap or Scan",
        },
      ];
    }
    if (
      product.id === "cx-nfc-white-stand-custom" ||
      product.id === "cx-nfc-black-stand-custom"
    ) {
      return [
        {
          id: "primary",
          kind: "image",
          src: activeSwatch?.image || product.darkVisual || product.image,
          label: activeSwatch
            ? `${product.name} — ${activeSwatch.label}`
            : product.name,
        },
        {
          id: "custom-stand-specs",
          kind: "photo",
          src: "/store/xcard-custom-stand-specs.png",
          label: "XCard Custom Stand — Dimensions & NFC Specs",
        },
        {
          id: "stand-tap-scan",
          kind: "photo",
          src: "/store/xcard-stand-tap-scan.png",
          label: "No App Required — Tap or Scan",
        },
      ];
    }
    return [
      {
        id: "primary",
        kind: "image",
        src: activeSwatch?.image || product.darkVisual || product.image,
        label: activeSwatch
          ? `${product.name} — ${activeSwatch.label}`
          : product.name,
      },
      {
        id: "tap-demo",
        kind: "photo",
        src: "/store/xcard-tap-demo.jpg",
        label: "Share all your details with a Simple Tap or Scan",
      },
      {
        id: "profile",
        kind: "profile",
        label: "Digital Profile Preview",
      },
      {
        id: "pro-profile",
        kind: "pro-profile",
        label: "PRO Digital Profile Preview",
      },
    ];
  }, [product, activeSwatch]);

  if (!product) return null;

  const isCustomCard = product.id === "cx-nfc-custom-pvc";
  const isReviewSticker = product.id === "cx-nfc-review-sticker";
  const isCustomStand =
    product.id === "cx-nfc-white-stand-custom" ||
    product.id === "cx-nfc-black-stand-custom";
  const activeSlide = slides[activeSlideIndex] ?? slides[0];
  const discountPct =
    product.compareAtPriceLkr && product.compareAtPriceLkr > product.priceLkr
      ? Math.round((1 - product.priceLkr / product.compareAtPriceLkr) * 100)
      : null;
  const installmentLkr = Math.round(product.priceLkr / 3);
  const highlights =
    product.collectionHighlights ?? product.highlights.slice(0, 2);

  const buildSelectedOptions = () => {
    if (isReviewSticker) {
      return reviewType === "sticker"
        ? "Type: Sticker (3M Adhesive)"
        : "Type: Card";
    }
    if (isCustomCard) {
      return `${activeSwatch?.label ?? "Brand Orange"} · ${
        cardFinish === "gloss" ? "Gloss Finish" : "Matte Finish"
      } · Design: ${hasDesign === "yes" ? "Yes I Have" : "No I Haven't"}`;
    }
    if (isCustomStand) {
      return `${activeSwatch?.label ?? "Custom"} · Design: ${
        hasDesign === "yes" ? "Yes I Have" : "No I Haven't"
      }`;
    }
    if (swatches.length > 1 && activeSwatch) {
      return activeSwatch.label;
    }
    return undefined;
  };

  const selectedImage =
    activeSwatch?.image || product.darkVisual || product.image;

  const handleBuyNow = () => {
    addToCart(
      product.id,
      quantity,
      false,
      buildSelectedOptions(),
      selectedImage
    );
    onOpenChange(false);
    router.push("/store/checkout");
  };

  const handleAddToCart = () => {
    addToCart(
      product.id,
      quantity,
      false,
      buildSelectedOptions(),
      selectedImage
    );
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="cx-xcard-shell w-[calc(100%-1rem)] max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#141417] p-4 text-white shadow-2xl sm:w-[calc(100%-1.5rem)] sm:max-w-[920px] sm:rounded-[24px] sm:p-7"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-7">
          {/* Left Column: Vertical Thumbnails + Main Product Stage */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row md:col-span-6">
            {/* Thumbnail Rail */}
            <div className="flex flex-row items-center justify-center gap-2 sm:flex-col sm:justify-start">
              <button
                type="button"
                onClick={() =>
                  setActiveSlideIndex(
                    (idx) => (idx - 1 + slides.length) % slides.length
                  )
                }
                aria-label="Previous image"
                className="hidden sm:flex size-7 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
              >
                <ChevronUp className="size-4" />
              </button>

              <div className="cx-no-scrollbar flex flex-row gap-2 overflow-x-auto sm:flex-col sm:overflow-visible">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={slide.label}
                      className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-colors sm:size-14 ${slide.kind === "photo" || slide.kind === "pro-profile"
                        ? "bg-white p-0"
                        : "p-1"
                        } ${isActive
                          ? "border-white bg-[#1D1E22]"
                          : "border-white/10 bg-[#18191D] hover:border-white/30"
                        }`}
                    >
                      {slide.kind === "photo" && slide.src ? (
                        <img
                          src={slide.src}
                          alt={slide.label}
                          className="h-full w-full object-cover"
                        />
                      ) : slide.kind === "image" && slide.src ? (
                        <img
                          src={resolveModalCardImage(slide.src)}
                          alt={slide.label}
                          className="h-full w-full object-contain"
                        />
                      ) : slide.kind === "pro-profile" ? (
                        <div className="relative h-full w-full">
                          <img
                            src="/store/xcard-pro-portrait.jpg"
                            alt={slide.label}
                            className="h-full w-full object-cover object-top"
                          />
                          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/75 via-transparent to-transparent pb-1">
                            <span className="rounded bg-[#141413]/90 px-1 py-0.5 text-[7px] font-extrabold tracking-wider text-white">
                              PRO
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center text-[#EA580C]">
                          <Smartphone className="size-5" />
                          <span className="mt-0.5 text-[8px] font-bold text-white">
                            STD UI
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveSlideIndex((idx) => (idx + 1) % slides.length)
                }
                aria-label="Next image"
                className="hidden sm:flex size-7 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
              >
                <ChevronDown className="size-4" />
              </button>
            </div>

            {/* Main Showcase Box */}
            <div
              className={`relative flex aspect-square flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/10 ${activeSlide?.kind === "photo"
                ? "bg-white p-0"
                : activeSlide?.kind === "profile" ||
                  activeSlide?.kind === "pro-profile"
                  ? "bg-white p-3.5"
                  : "bg-[#111214] p-2"
                }`}
            >
              {activeSlide?.kind === "photo" && activeSlide.src ? (
                <img
                  src={activeSlide.src}
                  alt={activeSlide.label}
                  className="h-full w-full object-cover"
                />
              ) : activeSlide?.kind === "image" && activeSlide.src ? (
                <img
                  src={resolveModalCardImage(activeSlide.src)}
                  alt={activeSlide.label}
                  className="h-full w-full object-contain"
                  style={
                    typeof document !== "undefined" &&
                    document.documentElement.dataset.xcardTheme === "dark"
                      ? {
                          maskImage:
                            "radial-gradient(ellipse 50% 50% at 50% 50%, #000 64%, transparent 100%)",
                          WebkitMaskImage:
                            "radial-gradient(ellipse 50% 50% at 50% 50%, #000 64%, transparent 100%)",
                        }
                      : undefined
                  }
                />
              ) : activeSlide?.kind === "profile" ? (
                (() => {
                  const themeIds: ProfileThemeConfig["id"][] = [
                    "obsidian",
                    "orange",
                    "sage",
                  ];
                  const sideThemes = themeIds.filter(
                    (id) => id !== profileTheme
                  );
                  const leftTheme = PROFILE_THEMES[sideThemes[0]];
                  const rightTheme = PROFILE_THEMES[sideThemes[1]];
                  const activeTheme = PROFILE_THEMES[profileTheme];

                  return (
                    <div className="flex h-full w-full flex-col items-center justify-between text-[#141413] select-none">
                      {/* Header */}
                      <div className="text-center leading-tight">
                        <p className="text-[11px] font-medium text-[#44403C]">
                          Fully Customizable
                        </p>
                        <p className="text-[15px] font-extrabold tracking-tight text-[#141413]">
                          Digital Profile
                        </p>
                      </div>

                      {/* 3-Card Layered Theme Showcase */}
                      <div className="relative flex w-full flex-1 items-center justify-center py-1">
                        {/* Left Peeking Theme Card */}
                        <button
                          type="button"
                          onClick={() => setProfileTheme(leftTheme.id)}
                          aria-label={`Preview ${leftTheme.caption}`}
                          className="absolute left-3 h-[212px] w-[142px] -translate-x-1 rounded-[14px] p-[4px] opacity-85 shadow-md transition-transform hover:-translate-x-2 sm:left-6"
                          style={{ backgroundColor: leftTheme.frameBg }}
                        >
                          <div className="flex h-full flex-col overflow-hidden rounded-[10px] bg-[#F4F3F1] text-left">
                            <div
                              className="h-10 w-full opacity-75"
                              style={{ background: leftTheme.headerGradient }}
                            />
                            <div className="space-y-1.5 p-2 text-[6.5px] text-[#78716C]">
                              <div className="h-1.5 w-12 rounded bg-[#D6D3D1]" />
                              <div className="h-1 w-16 rounded bg-[#E7E5E4]" />
                              <div className="mt-2 h-3 w-full rounded bg-[#E7E5E4]" />
                              <div className="h-3 w-full rounded bg-[#E7E5E4]" />
                            </div>
                          </div>
                        </button>

                        {/* Right Peeking Theme Card */}
                        <button
                          type="button"
                          onClick={() => setProfileTheme(rightTheme.id)}
                          aria-label={`Preview ${rightTheme.caption}`}
                          className="absolute right-3 h-[212px] w-[142px] translate-x-1 rounded-[14px] p-[4px] opacity-85 shadow-md transition-transform hover:translate-x-2 sm:right-6"
                          style={{ backgroundColor: rightTheme.frameBg }}
                        >
                          <div className="flex h-full flex-col overflow-hidden rounded-[10px] bg-[#F4F3F1] text-left">
                            <div
                              className="h-10 w-full opacity-75"
                              style={{ background: rightTheme.headerGradient }}
                            />
                            <div className="space-y-1.5 p-2 text-[6.5px] text-[#78716C]">
                              <div className="h-1.5 w-12 rounded bg-[#D6D3D1]" />
                              <div className="h-1 w-16 rounded bg-[#E7E5E4]" />
                              <div className="mt-2 h-3 w-full rounded bg-[#E7E5E4]" />
                              <div className="h-3 w-full rounded bg-[#E7E5E4]" />
                            </div>
                          </div>
                        </button>

                        {/* Center Featured Card */}
                        <div
                          className="relative z-10 flex h-[268px] w-[184px] flex-col overflow-hidden rounded-[16px] p-[5px] shadow-xl transition-colors"
                          style={{ backgroundColor: activeTheme.frameBg }}
                        >
                          <div className="flex h-full flex-col overflow-hidden rounded-[12px] bg-[#F6F5F3] text-[#141413]">
                            {/* Soft Gradient Cover */}
                            <div
                              className="h-12 shrink-0"
                              style={{ background: activeTheme.headerGradient }}
                            />

                            {/* Overlapping Avatar + CX Badge */}
                            <div className="-mt-6 flex flex-col items-center px-2.5 text-center">
                              <div className="relative flex size-10 items-center justify-center rounded-full border-2 border-[#F6F5F3] bg-[#141413] text-[10px] font-extrabold text-white shadow-xs">
                                KP
                                <span className="absolute -right-1 -bottom-0.5 flex size-4 items-center justify-center rounded-full border border-white bg-[#FAF9F7] text-[6.5px] font-black text-[#141413]">
                                  C
                                  <span style={{ color: activeTheme.frameBg }}>
                                    X
                                  </span>
                                </span>
                              </div>
                              <p className="mt-1 text-[10px] leading-tight font-bold text-[#141413]">
                                Kavishka Perera
                              </p>
                              <p className="text-[6.5px] font-semibold tracking-wider text-[#57534E] uppercase">
                                Executive Director
                              </p>
                            </div>

                            {/* Action Row: Save Contact | Connect | Share */}
                            <div className="mt-1.5 flex items-center justify-center gap-1 px-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  toast.success(
                                    "vCard contact preview saved (.vcf)"
                                  )
                                }
                                className="flex h-5 flex-1 items-center justify-center rounded-md text-white transition-opacity hover:opacity-90"
                                style={{ backgroundColor: activeTheme.accentBg }}
                              >
                                <span className="text-[7px] leading-none font-semibold">
                                  Save Contact
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  toast.info("Connect exchange preview")
                                }
                                className="flex h-5 items-center justify-center rounded-md px-2 text-white transition-opacity hover:opacity-90"
                                style={{ backgroundColor: activeTheme.accentBg }}
                              >
                                <span className="text-[7px] leading-none font-semibold">
                                  Connect
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  toast.info("Profile URL copied")
                                }
                                aria-label="Share profile"
                                className="flex size-5 shrink-0 items-center justify-center rounded-full text-white transition-opacity hover:opacity-90"
                                style={{ backgroundColor: activeTheme.accentBg }}
                              >
                                <Share2 className="size-2.5" />
                              </button>
                            </div>

                            {/* Body Tabs Content */}
                            <div className="flex-1 overflow-hidden px-3 pt-1.5 text-left">
                              {profileTab === "about" && (
                                <>
                                  <p className="text-[6.5px] font-extrabold tracking-wider text-[#141413] uppercase">
                                    About
                                  </p>
                                  <p className="mt-0.5 text-[6.5px] leading-snug text-[#57534E]">
                                    Hi! I&apos;m Kavishka Perera, Executive
                                    Director at CREATIVEX.
                                  </p>

                                  {/* Circular Icon Grid */}
                                  <div className="mt-1.5 flex flex-wrap gap-1">
                                    {[
                                      Phone,
                                      WhatsAppIcon,
                                      Mail,
                                      Globe,
                                      Link2,
                                      Share2,
                                    ].map((IconComp, idx) => (
                                      <span
                                        key={idx}
                                        className="flex size-4 items-center justify-center rounded-full text-white"
                                        style={{
                                          backgroundColor: activeTheme.accentBg,
                                        }}
                                      >
                                        <IconComp className="size-2" />
                                      </span>
                                    ))}
                                  </div>

                                  {/* Clean Contact Rows */}
                                  <div className="mt-1.5 space-y-1 text-[6.5px] text-[#44403C]">
                                    <p className="flex items-center gap-1.5 truncate">
                                      <Phone className="size-2.5 shrink-0 text-[#57534E]" />
                                      <span>+94 76 234 5336</span>
                                    </p>
                                    <p className="flex items-center gap-1.5 truncate">
                                      <Mail className="size-2.5 shrink-0 text-[#57534E]" />
                                      <span>info@creativexlab.online</span>
                                    </p>
                                    <p className="flex items-center gap-1.5 truncate">
                                      <Globe className="size-2.5 shrink-0 text-[#57534E]" />
                                      <span>www.creativextechnology.com</span>
                                    </p>
                                    <p className="flex items-center gap-1.5 truncate">
                                      <MapPin className="size-2.5 shrink-0 text-[#57534E]" />
                                      <span>Rajagiriya, Colombo</span>
                                    </p>
                                    <p className="flex items-center gap-1.5 truncate">
                                      <Building2 className="size-2.5 shrink-0 text-[#57534E]" />
                                      <span>CREATIVEX TECHNOLOGY</span>
                                    </p>
                                  </div>
                                </>
                              )}

                              {profileTab === "company" && (
                                <div className="space-y-1.5 pt-1 text-[6.5px] text-[#44403C]">
                                  <p className="font-extrabold text-[#141413] uppercase">
                                    CreativeX Technology
                                  </p>
                                  <p className="leading-relaxed text-[#57534E]">
                                    AI automation, CreativeOS ERP, IoT smart
                                    operations &amp; enterprise hardware in
                                    Sri Lanka.
                                  </p>
                                </div>
                              )}

                              {profileTab === "gallery" && (
                                <div className="grid grid-cols-2 gap-1 pt-1">
                                  {[
                                    "/store/xcard-classic-white.png",
                                    "/store/xcard-classic-black.png",
                                    "/store/xcard-bamboo.png",
                                    "/store/xcard-metal.png",
                                  ].map((src) => (
                                    <img
                                      key={src}
                                      src={src}
                                      alt="XCard preview"
                                      className="h-10 w-full rounded bg-[#111214] object-contain p-0.5"
                                    />
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Bottom 3-Tab Bar */}
                            <div className="grid grid-cols-3 border-t border-[#E7E5E4] bg-white">
                              {(
                                [
                                  { id: "about", label: "ABOUT" },
                                  { id: "company", label: "COMPANY" },
                                  { id: "gallery", label: "GALLERY" },
                                ] as const
                              ).map((tab) => (
                                <button
                                  key={tab.id}
                                  type="button"
                                  onClick={() => setProfileTab(tab.id)}
                                  className={`py-1.5 text-center transition-colors ${profileTab === tab.id
                                    ? "border-b-2 text-[#141413]"
                                    : "text-[#78716C] hover:text-[#141413]"
                                    }`}
                                  style={
                                    profileTab === tab.id
                                      ? { borderColor: activeTheme.frameBg }
                                      : undefined
                                  }
                                >
                                  <span className="text-[6.5px] leading-none font-bold tracking-wider">
                                    {tab.label}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Caption */}
                      <p className="text-[11px] font-medium text-[#44403C]">
                        {activeTheme.caption}
                      </p>
                    </div>
                  );
                })()
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between text-[#141413] select-none">
                  {/* Top Title */}
                  <div className="text-center">
                    <p className="text-[11px] leading-tight font-medium text-[#57534E]">
                      Fully Customizable
                    </p>
                    <p className="text-[16px] leading-tight font-extrabold tracking-tight text-[#141413]">
                      Digital Profile
                    </p>
                  </div>

                  {/* 3-Card Layered Portrait Showcase */}
                  <div className="relative flex w-full flex-1 items-center justify-center py-1">
                    {/* Left Peeking Frosted Portrait Card */}
                    <div
                      aria-hidden="true"
                      className="absolute left-3 h-[212px] w-[142px] -translate-x-1 overflow-hidden rounded-[14px] bg-[#E7E5E4] shadow-md sm:left-6"
                    >
                      <img
                        src="/store/xcard-pro-portrait.jpg"
                        alt=""
                        className="h-full w-full object-cover object-top opacity-45"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-white/35 to-white/45" />
                      <div className="absolute top-2 left-2 flex size-5 items-center justify-center rounded bg-white/85 text-[8px] font-black text-[#141413]">
                        C<span className="text-[#EA580C]">X</span>
                      </div>
                      <div className="absolute bottom-3 left-2 space-y-0.5 text-white/85">
                        <p className="text-[7px] font-bold">Kavishka Perera</p>
                        <p className="text-[5.5px]">Executive Director</p>
                      </div>
                    </div>

                    {/* Right Peeking Frosted Portrait Card */}
                    <div
                      aria-hidden="true"
                      className="absolute right-3 h-[212px] w-[142px] translate-x-1 overflow-hidden rounded-[14px] bg-[#E7E5E4] shadow-md sm:right-6"
                    >
                      <img
                        src="/store/xcard-pro-portrait.jpg"
                        alt=""
                        className="h-full w-full object-cover object-top opacity-45"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-white/35 to-white/45" />
                      <div className="absolute top-2 right-2 rounded border border-white/60 bg-black/15 px-1 py-0.5 text-[5px] font-semibold tracking-wider text-white uppercase">
                        GET YOUR CARD
                      </div>
                      <div className="absolute right-1.5 bottom-3 flex flex-col gap-1">
                        {[0, 1, 2, 3, 4, 5].map((dot) => (
                          <span
                            key={dot}
                            className="size-2 rounded-full bg-white/80"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Center Featured Full-Bleed Portrait Card */}
                    <div className="relative z-10 h-[268px] w-[184px] overflow-hidden rounded-[16px] bg-[#141417] shadow-xl">
                      <img
                        src="/store/xcard-pro-portrait.jpg"
                        alt="Kavishka Perera — PRO Digital Profile"
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/35 to-black/15" />

                      {/* Top Overlay: CX Brand Logo + GET YOUR CARD Pill */}
                      <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between">
                        <div className="flex size-7 items-center justify-center rounded-md bg-white/95 shadow-xs">
                          <span className="text-[11px] font-black tracking-tight text-[#141413]">
                            C<span className="text-[#EA580C]">X</span>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            toast.info("Choose your card finish on the right")
                          }
                          className="rounded border border-white/55 bg-black/25 px-1.5 py-0.5 text-white backdrop-blur-[2px] transition-colors hover:bg-black/45"
                        >
                          <span className="text-[6px] leading-none font-semibold tracking-wider uppercase">
                            GET YOUR CARD
                          </span>
                        </button>
                      </div>

                      {/* Right Vertical Action Icon Rail */}
                      <div className="absolute right-2 bottom-4 z-10 flex flex-col items-center gap-1.5">
                        {[
                          { Icon: Phone, label: "Call" },
                          { Icon: WhatsAppIcon, label: "WhatsApp" },
                          { Icon: Mail, label: "Email" },
                          { Icon: Globe, label: "Website" },
                          { Icon: Link2, label: "Profile Link" },
                          { Icon: Share2, label: "Share" },
                        ].map(({ Icon, label }) => (
                          <button
                            key={label}
                            type="button"
                            aria-label={label}
                            onClick={() =>
                              toast.info(`${label} link preview — PRO Profile`)
                            }
                            className="flex size-4 items-center justify-center rounded-full bg-white/95 text-[#141413] shadow-xs transition-transform hover:scale-110"
                          >
                            <Icon className="size-2.5" />
                          </button>
                        ))}
                      </div>

                      {/* Bottom-Left Portrait Overlay Text */}
                      <div className="absolute right-8 bottom-4 left-2.5 text-left text-white">
                        <p className="text-[11px] leading-tight font-bold text-white">
                          Kavishka Perera
                        </p>
                        <p className="mt-0.5 text-[7px] font-medium text-white/85">
                          Executive Director
                        </p>
                        <p className="mt-1.5 text-[6.5px] leading-snug italic text-white/90">
                          Hi! I&apos;m Kavishka Perera. Executive Director at
                          CREATIVEX TECHNOLOGY.
                        </p>
                      </div>

                      {/* Bottom Expand Chevron Hint */}
                      <ChevronUp className="pointer-events-none absolute bottom-1 left-1/2 size-3 -translate-x-1/2 text-white/80" />
                    </div>
                  </div>

                  {/* Bottom Caption */}
                  <p className="text-[11px] font-medium text-[#44403C]">
                    PRO Profile
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Details, Quantity, Color, Highlights, Buy Now & Add To Cart */}
          <div className="flex flex-col md:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-2xl font-bold tracking-tight text-white">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#A1A1AA] uppercase">
                  {product.cardSubtitle ?? "Smart Business Card"}
                </DialogDescription>
              </div>
              <DialogClose
                aria-label="Close modal"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </DialogClose>
            </div>

            {/* Pricing Row */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">
                  {formatStorePrice(product.priceLkr, currency)}
                </span>
                {product.compareAtPriceLkr && (
                  <span className="text-sm font-semibold text-[#F87171] line-through">
                    {formatStorePrice(product.compareAtPriceLkr, currency)}
                  </span>
                )}
                {discountPct && (
                  <span className="rounded-md bg-[#EF4444] px-2 py-0.5 text-[11px] font-bold text-white">
                    -{discountPct}%
                  </span>
                )}
              </div>
              <p className="mt-1.5 inline-flex flex-wrap items-center gap-1.5 text-xs text-[#A1A1AA]">
                <span>
                  or 3 &times; {formatStorePrice(installmentLkr, currency)} with
                </span>
                <span className="inline-flex items-center gap-1 font-extrabold tracking-wide text-white">
                  <img
                    src="/store/koko-icon.png"
                    alt="Koko"
                    className="h-3.5 w-auto object-contain mix-blend-multiply"
                  />
                  <span>KOKO</span>
                </span>
                <span className="text-[#71717A]">
                  &middot; COD / Bank Transfer
                </span>
              </p>
            </div>

            {/* Quantity & Color Controls */}
            <div className="mt-5 flex flex-wrap items-start gap-6">
              {product.id !== "cx-nfc-team-pack" && (
                <div>
                  <p className="mb-2 text-xs font-medium text-[#A1A1AA]">
                    Quantity
                  </p>
                  <div className="inline-flex h-10 items-center rounded-xl border border-white/10 bg-[#1C1D21] px-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex size-8 items-center justify-center text-[#A1A1AA] transition-colors hover:text-white"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="min-w-[32px] text-center text-sm font-bold text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      aria-label="Increase quantity"
                      className="flex size-8 items-center justify-center text-[#A1A1AA] transition-colors hover:text-white"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {isReviewSticker && (
                <div>
                  <p className="mb-2 text-xs font-medium text-[#A1A1AA]">
                    Type:
                  </p>
                  <div className="grid w-[180px] grid-cols-2 overflow-hidden rounded-xl border border-white/10 bg-[#141518]">
                    {(
                      [
                        { id: "sticker", label: "STICKER" },
                        { id: "card", label: "CARD" },
                      ] as const
                    ).map((opt, idx) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setReviewType(opt.id)}
                        className={`flex h-10 items-center justify-center px-3 transition-colors ${
                          idx === 0 ? "border-r border-white/10" : ""
                        } ${
                          reviewType === opt.id
                            ? "bg-[#3A3B40] text-white"
                            : "bg-transparent text-[#D4D4D8] hover:text-white"
                        }`}
                      >
                        <span className="text-[11px] leading-none font-bold tracking-wide uppercase">
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!isReviewSticker && swatches.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium text-[#A1A1AA]">
                    Color:{" "}
                    <span className="font-bold text-white">
                      {activeSwatch?.label}
                    </span>
                  </p>
                  <div className="flex items-center gap-2.5 pt-0.5">
                    {swatches.map((swatch, idx) => {
                      const active = idx === selectedColorIndex;
                      return (
                        <button
                          key={swatch.label}
                          type="button"
                          onClick={() => {
                            setSelectedColorIndex(idx);
                            setActiveSlideIndex(0);
                          }}
                          aria-label={`Select color ${swatch.label}`}
                          className={`size-8 rounded-full border-2 transition-transform ${active
                            ? "scale-105 border-white ring-2 ring-[#EA580C]"
                            : "border-white/25 hover:border-white/60"
                            }`}
                          style={{ backgroundColor: swatch.hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {(isCustomCard || isCustomStand) && (
              <div
                className={`mt-4 grid grid-cols-1 gap-3 ${
                  isCustomCard ? "sm:grid-cols-2" : "sm:max-w-[260px]"
                }`}
              >
                {isCustomCard && (
                  <div>
                    <p className="mb-2 text-xs font-medium text-[#A1A1AA]">
                      Card Finish Type:
                    </p>
                    <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-white/10 bg-[#141518]">
                      {(
                        [
                          { id: "gloss", label: "GLOSS FINISH" },
                          { id: "matte", label: "MATTE FINISH" },
                        ] as const
                      ).map((opt, idx) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCardFinish(opt.id)}
                          className={`flex h-10 items-center justify-center px-2 transition-colors ${
                            idx === 0 ? "border-r border-white/10" : ""
                          } ${
                            cardFinish === opt.id
                              ? "bg-[#3A3B40] text-white"
                              : "bg-transparent text-[#D4D4D8] hover:text-white"
                          }`}
                        >
                          <span className="text-[10px] leading-none font-bold tracking-wide uppercase">
                            {opt.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="mb-2 text-xs font-medium text-[#A1A1AA]">
                    Do You Have a Design:
                  </p>
                  <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-white/10 bg-[#141518]">
                    {(
                      [
                        { id: "no", label: "NO I HAVEN'T" },
                        { id: "yes", label: "YES I HAVE" },
                      ] as const
                    ).map((opt, idx) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHasDesign(opt.id)}
                        className={`flex h-10 items-center justify-center px-2 transition-colors ${
                          idx === 0 ? "border-r border-white/10" : ""
                        } ${
                          hasDesign === opt.id
                            ? "bg-[#3A3B40] text-white"
                            : "bg-transparent text-[#D4D4D8] hover:text-white"
                        }`}
                      >
                        <span className="text-[10px] leading-none font-bold tracking-wide uppercase">
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            <p className="mt-5 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]">
              {product.description}
            </p>

            {/* Concise Checkmarks */}
            <ul className="mt-4 space-y-1.5 text-xs text-[#D4D4D8] sm:text-[13px]">
              {highlights.map((hl) => (
                <li key={hl} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-[#A1A1AA]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            {/* Bottom Action Buttons */}
            <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5 sm:gap-3 sm:pt-6">
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-12 items-center justify-center rounded-xl bg-[#EA580C] text-white transition-colors hover:bg-[#C2410C]"
              >
                <span className="text-sm font-bold">Buy Now</span>
              </button>
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex h-12 items-center justify-center rounded-xl border border-white/10 bg-[#222328] text-white transition-colors hover:border-[#EA580C] hover:bg-[#2A2B31]"
              >
                <span className="text-sm font-bold">Add To Cart</span>
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
