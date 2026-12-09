"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  ChevronDown,
  CreditCard,
  Headphones,
  Layers,
  Menu,
  QrCode,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Users,
  Wifi,
} from "lucide-react";
import { useStore } from "@/components/store/store-provider";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type OpenMenu = "products" | "enterprise" | "company" | null;

export function XCardHeader() {
  const { cartCount, currency, setCurrency, setIsCartOpen, hydrated } =
    useStore();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5">
        {/* XCard Brand Mark */}
        <Link
          href="/xcard"
          className="inline-flex items-center gap-1.5 text-2xl font-bold tracking-tight text-white"
          aria-label="XCard Home"
        >
          <span>
            <span className="text-[#EA580C]">X</span>Card
          </span>
          <Wifi className="size-5 rotate-90 text-[#EA580C]" strokeWidth={2.3} />
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#D6D3D1]"
          aria-label="XCard navigation"
        >
          {/* Products Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "products" ? null : "products"))
              }
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors ${
                openMenu === "products"
                  ? "bg-white/10 text-white"
                  : "hover:text-white"
              }`}
              aria-expanded={openMenu === "products"}
            >
              <span className="text-sm font-medium leading-none">Products</span>
              <ChevronDown
                className={`size-3.5 text-[#78716C] transition-transform ${
                  openMenu === "products" ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
            {openMenu === "products" && (
              <div className="absolute top-full left-1/2 mt-3 w-[600px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#080808] p-3 shadow-2xl">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/xcard#lineup"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <CreditCard className="mb-3 size-5 text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      NFC Business Cards
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Metal, Custom PVC, Classic &amp; Bamboo
                    </span>
                  </Link>

                  <Link
                    href="/xcard?card=cx-nfc-review-stand#lineup"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Star className="mb-3 size-5 text-[#D4D4D8] transition-colors group-hover:text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      Review Stands &amp; Stickers
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Tap-to-review counter stands &amp; 3M stickers
                    </span>
                  </Link>

                  <Link
                    href="/xcard?card=cx-nfc-black-stand-custom#lineup"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <QrCode className="mb-3 size-5 text-[#D4D4D8] transition-colors group-hover:text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      Custom Branded Stands
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Matte White &amp; Black stands for menus &amp; Wi-Fi
                    </span>
                  </Link>

                  <Link
                    href="/xcard#customize"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Layers className="mb-3 size-5 text-[#D4D4D8] transition-colors group-hover:text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      Live XCard Studio
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Preview materials, logos &amp; custom artwork
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Enterprise Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "enterprise" ? null : "enterprise"
                )
              }
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors ${
                openMenu === "enterprise"
                  ? "bg-white/10 text-white"
                  : "hover:text-white"
              }`}
              aria-expanded={openMenu === "enterprise"}
            >
              <span className="text-sm font-medium leading-none">
                Enterprise
              </span>
              <ChevronDown
                className={`size-3.5 text-[#78716C] transition-transform ${
                  openMenu === "enterprise" ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
            {openMenu === "enterprise" && (
              <div className="absolute top-full left-1/2 mt-3 w-[560px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#080808] p-3 shadow-2xl">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/xcard/teams"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Users className="mb-3 size-5 text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      XCard for Teams
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Collaborative solutions for teams
                    </span>
                  </Link>

                  <Link
                    href="/xcard/custom-solutions"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Settings className="mb-3 size-5 text-[#D4D4D8] transition-colors group-hover:text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      Custom Solutions
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Tailored for your business needs
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Company Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "company" ? null : "company"))
              }
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors ${
                openMenu === "company"
                  ? "bg-white/10 text-white"
                  : "hover:text-white"
              }`}
              aria-expanded={openMenu === "company"}
            >
              <span className="text-sm font-medium leading-none">Company</span>
              <ChevronDown
                className={`size-3.5 text-[#78716C] transition-transform ${
                  openMenu === "company" ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
            {openMenu === "company" && (
              <div className="absolute top-full left-1/2 mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#080808] p-3 shadow-2xl">
                <div className="grid grid-cols-3 gap-3">
                  <Link
                    href="/store"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Store className="mb-3 size-5 text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      CreativeX Store
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Hardware, IoT &amp; NFC gear
                    </span>
                  </Link>

                  <Link
                    href="/"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Building2 className="mb-3 size-5 text-[#D4D4D8] transition-colors group-hover:text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      CreativeX Technology
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Software, AI &amp; engineering
                    </span>
                  </Link>

                  <Link
                    href="/contact?subject=XCard+Support"
                    onClick={() => setOpenMenu(null)}
                    className="group flex flex-col items-start rounded-2xl border border-white/15 bg-[#0C0D0E] p-5 transition-colors hover:border-[#EA580C]/60 hover:bg-[#111214]"
                  >
                    <Headphones className="mb-3 size-5 text-[#D4D4D8] transition-colors group-hover:text-[#EA580C]" />
                    <span className="text-base font-bold tracking-tight text-white">
                      Support &amp; Showroom
                    </span>
                    <span className="mt-1 text-xs text-[#A1A1AA]">
                      Colombo studio &amp; help desk
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/xcard#customize"
            className="py-2 font-semibold text-white transition-colors hover:text-[#EA580C]"
          >
            Get Yours Now
          </Link>
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Currency Switcher */}
          <div
            className="hidden sm:inline-flex items-center rounded-full border border-white/10 bg-[#121312] p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Currency"
          >
            <button
              type="button"
              onClick={() => setCurrency("LKR")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                currency === "LKR"
                  ? "bg-white text-[#141413]"
                  : "text-[#A8A29E] hover:text-white"
              }`}
            >
              LKR
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                currency === "USD"
                  ? "bg-white text-[#141413]"
                  : "text-[#A8A29E] hover:text-white"
              }`}
            >
              USD
            </button>
          </div>

          <Link
            href="/store"
            title="CreativeX Store"
            aria-label="Back to CreativeX Store"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-medium text-[#E7E5E4] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
          >
            <Store className="size-3.5" />
            Store
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
            className="relative inline-flex size-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
          >
            <ShoppingBag className="size-[19px]" />
            <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#EA580C] px-1 text-[10px] font-bold text-white">
              {hydrated ? cartCount : 0}
            </span>
          </button>

          {/* Mobile Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open XCard menu"
                className="inline-flex lg:hidden size-9 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[310px] border-l border-white/10 bg-[#0B0C0B] p-0 text-white"
            >
              <SheetHeader className="border-b border-white/10 p-5 text-left">
                <SheetTitle className="flex items-center gap-1.5 text-lg font-bold text-white">
                  <span>
                    <span className="text-[#EA580C]">X</span>Card
                  </span>
                  <Wifi className="size-4 rotate-90 text-[#EA580C]" />
                </SheetTitle>
                <SheetDescription className="text-xs text-[#A8A29E]">
                  Smart NFC Business Cards by CreativeX
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-4 p-5 text-sm">
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#121312] px-3 py-2">
                  <span className="text-xs text-[#A8A29E]">Currency</span>
                  <div className="inline-flex rounded-full bg-black/40 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setCurrency("LKR")}
                      className={`rounded-full px-2.5 py-1 ${
                        currency === "LKR"
                          ? "bg-white text-[#141413]"
                          : "text-[#A8A29E]"
                      }`}
                    >
                      LKR
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency("USD")}
                      className={`rounded-full px-2.5 py-1 ${
                        currency === "USD"
                          ? "bg-white text-[#141413]"
                          : "text-[#A8A29E]"
                      }`}
                    >
                      USD
                    </button>
                  </div>
                </div>

                <SheetClose asChild>
                  <Link
                    href="/xcard#customize"
                    className="rounded-lg px-3 py-2 font-semibold text-[#EA580C] hover:bg-white/5"
                  >
                    Get Yours Now
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="/xcard#lineup"
                    className="rounded-lg px-3 py-2 text-[#E7E5E4] hover:bg-white/5"
                  >
                    XCard Lineup
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="/xcard/teams"
                    className="rounded-lg px-3 py-2 text-[#E7E5E4] hover:bg-white/5"
                  >
                    XCard for Teams
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="/xcard/custom-solutions"
                    className="rounded-lg px-3 py-2 text-[#E7E5E4] hover:bg-white/5"
                  >
                    Custom Solutions
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="/xcard#faq"
                    className="rounded-lg px-3 py-2 text-[#E7E5E4] hover:bg-white/5"
                  >
                    FAQ
                  </Link>
                </SheetClose>

                <div className="border-t border-white/10 pt-3">
                  <SheetClose asChild>
                    <Link
                      href="/store"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-[#A8A29E] hover:bg-white/5 hover:text-white"
                    >
                      <ArrowLeft className="size-3.5" />
                      Back to CreativeX Store
                    </Link>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
