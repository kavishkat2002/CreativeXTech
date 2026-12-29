import type { Metadata } from "next";

import {
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import {
  INDUSTRY_PAGE_CONFIGS,
  type IndustryPageSlug,
} from "@/lib/media-industry-pages";

export const SRI_LANKA_AREA_SERVED = [
  { "@type": "Country", name: "Sri Lanka" },
  { "@type": "City", name: "Colombo" },
  { "@type": "City", name: "Rajagiriya" },
  { "@type": "City", name: "Dehiwala" },
  { "@type": "City", name: "Battaramulla" },
  { "@type": "City", name: "Gampaha" },
  { "@type": "City", name: "Negombo" },
  { "@type": "City", name: "Kandy" },
  { "@type": "City", name: "Galle" },
  { "@type": "City", name: "Matara" },
  { "@type": "City", name: "Kurunegala" },
  { "@type": "Place", name: "United Arab Emirates" },
  { "@type": "Place", name: "United Kingdom" },
  { "@type": "Place", name: "Australia" },
  { "@type": "Place", name: "Singapore" },
];

export const AUTOMOTIVE_FAQS: Array<{ question: string; answer: string }> = [
  {
    question:
      "How much do automotive video & car showcase packages cost in Sri Lanka?",
    answer:
      "CreativeX Media offers One-Time Day Shoot Packages for dealerships starting at LKR 7,000 (regular LKR 8,500) for 1 character-presenting car showcase video and 2 short vertical reels, and LKR 8,500 (regular LKR 10,000) for 2 presenting videos and 3 short reels — both guaranteed delivered within 24 hours. Monthly retainers are Silver at LKR 26,999/month, Gold at LKR 38,999/month, and Platinum at LKR 55,000/month. Custom showroom & detailing photography sessions are quoted by scope.",
  },
  {
    question:
      "Do you guarantee 24-hour delivery on car showcase reels in Colombo?",
    answer:
      "Yes. Both One-Time Day Packages (LKR 7,000 and LKR 8,500) include guaranteed delivery of your final color-graded, edited car showcase videos and short vertical reels within 24 hours of shoot wrap — ideal for new vehicle arrivals and fast showroom sales.",
  },
  {
    question:
      "Do you include real human character-presenting car walkthrough videos?",
    answer:
      "Yes. Every One-Time Day Package, Silver (02 videos/month), and Gold (04 videos/month) retainer includes natural, real-human character-presenting car showcase videos walking buyers through exterior details, interior features, specs, and pricing.",
  },
  {
    question:
      "Which cities in Sri Lanka do your automotive shoot crews cover?",
    answer:
      "Based in Rajagiriya, Colombo, our automotive film and photography crews shoot island-wide across Colombo, Dehiwala, Battaramulla, Negombo, Gampaha, Kandy, Galle, Matara, and Kurunegala for car importers, dealerships, EV showrooms, and detailing studios.",
  },
  {
    question:
      "How do your Meta, Google & WhatsApp ads generate real test-drive leads?",
    answer:
      "We pair vertical car showcase reels with geo-targeted Meta Click-to-WhatsApp ads, Instagram & TikTok retargeting, and high-intent Google Search campaigns. Pixel, Conversions API, and a live Client Dashboard track exact cost per lead (CPL) and booked test drives.",
  },
  {
    question:
      "Can we book a Custom Automotive Photography Session without a monthly plan?",
    answer:
      "Yes. You can book a standalone Custom Photography Session for showroom inventory, rolling hero shots, interior/cockpit macros, engine bay details, ceramic coating finishes, and delivery-bay handover photography — quoted transparently based on vehicle count and location.",
  },
];

export function buildIndustryMetadata(slug: IndustryPageSlug): Metadata {
  const cfg = INDUSTRY_PAGE_CONFIGS[slug];
  const pageUrl = canonicalUrl(`/media-network/industries/${cfg.slug}`);

  return {
    title: { absolute: cfg.seoTitle },
    description: cfg.seoDescription,
    keywords: cfg.keywords,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: cfg.seoTitle,
      description: cfg.seoDescription,
      url: pageUrl,
      type: "website",
      locale: "en_LK",
      siteName: "CreativeX Media",
      images: [
        {
          url: cfg.heroImage,
          width: 1280,
          height: 720,
          alt: cfg.heroAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cfg.seoTitle,
      description: cfg.seoDescription,
      images: [cfg.heroImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildIndustryJsonLd(slug: IndustryPageSlug) {
  const cfg = INDUSTRY_PAGE_CONFIGS[slug];
  const pageUrl = canonicalUrl(`/media-network/industries/${cfg.slug}`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: cfg.seoTitle,
        description: cfg.seoDescription,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${pageUrl}#service` },
        inLanguage: "en-LK",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#faq"],
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${cfg.name} Content, Branding & Digital Marketing in Sri Lanka`,
        serviceType: cfg.serviceType,
        url: pageUrl,
        provider: {
          "@id": `${SITE_URL}/media-network#agency`,
          name: "CreativeX Media",
          parentOrganization: { "@id": ORG_ID },
        },
        areaServed: SRI_LANKA_AREA_SERVED,
        description: cfg.seoDescription,
        image: `${SITE_URL}${cfg.heroImage}`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${cfg.name} Packages — CreativeX Media (Sri Lanka)`,
          itemListElement: [
            ...cfg.oneTimePackages.map((pkg) => ({
              "@type": "Offer",
              name: pkg.name,
              price: String(pkg.discountPrice),
              priceCurrency: "LKR",
              description: `${pkg.tagline}. ${pkg.features.join(", ")}. Guaranteed delivery within 24 hours.`,
              availability: "https://schema.org/InStock",
              url: `${pageUrl}#industry-packages`,
            })),
            ...cfg.monthlyPackages.map((pkg) => ({
              "@type": "Offer",
              name: `${cfg.name} ${pkg.name} Monthly Plan`,
              price: String(pkg.price),
              priceCurrency: "LKR",
              description: `${pkg.tagline}. ${pkg.highlights.join(", ")}.`,
              availability: "https://schema.org/InStock",
              url: `${pageUrl}#industry-packages`,
            })),
            {
              "@type": "Offer",
              name: cfg.photographyPackage.title,
              description: `${cfg.photographyPackage.description} Turnaround: ${cfg.photographyPackage.turnaround}.`,
              availability: "https://schema.org/InStock",
              url: `${pageUrl}#industry-packages`,
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: cfg.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "CreativeX Media", path: "/media-network" },
          { name: cfg.name, path: `/media-network/industries/${cfg.slug}` },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };
}
