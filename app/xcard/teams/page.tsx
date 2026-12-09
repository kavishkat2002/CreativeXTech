import type { Metadata } from "next";
import { XCardTeamsClient } from "@/components/xcard/xcard-teams-client";
import { XCARD_TEAMS_FAQS } from "@/lib/store/xcard-data";
import {
  buildBreadcrumbJsonLd,
  canonicalUrl,
  ORG_ID,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "XCard for Teams",
  description:
    "Manage your team's smart NFC business cards from a centralized real-time dashboard. Zero reprints, role-based access, instant analytics, and reusable corporate cards.",
  keywords: [
    "NFC business cards for teams",
    "corporate smart business card Sri Lanka",
    "team digital business card dashboard",
    "XCard for Teams CreativeX",
    "reusable employee NFC cards",
  ],
  alternates: {
    canonical: canonicalUrl("/xcard/teams"),
  },
  openGraph: {
    title: "XCard for Teams — Enterprise Smart Business Cards",
    description:
      "Centralized team management, instant contact sharing, real-time insights, and reusable custom NFC cards starting at 5 cards.",
    url: canonicalUrl("/xcard/teams"),
    type: "website",
    images: [
      {
        url: "/store/xcard-team-pack.png",
        alt: "XCard for Teams Enterprise NFC Cards Bundle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "XCard for Teams — Enterprise Smart Business Cards",
    description:
      "Centralized team NFC card dashboard with real-time updates, analytics, and card reassignment.",
    images: ["/store/xcard-team-pack.png"],
  },
};

export default function XCardTeamsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl("/xcard/teams")}#service`,
        name: "XCard for Teams — Enterprise Smart NFC Card Platform",
        serviceType: "Corporate Digital Business Cards & Team Management",
        provider: { "@id": ORG_ID },
        areaServed: ["Sri Lanka", "Worldwide"],
        description:
          "Centralized real-time admin dashboard, branded custom NFC business cards, engagement insights, and instant card reassignment for organizations.",
      },
      {
        "@type": "FAQPage",
        mainEntity: XCARD_TEAMS_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: [faq.a, ...(faq.bullets ?? []), faq.outro]
              .filter(Boolean)
              .join(" "),
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "XCard", path: "/xcard" },
        { name: "XCard for Teams", path: "/xcard/teams" },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <XCardTeamsClient />
    </>
  );
}
