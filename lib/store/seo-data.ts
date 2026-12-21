import { convertFromLkr } from "@/lib/store/currency";
import type { StoreCategory, StoreProduct } from "@/lib/store/types";
import { canonicalUrl, ORG_ID, SITE_URL } from "@/lib/seo";

export interface StoreFaqItem {
  q: string;
  a: string;
}

export const STORE_FAQS: StoreFaqItem[] = [
  {
    q: "How fast is delivery across Sri Lanka for CreativeX Store hardware?",
    a: "In-stock hardware, robotics kits, IoT sensors, and edge computing units dispatch from our Colombo hub within 1–2 business days, with standard islandwide delivery taking 1–3 business days. Express same-day courier delivery is available within Colombo.",
  },
  {
    q: "Do you provide official VAT invoices and formal B2B proforma quotes?",
    a: "Yes. Businesses, schools, factories, and procurement teams can request formal PDF proforma quotations with official VAT invoicing and corporate purchase order (PO) support directly via Checkout or our Enterprise Quote flow.",
  },
  {
    q: "What warranty and technical support come with CreativeX Store products?",
    a: "All hardware sold through CreativeX Store includes genuine local Sri Lanka warranty coverage, local spare parts availability in Colombo, and direct engineering support from CreativeX Technology (Pvt) Ltd.",
  },
  {
    q: "Can CreativeX engineers install or integrate robotics, IoT, or POS hardware?",
    a: "Yes. Our engineers provide optional on-site commissioning, LoRaWAN sensor gateway setup, POS deployment, and integration with custom ERP or CreativeOS dashboards.",
  },
  {
    q: "What payment methods are accepted on CreativeX Store?",
    a: "You can place orders in LKR or USD via bank transfer, card payment verification, or Cash on Delivery (Colombo & suburbs), as well as corporate invoice settlement for approved B2B accounts.",
  },
];

export interface XCardComparisonRow {
  model: string;
  slug: string;
  material: string;
  priceLkr: number;
  priceUsd: number;
  monthlyFee: string;
  bestFor: string;
}

export const XCARD_COMPARISON_MATRIX: XCardComparisonRow[] = [
  {
    model: "Classic XCard (White / Black)",
    slug: "cx-nfc-classic-white",
    material: "Matte PVC · Spot Finish",
    priceLkr: 3590,
    priceUsd: convertFromLkr(3590, "USD"),
    monthlyFee: "None (One-Time)",
    bestFor: "Individuals, freelancers & students starting smart networking",
  },
  {
    model: "Company XCard",
    slug: "cx-nfc-company-card",
    material: "Co-Branded Matte PVC",
    priceLkr: 5490,
    priceUsd: convertFromLkr(5490, "USD"),
    monthlyFee: "None (One-Time)",
    bestFor: "Small business owners with clean company logo front branding",
  },
  {
    model: "Custom Branded XCard",
    slug: "cx-nfc-custom-pvc",
    material: "Full-Color Matte PVC",
    priceLkr: 5900,
    priceUsd: convertFromLkr(5900, "USD"),
    monthlyFee: "None (One-Time)",
    bestFor: "Full brand artwork, custom colors & personalized card faces",
  },
  {
    model: "Natural Bamboo XCard",
    slug: "cx-nfc-bamboo-eco",
    material: "Laser-Engraved Bamboo Wood",
    priceLkr: 7190,
    priceUsd: convertFromLkr(7190, "USD"),
    monthlyFee: "None (One-Time)",
    bestFor: "Eco-conscious hospitality, design studios & sustainable brands",
  },
  {
    model: "Matte Obsidian Metal XCard",
    slug: "cx-nfc-matte-metal",
    material: "Brushed Anodized Steel",
    priceLkr: 12500,
    priceUsd: convertFromLkr(12500, "USD"),
    monthlyFee: "None (One-Time)",
    bestFor: "Executives, founders, directors & luxury client impressions",
  },
  {
    model: "XCard Review Stands & Stickers",
    slug: "cx-nfc-review-stand",
    material: "Matte Acrylic / 3M Decal",
    priceLkr: 3490,
    priceUsd: convertFromLkr(3490, "USD"),
    monthlyFee: "None (One-Time)",
    bestFor: "Cafes, salons, clinics & counters collecting Google Reviews",
  },
  {
    model: "XCard Teams Bundle (10x)",
    slug: "cx-nfc-team-pack",
    material: "10 Custom Branded Cards + Portal",
    priceLkr: 49000,
    priceUsd: convertFromLkr(49000, "USD"),
    monthlyFee: "None (Includes Team Dashboard)",
    bestFor: "Sales & corporate teams reassigning cards with zero reprints",
  },
];

export function buildProductSchema(
  product: StoreProduct,
  category?: StoreCategory
) {
  const isNfc = product.categorySlug === "nfc-business-cards";
  const productUrl = isNfc
    ? product.slug === "cx-nfc-team-pack"
      ? canonicalUrl("/xcard/teams")
      : `${canonicalUrl("/xcard")}?card=${product.slug}#lineup`
    : canonicalUrl(`/store/products/${product.slug}`);
  const schemaId = isNfc
    ? `${canonicalUrl("/xcard")}#${product.slug}`
    : `${productUrl}#product`;
  return {
    "@type": "Product",
    "@id": schemaId,
    name: product.name,
    sku: product.sku,
    mpn: product.sku,
    image: `${SITE_URL}${product.image}`,
    description: product.description,
    ...(category ? { category: category.name } : {}),
    brand: {
      "@type": "Brand",
      name: isNfc ? "XCard by Creative Store" : product.brand,
    },
    ...(isNfc
      ? {
          manufacturer: {
            "@type": "Organization",
            "@id": ORG_ID,
            name: "CreativeX Technology (Pvt) Ltd",
          },
        }
      : {}),
    ...(product.specs.length > 0
      ? {
          additionalProperty: product.specs.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
        }
      : {}),
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "LKR",
      price: product.priceLkr,
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability:
        product.stockStatus === "pre_order"
          ? "https://schema.org/PreOrder"
          : "https://schema.org/InStock",
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
      seller: { "@id": ORG_ID },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "LK",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 3,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "LK",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
      },
    },
  };
}
