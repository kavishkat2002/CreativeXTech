import type { Metadata } from "next";
import { HomePageClient } from "@/components/home-page-client";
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
  title: {
    absolute: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
  },
  description:
    "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
  keywords: [
    "AI Development Company in Sri Lanka",
    "AI Solutions Provider in Sri Lanka",
    "AI Automation Company in Sri Lanka",
    "ERP Solutions Provider in Sri Lanka",
    "IT Solutions Provider in Sri Lanka",
    "Software Development Company in Sri Lanka",
    "Custom Software Development Sri Lanka",
    "WhatsApp AI Chatbot Sri Lanka",
    "Autonomous AI Agents",
    "Enterprise Software Solutions",
    "CreativeX Technology",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "en-US": `${SITE_URL}/`,
      "en-GB": `${SITE_URL}/`,
      "en-LK": `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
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
    title: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
    description:
      "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
    type: "website",
    url: `${SITE_URL}/`,
    siteName: BRAND_NAME,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1730,
        height: 909,
        alt: "CreativeX Technology - AI & Software Engineering in Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
    description:
      "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
    images: [OG_IMAGE_URL],
  },
};

export default function Home() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
        description:
          "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-US",
        datePublished: "2024-01-01",
        dateModified: "2026-12-07",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1730,
          height: 909,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".about-intro", ".faq-section", ".services-directory-head"],
        },
        breadcrumb: buildBreadcrumbJsonLd([{ name: "Home", path: "/" }]),
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/creativeos/#app`,
        name: "CreativeOS Work Operating System",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Cloud / Multi-Platform",
        url: `${SITE_URL}/creativeos`,
        publisher: { "@id": ORG_ID },
        description:
          "Multi-tasking Work Operating System with workflow automation and predictive analytics, engineered for Sri Lankan startups, SMEs, and enterprises.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
