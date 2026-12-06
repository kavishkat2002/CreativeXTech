import type { Metadata } from "next";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { TalentPoolPanel } from "@/components/talent-pool-panel";
import { CAREERS_BASE_URL } from "@/lib/careers-seo";
import {
  BRAND_NAME,
  ORG_ID,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";
import {
  getTalentPoolLevelFromSlug,
  type TalentPoolLevel,
} from "@/lib/talent-pool";

export const dynamic = "force-dynamic";

const baseUrl = CAREERS_BASE_URL;

export const metadata: Metadata = {
  title: "Talent Pool — Intern, Associate & Senior Roles",
  description:
    "Join the CreativeX Technology Talent Pool for Intern, Associate, and Senior roles in AI systems engineering, full-stack Next.js, product design, and B2B growth.",
  keywords: [
    "CreativeX Technology Talent Pool",
    "AI Engineering Internship Sri Lanka",
    "Associate Software Engineer Talent Pool",
    "Senior AI Systems Engineer Pipeline",
    "CreativeX Technology Careers",
  ],
  alternates: {
    canonical: `${baseUrl}/careers/talent-pool`,
    languages: {
      "en-US": `${baseUrl}/careers/talent-pool`,
      "x-default": `${baseUrl}/careers/talent-pool`,
    },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Talent Pool — Intern, Associate & Senior Roles | ${BRAND_NAME}`,
    description:
      "Submit your CV once for priority consideration across Intern, Associate, and Senior level engineering, AI, design, and growth tracks.",
    url: `${baseUrl}/careers/talent-pool`,
    siteName: BRAND_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${baseUrl}/brand/creativex-robot-lockup.webp`,
        width: 1200,
        height: 630,
        alt: "CreativeX Technology Talent Pool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: `Talent Pool — Intern, Associate & Senior Roles | ${BRAND_NAME}`,
    description:
      "Submit your CV once for priority consideration across Intern, Associate, and Senior level engineering, AI, design, and growth tracks.",
    images: [`${baseUrl}/brand/creativex-robot-lockup.webp`],
  },
};

export default async function TalentPoolPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string }>;
}) {
  const resolved = await searchParams;
  const parsedLevel: TalentPoolLevel =
    getTalentPoolLevelFromSlug(resolved?.level) ?? "associate";

  const talentPoolJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/careers/talent-pool#webpage`,
        url: `${baseUrl}/careers/talent-pool`,
        name: "CreativeX Technology Talent Pool — Intern, Associate & Senior Level Roles",
        description:
          "Priority talent pipeline for Intern, Associate, and Senior candidates across AI engineering, full-stack platforms, product design, and B2B sales.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: "Talent Pool", path: "/careers/talent-pool" },
        ],
        `${baseUrl}/careers/talent-pool#breadcrumb`
      ),
    ],
  };

  return (
    <main id="top" className="site-shell career-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(talentPoolJsonLd),
        }}
      />
      <SiteHeader activeSection="careers" />
      <TalentPoolPanel initialLevel={parsedLevel} />
      <SiteFooter />
    </main>
  );
}
