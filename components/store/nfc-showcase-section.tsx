"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  QrCode,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { getProductsByCategory } from "@/lib/store/catalog";
import { useCatalogSync } from "@/lib/store/use-catalog-sync";
import { formatStorePrice } from "@/lib/store/currency";
import { NfcCardPreview, type NfcCardFinish } from "./nfc-card-preview";
import { useStore } from "./store-provider";

const FINISH_OPTIONS: Array<{ id: NfcCardFinish; label: string; dot: string }> = [
  { id: "metal", label: "Matte Metal", dot: "bg-[#171716]" },
  { id: "pvc", label: "Custom PVC", dot: "bg-white border border-[#D6D3D1]" },
  { id: "bamboo", label: "Natural Bamboo", dot: "bg-[#D5B895]" },
  { id: "orange", label: "Signature Orange", dot: "bg-[#EA580C]" },
];

const NFC_SUBCATEGORIES = [
  {
    title: "Smart Business Cards",
    desc: "Metal, Custom PVC & Bamboo cards with instant tap.",
    icon: CreditCard,
    href: "/xcard",
  },
  {
    title: "Tap-to-Review Stands",
    desc: "Collect Google & TripAdvisor 5-star reviews at counters.",
    icon: Star,
    href: "/store/products/cx-nfc-review-stand",
  },
  {
    title: "Cards for Teams",
    desc: "Centralized staff profiles, analytics & CRM export.",
    icon: Users,
    href: "/store/products/cx-nfc-team-pack",
  },
  {
    title: "Custom NFC Projects",
    desc: "Branded event badges, Wi-Fi plaques & smart menus.",
    icon: Sparkles,
    href: "/store/checkout?mode=quote&product=cx-nfc-team-pack",
  },
];

export function NfcShowcaseSection() {
  const { currency, addToCart } = useStore();
  const [finish, setFinish] = useState<NfcCardFinish>("metal");
  const [flipped, setFlipped] = useState(false);
  const catalogTick = useCatalogSync();

  void catalogTick;
  const nfcProducts = getProductsByCategory("nfc-business-cards").slice(0, 4);

  return (
    <section
      className="cx-store-container mt-14"
      aria-labelledby="nfc-business-cards-heading"
    >
      <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-8 lg:p-10">
        {/* Top Split Showcase */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#57534E] uppercase">
              <span className="inline-block h-[2px] w-4 bg-[#EA580C]" />
              SMART DIGITAL IDENTITY
            </p>
            <h2
              id="nfc-business-cards-heading"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl"
            >
              NFC Business Cards &amp;{" "}
              <span className="text-[#EA580C]">Tap-to-Review Stands</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#57534E]">
              Share your contact details, company profile, and payment links with
              one tap on any iPhone or Android. Engineered with CreativeX cloud
              profiles, dynamic QR backup, and zero app requirement.
            </p>

            {/* Material Finish Selector */}
            <div className="mt-5">
              <p className="mb-2 text-[11px] font-semibold tracking-wider text-[#78716C] uppercase">
                Preview Finish
              </p>
              <div className="flex flex-wrap gap-2">
                {FINISH_OPTIONS.map((opt) => {
                  const active = finish === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFinish(opt.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-[#EA580C] bg-[#FFF2EB] text-[#EA580C]"
                          : "border-[#E7E5E4] bg-[#FAF9F7] text-[#44403C] hover:border-[#D6D3D1]"
                      }`}
                    >
                      <span className={`size-2.5 rounded-full ${opt.dot}`} />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Sub-category Cards */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {NFC_SUBCATEGORIES.map((sub) => {
                const Icon = sub.icon;
                return (
                  <Link
                    key={sub.title}
                    href={sub.href}
                    className="group flex items-start gap-3 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-3.5 transition-colors hover:border-[#EA580C] hover:bg-white"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF2EB] text-[#EA580C]">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#141413] group-hover:text-[#EA580C]">
                        {sub.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#57534E]">
                        {sub.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/xcard"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#EA580C] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Explore XCard Studio
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/store/products?category=nfc-business-cards"
                className="inline-flex h-10 items-center rounded-full border border-[#D6D3D1] bg-white px-5 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
              >
                Shop All NFC Products
              </Link>
            </div>
          </div>

          {/* Interactive Card Stage */}
          <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 lg:col-span-5">
            <NfcCardPreview
              finish={finish}
              flipped={flipped}
              onToggleFlip={() => setFlipped((f) => !f)}
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-[#E7E5E4] pt-4 text-[11px] font-semibold text-[#57534E]">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="size-3.5 text-[#EA580C]" />
                No App Needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="size-3.5 text-[#EA580C]" />
                Backup QR Included
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 4-Card Quick NFC Lineup */}
        <div className="mt-8 border-t border-[#E7E5E4] pt-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#141413]">
              Popular NFC Cards &amp; Stands
            </h3>
            <Link
              href="/xcard"
              className="text-xs font-semibold text-[#EA580C] hover:underline"
            >
              View XCard Showcase &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nfcProducts.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-3.5 transition-colors hover:border-[#D6D3D1] hover:bg-white"
              >
                <Link
                  href={`/store/products/${item.slug}`}
                  className="flex aspect-[4/3] items-center justify-center rounded-lg bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <Link
                  href={`/store/products/${item.slug}`}
                  className="mt-3 line-clamp-1 text-xs font-bold text-[#141413] hover:text-[#EA580C]"
                >
                  {item.name}
                </Link>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-sm font-bold text-[#141413]">
                    {formatStorePrice(item.priceLkr, currency)}
                  </span>
                  {item.compareAtPriceLkr && (
                    <span className="text-[11px] text-[#78716C] line-through">
                      {formatStorePrice(item.compareAtPriceLkr, currency)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(item.id, 1, false)}
                  className="mt-3 inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white text-[11px] font-semibold text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  <ShoppingCart className="size-3" />
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
