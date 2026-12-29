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
import { MEDIA_FAQS, MEDIA_SERVICES } from "@/lib/media-network";
import { SRI_LANKA_AREA_SERVED } from "@/lib/media-industry-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { MediaNetworkClient } from "@/components/media-network/media-network-client";

const PAGE_URL = canonicalUrl("/media-network");

export const metadata: Metadata = {
  title: {
    absolute:
      "CreativeX Media | Digital Marketing, Video Production & Social Media Agency Sri Lanka",
  },
  description:
    "Sri Lanka's full-service digital marketing, 4K video production, commercial photography, drone videography & social media agency in Colombo. 24-hour shoot packages from LKR 7,000 & monthly retainers from LKR 26,999.",
  keywords: [
    "digital marketing agency Sri Lanka",
    "social media marketing Sri Lanka",
    "video production company Colombo",
    "commercial photography Sri Lanka",
    "drone videography Sri Lanka",
    "Instagram TikTok reels agency Colombo",
    "Meta Google Ads agency Sri Lanka",
    "influencer marketing Sri Lanka",
    "social media management packages Sri Lanka",
    "content creation agency Colombo",
    "brand film production Sri Lanka",
    "24 hour reel shoot Colombo",
    "CreativeX Media",
    "CreativeX Media Network",
    "digital advertising agency Colombo",
    "performance marketing Sri Lanka",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "CreativeX Media | Digital Marketing, Video Production & Social Media Agency Sri Lanka",
    description:
      "4K video production, commercial photography, drone aerials, Meta & Google lead ads, and social media management in Sri Lanka. 24-hour shoot packages from LKR 7,000 & retainers from LKR 26,999/mo.",
    url: PAGE_URL,
    type: "website",
    locale: "en_LK",
    siteName: "CreativeX Media",
    images: [
      {
        url: "/media-network/hero-cinema-camera.jpg",
        width: 1280,
        height: 720,
        alt: "CreativeX Media cinema camera production studio in Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "CreativeX Media | Digital Marketing & Video Production Agency Sri Lanka",
    description:
      "Video production, drone photography, Meta/Google ads & social media in Sri Lanka — 24h shoots from LKR 7,000 & monthly plans from LKR 26,999.",
    images: ["/media-network/hero-cinema-camera.jpg"],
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

export default function MediaNetworkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "CreativeX Media | Digital Marketing, Video Production & Social Media Agency Sri Lanka",
        description:
          "Sri Lanka's full-service digital marketing, 4K video production, commercial photography, drone videography & social media agency in Colombo. 24-hour shoot packages from LKR 7,000 & monthly retainers from LKR 26,999.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${PAGE_URL}#agency` },
        inLanguage: "en-LK",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "#services", "#faq"],
        },
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": `${PAGE_URL}#agency`,
        name: "CreativeX Media",
        alternateName: [
          "CreativeX Media Network",
          "CreativeX Digital Media Agency Sri Lanka",
        ],
        url: PAGE_URL,
        image: `${SITE_URL}/media-network/hero-cinema-camera.jpg`,
        logo: `${SITE_URL}/brand/creativex-media-logo-dark.png`,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        priceRange: "LKR 7,000 – LKR 55,000+",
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
        geo: {
          "@type": "GeoCoordinates",
          latitude: 6.9096,
          longitude: 79.8962,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "18:30",
          },
        ],
        areaServed: SRI_LANKA_AREA_SERVED,
        knowsAbout: [
          "Digital Marketing Sri Lanka",
          "Social Media Management Colombo",
          "Commercial Video Production",
          "Instagram and TikTok Reels Production",
          "Drone Videography and Aerial Photography",
          "Meta Lead Ads and Google Search Ads",
          "WhatsApp Lead Funnel Automation",
          "Influencer Marketing Sri Lanka",
          "Automotive Dealership Marketing",
          "Fashion Lookbook Photography",
          "Real Estate Property Films",
          "Hotel and Hospitality Direct Booking Ads",
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          bestRating: "5",
          ratingCount: "100",
        },
        sameAs: [...SOCIAL_PROFILES],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "CreativeX Media Packages & Services (Sri Lanka)",
          itemListElement: [
            {
              "@type": "Offer",
              name: "One-Time Day Package 01 (24-Hour Guaranteed Delivery)",
              price: "7000",
              priceCurrency: "LKR",
              description:
                "Character-presenting branding or showcase (01 video) + 2 short vertical reels with guaranteed delivery within 24 hours.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#industries`,
            },
            {
              "@type": "Offer",
              name: "One-Time Day Package 02 (24-Hour Guaranteed Delivery)",
              price: "8500",
              priceCurrency: "LKR",
              description:
                "Character-presenting branding or showcase (02 videos) + 3 short vertical reels with guaranteed delivery within 24 hours.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#industries`,
            },
            {
              "@type": "Offer",
              name: "Silver Monthly Retainer — Build Your Presence",
              price: "26999",
              priceCurrency: "LKR",
              description:
                "Social media management, 8–10 branded feed posts & carousels, 2 edited reels, character-presenting showcase (02 videos), basic capture, and monthly performance report.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#industries`,
            },
            {
              "@type": "Offer",
              name: "Gold Monthly Retainer — Grow & Perform",
              price: "38999",
              priceCurrency: "LKR",
              description:
                "12–16 high-impact assets, 4 cinema-grade vertical reels, character-presenting showcase (04 videos), active Meta/Google/TikTok paid ads, Pixel & CAPI setup, and live client dashboard.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#industries`,
            },
            {
              "@type": "Offer",
              name: "Platinum Monthly Retainer — Complete Partnership",
              price: "55000",
              priceCurrency: "LKR",
              description:
                "Dedicated producer & media buyer, monthly on-location 4K cinema & drone shoot day, 20+ multi-format assets, influencer collaborations, multi-channel ad scaling, and priority SLA.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#industries`,
            },
            {
              "@type": "Offer",
              name: "Custom Photography Session (Industry-Tailored)",
              description:
                "Custom commercial photography session tailored per industry across Colombo and island-wide Sri Lanka. Quoted transparently by duration, location, and final image count.",
              availability: "https://schema.org/InStock",
              url: `${PAGE_URL}#industries`,
            },
            ...MEDIA_SERVICES.map((svc) => ({
              "@type": "Offer",
              name: svc.title,
              description: `${svc.shortCopy} Turnaround: ${svc.turnaround}. Best for: ${svc.idealFor}.`,
              itemOffered: {
                "@type": "Service",
                name: svc.title,
                description: svc.shortCopy,
              },
              url: `${PAGE_URL}#services`,
            })),
          ],
        },
      },
      {
        "@type": "VideoObject",
        "@id": `${PAGE_URL}#showreel-video`,
        name: "BMW 740Le — Colombo Location Cut | CreativeX Media",
        description:
          "Real 9:16 vertical agency cut filmed on location at Independence Square, Colombo for Instagram Reels, TikTok, and Meta click-to-WhatsApp lead ads.",
        thumbnailUrl: `${SITE_URL}/media-network/auto-reel-bmw-740le-poster.jpg`,
        contentUrl: `${SITE_URL}/media-network/auto-reel-bmw-740le.mp4`,
        uploadDate: "2026-12-29",
        duration: "PT32S",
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
          { name: "CreativeX Media", path: "/media-network" },
        ],
        `${PAGE_URL}#breadcrumb`
      ),
    ],
  };

  return (
    <>
      <JsonLd id="media-network-schema" data={jsonLd} />
      <MediaNetworkClient />
    </>
  );
}
