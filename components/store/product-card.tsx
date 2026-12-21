"use client";

import Link from "next/link";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { formatStorePrice } from "@/lib/store/currency";
import type { ProductBadge, StoreProduct } from "@/lib/store/types";
import { useStore } from "./store-provider";

function getBadgeClass(badge: ProductBadge): string {
  if (badge === "New") return "cx-store-badge-new";
  if (badge === "Hot") return "cx-store-badge-hot";
  return "cx-store-badge-bestseller";
}

export function ProductCard({ product }: { product: StoreProduct }) {
  const { currency, addToCart, toggleWishlist, isWishlisted, hydrated } =
    useStore();

  const wishlisted = hydrated ? isWishlisted(product.id) : false;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white transition-colors hover:border-[#D6D3D1]">
      {/* Studio Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#F4F3F1] bg-white p-2.5 sm:p-4">
        {product.badge && (
          <span
            className={`absolute top-2 left-2 z-10 rounded-full px-2 py-0.5 text-[10px] font-semibold sm:top-3 sm:left-3 sm:px-2.5 sm:text-[11px] ${getBadgeClass(
              product.badge
            )}`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-2 right-2 z-10 flex size-7 items-center justify-center rounded-full border border-[#E7E5E4] bg-white/95 text-[#78716C] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] sm:top-2.5 sm:right-2.5 sm:size-8"
        >
          <Heart
            className={`size-3.5 sm:size-4 ${
              wishlisted ? "fill-[#EA580C] text-[#EA580C]" : ""
            }`}
          />
        </button>

        <Link
          href={`/store/products/${product.slug}`}
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-1.5 text-[10px] font-medium text-[#78716C] sm:gap-2 sm:text-[11px]">
          <span className="truncate uppercase tracking-wider">
            {product.brand}
          </span>
          <span className="inline-flex shrink-0 items-center gap-0.5 text-[#15803D] sm:gap-1">
            <Check className="size-3" />
            <span className="hidden sm:inline">
              {product.stockStatus === "low_stock" ? "Low Stock" : "In Stock"}
            </span>
          </span>
        </div>

        <Link
          href={`/store/products/${product.slug}`}
          className="mt-1 line-clamp-2 text-xs leading-snug font-semibold text-[#141413] transition-colors hover:text-[#EA580C] sm:mt-1.5 sm:text-sm"
        >
          {product.name}
        </Link>

        <p className="mt-1 hidden line-clamp-2 text-xs leading-relaxed text-[#57534E] sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-3 sm:pt-4">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-sm font-bold text-[#141413] sm:text-base">
              {formatStorePrice(product.priceLkr, currency)}
            </span>
            {product.compareAtPriceLkr &&
              product.compareAtPriceLkr > product.priceLkr && (
                <>
                  <span className="text-[11px] font-semibold text-[#EF4444] line-through sm:text-xs">
                    {formatStorePrice(product.compareAtPriceLkr, currency)}
                  </span>
                  <span className="rounded-md bg-[#EF4444] px-1.5 py-0.5 text-[9px] font-bold text-white sm:text-[10px]">
                    -
                    {Math.round(
                      ((product.compareAtPriceLkr - product.priceLkr) /
                        product.compareAtPriceLkr) *
                        100
                    )}
                    %
                  </span>
                </>
              )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1, false)}
            className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] text-[11px] font-semibold text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white sm:mt-3 sm:text-xs"
          >
            <ShoppingCart className="size-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
