"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { formatStorePrice } from "@/lib/store/currency";
import { useStore } from "./store-provider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    cartDetails,
    cartCount,
    subtotalLkr,
    currency,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent
        side="right"
        data-store-portal="true"
        className="flex w-full sm:max-w-[420px] flex-col gap-0 border-l border-[#E7E5E4] bg-white p-0 text-[#141413]"
      >
        <SheetHeader className="border-b border-[#E7E5E4] px-6 py-4 text-left">
          <SheetTitle className="flex items-center gap-2 text-base font-bold text-[#141413]">
            <ShoppingBag className="size-4 text-[#EA580C]" />
            Your Cart ({cartCount})
          </SheetTitle>
          <SheetDescription className="text-xs text-[#78716C]">
            Islandwide delivery across Sri Lanka or pickup in Rajagiriya.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartDetails.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#F4F3F1] text-[#78716C]">
                <ShoppingBag className="size-6" />
              </div>
              <p className="text-sm font-semibold text-[#141413]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-[240px] text-xs text-[#78716C]">
                Browse robotics, IoT gateways, and enterprise IT hardware to get
                started.
              </p>
              <Link
                href="/store/products"
                onClick={() => setIsCartOpen(false)}
                className="mt-5 inline-flex items-center rounded-full bg-[#EA580C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E7E5E4]">
              {cartDetails.map(
                ({ product, quantity, lineTotalLkr, options, image }) => {
                  const isNfc = product.categorySlug === "nfc-business-cards";
                  const itemHref = isNfc
                    ? product.slug === "cx-nfc-team-pack"
                      ? "/xcard/teams"
                      : `/xcard?card=${product.slug}#lineup`
                    : `/store/products/${product.slug}`;
                  return (
                    <li key={product.id} className="flex gap-3.5 py-4">
                      <Link
                        href={itemHref}
                        onClick={() => setIsCartOpen(false)}
                        className={`size-18 shrink-0 overflow-hidden rounded-xl border ${
                          isNfc
                            ? "border-[#27272A] bg-[#111214] p-0"
                            : "border-[#E7E5E4] bg-white p-1.5"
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
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={itemHref}
                            onClick={() => setIsCartOpen(false)}
                            className="line-clamp-2 text-xs font-semibold text-[#141413] hover:text-[#EA580C]"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="shrink-0 text-[#78716C] hover:text-[#DC2626]"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                    {options && (
                      <p className="mt-0.5 text-[11px] font-medium text-[#57534E]">
                        {options}
                      </p>
                    )}
                    <p className="mt-0.5 text-[11px] text-[#78716C]">
                      SKU: {product.sku}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E7E5E4] bg-[#FAF9F7]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex size-7 items-center justify-center text-[#57534E] hover:text-[#141413]"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-semibold text-[#141413]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex size-7 items-center justify-center text-[#57534E] hover:text-[#141413]"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-[#141413]">
                        {formatStorePrice(lineTotalLkr, currency)}
                      </span>
                    </div>
                  </div>
                </li>
                  );
                }
              )}
            </ul>
          )}
        </div>

        {cartDetails.length > 0 && (
          <SheetFooter className="border-t border-[#E7E5E4] bg-[#FAF9F7] px-6 py-4">
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-3 py-2 text-[11px] text-[#57534E]">
              <Truck className="size-4 shrink-0 text-[#EA580C]" />
              <span>
                Islandwide delivery &amp; official CreativeX hardware warranty
                included.
              </span>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-[#57534E]">
                Subtotal
              </span>
              <span className="text-lg font-bold text-[#141413]">
                {formatStorePrice(subtotalLkr, currency)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/store/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex h-10 items-center justify-center rounded-full border border-[#D6D3D1] bg-white text-xs font-semibold text-[#141413] transition-colors hover:bg-[#F4F3F1]"
              >
                View Cart
              </Link>
              <Link
                href="/store/checkout"
                onClick={() => setIsCartOpen(false)}
                className="flex h-10 items-center justify-center rounded-full bg-[#EA580C] text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Checkout
              </Link>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
