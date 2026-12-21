export type CurrencyCode = "LKR" | "USD";

export type ProductBadge = "New" | "Hot" | "Bestseller";

export type FeaturedFilterGroup =
  | "all"
  | "robotics"
  | "iot"
  | "it-hardware"
  | "nfc"
  | "accessories";

export type StockStatus = "in_stock" | "low_stock" | "pre_order";

export interface StoreCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  featuredGroup: Exclude<FeaturedFilterGroup, "all">;
  hidden?: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  categorySlug: string;
  featuredGroup: Exclude<FeaturedFilterGroup, "all">;
  badge?: ProductBadge;
  priceLkr: number;
  compareAtPriceLkr?: number;
  stockStatus: StockStatus;
  warranty: string;
  deliveryEstimate: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  image: string;
  darkVisual?: string;
  cardSubtitle?: string;
  collectionHighlights?: string[];
  gallery: string[];
  videoUrl?: string;
  featured: boolean;
  hidden?: boolean;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  titleStart: string;
  titleAccent: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  image: string;
  peekTitle: string;
  peekSubtitle: string;
  peekTone: "slate" | "terracotta" | "warm";
}

export interface CartItem {
  productId: string;
  quantity: number;
  options?: string;
  image?: string;
}

export type CheckoutMode = "order" | "quote";

export type PaymentMethod =
  | "cod"
  | "bank_transfer"
  | "corporate_po"
  | "payhere"
  | "koko";
