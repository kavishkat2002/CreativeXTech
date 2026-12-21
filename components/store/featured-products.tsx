"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/lib/store/catalog";
import type { FeaturedFilterGroup } from "@/lib/store/types";
import { ProductCard } from "./product-card";

const FILTER_TABS: Array<{ id: FeaturedFilterGroup; label: string }> = [
  { id: "all", label: "All Products" },
  { id: "robotics", label: "Robotics" },
  { id: "iot", label: "IoT" },
  { id: "it-hardware", label: "IT Hardware" },
  { id: "accessories", label: "Accessories" },
];

export function FeaturedProducts() {
  const [activeGroup, setActiveGroup] = useState<FeaturedFilterGroup>("all");
  const [catalogTick, setCatalogTick] = useState(0);

  useEffect(() => {
    setCatalogTick(1);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_products_v1") {
        setCatalogTick((t) => t + 1);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Re-read live admin-updated products on client mount / storage update
  void catalogTick;
  const products = getFeaturedProducts(activeGroup);

  return (
    <section
      className="cx-store-container mt-12"
      aria-labelledby="featured-products-heading"
    >
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2
          id="featured-products-heading"
          className="text-xl font-bold tracking-tight text-[#141413] sm:text-2xl"
        >
          Featured Products
        </h2>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter featured products"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = tab.id === activeGroup;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveGroup(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-[#EA580C] text-white"
                    : "border border-[#E7E5E4] bg-[#F4F3F1] text-[#44403C] hover:bg-[#E7E5E4]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href="/store/products"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
        >
          Explore Full Catalog
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
