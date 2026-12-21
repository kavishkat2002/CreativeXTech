"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CreditCard,
  Leaf,
  QrCode,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { CONTACT_PHONE } from "@/lib/seo";
import { getProductById, getProductsByCategory } from "@/lib/store/catalog";
import { formatStorePrice } from "@/lib/store/currency";
import {
  getFinishMeta,
  NfcCardPreview,
  type NfcCardFinish,
} from "./nfc-card-preview";
import { ProductCard } from "./product-card";
import { useStore } from "./store-provider";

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
    sublabel: "Full-Color Print",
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

const CATEGORIES_GRID = [
  {
    title: "Smart Business Cards",
    desc: "Single tap shares phone, WhatsApp, portfolio & vCard across iOS and Android.",
    icon: CreditCard,
    href: "/store/products/cx-nfc-matte-metal",
  },
  {
    title: "Tap-to-Review Stands",
    desc: "Acrylic reception & billing counter stands for instant 5-star Google reviews.",
    icon: Star,
    href: "/store/products/cx-nfc-review-stand",
  },
  {
    title: "Cards for Teams",
    desc: "Manage employee profiles, brand templates, and networking analytics centrally.",
    icon: Users,
    href: "/store/products/cx-nfc-team-pack",
  },
  {
    title: "Custom NFC Projects",
    desc: "Tailored NFC event passes, smart restaurant menus, and facility check-in tags.",
    icon: Sparkles,
    href: "/store/checkout?mode=quote&product=cx-nfc-team-pack",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Material & Custom Branding",
    desc: "Pick Matte Obsidian Metal, Custom PVC, or Natural Bamboo and submit your name or logo.",
  },
  {
    step: "02",
    title: "Tap or Scan on Any Phone",
    desc: "Hold near an iPhone or Android smartphone — or scan the backup QR code on the reverse.",
  },
  {
    step: "03",
    title: "Update Links in Real Time",
    desc: "Changed your number, role, or website? Update your digital profile anytime without reprinting.",
  },
];

const KEY_ADVANTAGES = [
  { icon: Smartphone, label: "No App Required for Receiver" },
  { icon: QrCode, label: "Dynamic Backup QR Code" },
  { icon: RefreshCw, label: "Instant Real-Time Edits" },
  { icon: Leaf, label: "Zero Paper Waste & Reusable" },
];

export function NfcStudioClient() {
  const { currency, addToCart } = useStore();
  const [finish, setFinish] = useState<NfcCardFinish>("metal");
  const [fullName, setFullName] = useState("Kavishka Perera");
  const [jobTitle, setJobTitle] = useState("Executive Director");
  const [company, setCompany] = useState("CreativeX Technology");
  const [flipped, setFlipped] = useState(false);

  const nfcProducts = useMemo(
    () => getProductsByCategory("nfc-business-cards"),
    []
  );
  const finishMeta = getFinishMeta(finish);
  const selectedProduct = getProductById(finishMeta.productId);

  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");
  const whatsappDesignHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello CreativeX Store, I want to order a custom NFC Business Card:\n• Finish: ${finishMeta.label}\n• Name: ${fullName}\n• Role: ${jobTitle}\n• Company: ${company}`
  )}`;

  return (
    <div className="pb-10">
      {/* Hero & Interactive Card Customizer */}
      <section className="border-b border-[#E7E5E4] bg-white py-10 sm:py-12">
        <div className="cx-store-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-[#78716C]"
          >
            <Link href="/store" className="hover:text-[#EA580C]">
              Store
            </Link>
            <span>/</span>
            <span className="font-medium text-[#141413]">
              NFC Business Cards
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & Live Controls */}
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#57534E] uppercase">
                <span className="inline-block h-[2px] w-4 bg-[#EA580C]" />
                CREATIVEX SMART IDENTITY
              </p>
              <h1 className="mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-[#141413] sm:text-4xl lg:text-[2.75rem]">
                One Smart Card.{" "}
                <span className="text-[#EA580C]">Endless Connections.</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                Tap your CreativeX NFC Business Card on any smartphone to share
                contacts, portfolios, and payment links instantly — engineered
                for Sri Lankan professionals and enterprise teams.
              </p>

              {/* Material Finish Picker */}
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold text-[#141413]">
                  1. Select Material &amp; Finish
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {FINISH_CHOICES.map((choice) => {
                    const active = finish === choice.id;
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => setFinish(choice.id)}
                        className={`flex flex-col items-start rounded-xl border p-3 text-left transition-colors ${
                          active
                            ? "border-[#EA580C] bg-[#FFF2EB]"
                            : "border-[#E7E5E4] bg-[#FAF9F7] hover:border-[#D6D3D1]"
                        }`}
                      >
                        <span
                          className={`mb-2 size-4 rounded-full ${choice.swatch}`}
                        />
                        <span className="text-xs font-bold text-[#141413]">
                          {choice.label}
                        </span>
                        <span className="text-[10px] text-[#78716C]">
                          {choice.sublabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Card Preview Fields */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold text-[#141413]">
                  2. Preview Your Card Details
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    aria-label="Cardholder full name"
                    className="h-10 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3 text-xs text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Role / Title"
                    aria-label="Cardholder role"
                    className="h-10 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3 text-xs text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company"
                    aria-label="Company name"
                    className="h-10 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3 text-xs text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Price & Order CTAs */}
              {selectedProduct && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(selectedProduct.id, 1, true)}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                  >
                    <ShoppingCart className="size-4" />
                    Order {finishMeta.label} &middot;{" "}
                    {formatStorePrice(selectedProduct.priceLkr, currency)}
                  </button>
                  <a
                    href={whatsappDesignHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-5 text-xs font-semibold text-[#141413] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
                  >
                    <WhatsAppIcon className="size-4 text-[#25D366]" />
                    Send Design via WhatsApp
                  </a>
                </div>
              )}
            </div>

            {/* Right Interactive Card Preview Stage */}
            <div className="rounded-2xl border border-[#E7E5E4] bg-[#F5EFEA] p-6 sm:p-10 lg:col-span-6">
              <NfcCardPreview
                finish={finish}
                fullName={fullName}
                jobTitle={jobTitle}
                company={company}
                flipped={flipped}
                onToggleFlip={() => setFlipped((f) => !f)}
              />
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {KEY_ADVANTAGES.map((adv) => {
                  const Icon = adv.icon;
                  return (
                    <div
                      key={adv.label}
                      className="flex flex-col items-center rounded-xl border border-[#E7E5E4] bg-white p-2.5 text-center"
                    >
                      <Icon className="size-4 text-[#EA580C]" />
                      <span className="mt-1.5 text-[10px] leading-tight font-semibold text-[#44403C]">
                        {adv.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NFC Product Categories */}
      <section className="cx-store-container mt-12">
        <div className="mb-5">
          <h2 className="text-xl font-bold tracking-tight text-[#141413] sm:text-2xl">
            NFC Solutions by Category
          </h2>
          <p className="mt-1 text-xs text-[#57534E] sm:text-sm">
            From individual executive metal cards to hospitality tap-to-review
            counter stands and enterprise team rollouts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES_GRID.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                href={cat.href}
                className="group flex flex-col rounded-2xl border border-[#E7E5E4] bg-white p-5 transition-colors hover:border-[#EA580C]"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#FFF2EB] text-[#EA580C]">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#141413] group-hover:text-[#EA580C]">
                  {cat.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#57534E]">
                  {cat.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C]">
                  Explore
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How Tap & Go Works */}
      <section className="cx-store-container mt-12">
        <div className="rounded-2xl border border-[#E7E5E4] bg-[#F4F3F1] p-6 sm:p-8">
          <h2 className="text-xl font-bold tracking-tight text-[#141413]">
            How CreativeX NFC Works
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E7E5E4] bg-white p-5"
              >
                <span className="inline-flex rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-[11px] font-bold text-[#EA580C]">
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#141413]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete NFC Catalog Grid */}
      <section className="cx-store-container mt-12">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-[#141413] sm:text-2xl">
            All NFC Cards, Stands &amp; Team Packs
          </h2>
          <Link
            href="/store/products?category=nfc-business-cards"
            className="text-xs font-semibold text-[#EA580C] hover:underline"
          >
            Open in Catalog Filter &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {nfcProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Corporate Teams Banner */}
      <section className="cx-store-container mt-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E7E5E4] bg-[#171716] p-6 text-white sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
              CREATIVEX FOR TEAMS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              Equip your entire sales &amp; leadership team
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#D6D3D1]">
              <li className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-[#EA580C]" />
                Centralized Employee Directory
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-[#EA580C]" />
                Reassignable When Staff Change
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-[#EA580C]" />
                Volume Pricing for 10+ Cards
              </li>
            </ul>
          </div>
          <Link
            href="/store/checkout?mode=quote&product=cx-nfc-team-pack"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
          >
            Request Team Quote
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
