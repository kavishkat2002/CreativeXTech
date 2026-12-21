import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProductDetailClient } from "@/components/store/product-detail-client";
import { ClientProductResolver } from "@/components/store/client-product-resolver";
import {
  buildBreadcrumbJsonLd,
  canonicalUrl,
  serializeJsonLd,
} from "@/lib/seo";
import { buildProductSchema } from "@/lib/store/seo-data";
import {
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/store/catalog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  const category = getCategoryBySlug(product.categorySlug);
  const url = canonicalUrl(`/store/products/${product.slug}`);
  return {
    title: product.name,
    description: product.shortDescription,
    keywords: [
      product.name,
      product.brand,
      category?.name || "CreativeX Hardware",
      "CreativeX Sri Lanka",
      "Colombo delivery",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} | CreativeX Store`,
      description: product.shortDescription,
      url,
      type: "website",
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | CreativeX Store`,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return <ClientProductResolver slug={slug} />;
  }
  if (product.categorySlug === "nfc-business-cards") {
    redirect(
      product.slug === "cx-nfc-team-pack"
        ? "/xcard/teams"
        : `/xcard?card=${product.slug}#lineup`
    );
  }

  const category = getCategoryBySlug(product.categorySlug);
  const relatedProducts = getRelatedProducts(product, 4);
  const isNfcProduct = product.categorySlug === "nfc-business-cards";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildProductSchema(product, category),
      buildBreadcrumbJsonLd(
        isNfcProduct
          ? [
              { name: "Home", path: "/" },
              { name: "XCard", path: "/xcard" },
              { name: product.name, path: `/store/products/${product.slug}` },
            ]
          : [
              { name: "Store", path: "/store" },
              ...(category
                ? [
                    {
                      name: category.name,
                      path: `/store/products?category=${category.slug}`,
                    },
                  ]
                : []),
              { name: product.name, path: `/store/products/${product.slug}` },
            ]
      ),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ProductDetailClient
        product={product}
        category={category}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
