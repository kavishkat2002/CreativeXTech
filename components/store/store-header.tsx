"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import {
  getAllBrands,
  getAllCategories,
  searchAndFilterProducts,
} from "@/lib/store/catalog";
import { formatStorePrice } from "@/lib/store/currency";
import { useStore } from "./store-provider";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type OpenMenu = "shop" | "categories" | "solutions" | "brands" | null;

export function StoreHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cartCount,
    wishlistCount,
    currency,
    setCurrency,
    setIsCartOpen,
    hydrated,
  } = useStore();

  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [catTick, setCatTick] = useState(0);

  useEffect(() => {
    setCatTick(1);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_categories_v1") {
        setCatTick((t) => t + 1);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const visibleCategories = useMemo(() => {
    void catTick;
    return getAllCategories();
  }, [catTick]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const navRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setSearchFocused(false);
    setMobileMenuOpen(false);
  }

  const brands = useMemo(() => getAllBrands(), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (q.length < 2) return [];
    return searchAndFilterProducts({ q }).slice(0, 5);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    if (q) {
      router.push(`/store/products?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/store/products");
    }
  };

  const isStoreHome = pathname === "/store";
  const isNfcPage = pathname === "/xcard";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
      <div className="cx-store-container flex h-[72px] items-center justify-between gap-4">
        {/* Brand Lockup */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/store"
            className="group flex items-center"
            aria-label="Creative Store Home"
          >
            <img
              src="/store/creative-store-logo.jpg"
              alt="Creative Store"
              className="h-12 w-[132px] object-cover object-center mix-blend-multiply"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#141413]"
          aria-label="Store primary navigation"
        >
          <Link
            href="/store"
            className={`relative py-2 transition-colors hover:text-[#EA580C] ${
              isStoreHome ? "text-[#141413] font-semibold" : "text-[#44403C]"
            }`}
          >
            Home
            {isStoreHome && (
              <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#EA580C]" />
            )}
          </Link>

          {/* Shop Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "shop" ? null : "shop"))
              }
              className="flex items-center gap-1 py-2 text-[#44403C] transition-colors hover:text-[#EA580C]"
              aria-expanded={openMenu === "shop"}
            >
              Shop
              <ChevronDown className="size-3.5 text-[#78716C]" />
            </button>
            {openMenu === "shop" && (
              <div className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-[#E7E5E4] bg-white p-2 shadow-lg">
                <Link
                  href="/store/products"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  All Products
                </Link>
                <Link
                  href="/store/products?badge=new"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  New Arrivals
                </Link>
                <Link
                  href="/store/products?badge=bestseller"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  Bestsellers
                </Link>
                <Link
                  href="/store/products?badge=hot"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  Hot Hardware Deals
                </Link>
                <div className="my-1 h-[1px] bg-[#E7E5E4]" />
                <Link
                  href="/store/checkout?mode=quote"
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#EA580C] hover:bg-[#FFF2EB]"
                >
                  Request Corporate Quote
                </Link>
              </div>
            )}
          </div>

          {/* Categories Mega Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "categories" ? null : "categories"
                )
              }
              className="flex items-center gap-1 py-2 text-[#44403C] transition-colors hover:text-[#EA580C]"
              aria-expanded={openMenu === "categories"}
            >
              Categories
              <ChevronDown className="size-3.5 text-[#78716C]" />
            </button>
            {openMenu === "categories" && (
              <div className="absolute top-full left-0 mt-2 w-[480px] rounded-2xl border border-[#E7E5E4] bg-white p-3 shadow-lg">
                <div className="grid grid-cols-2 gap-1.5">
                  {visibleCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={
                        cat.slug === "nfc-business-cards"
                          ? "/xcard"
                          : `/store/products?category=${cat.slug}`
                      }
                      className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F4F3F1]"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="size-10 rounded-lg border border-[#E7E5E4] bg-white object-contain p-1"
                      />
                      <span className="text-xs font-semibold text-[#141413]">
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "solutions" ? null : "solutions"
                )
              }
              className="flex items-center gap-1 py-2 text-[#44403C] transition-colors hover:text-[#EA580C]"
              aria-expanded={openMenu === "solutions"}
            >
              Solutions
              <ChevronDown className="size-3.5 text-[#78716C]" />
            </button>
            {openMenu === "solutions" && (
              <div className="absolute top-full left-0 mt-2 w-64 rounded-xl border border-[#E7E5E4] bg-white p-2 shadow-lg">
                <Link
                  href="/solutions"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  Enterprise Solutions
                </Link>
                <Link
                  href="/services/iot-smart-operations"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  IoT &amp; Smart Operations
                </Link>
                <Link
                  href="/creativeos"
                  className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                >
                  CreativeOS ERP Platform
                </Link>
                <div className="my-1 h-[1px] bg-[#E7E5E4]" />
                <Link
                  href="/"
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#57534E] hover:bg-[#F4F3F1]"
                >
                  <ArrowLeft className="size-3.5" />
                  CreativeX Technology Home
                </Link>
              </div>
            )}
          </div>

          {/* Brands Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "brands" ? null : "brands"))
              }
              className="flex items-center gap-1 py-2 text-[#44403C] transition-colors hover:text-[#EA580C]"
              aria-expanded={openMenu === "brands"}
            >
              Brands
              <ChevronDown className="size-3.5 text-[#78716C]" />
            </button>
            {openMenu === "brands" && (
              <div className="absolute top-full left-0 mt-2 w-56 rounded-xl border border-[#E7E5E4] bg-white p-2 shadow-lg">
                {brands.map((brand) => (
                  <Link
                    key={brand}
                    href={`/store/products?brand=${encodeURIComponent(brand)}`}
                    className="block rounded-lg px-3 py-2 text-sm text-[#141413] hover:bg-[#F4F3F1]"
                  >
                    {brand}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/xcard"
            className={`relative py-2 transition-colors hover:text-[#EA580C] ${
              isNfcPage ? "text-[#141413] font-semibold" : "text-[#44403C]"
            }`}
          >
            XCard
            {isNfcPage && (
              <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#EA580C]" />
            )}
          </Link>

          <Link
            href="/contact?subject=CreativeX+Store+Support"
            className="py-2 text-[#44403C] transition-colors hover:text-[#EA580C]"
          >
            Support
          </Link>
        </nav>

        {/* Search Pill */}
        <div
          ref={searchRef}
          className="relative hidden md:block flex-1 max-w-[330px]"
        >
          <form onSubmit={handleSearchSubmit}>
            <div className="flex h-10 items-center rounded-full border border-[#E7E5E4] bg-[#F4F3F1] px-3.5 transition-colors focus-within:border-[#EA580C] focus-within:bg-white">
              <Search className="mr-2 size-4 shrink-0 text-[#78716C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search products, categories, or brands..."
                aria-label="Search products, categories, or brands"
                className="w-full bg-transparent text-[13px] text-[#141413] placeholder:text-[#78716C] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="ml-1 text-[#78716C] hover:text-[#141413]"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </form>

          {searchFocused && searchResults.length > 0 && (
            <div className="absolute top-full right-0 left-0 mt-2 rounded-2xl border border-[#E7E5E4] bg-white p-2 shadow-lg">
              {searchResults.map((item) => (
                <Link
                  key={item.id}
                  href={`/store/products/${item.slug}`}
                  className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F4F3F1]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-10 rounded-lg border border-[#E7E5E4] bg-white object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#141413]">
                      {item.name}
                    </p>
                    <p className="text-[11px] font-medium text-[#EA580C]">
                      {formatStorePrice(item.priceLkr, currency)}
                    </p>
                  </div>
                </Link>
              ))}
              <Link
                href={`/store/products?q=${encodeURIComponent(searchQuery.trim())}`}
                className="mt-1 block rounded-lg border-t border-[#E7E5E4] px-3 py-2 text-center text-xs font-semibold text-[#EA580C] hover:bg-[#FFF2EB]"
              >
                View all search results
              </Link>
            </div>
          )}
        </div>

        {/* Right Utilities */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* LKR / USD Currency Switcher */}
          <div
            className="hidden sm:inline-flex items-center rounded-full border border-[#E7E5E4] bg-[#F4F3F1] p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Select currency"
          >
            <button
              type="button"
              onClick={() => setCurrency("LKR")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                currency === "LKR"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#78716C] hover:text-[#141413]"
              }`}
            >
              LKR
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                currency === "USD"
                  ? "bg-white text-[#141413] shadow-xs"
                  : "text-[#78716C] hover:text-[#141413]"
              }`}
            >
              USD
            </button>
          </div>

          {/* Wishlist */}
          <Link
            href="/store/wishlist"
            aria-label="Wishlist"
            className="relative inline-flex size-9 items-center justify-center rounded-full text-[#141413] transition-colors hover:bg-[#F4F3F1]"
          >
            <Heart className="size-[19px]" strokeWidth={1.8} />
            {hydrated && wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#141413] px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Button */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative inline-flex size-9 items-center justify-center rounded-full text-[#141413] transition-colors hover:bg-[#F4F3F1]"
          >
            <ShoppingCart className="size-[19px]" strokeWidth={1.8} />
            <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#EA580C] px-1 text-[10px] font-bold text-white">
              {hydrated ? cartCount : 0}
            </span>
          </button>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open store navigation menu"
                className="inline-flex lg:hidden size-9 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#141413] hover:bg-[#F4F3F1]"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              data-store-portal="true"
              className="w-[320px] border-l border-[#E7E5E4] bg-white text-[#141413] p-0"
            >
              <SheetHeader className="border-b border-[#E7E5E4] p-5 text-left">
                <SheetTitle className="text-lg font-bold text-[#141413]">
                  Creative<span className="text-[#EA580C]">X</span> Store
                </SheetTitle>
                <SheetDescription className="text-xs text-[#78716C]">
                  Robotics, IoT &amp; Enterprise Hardware
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 overflow-y-auto p-5">
                <form onSubmit={handleSearchSubmit}>
                  <div className="flex h-10 items-center rounded-full border border-[#E7E5E4] bg-[#F4F3F1] px-3">
                    <Search className="mr-2 size-4 text-[#78716C]" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search store..."
                      className="w-full bg-transparent text-sm text-[#141413] placeholder:text-[#78716C] focus:outline-none"
                    />
                  </div>
                </form>

                {/* Mobile Currency Toggle */}
                <div className="flex items-center justify-between rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-2">
                  <span className="text-xs font-medium text-[#57534E]">
                    Currency
                  </span>
                  <div className="inline-flex rounded-full bg-[#E7E5E4]/60 p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setCurrency("LKR")}
                      className={`rounded-full px-2.5 py-1 ${
                        currency === "LKR"
                          ? "bg-white text-[#141413]"
                          : "text-[#78716C]"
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
                          : "text-[#78716C]"
                      }`}
                    >
                      USD
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-sm font-medium">
                  <SheetClose asChild>
                    <Link
                      href="/store"
                      className="rounded-lg px-3 py-2 text-[#141413] hover:bg-[#F4F3F1]"
                    >
                      Storefront Home
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link
                      href="/store/products"
                      className="rounded-lg px-3 py-2 text-[#141413] hover:bg-[#F4F3F1]"
                    >
                      All Products
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link
                      href="/xcard"
                      className="rounded-lg px-3 py-2 font-semibold text-[#EA580C] hover:bg-[#FFF2EB]"
                    >
                      XCard &mdash; Smart NFC Cards
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link
                      href="/store/wishlist"
                      className="rounded-lg px-3 py-2 text-[#141413] hover:bg-[#F4F3F1]"
                    >
                      Wishlist ({wishlistCount})
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link
                      href="/store/checkout?mode=quote"
                      className="rounded-lg px-3 py-2 text-[#EA580C] hover:bg-[#FFF2EB]"
                    >
                      Request Corporate Quote
                    </Link>
                  </SheetClose>
                </div>

                <div>
                  <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[#78716C] uppercase">
                    Categories
                  </p>
                  <div className="flex flex-col gap-1">
                    {visibleCategories.map((cat) => (
                      <SheetClose asChild key={cat.slug}>
                        <Link
                          href={
                            cat.slug === "nfc-business-cards"
                              ? "/xcard"
                              : `/store/products?category=${cat.slug}`
                          }
                          className="rounded-lg px-3 py-1.5 text-xs text-[#44403C] hover:bg-[#F4F3F1]"
                        >
                          {cat.name}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#E7E5E4] pt-4">
                  <SheetClose asChild>
                    <Link
                      href="/"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#57534E] hover:bg-[#F4F3F1]"
                    >
                      <ArrowLeft className="size-3.5" />
                      Back to CreativeX Technology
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
