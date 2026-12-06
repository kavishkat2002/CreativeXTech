import type { Metadata } from "next";
import { ContactClient } from "@/components/contact-client";
import {
  BRAND_NAME,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Us — Talk to Our Engineering Team",
  description:
    "Talk to our engineering team in Colombo about your AI, ERP, or custom software project. Book a consultation or prepare your project brief with CreativeX Technology.",
  keywords: [
    "Contact CreativeX Technology",
    "Book AI Consultation",
    "Enterprise Software Consultation",
    "Hire AI Agents Developers",
    "CreativeX Technology Contact",
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
    languages: {
      "en-US": `${SITE_URL}/contact`,
      "en-AU": `${SITE_URL}/contact`,
      "en-LK": `${SITE_URL}/contact`,
      "x-default": `${SITE_URL}/contact`,
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Contact Us — Talk to Our Engineering Team | CreativeX Technology",
    description:
      "Get in touch with CreativeX Technology to discuss your AI, enterprise software, or digital product project.",
    url: `${SITE_URL}/contact`,
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_US",
    images: [{ url: OG_IMAGE_URL, width: 1730, height: 909, alt: "Contact CreativeX Technology" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: "Contact Us — Talk to Our Engineering Team | CreativeX Technology",
    description: "Get in touch with CreativeX Technology for custom AI and software engineering.",
    images: [OG_IMAGE_URL],
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact/#contactpage`,
        name: "Contact CreativeX Technology",
        url: `${SITE_URL}/contact`,
        description: "Schedule an AI and software engineering consultation with CreativeX Technology.",
        mainEntity: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".contact-page-hero"],
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ],
        `${SITE_URL}/contact/#breadcrumb`
      ),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
