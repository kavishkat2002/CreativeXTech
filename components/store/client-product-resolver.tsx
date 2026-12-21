"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/store/catalog";
import type { StoreProduct } from "@/lib/store/types";
import { ProductDetailClient } from "./product-detail-client";

export function ClientProductResolver({ slug }: { slug: string }) {
  const [loaded, setLoaded] = useState(false);
  const [product, setProduct] = useState<StoreProduct | undefined>(undefined);

  useEffect(() => {
    setProduct(getProductBySlug(slug));
    setLoaded(true);
  }, [slug]);

  if (!loaded) {
    return (
      <div className="cx-store-container py-20 text-center text-sm text-[#78716C]">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="cx-store-container py-24 text-center">
        <p className="text-xs font-bold tracking-[0.18em] text-[#EA580C] uppercase">
          404 &middot; Product Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#141413] sm:text-3xl">
          This product is no longer available.
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          It may have been removed or moved in CreativeX Store.
        </p>
        <Link
          href="/store/products"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
        >
          <ArrowLeft className="size-4" />
          Back to Store Catalog
        </Link>
      </div>
    );
  }

  const category = getCategoryBySlug(product.categorySlug);
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailClient
      product={product}
      category={category}
      relatedProducts={relatedProducts}
    />
  );
}
