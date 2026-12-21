import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CatalogBrowser } from "@/components/store/catalog-browser";
import { getCategoryBySlug, type CatalogSort } from "@/lib/store/catalog";
import { canonicalUrl } from "@/lib/seo";

type SearchParams = Promise<{
  q?: string;
  category?: string;
  brand?: string;
  badge?: string;
  sort?: string;
  inStock?: string;
}>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const sp = await searchParams;
  const cat = sp.category ? getCategoryBySlug(sp.category) : undefined;
  const title = cat
    ? `${cat.name} | Hardware Catalog`
    : "Hardware & Automation Catalog";
  return {
    title,
    description: cat
      ? cat.description
      : "Filter and order robotics, IoT gateways, surveillance cameras, edge PCs, and CreativeOS enterprise software.",
    alternates: {
      canonical: canonicalUrl("/store/products"),
    },
  };
}

export default async function StoreProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  if (sp.category === "nfc-business-cards") {
    redirect("/xcard");
  }
  const validSorts: CatalogSort[] = [
    "featured",
    "price-asc",
    "price-desc",
    "newest",
  ];
  const initialSort: CatalogSort = validSorts.includes(sp.sort as CatalogSort)
    ? (sp.sort as CatalogSort)
    : "featured";

  return (
    <CatalogBrowser
      initialQuery={sp.q ?? ""}
      initialCategory={sp.category ?? ""}
      initialBrand={sp.brand ?? ""}
      initialBadge={sp.badge ?? ""}
      initialSort={initialSort}
      initialInStockOnly={sp.inStock === "1"}
    />
  );
}
