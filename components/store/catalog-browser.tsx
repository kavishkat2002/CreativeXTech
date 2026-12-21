"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Filter, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  getAllBrands,
  getAllCategories,
  getAllProducts,
  getCategoryBySlug,
  searchAndFilterProducts,
  type CatalogSort,
} from "@/lib/store/catalog";
import { ProductCard } from "./product-card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface CatalogBrowserProps {
  initialQuery: string;
  initialCategory: string;
  initialBrand: string;
  initialBadge: string;
  initialSort: CatalogSort;
  initialInStockOnly: boolean;
}

export function CatalogBrowser({
  initialQuery,
  initialCategory,
  initialBrand,
  initialBadge,
  initialSort,
  initialInStockOnly,
}: CatalogBrowserProps) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [badge, setBadge] = useState(initialBadge);
  const [sort, setSort] = useState<CatalogSort>(initialSort);
  const [inStockOnly, setInStockOnly] = useState(initialInStockOnly);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [catalogTick, setCatalogTick] = useState(0);

  useEffect(() => {
    setCatalogTick(1);
    const onStorage = (e: StorageEvent) => {
      if (
        e.key === "cx_admin_store_products_v1" ||
        e.key === "cx_admin_store_categories_v1"
      ) {
        setCatalogTick((t) => t + 1);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const brands = useMemo(() => {
    void catalogTick;
    return getAllBrands();
  }, [catalogTick]);

  const visibleCategories = useMemo(() => {
    void catalogTick;
    return getAllCategories().filter(
      (cat) => cat.slug !== "nfc-business-cards"
    );
  }, [catalogTick]);

  const visibleStoreProducts = useMemo(() => {
    void catalogTick;
    return getAllProducts().filter(
      (product) => product.categorySlug !== "nfc-business-cards"
    );
  }, [catalogTick]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of visibleStoreProducts) {
      counts[product.categorySlug] = (counts[product.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, [visibleStoreProducts]);

  const filteredProducts = useMemo(
    () =>
      searchAndFilterProducts({
        q,
        category,
        brand,
        badge,
        sort,
        inStockOnly,
      }),
    [q, category, brand, badge, sort, inStockOnly]
  );

  const activeCategoryObj = category ? getCategoryBySlug(category) : undefined;

  const syncUrl = (next: {
    q?: string;
    category?: string;
    brand?: string;
    badge?: string;
    sort?: CatalogSort;
    inStockOnly?: boolean;
  }) => {
    const params = new URLSearchParams();
    const nextQ = next.q ?? q;
    const nextCat = next.category ?? category;
    const nextBrand = next.brand ?? brand;
    const nextBadge = next.badge ?? badge;
    const nextSort = next.sort ?? sort;
    const nextStock = next.inStockOnly ?? inStockOnly;

    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextCat) params.set("category", nextCat);
    if (nextBrand) params.set("brand", nextBrand);
    if (nextBadge) params.set("badge", nextBadge);
    if (nextSort && nextSort !== "featured") params.set("sort", nextSort);
    if (nextStock) params.set("inStock", "1");

    const qs = params.toString();
    router.replace(qs ? `/store/products?${qs}` : "/store/products", {
      scroll: false,
    });
  };

  const resetFilters = () => {
    setQ("");
    setCategory("");
    setBrand("");
    setBadge("");
    setSort("featured");
    setInStockOnly(false);
    router.replace("/store/products", { scroll: false });
  };

  const hasActiveFilters = Boolean(
    q.trim() || category || brand || badge || inStockOnly
  );

  const FilterPanel = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#141413] uppercase">
          Categories
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setCategory("");
              syncUrl({ category: "" });
            }}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
              category === ""
                ? "bg-[#FFF2EB] font-semibold text-[#EA580C]"
                : "text-[#44403C] hover:bg-[#F4F3F1]"
            }`}
          >
            <span>All Categories</span>
            <span className="text-[11px] text-[#78716C]">
              {visibleStoreProducts.length}
            </span>
          </button>
          {visibleCategories.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setCategory(cat.slug);
                  syncUrl({ category: cat.slug });
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#FFF2EB] font-semibold text-[#EA580C]"
                    : "text-[#44403C] hover:bg-[#F4F3F1]"
                }`}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span className="text-[11px] text-[#78716C]">
                  {categoryCounts[cat.slug] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-[#E7E5E4] pt-5">
        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#141413] uppercase">
          Brands
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setBrand("");
              syncUrl({ brand: "" });
            }}
            className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs transition-colors ${
              brand === ""
                ? "bg-[#FFF2EB] font-semibold text-[#EA580C]"
                : "text-[#44403C] hover:bg-[#F4F3F1]"
            }`}
          >
            All Brands
          </button>
          {brands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => {
                setBrand(b);
                syncUrl({ brand: b });
              }}
              className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs transition-colors ${
                brand === b
                  ? "bg-[#FFF2EB] font-semibold text-[#EA580C]"
                  : "text-[#44403C] hover:bg-[#F4F3F1]"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-[#E7E5E4] pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#141413]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              const checked = e.target.checked;
              setInStockOnly(checked);
              syncUrl({ inStockOnly: checked });
            }}
            className="size-4 rounded border-[#D6D3D1] accent-[#EA580C]"
          />
          Ready for Immediate Dispatch
        </label>
      </div>
    </div>
  );

  return (
    <div className="cx-store-container py-8">
      {/* Breadcrumb & Header */}
      <div className="mb-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex items-center gap-2 text-xs text-[#78716C]"
        >
          <Link href="/store" className="hover:text-[#EA580C]">
            Store
          </Link>
          <span>/</span>
          <span className="font-medium text-[#141413]">
            {activeCategoryObj ? activeCategoryObj.name : "All Hardware"}
          </span>
        </nav>

        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              {activeCategoryObj ? activeCategoryObj.name : "Hardware & Solutions Catalog"}
            </h1>
            <p className="mt-1 text-sm text-[#57534E]">
              {activeCategoryObj
                ? activeCategoryObj.description
                : "Browse industrial robotics, IoT telemetry, edge compute, and enterprise business hardware."}
            </p>
          </div>
          <p className="text-xs font-medium text-[#78716C]">
            Showing{" "}
            <span className="font-bold text-[#141413]">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[250px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-[92px] rounded-2xl border border-[#E7E5E4] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#141413]">
                <Filter className="size-3.5 text-[#EA580C]" />
                Filters
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#EA580C] hover:underline"
                >
                  <RotateCcw className="size-3" />
                  Reset
                </button>
              )}
            </div>
            {FilterPanel}
          </div>
        </aside>

        {/* Main Results Column */}
        <div>
          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white p-3.5">
            <div className="flex flex-1 items-center gap-2">
              <Sheet
                open={mobileFiltersOpen}
                onOpenChange={setMobileFiltersOpen}
              >
                <SheetTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3.5 text-xs font-semibold text-[#141413] lg:hidden"
                  >
                    <SlidersHorizontal className="size-3.5 text-[#EA580C]" />
                    Filters
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  data-store-portal="true"
                  className="w-[300px] overflow-y-auto border-r border-[#E7E5E4] bg-white p-5 text-[#141413]"
                >
                  <SheetHeader className="mb-4 border-b border-[#E7E5E4] px-0 pb-3 text-left">
                    <SheetTitle className="text-base font-bold text-[#141413]">
                      Filter Catalog
                    </SheetTitle>
                  </SheetHeader>
                  {FilterPanel}
                </SheetContent>
              </Sheet>

              <div className="relative flex-1 max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#78716C]" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQ(val);
                    syncUrl({ q: val });
                  }}
                  placeholder="Filter by keyword or SKU..."
                  aria-label="Filter catalog by keyword or SKU"
                  className="h-9 w-full rounded-full border border-[#E7E5E4] bg-[#FAF9F7] pr-3 pl-9 text-xs text-[#141413] placeholder:text-[#78716C] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="store-sort-select"
                className="text-xs font-medium text-[#78716C]"
              >
                Sort:
              </label>
              <select
                id="store-sort-select"
                value={sort}
                onChange={(e) => {
                  const nextSort = e.target.value as CatalogSort;
                  setSort(nextSort);
                  syncUrl({ sort: nextSort });
                }}
                className="h-9 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 text-xs font-semibold text-[#141413] focus:border-[#EA580C] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Active Filter Pills */}
          {hasActiveFilters && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {category && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory("");
                    syncUrl({ category: "" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FED7AA] bg-[#FFF2EB] px-3 py-1 text-xs font-medium text-[#EA580C]"
                >
                  {activeCategoryObj?.name ?? category} ×
                </button>
              )}
              {brand && (
                <button
                  type="button"
                  onClick={() => {
                    setBrand("");
                    syncUrl({ brand: "" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#141413]"
                >
                  Brand: {brand} ×
                </button>
              )}
              {badge && (
                <button
                  type="button"
                  onClick={() => {
                    setBadge("");
                    syncUrl({ badge: "" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#141413] capitalize"
                >
                  Tag: {badge} ×
                </button>
              )}
              {q.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setQ("");
                    syncUrl({ q: "" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#141413]"
                >
                  Search: &ldquo;{q}&rdquo; ×
                </button>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#57534E] underline hover:text-[#EA580C]"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-16 text-center">
              <p className="text-base font-bold text-[#141413]">
                No matching hardware found
              </p>
              <p className="mt-1 text-xs text-[#57534E]">
                Try clearing one of your filters or searching for another term.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex h-10 items-center rounded-full bg-[#EA580C] px-5 text-xs font-semibold text-white hover:bg-[#C2410C]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
