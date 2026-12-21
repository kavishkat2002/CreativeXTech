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
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#F4F3F1] bg-white p-4">
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeClass(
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
          className="absolute top-2.5 right-2.5 z-10 flex size-8 items-center justify-center rounded-full border border-[#E7E5E4] bg-white/95 text-[#78716C] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
        >
          <Heart
            className={`size-4 ${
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
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#78716C]">
          <span className="truncate uppercase tracking-wider">
            {product.brand}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-[#15803D]">
            <Check className="size-3" />
            {product.stockStatus === "low_stock" ? "Low Stock" : "In Stock"}
          </span>
        </div>

        <Link
          href={`/store/products/${product.slug}`}
          className="mt-1.5 line-clamp-2 text-sm leading-snug font-semibold text-[#141413] transition-colors hover:text-[#EA580C]"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base font-bold text-[#141413]">
              {formatStorePrice(product.priceLkr, currency)}
            </span>
            {product.compareAtPriceLkr &&
              product.compareAtPriceLkr > product.priceLkr && (
                <>
                  <span className="text-xs font-semibold text-[#EF4444] line-through">
                    {formatStorePrice(product.compareAtPriceLkr, currency)}
                  </span>
                  <span className="rounded-md bg-[#EF4444] px-1.5 py-0.5 text-[10px] font-bold text-white">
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
            className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] text-xs font-semibold text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
          >
            <ShoppingCart className="size-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
