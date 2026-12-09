"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { getProductById } from "@/lib/store/catalog";
import { formatStorePrice } from "@/lib/store/currency";
import type { StoreProduct } from "@/lib/store/types";
import { useStore } from "./store-provider";

export function WishlistClient() {
  const { wishlist, currency, addToCart, toggleWishlist, hydrated } =
    useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is StoreProduct => Boolean(p));

  return (
    <div className="cx-store-container py-8">
      <div className="mb-6">
        <nav className="mb-2 flex items-center gap-2 text-xs text-[#78716C]">
          <Link href="/store" className="hover:text-[#EA580C]">
            Store
          </Link>
          <span>/</span>
          <span className="font-medium text-[#141413]">Wishlist</span>
        </nav>
        <h1 className="text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Saved Wishlist ({hydrated ? items.length : 0})
        </h1>
      </div>

      {!hydrated || items.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#F4F3F1] text-[#78716C]">
            <Heart className="size-6" />
          </div>
          <p className="text-base font-bold text-[#141413]">
            No saved hardware yet
          </p>
          <p className="mt-1 text-xs text-[#57534E]">
            Tap the heart icon on any product to compare or save it for later.
          </p>
          <Link
            href="/store/products"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white"
            >
              <Link
                href={`/store/products/${product.slug}`}
                className="flex aspect-[4/3] items-center justify-center border-b border-[#F4F3F1] bg-white p-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-medium text-[#78716C] uppercase">
                  {product.brand}
                </p>
                <Link
                  href={`/store/products/${product.slug}`}
                  className="mt-1 line-clamp-2 text-sm font-semibold text-[#141413] hover:text-[#EA580C]"
                >
                  {product.name}
                </Link>
                <p className="mt-2 text-base font-bold text-[#141413]">
                  {formatStorePrice(product.priceLkr, currency)}
                </p>
                <div className="mt-auto flex items-center gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, 1, true)}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#EA580C] text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                  >
                    <ShoppingCart className="size-3.5" />
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-[#E7E5E4] text-[#78716C] hover:border-[#DC2626] hover:text-[#DC2626]"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
