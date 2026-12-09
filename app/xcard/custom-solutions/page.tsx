import type { Metadata } from "next";
import { XCardCustomSolutionsClient } from "@/components/xcard/xcard-custom-solutions-client";
import { XCARD_CUSTOM_SOLUTIONS_FAQS } from "@/lib/store/xcard-data";
import {
  buildBreadcrumbJsonLd,
  canonicalUrl,
  ORG_ID,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Custom NFC Projects & Solutions",
  description:
    "Tailored NFC hardware and software solutions by CreativeX for education, hospitality, events, retail smart packaging, healthcare, and enterprise access.",
  keywords: [
    "custom NFC wristbands Sri Lanka",
    "NFC event VIP passes Colombo",
    "custom NFC table stands Sri Lanka",
    "smart student ID cards NFC",
    "custom NFC solutions CreativeX",
  ],
  alternates: {
    canonical: canonicalUrl("/xcard/custom-solutions"),
  },
  openGraph: {
    title: "Custom NFC Projects & Solutions — CreativeX XCard",
    description:
      "Turnkey custom-engineered NFC cards, VIP passes, wristbands, desktop readers, and software for forward-thinking industries.",
    url: canonicalUrl("/xcard/custom-solutions"),
    type: "website",
    images: [
      {
        url: "/store/xcard-custom-nfc-hero.png",
        alt: "Custom NFC Hardware Solutions by CreativeX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom NFC Projects & Solutions — CreativeX XCard",
    description:
      "Custom NFC wristbands, VIP passes, table stands & smart access projects engineered in Sri Lanka.",
    images: ["/store/xcard-custom-nfc-hero.png"],
  },
};

export default function XCardCustomSolutionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl("/xcard/custom-solutions")}#service`,
        name: "Custom NFC Hardware & Industry Solutions",
        serviceType: "Bespoke NFC Engineering & Custom Smart Credentials",
        provider: { "@id": ORG_ID },
        areaServed: ["Sri Lanka", "Worldwide"],
        description:
          "Custom branded NFC wristbands, VIP passes, smart stands, adhesive tags, student IDs, and software workflows tailored for industries.",
      },
      {
        "@type": "FAQPage",
        mainEntity: XCARD_CUSTOM_SOLUTIONS_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: [faq.a, ...(faq.bullets ?? [])].filter(Boolean).join(" "),
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "XCard", path: "/xcard" },
        { name: "Custom Solutions", path: "/xcard/custom-solutions" },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <XCardCustomSolutionsClient />
    </>
  );
}
