import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { SeoBreadcrumb } from "@/components/seo-breadcrumb";
import { getSolutions, getSolutionIcon } from "@/lib/solutions";
import { StartupsSaasSolutionSection } from "@/components/startups-saas-solution";
import { HospitalitySolutionSection } from "@/components/hospitality-solution";
import { LogisticsSolutionSection } from "@/components/logistics-solution";
import { RetailDistributionSolutionSection } from "@/components/retail-distribution-solution";
import { ProfessionalServicesSolutionSection } from "@/components/professional-services-solution";
import {
  BRAND_NAME,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  canonicalUrl,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "ERP Software & Industry AI Solutions in Sri Lanka",
  description:
    "Explore custom ERP software solutions, industry AI automation, predictive analytics, IoT operations, and enterprise platforms built in Sri Lanka for export, logistics, hospitality, retail, and growth businesses.",
  keywords: [
    "ERP Software Solutions Sri Lanka",
    "Enterprise ERP Sri Lanka",
    "Industry AI Solutions Sri Lanka",
    "Logistics AI Solutions",
    "Hospitality AI Automation",
    "Retail Predictive Analytics",
    "CreativeX Technology Solutions",
  ],
  alternates: {
    canonical: canonicalUrl("/solutions"),
    languages: {
      "en-US": canonicalUrl("/solutions"),
      "en-AU": canonicalUrl("/solutions"),
      "en-LK": canonicalUrl("/solutions"),
      "x-default": canonicalUrl("/solutions"),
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
    title: "ERP Software & Industry AI Solutions in Sri Lanka | CreativeX Technology",
    description:
      "Tailored ERP software, AI automation, predictive analytics, and operational platforms engineered in Sri Lanka for export, logistics, hospitality, retail, and service enterprises.",
    url: canonicalUrl("/solutions"),
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_US",
    images: [{ url: OG_IMAGE_URL, width: 1730, height: 909, alt: "CreativeX Technology Industry & ERP Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: "ERP Software & Industry AI Solutions in Sri Lanka | CreativeX Technology",
    description:
      "Tailored ERP software, AI automation, predictive analytics, and operational platforms engineered in Sri Lanka.",
    images: [OG_IMAGE_URL],
  },
};

export default async function SolutionsPage() {
  const solutions = await getSolutions();

  const solutionListJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/solutions/#webpage`,
        url: `${SITE_URL}/solutions`,
        name: "Our Solutions — Industry AI & Enterprise Software | CreativeX Technology",
        description:
          "Tailored AI automation, enterprise ERP software, predictive data models, IoT operations, and custom software solutions for global industries.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-US",
        datePublished: "2024-01-01",
        dateModified: "2026-12-07",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".solutions-page-hero", ".solution-detail-list"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/solutions/#itemlist`,
        name: "CreativeX Technology Industry Solutions",
        itemListElement: solutions.map((solution, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/solutions#${solution.slug}`,
          name: solution.label,
          description: solution.copy,
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Our Solutions", path: "/solutions" },
        ],
        `${SITE_URL}/solutions/#breadcrumb`
      ),
    ],
  };
  return (
    <main id="top" className="site-shell solutions-page">
      <a className="skip-link" href="#solutions-content">Skip to solutions</a>
      <SiteHeader activeSection="solutions" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(solutionListJsonLd) }} />

      <div id="solutions-content">
        <section className="solutions-page-hero">
          <div className="solutions-page-grid" aria-hidden="true" />
          <div className="site-width solutions-page-hero-inner">
            <p className="section-index">Industry solutions / 01—05</p>
            <div>
              <SeoBreadcrumb
                tone="light"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Our Solutions" },
                ]}
              />
              <h1>Software that understands the operation.</h1>
              <p>We combine custom ERP modules, AI automation, data analytics, cloud, IoT, and product engineering around the workflows, inventory, finance, and decisions that make each industry move in Sri Lanka and worldwide.</p>
            </div>
          </div>
          <div className="solutions-page-word" aria-hidden="true">SOLUTIONS</div>
        </section>

        <nav className="solution-jump-nav" aria-label="Jump to an industry solution">
          <div className="site-width solution-jump-inner">
            <span>Explore solutions</span>
            <div>
              <Link href="/creativeos" className="solution-jump-cos">
                <span className="font-mono text-[10px] text-[#ff5a36] font-bold">OS</span>
                <strong>CreativeOS Work OS</strong>
                <ArrowUpRight className="w-3 h-3 text-[#ff5a36] ml-1 inline" />
              </Link>
              {solutions.map((solution) => (
                <a href={`#${solution.slug}`} key={solution.slug}><span>{solution.number}</span>{solution.label}</a>
              ))}
            </div>
          </div>
        </nav>

        <section className="solution-detail-list" aria-label="Solution details">
          {solutions.map((solution) => {
            const isStartups =
              solution.slug === "startups-saas-products" ||
              solution.slug?.includes("startups") ||
              solution.label?.toLowerCase().includes("startups") ||
              solution.headline?.toLowerCase().includes("build the right product");

            if (isStartups) {
              return (
                <StartupsSaasSolutionSection
                  key={solution.slug}
                  solution={solution}
                />
              );
            }

            const isHospitality =
              solution.slug === "hospitality-smart-facilities" ||
              solution.slug?.includes("hospitality") ||
              solution.label?.toLowerCase().includes("hospitality") ||
              solution.headline?.toLowerCase().includes("turn buildings into responsive");

            if (isHospitality) {
              return (
                <HospitalitySolutionSection
                  key={solution.slug}
                  solution={solution}
                />
              );
            }

            const isLogistics =
              solution.slug === "export-logistics" ||
              solution.slug?.includes("logistics") ||
              solution.label?.toLowerCase().includes("export") ||
              solution.headline?.toLowerCase().includes("move goods with fewer");

            if (isLogistics) {
              return (
                <LogisticsSolutionSection
                  key={solution.slug}
                  solution={solution}
                />
              );
            }

            const isRetail =
              solution.slug === "retail-distribution" ||
              solution.slug?.includes("retail") ||
              solution.label?.toLowerCase().includes("retail") ||
              solution.headline?.toLowerCase().includes("connect demand, inventory");

            if (isRetail) {
              return (
                <RetailDistributionSolutionSection
                  key={solution.slug}
                  solution={solution}
                />
              );
            }

            const isServices =
              solution.slug === "professional-services" ||
              solution.slug?.includes("services") ||
              solution.label?.toLowerCase().includes("professional") ||
              solution.headline?.toLowerCase().includes("make firm knowledge easier");

            if (isServices) {
              return (
                <ProfessionalServicesSolutionSection
                  key={solution.slug}
                  solution={solution}
                />
              );
            }

            const Icon = getSolutionIcon(solution.slug);
            return (
              <article className="solution-page-detail" id={solution.slug} key={solution.slug}>
                <div className="site-width solution-page-detail-grid">
                  <div className="solution-page-meta">
                    <span>{solution.number} / 05</span>
                    <Icon />
                    <p>Industry operating system</p>
                  </div>
                  <div className="solution-page-copy">
                    <p>{solution.label}</p>
                    <h2>{solution.headline}</h2>
                    <p className="solution-page-lead">{solution.copy}</p>

                    <div className="solution-page-columns">
                      <div>
                        <span>What we build</span>
                        <ul>{solution.capabilities.map((item) => <li key={item}><Check />{item}</li>)}</ul>
                      </div>
                      <div>
                        <span>Designed outcomes</span>
                        <ul>{solution.outcomes.map((item) => <li key={item}><Check />{item}</li>)}</ul>
                      </div>
                    </div>

                    <div className="solution-page-footer">
                      <div><span>Typical system shape</span><strong>{solution.system}</strong></div>
                      <Link href="/contact">Discuss this solution <ArrowUpRight /></Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="solutions-page-cta">
          <div className="site-width">
            <p className="section-index">Your operating context</p>
            <h2>Don’t see your industry?<br />Bring us the workflow.</h2>
            <Link href="/contact">Start a solution conversation <ArrowUpRight /></Link>
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
