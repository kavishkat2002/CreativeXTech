"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  FileText,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { CONTACT_PHONE } from "@/lib/seo";
import { getRelatedProducts } from "@/lib/store/catalog";
import { formatStorePrice } from "@/lib/store/currency";
import type { StoreCategory, StoreProduct } from "@/lib/store/types";
import { useStore } from "./store-provider";
import { ProductCard } from "./product-card";

interface ProductDetailClientProps {
  product: StoreProduct;
  category?: StoreCategory;
  relatedProducts: StoreProduct[];
}

export function ProductDetailClient({
  product,
  category,
  relatedProducts,
}: ProductDetailClientProps) {
  const { currency, addToCart, toggleWishlist, isWishlisted, hydrated } =
    useStore();

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [liveRelatedProducts, setLiveRelatedProducts] =
    useState<StoreProduct[]>(relatedProducts);

  useEffect(() => {
    const refreshRelated = () => {
      setLiveRelatedProducts(getRelatedProducts(product, 4));
    };
    refreshRelated();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_products_v1") {
        refreshRelated();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [product]);

  const wishlisted = hydrated ? isWishlisted(product.id) : false;
  const whatsappDigits = CONTACT_PHONE.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Hello CreativeX Store, I would like to inquire/order: ${product.name} (SKU: ${product.sku}) - Qty: ${quantity}`
  )}`;

  return (
    <div className="cx-store-container py-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#78716C]"
      >
        <Link href="/store" className="hover:text-[#EA580C]">
          Store
        </Link>
        <span>/</span>
        {category && (
          <>
            <Link
              href={`/store/products?category=${category.slug}`}
              className="hover:text-[#EA580C]"
            >
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="font-medium text-[#141413]">{product.name}</span>
      </nav>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Gallery */}
        <div className="lg:col-span-6">
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white p-8">
            {product.badge && (
              <span
                className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold ${
                  product.badge === "New"
                    ? "cx-store-badge-new"
                    : product.badge === "Hot"
                    ? "cx-store-badge-hot"
                    : "cx-store-badge-bestseller"
                }`}
              >
                {product.badge}
              </span>
            )}
            <img
              src={selectedImage}
              alt={product.name}
              className="max-h-full w-full object-contain"
            />
          </div>

          {product.gallery.length > 1 && (
            <div className="mt-3 flex items-center gap-3">
              {product.gallery.map((imgUrl) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`size-20 overflow-hidden rounded-xl border bg-white p-1.5 transition-colors ${
                    selectedImage === imgUrl
                      ? "border-[#EA580C]"
                      : "border-[#E7E5E4] hover:border-[#D6D3D1]"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} preview`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Buy Box */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="tracking-wider text-[#EA580C] uppercase">
                {product.brand}
              </span>
              <span className="text-[#78716C]">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
              {product.description}
            </p>

            {/* Price & Stock */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#E7E5E4] py-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl font-bold text-[#141413] sm:text-3xl">
                  {formatStorePrice(product.priceLkr, currency)}
                </span>
                {product.compareAtPriceLkr &&
                  product.compareAtPriceLkr > product.priceLkr && (
                    <>
                      <span className="text-sm font-semibold text-[#EF4444] line-through">
                        {formatStorePrice(product.compareAtPriceLkr, currency)}
                      </span>
                      <span className="rounded-md bg-[#EF4444] px-2 py-0.5 text-xs font-bold text-white">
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

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#15803D]">
                <Check className="size-3.5" />
                {product.stockStatus === "low_stock"
                  ? "Low Stock — Dispatch Ready"
                  : "In Stock"}
              </span>
            </div>

            {/* Key Highlights */}
            <ul className="mt-5 space-y-2">
              {product.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#44403C] sm:text-sm"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Quantity & Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-full border border-[#D6D3D1] bg-[#FAF9F7] px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex size-9 items-center justify-center text-[#57534E] hover:text-[#141413]"
                >
                  <Minus className="size-4" />
                </button>
                <span className="min-w-[32px] text-center text-sm font-bold text-[#141413]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex size-9 items-center justify-center text-[#57534E] hover:text-[#141413]"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, quantity, true)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                <ShoppingCart className="size-4" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Save to wishlist"
                }
                className="inline-flex size-11 items-center justify-center rounded-full border border-[#D6D3D1] bg-white text-[#57534E] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
              >
                <Heart
                  className={`size-4 ${
                    wishlisted ? "fill-[#EA580C] text-[#EA580C]" : ""
                  }`}
                />
              </button>
            </div>

            {/* Secondary B2B & WhatsApp Actions */}
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-4 text-xs font-semibold text-[#141413] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                Order via WhatsApp
              </a>
              <Link
                href={`/store/checkout?mode=quote&product=${product.slug}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-4 text-xs font-semibold text-[#141413] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
              >
                <FileText className="size-4 text-[#EA580C]" />
                Request B2B Quote
              </Link>
            </div>

            {/* Delivery & Warranty Info Boxes */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-3">
                <Truck className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <div>
                  <p className="text-xs font-bold text-[#141413]">
                    Delivery Estimate
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    {product.deliveryEstimate}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-3">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <div>
                  <p className="text-xs font-bold text-[#141413]">
                    Official Warranty
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    {product.warranty}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      <section className="mt-10 rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#141413]">
          Technical Specifications
        </h2>
        <div className="mt-4 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E7E5E4] md:grid-cols-2">
          {product.specs.map((spec, idx) => (
            <div
              key={spec.label}
              className={`flex items-center justify-between gap-4 border-b border-[#E7E5E4] px-4 py-3 text-xs sm:text-sm ${
                idx % 2 === 0 ? "bg-[#FAF9F7]" : "bg-white"
              }`}
            >
              <span className="font-medium text-[#57534E]">{spec.label}</span>
              <span className="text-right font-semibold text-[#141413]">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      {liveRelatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-xl font-bold text-[#141413]">
            Related Hardware &amp; Systems
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {liveRelatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
