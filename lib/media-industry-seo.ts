import type { Metadata } from "next";

import {
  ORG_ID,
  SITE_URL,
  buildBreadcrumbJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import {
  INDUSTRY_PAGE_CONFIGS,
  type IndustryPageSlug,
} from "@/lib/media-industry-pages";

export function buildIndustryMetadata(slug: IndustryPageSlug): Metadata {
  const cfg = INDUSTRY_PAGE_CONFIGS[slug];
  const pageUrl = canonicalUrl(`/media-network/industries/${cfg.slug}`);

  return {
    title: { absolute: cfg.seoTitle },
    description: cfg.seoDescription,
    keywords: cfg.keywords,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${cfg.name} Content, Brand & Digital Growth | CreativeX Media Network`,
      description: cfg.seoDescription,
      url: pageUrl,
      type: "website",
      siteName: "CreativeX Media Network",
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
      title: `${cfg.name} Content, Brand & Digital Growth | CreativeX Media Network`,
      description: cfg.seoDescription,
      images: [cfg.heroImage],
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
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${cfg.name} Content, Branding & Digital Marketing`,
        serviceType: cfg.serviceType,
        url: pageUrl,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "Country", name: "Sri Lanka" },
          { "@type": "Place", name: "Worldwide" },
        ],
        description: cfg.seoDescription,
        image: `${SITE_URL}${cfg.heroImage}`,
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "CreativeX Media Network", path: "/media-network" },
          { name: cfg.name, path: `/media-network/industries/${cfg.slug}` },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };
}
