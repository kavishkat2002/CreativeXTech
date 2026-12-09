"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { formatStorePrice } from "@/lib/store/currency";
import { useStore } from "./store-provider";

export function CartPageClient() {
  const {
    cartDetails,
    cartCount,
    subtotalLkr,
    currency,
    updateQuantity,
    removeFromCart,
    hydrated,
  } = useStore();

  return (
    <div className="cx-store-container py-8">
      <div className="mb-6">
        <nav className="mb-2 flex items-center gap-2 text-xs text-[#78716C]">
          <Link href="/store" className="hover:text-[#EA580C]">
            Store
          </Link>
          <span>/</span>
          <span className="font-medium text-[#141413]">Shopping Cart</span>
        </nav>
        <h1 className="text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
          Shopping Cart ({hydrated ? cartCount : 0})
        </h1>
      </div>

      {!hydrated || cartDetails.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#F4F3F1] text-[#78716C]">
            <ShoppingBag className="size-6" />
          </div>
          <p className="text-base font-bold text-[#141413]">
            Your cart is currently empty
          </p>
          <p className="mt-1 text-xs text-[#57534E]">
            Add robotics, IoT gateways, or IT hardware from our catalog to place
            an order or request a B2B quote.
          </p>
          <Link
            href="/store/products"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[#EA580C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Items List */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E7E5E4] rounded-2xl border border-[#E7E5E4] bg-white">
              {cartDetails.map(
                ({ product, quantity, lineTotalLkr, options, image }) => {
                  const isNfc = product.categorySlug === "nfc-business-cards";
                  const itemHref = isNfc
                    ? product.slug === "cx-nfc-team-pack"
                      ? "/xcard/teams"
                      : `/xcard?card=${product.slug}#lineup`
                    : `/store/products/${product.slug}`;
                  return (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <Link
                        href={itemHref}
                        className={`size-24 shrink-0 overflow-hidden rounded-xl border ${
                          isNfc
                            ? "border-[#27272A] bg-[#111214] p-0"
                            : "border-[#E7E5E4] bg-white p-2"
                        }`}
                      >
                        <img
                          src={image}
                          alt={product.name}
                          className={`h-full w-full ${
                            isNfc ? "object-cover" : "object-contain"
                          }`}
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold text-[#EA580C] uppercase">
                          {product.brand} &middot; {product.sku}
                        </p>
                        <Link
                          href={itemHref}
                          className="mt-0.5 block text-sm font-bold text-[#141413] hover:text-[#EA580C]"
                        >
                          {product.name}
                        </Link>
                    {options && (
                      <p className="mt-0.5 text-xs text-[#78716C]">{options}</p>
                    )}
                    <p className="mt-1 text-xs text-[#57534E]">
                      Unit price: {formatStorePrice(product.priceLkr, currency)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="inline-flex items-center rounded-full border border-[#D6D3D1] bg-[#FAF9F7]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex size-8 items-center justify-center text-[#57534E] hover:text-[#141413]"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="min-w-[28px] text-center text-xs font-bold text-[#141413]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex size-8 items-center justify-center text-[#57534E] hover:text-[#141413]"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    <div className="min-w-[100px] text-right">
                      <p className="text-sm font-bold text-[#141413]">
                        {formatStorePrice(lineTotalLkr, currency)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-[#78716C] hover:text-[#DC2626]"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
                  );
                }
              )}
            </div>
          </div>

          {/* Summary Box */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6">
              <h2 className="text-base font-bold text-[#141413]">
                Order Summary
              </h2>
              <div className="mt-4 space-y-2.5 border-b border-[#E7E5E4] pb-4 text-xs">
                <div className="flex justify-between text-[#57534E]">
                  <span>Items ({cartCount})</span>
                  <span className="font-semibold text-[#141413]">
                    {formatStorePrice(subtotalLkr, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>Islandwide Delivery</span>
                  <span className="font-semibold text-[#15803D]">
                    Calculated at confirmation
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-[#141413]">
                  Estimated Total
                </span>
                <span className="text-xl font-bold text-[#141413]">
                  {formatStorePrice(subtotalLkr, currency)}
                </span>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link
                  href="/store/checkout"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                >
                  Proceed to Checkout
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/store/checkout?mode=quote"
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#D6D3D1] bg-white text-xs font-semibold text-[#141413] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
                >
                  <FileText className="size-3.5 text-[#EA580C]" />
                  Request Formal B2B Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
