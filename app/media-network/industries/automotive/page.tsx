import type { Metadata } from "next";

import {
  ORG_ID,
  SITE_URL,
  buildBreadcrumbJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { AutomotiveIndustryClient } from "@/components/media-network/automotive-industry-client";

const PAGE_URL = canonicalUrl("/media-network/industries/automotive");

export const metadata: Metadata = {
  title: {
    absolute:
      "Automotive Content, Branding & Digital Marketing in Sri Lanka | CreativeX Media Network",
  },
  description:
    "Commercial automotive video production, showroom photography, dealership branding, social media management, and performance test-drive lead funnels in Sri Lanka.",
  keywords: [
    "automotive marketing agency Sri Lanka",
    "car dealership digital marketing Colombo",
    "automotive video production Sri Lanka",
    "EV launch campaign Sri Lanka",
    "detailing studio social media marketing",
    "CreativeX Media Network Automotive",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Automotive Content, Brand & Digital Growth | CreativeX Media Network",
    description:
      "Cinema rolling shots, automotive branding, viral reels, and paid test-drive funnels delivering 4.1× lead lift and 4.6× benchmark ROAS.",
    url: PAGE_URL,
    type: "website",
    siteName: "CreativeX Media Network",
    images: [
      {
        url: "/media-network/automotive-hero.jpg",
        width: 1280,
        height: 720,
        alt: "Luxury electric sports coupe inside dark studio for CreativeX Media Network",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Automotive Content, Brand & Digital Growth | CreativeX Media Network",
    description:
      "Cinema car films, branding, social reels, and Meta/Google test-drive lead funnels in Sri Lanka.",
    images: ["/media-network/automotive-hero.jpg"],
  },
};

export default function AutomotiveIndustryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Automotive Content, Branding & Digital Marketing",
        serviceType:
          "Automotive Video Production, Dealership Branding, Social Media & Performance Advertising",
        url: PAGE_URL,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "Country", name: "Sri Lanka" },
          { "@type": "Place", name: "Worldwide" },
        ],
        description:
          "End-to-end automotive marketing spanning 4K commercial car films, rolling shots, dealership branding, social reels, creator collaborations, and test-drive lead generation funnels.",
        image: `${SITE_URL}/media-network/automotive-hero.jpg`,
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "CreativeX Media Network", path: "/media-network" },
          { name: "Automotive", path: "/media-network/industries/automotive" },
        ],
        `${PAGE_URL}#breadcrumb`
      ),
    ],
  };

  return (
    <>
      <JsonLd id="automotive-industry-schema" data={jsonLd} />
      <AutomotiveIndustryClient />
    </>
  );
}
