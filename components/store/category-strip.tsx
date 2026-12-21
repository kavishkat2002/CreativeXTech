"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllCategories } from "@/lib/store/catalog";

export function CategoryStrip() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setTick(1);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_categories_v1") {
        setTick((t) => t + 1);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  void tick;
  const categories = getAllCategories();

  return (
    <section
      className="cx-store-container mt-10"
      aria-labelledby="shop-by-category-heading"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2
          id="shop-by-category-heading"
          className="text-xl font-bold tracking-tight text-[#141413] sm:text-2xl"
        >
          Shop by Category
        </h2>
        <Link
          href="/store/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] transition-colors hover:text-[#C2410C] sm:text-sm"
        >
          View All Categories
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
        {categories.map((category, index) => {
          const isPrimaryTile = index === 0;
          const isNfc = category.slug === "nfc-business-cards";
          const href = isNfc
            ? "/xcard"
            : `/store/products?category=${category.slug}`;
          return (
            <Link
              key={category.slug}
              href={href}
              className={`group relative flex flex-col items-center rounded-2xl border p-3.5 text-center transition-all ${
                isPrimaryTile
                  ? "border-[#FED7AA] bg-[#FFF2EB] hover:border-[#EA580C]"
                  : "border-[#E7E5E4]/80 bg-[#F4F3F1] hover:border-[#D6D3D1] hover:bg-white"
              }`}
            >
              {isNfc && (
                <span className="absolute top-2 right-2 rounded-full bg-[#EA580C] px-1.5 py-0.5 text-[9px] font-bold text-white uppercase">
                  New
                </span>
              )}
              <div className="flex h-20 w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="mt-3 line-clamp-2 text-xs leading-snug font-semibold text-[#141413] group-hover:text-[#EA580C]">
                {category.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
