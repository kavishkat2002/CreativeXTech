import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { SeoBreadcrumb } from "@/components/seo-breadcrumb";
import { getServices, getServiceIcon } from "@/lib/services";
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
  title: "Our Services — AI, ERP & Software Engineering",
  description:
    "Explore CreativeX Technology's engineering services in Sri Lanka and worldwide: AI automation agents, predictive analytics, IoT operations, cloud infrastructure, and custom software development.",
  keywords: [
    "AI Engineering Services Sri Lanka",
    "Autonomous AI Agents Development",
    "Predictive Analytics Solutions",
    "Smart IoT Asset Management",
    "Custom Web Product Engineering",
    "Mobile Software Development Sri Lanka",
    "Cloud Architecture & Serverless",
    "Enterprise AI Consultation",
    "Software Engineering Services Colombo",
    "ERP Development Services Sri Lanka",
  ],
  alternates: {
    canonical: `${SITE_URL}/services`,
    languages: {
      "en-US": `${SITE_URL}/services`,
      "en-AU": `${SITE_URL}/services`,
      "en-LK": `${SITE_URL}/services`,
      "x-default": `${SITE_URL}/services`,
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
    title: "Our Services — AI, ERP & Software Engineering | CreativeX Technology",
    description:
      "Full engineering service directory: AI development, ERP solutions, IoT operations, cloud platforms, and custom software engineering from Colombo, Sri Lanka.",
    url: `${SITE_URL}/services`,
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_US",
    images: [{ url: OG_IMAGE_URL, width: 1730, height: 909, alt: "CreativeX Technology Services" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: "Our Services — AI, ERP & Software Engineering | CreativeX Technology",
    description:
      "Strategy, intelligent systems, and production engineering designed around real business operations.",
    images: [OG_IMAGE_URL],
  },
};

export default async function ServicesPage() {
  const allServices = await getServices();
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/services/#webpage`,
        url: `${SITE_URL}/services`,
        name: "Our Services — AI, ERP & Software Engineering | CreativeX Technology",
        description:
          "Engineering services across AI automation agents, predictive analytics, IoT operations, cloud infrastructure, and custom software development.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/services/#itemlist`,
        name: "CreativeX Technology Services",
        itemListElement: allServices.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/services/${service.slug}`,
          name: service.title,
          description: service.copy,
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
        ],
        `${SITE_URL}/services/#breadcrumb`
      ),
    ],
  };

  return (
    <main id="top" className="site-shell services-page">
      <a className="skip-link" href="#services-directory">Skip to services</a>
      <SiteHeader activeSection="services" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesJsonLd) }}
      />

      <section className="services-page-hero">
        <div className="services-page-grid" aria-hidden="true" />
        <div className="site-width services-page-hero-layout">
          <p className="section-index">CreativeX Technology services / 2026</p>
          <div>
            <SeoBreadcrumb
              tone="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Our Services" },
              ]}
            />
            <p className="services-page-kicker">Strategy · Product · Engineering · Operations</p>
            <h1>Services designed around the work.</h1>
            <p>
              From AI strategy to production software, CreativeX Technology connects the business decision, user experience, data, and engineering required to make intelligent systems useful.
            </p>
            <a href="#services-directory">Explore every service <ArrowDownRight aria-hidden="true" /></a>
          </div>
        </div>
        <span className="services-page-word" aria-hidden="true">BUILD</span>
      </section>

      <section id="services-directory" className="services-directory">
        <div className="site-width">
          <div className="services-directory-head">
            <div><p className="section-index">Capabilities / 01</p><h2>Choose the capability your operation needs.</h2></div>
            <p>Each service can begin as a focused engagement or combine with the others into a complete product and operating system.</p>
          </div>
          <div className="services-directory-grid">
            {allServices.map((service) => {
              const Icon = getServiceIcon(service.slug);
              const serviceHref = `/services/${service.slug}`;
              return (
                <Link href={serviceHref} className="service-directory-card" key={service.slug}>
                  <header><span>{service.number}</span><Icon aria-hidden="true" /></header>
                  <p>{service.eyebrow}</p>
                  <h3>{service.title}</h3>
                  <div className="service-directory-card-copy">{service.copy}</div>
                  <div className="service-directory-card-action"><span>Explore service</span><ArrowUpRight aria-hidden="true" /></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-page-cta">
        <div className="site-width services-page-cta-layout">
          <p className="section-index">Not sure where to start?</p>
          <div>
            <h2>Bring the workflow. We’ll shape the right engagement.</h2>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/contact">Talk with Team Creative <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/solutions">Explore industry solutions <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
