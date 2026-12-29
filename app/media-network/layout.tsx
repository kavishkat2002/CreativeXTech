import type { Metadata } from "next";

import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LEGAL_NAME,
  ORG_ID,
  SITE_URL,
  SOCIAL_PROFILES,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import { MEDIA_FAQS, MEDIA_PACKAGES } from "@/lib/media-network";
import { JsonLd } from "@/components/seo/json-ld";
import { MediaShell } from "@/components/media-network/media-shell";
import "./media-network.css";

const PAGE_URL = canonicalUrl("/media-network");

export const metadata: Metadata = {
  title: {
    absolute: "CreativeX Media Network | Digital Media, Advertising & Creator Agency",
  },
  description:
    "Professional video production, photography & drone, digital advertising, social media management, and verified creator campaigns in Sri Lanka. Plans from LKR 30,000/month.",
  keywords: [
    "digital marketing agency Sri Lanka",
    "media production Colombo",
    "CreativeX Media Network",
    "influencer marketing Sri Lanka",
    "social media management packages Sri Lanka",
    "commercial video production Sri Lanka",
    "drone photography Sri Lanka",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "CreativeX Media Network — Media, Advertising & Creator Agency",
    description:
      "Create, promote and grow your brand with high-impact media production, performance ads, and verified creator campaigns. Packages from LKR 30,000/mo.",
    url: PAGE_URL,
    type: "website",
    siteName: "CreativeX Media Network",
    images: [
      {
        url: "/media-network/hero-cinema-camera.jpg",
        width: 1280,
        height: 720,
        alt: "CreativeX Media Network cinema camera production studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CreativeX Media Network | Digital Media & Creator Agency",
    description:
      "Video production, drone photography, digital ads, social media & verified influencers in Sri Lanka — plans from LKR 30,000/month.",
    images: ["/media-network/hero-cinema-camera.jpg"],
  },
};

export default function MediaNetworkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "CreativeX Media Network | Digital Media, Advertising & Creator Agency",
        description:
          "Professional video production, photography & drone, digital advertising, social media management, and verified creator campaigns in Sri Lanka.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${PAGE_URL}#agency` },
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${PAGE_URL}#agency`,
        name: "CreativeX Media Network",
        alternateName: "CreativeX Digital Media Agency",
        url: PAGE_URL,
        image: `${SITE_URL}/media-network/hero-cinema-camera.jpg`,
        logo: `${SITE_URL}/brand/creativex-logo-dark.png`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        parentOrganization: {
          "@id": ORG_ID,
          name: LEGAL_NAME,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "166 / B Perera Mawatha",
          addressLocality: "Rajagiriya",
          addressRegion: "Western Province",
          postalCode: "10100",
          addressCountry: "LK",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          bestRating: "5",
          ratingCount: "100",
        },
        sameAs: [...SOCIAL_PROFILES],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "CreativeX Media Network Monthly Packages",
          itemListElement: MEDIA_PACKAGES.map((pkg) => ({
            "@type": "Offer",
            name: `${pkg.name} — ${pkg.tagline}`,
            price: String(pkg.monthlyPrice),
            priceCurrency: "LKR",
            description: pkg.highlights.join(", "),
            availability: "https://schema.org/InStock",
            url: `${PAGE_URL}#packages`,
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: MEDIA_FAQS.map((faq) => ({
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
          { name: "CreativeX Lab", path: "/lab" },
          { name: "CreativeX Media Network", path: "/media-network" },
        ],
        `${PAGE_URL}#breadcrumb`
      ),
    ],
  };

  return (
    <>
      <JsonLd id="media-network-schema" data={jsonLd} />
      <MediaShell>{children}</MediaShell>
    </>
  );
}
