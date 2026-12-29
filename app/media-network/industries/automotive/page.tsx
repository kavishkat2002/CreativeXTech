import type { Metadata } from "next";

import {
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  canonicalUrl,
} from "@/lib/seo";
import {
  AUTOMOTIVE_FAQS,
  SRI_LANKA_AREA_SERVED,
} from "@/lib/media-industry-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { AutomotiveIndustryClient } from "@/components/media-network/automotive-industry-client";

const PAGE_URL = canonicalUrl("/media-network/industries/automotive");

export const metadata: Metadata = {
  title: {
    absolute:
      "Automotive Marketing, Car Video & Showroom Reels Sri Lanka | CreativeX Media",
  },
  description:
    "Car showroom video production, rolling shots, dealership branding, Instagram/TikTok car reels & Meta/Google test-drive lead ads in Colombo & Sri Lanka. 24-hour car shoot packages from LKR 7,000 & monthly retainers from LKR 26,999.",
  keywords: [
    "automotive marketing agency Sri Lanka",
    "car dealership digital marketing Colombo",
    "automotive video production Sri Lanka",
    "car showcase reels Colombo",
    "car photography Sri Lanka",
    "EV launch campaign Sri Lanka",
    "vehicle import marketing Sri Lanka",
    "auto detailing social media marketing",
    "car showroom branding Colombo",
    "rolling shots video Sri Lanka",
    "Meta lead ads car dealership Sri Lanka",
    "test drive lead generation Colombo",
    "24 hour car reel shoot Colombo",
    "luxury car videography Sri Lanka",
    "CreativeX Media Automotive",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Automotive Marketing, Car Video & Showroom Reels Sri Lanka | CreativeX Media",
    description:
      "Cinema rolling shots, character-presenting car showcase reels (24h guaranteed from LKR 7,000), dealership branding & test-drive funnels delivering 4.1× lead lift and 4.6× benchmark ROAS.",
    url: PAGE_URL,
    type: "website",
    locale: "en_LK",
    siteName: "CreativeX Media",
    images: [
      {
        url: "/media-network/automotive-hero.jpg",
        width: 1280,
        height: 720,
        alt: "Luxury electric sports coupe inside dark studio for CreativeX Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Automotive Marketing & Car Video Production Sri Lanka | CreativeX Media",
    description:
      "Car showcase reels (24h delivery from LKR 7,000), showroom branding & Meta/Google test-drive lead funnels in Sri Lanka.",
    images: ["/media-network/automotive-hero.jpg"],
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

export default function AutomotiveIndustryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Automotive Marketing, Car Video & Showroom Reels Sri Lanka | CreativeX Media",
        description:
          "Car showroom video production, rolling shots, dealership branding, Instagram/TikTok car reels & Meta/Google test-drive lead ads in Colombo & Sri Lanka.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${PAGE_URL}#service` },
        inLanguage: "en-LK",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#faq"],
        },
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Automotive Content, Branding & Digital Marketing in Sri Lanka",
        serviceType:
          "Automotive Video Production, Car Showcase Reels, Dealership Branding, Social Media Management & Test-Drive Lead Advertising",
        url: PAGE_URL,
        provider: {
          "@id": `${SITE_URL}/media-network#agency`,
          name: "CreativeX Media",
          parentOrganization: { "@id": ORG_ID },
        },
        areaServed: SRI_LANKA_AREA_SERVED,
        description:
          "End-to-end automotive marketing spanning 4K commercial car films, rolling shots, character-presenting showroom reels with guaranteed 24-hour delivery, dealership branding, social reels, and test-drive lead funnels.",
        image: `${SITE_URL}/media-network/automotive-hero.jpg`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Automotive Packages — CreativeX Media (Sri Lanka)",
          itemListElement: [
            {
              "@type": "Offer",
              name: "One-Time Day Package 01 — Automotive",
              price: "7000",
              priceCurrency: "LKR",
              description:
                "Character-presenting branding or car showcase (01 video) + 2 short vertical reels. Guaranteed delivery within 24 hours.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#auto-packages`,
            },
            {
              "@type": "Offer",
              name: "One-Time Day Package 02 — Automotive",
              price: "8500",
              priceCurrency: "LKR",
              description:
                "Character-presenting branding or car showcase (02 videos) + 3 short vertical reels. Guaranteed delivery within 24 hours.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#auto-packages`,
            },
            {
              "@type": "Offer",
              name: "Automotive Silver Monthly Retainer",
              price: "26999",
              priceCurrency: "LKR",
              description:
                "5 edited showroom reels, 10 branded feed posts & carousels, character-presenting car showcase (02 videos), monthly content calendar, and performance report.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#auto-packages`,
            },
            {
              "@type": "Offer",
              name: "Automotive Gold Monthly Retainer",
              price: "38999",
              priceCurrency: "LKR",
              description:
                "8 cinema-grade reels, 15 branded posts, character-presenting car showcase (04 videos), active Meta/Google/TikTok test-drive ads, Pixel & WhatsApp routing, and live client dashboard.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#auto-packages`,
            },
            {
              "@type": "Offer",
              name: "Automotive Platinum Monthly Retainer",
              price: "55000",
              priceCurrency: "LKR",
              description:
                "Dedicated producer & ad buyer, monthly 4K cinema & drone shoot day, 20+ multi-format assets, influencer collaborations, multi-channel ad scaling, and priority SLA.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#auto-packages`,
            },
            {
              "@type": "Offer",
              name: "Custom Automotive Photography Session",
              description:
                "Standalone showroom, rolling hero, cockpit macro, detailing finish, and delivery-bay handover photography quoted by vehicle count and location.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#auto-packages`,
            },
          ],
        },
      },
      {
        "@type": "VideoObject",
        "@id": `${PAGE_URL}#video-bmw-740le`,
        name: "BMW 740Le — Colombo Location Cut",
        description:
          "Vertical 9:16 automotive agency reel filmed at Independence Square, Colombo for Instagram Reels, TikTok, and Meta click-to-WhatsApp ads.",
        thumbnailUrl: `${SITE_URL}/media-network/auto-reel-bmw-740le-poster.jpg`,
        contentUrl: `${SITE_URL}/media-network/auto-reel-bmw-740le.mp4`,
        uploadDate: "2026-12-29",
        duration: "PT32S",
      },
      {
        "@type": "VideoObject",
        "@id": `${PAGE_URL}#video-bmw-760e`,
        name: "BMW 760e — Showroom Highlight Reel",
        description:
          "Fast-paced 9:16 luxury EV showcase reel filmed and color-graded in Colombo, Sri Lanka.",
        thumbnailUrl: `${SITE_URL}/media-network/auto-reel-bmw-760e-poster.jpg`,
        contentUrl: `${SITE_URL}/media-network/auto-reel-bmw-760e.mp4`,
        uploadDate: "2026-12-29",
        duration: "PT19S",
      },
      {
        "@type": "VideoObject",
        "@id": `${PAGE_URL}#video-benz`,
        name: "Mercedes-Benz — Dealership Feature Reel",
        description:
          "Commercial vertical Mercedes-Benz showroom feature edit produced for social media and paid buyer inquiries in Sri Lanka.",
        thumbnailUrl: `${SITE_URL}/media-network/auto-reel-benz-poster.jpg`,
        contentUrl: `${SITE_URL}/media-network/auto-reel-benz.mp4`,
        uploadDate: "2026-12-29",
        duration: "PT28S",
      },
      {
        "@type": "VideoObject",
        "@id": `${PAGE_URL}#video-bentley`,
        name: "Bentley — Luxury Arrival Cut",
        description:
          "Vertical 9:16 luxury vehicle arrival reel graded for high-retention Instagram Reels and TikTok reach in Sri Lanka.",
        thumbnailUrl: `${SITE_URL}/media-network/auto-reel-bentley-poster.jpg`,
        contentUrl: `${SITE_URL}/media-network/auto-reel-bentley.mp4`,
        uploadDate: "2026-12-29",
        duration: "PT21S",
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: AUTOMOTIVE_FAQS.map((faq) => ({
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
