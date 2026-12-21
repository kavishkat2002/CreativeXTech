import type { Metadata } from "next";
import { XCardLandingClient } from "@/components/xcard/xcard-landing-client";
import {
  XCARD_ANSWER_CAPSULES,
  XCardAnswerCapsules,
} from "@/components/xcard/xcard-answer-capsules";
import { JsonLd } from "@/components/seo/json-ld";
import { XCARD_FAQS } from "@/lib/store/xcard-data";
import { buildProductSchema } from "@/lib/store/seo-data";
import {
  buildBreadcrumbJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/store/catalog";

export const metadata: Metadata = {
  title: {
    absolute: "XCard NFC Business Cards & Review Stands Sri Lanka",
  },
  description:
    "XCard by Creative Store (Colombo, Sri Lanka): PVC, Metal & Bamboo NFC visiting cards from LKR 3,590 + free lifetime profile & island-wide delivery.",
  keywords: [
    "NFC business card Sri Lanka",
    "NFC visiting card",
    "best NFC business card Sri Lanka",
    "XCard by Creative Store",
    "Google review stand Sri Lanka",
    "metal NFC business card",
    "bamboo smart business card",
    "digital business card Colombo",
  ],
  alternates: {
    canonical: canonicalUrl("/xcard"),
  },
  openGraph: {
    title: "XCard — Smart NFC Business Cards & Review Stands | CreativeX",
    description:
      "Share contacts, social links, and portfolios in one tap with zero apps or subscriptions.",
    url: canonicalUrl("/xcard"),
    type: "website",
    images: [
      {
        url: "/store/xcard-metal.png",
        alt: "XCard Matte Obsidian Metal NFC Business Card",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "XCard — Smart NFC Business Cards & Review Stands",
    description:
      "Metal, Custom PVC, Classic & Bamboo NFC business cards with instant live preview and Colombo delivery.",
    images: ["/store/xcard-metal.png"],
  },
};

export default function XCardPage() {
  const nfcProducts = getProductsByCategory("nfc-business-cards");
  const nfcCategory = getCategoryBySlug("nfc-business-cards");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl("/xcard")}#lineup`,
        name: "XCard Smart NFC Business Cards & Review Stands",
        itemListElement: nfcProducts.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: buildProductSchema(product, nfcCategory),
        })),
      },
      {
        "@type": "HowTo",
        name: "How to Set Up and Share Your CreativeX XCard",
        description:
          "Activate your XCard NFC business card and start sharing contacts with any smartphone in three simple steps.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Choose or Customize Your XCard",
            text: "Select Matte Obsidian Metal, Custom Branded PVC, Classic White/Black, Natural Bamboo, or a Review Stand and preview your card live.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Activate Your Digital Profile",
            text: "Add your phone number, email, WhatsApp, LinkedIn, website, and portfolio links to your lifetime XCard profile with zero monthly fees.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Tap or Scan With Any Phone",
            text: "Tap the card against any iPhone or Android smartphone (or scan the built-in backup QR code) so clients save your details in one click.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          ...XCARD_ANSWER_CAPSULES.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
          ...XCARD_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        ],
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "XCard", path: "/xcard" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} id="xcard-jsonld" />
      <XCardLandingClient />
      <XCardAnswerCapsules />
    </>
  );
}
