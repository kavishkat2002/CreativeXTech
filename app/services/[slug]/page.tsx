import type { Metadata } from "next";
import React from "react";
import { ArrowLeft, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { SeoBreadcrumb } from "@/components/seo-breadcrumb";
import { CustomSoftwareClient } from "@/components/custom-software-client";
import { IotSmartOperationsClient } from "@/components/iot-smart-operations-client";
import { getService, getServices, getServiceIcon, iotFaqs } from "@/lib/services";
import {
  BRAND_NAME,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

interface ServiceSeoOverride {
  title: string;
  description: string;
  keywords: string[];
}

const SERVICE_SEO_MAP: Record<string, ServiceSeoOverride> = {
  "ai-automation-agents": {
    title: "AI Development & Automation Company in Sri Lanka",
    description:
      "CreativeX Technology builds governed AI agents, WhatsApp and omnichannel assistants, and workflow automation systems in Sri Lanka for local and international enterprises.",
    keywords: [
      "AI Development Company Sri Lanka",
      "AI Automation Company Sri Lanka",
      "Autonomous AI Agents",
      "WhatsApp AI Chatbot Sri Lanka",
      "CreativeX Technology AI",
    ],
  },
  "custom-software-development": {
    title: "Custom Software Development in Sri Lanka",
    description:
      "End-to-end custom software engineering, multi-tenant SaaS platforms, enterprise web apps, and dedicated engineering squads from CreativeX Technology in Colombo, Sri Lanka.",
    keywords: [
      "Custom Software Development Sri Lanka",
      "Software Engineering Company Colombo",
      "Enterprise Web Platforms",
      "Dedicated Software Squads",
      "CreativeX Technology",
    ],
  },
  "cloud-solutions": {
    title: "Cloud Solutions & DevOps Engineering in Sri Lanka",
    description:
      "Resilient cloud architecture, migration, CI/CD automation, and FinOps cost optimization on AWS, Azure, Google Cloud, and Cloudflare for growing enterprises.",
    keywords: [
      "Cloud Solutions Sri Lanka",
      "Cloud Migration Sri Lanka",
      "DevOps Engineering Colombo",
      "Enterprise Cloud Infrastructure",
      "CreativeX Technology",
    ],
  },
  "data-predictive-analytics": {
    title: "Data & Predictive Analytics Services in Sri Lanka",
    description:
      "Unified data pipelines, executive BI dashboards, demand forecasting, and predictive analytics platforms built in Sri Lanka for operational decision-making.",
    keywords: [
      "Data Analytics Sri Lanka",
      "Predictive Analytics Sri Lanka",
      "Business Intelligence Dashboards",
      "Demand Forecasting AI",
      "CreativeX Technology",
    ],
  },
  "iot-smart-operations": {
    title: "IoT & Smart Operations Platforms in Sri Lanka",
    description:
      "Connected hardware telemetry, facility monitoring, fleet tracking, and real-time operational control towers engineered by CreativeX Technology in Sri Lanka.",
    keywords: [
      "IoT Solutions Sri Lanka",
      "Smart Operations Platform",
      "Industrial IoT Telemetry",
      "Connected Facility Monitoring",
      "CreativeX Technology",
    ],
  },
  "web-mobile-product-engineering": {
    title: "Web & Mobile App Development in Sri Lanka",
    description:
      "High-performance web applications, React and Next.js platforms, iOS and Android mobile apps, and API backends engineered by CreativeX Technology.",
    keywords: [
      "Web and Mobile App Development Sri Lanka",
      "Next.js Engineering Sri Lanka",
      "Mobile Product Engineering",
      "SaaS Application Development",
      "CreativeX Technology",
    ],
  },
  "ai-business-consultation": {
    title: "AI Strategy & Business Consultation in Sri Lanka",
    description:
      "Practical AI readiness audits, architecture roadmaps, ROI scoping, and governed pilot planning for leadership teams in Sri Lanka and overseas.",
    keywords: [
      "AI Consultation Sri Lanka",
      "AI Strategy Advisory Colombo",
      "Enterprise AI Roadmap",
      "Software Architecture Audit",
      "CreativeX Technology",
    ],
  },
};

export async function generateStaticParams() {
  const allServices = await getServices();
  return allServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }
  const seoOverride = SERVICE_SEO_MAP[service.slug];
  const title = seoOverride?.title ?? `${service.title} — Services`;
  const description = seoOverride?.description ?? service.copy;
  const keywords = seoOverride?.keywords ?? service.features;
  const canonical = `${SITE_URL}/services/${service.slug}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        "en-US": canonical,
        "en-AU": canonical,
        "en-LK": canonical,
        "x-default": canonical,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: `${title} | ${BRAND_NAME}`,
      description,
      url: canonical,
      siteName: BRAND_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: OG_IMAGE_URL, width: 1730, height: 909, alt: service.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@creativex_tech",
      title: `${title} | ${BRAND_NAME}`,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const allServices = await getServices();

  const serviceIconElement = React.createElement(getServiceIcon(service.slug), { "aria-hidden": true });
  const serviceIndex = allServices.findIndex((item) => item.slug === service.slug);
  const nextService = allServices[(serviceIndex + 1) % allServices.length];
  const nextServiceHref = `/services/${nextService.slug}`;
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${serviceUrl}/#webpage`,
        url: serviceUrl,
        name: `${service.title} | ${BRAND_NAME}`,
        description: service.copy,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-US",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".service-detail-hero", ".service-overview"],
        },
      },
      {
        "@type": "Service",
        "@id": `${serviceUrl}/#service`,
        name: service.title,
        description: service.copy,
        url: serviceUrl,
        serviceType: service.title,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "Country", name: "Sri Lanka" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Malaysia" },
          { "@type": "Country", name: "Singapore" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Organizations improving business operations with AI and software",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} capabilities`,
          itemListElement: service.features.map((feature, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: feature,
          })),
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Our Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ],
        `${serviceUrl}/#breadcrumb`
      ),
    ],
  };

  if (slug === "custom-software-development") {
    return (
      <main id="top" className="site-shell min-h-screen bg-[#0b0c0b]">
        <a className="skip-link" href="#domains">Skip to Engineering Domains</a>
        <SiteHeader activeSection="services" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
        <CustomSoftwareClient />
      </main>
    );
  }

  if (slug === "iot-smart-operations") {
    const iotFaqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: iotFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    };

    return (
      <main id="top" className="site-shell min-h-screen bg-[#F5F5F3] text-[#151515]">
        <a className="skip-link" href="#capabilities">Skip to Engineering Capabilities</a>
        <SiteHeader activeSection="services" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(iotFaqJsonLd) }} />
        <IotSmartOperationsClient />
      </main>
    );
  }

  return (
    <main id="top" className="site-shell service-detail-page">
      <a className="skip-link" href="#service-overview">Skip to service details</a>
      <SiteHeader activeSection="services" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <section className="service-detail-hero">
        <div className="service-detail-grid" aria-hidden="true" />
        <div className="site-width">
          <SeoBreadcrumb
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Our Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <Link className="service-detail-back" href="/services"><ArrowLeft aria-hidden="true" /> All services</Link>
          <div className="service-detail-hero-layout">
            <div className="service-detail-mark">
              {serviceIconElement}
              <span>{service.number} / {String(allServices.length).padStart(2, "0")}</span>
            </div>
            <div>
              <p className="section-index">{service.eyebrow}</p>
              <h1>{service.title}</h1>
              <p>{service.headline}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="service-overview" className="service-overview">
        <div className="site-width service-overview-layout">
          <p className="section-index">Service overview / 01</p>
          <div>
            <h2>{service.headline}</h2>
            <p>{service.overview}</p>
            <div className="service-detail-tags">{service.details.map((detail) => <span key={detail}>{detail}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="service-deliverables">
        <div className="site-width service-detail-heading">
          <p className="section-index">What we deliver / 02</p>
          <h2>A complete capability—not an isolated feature.</h2>
        </div>
        <div className="site-width service-deliverable-grid">
          {service.features.map((feature, index) => (
            <article key={feature}>
              <span>0{index + 1}</span>
              <Check aria-hidden="true" />
              <h3>{feature}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="service-use-cases">
        <div className="site-width service-use-case-layout">
          <div><p className="section-index">Where it creates value / 03</p><h2>Use cases grounded in operational work.</h2></div>
          <div className="service-use-case-list">
            {service.useCases.map((useCase, index) => (
              <div key={useCase}><span>0{index + 1}</span><strong>{useCase}</strong></div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-process">
        <div className="site-width service-detail-heading service-detail-heading-light">
          <p className="section-index">How we deliver / 04</p>
          <h2>From operating question to measured release.</h2>
        </div>
        <div className="site-width service-process-grid">
          {service.process.map((step, index) => (
            <article key={step}><span>0{index + 1}</span><h3>{step}</h3></article>
          ))}
        </div>
      </section>

      <section className="service-controls">
        <div className="site-width service-controls-layout">
          <div>
            <p className="section-index">Built-in controls / 05</p>
            <ShieldCheck aria-hidden="true" />
            <h2>Trust is part of the system design.</h2>
            <p>Controls are defined with the workflow, not added as a final compliance layer.</p>
          </div>
          <div>
            {service.controls.map((control, index) => (
              <div key={control}><span>0{index + 1}</span><strong>{control}</strong><Check aria-hidden="true" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-outcomes">
        <div className="site-width service-detail-heading">
          <p className="section-index">Designed outcomes / 06</p>
          <h2>What better operation should feel like.</h2>
        </div>
        <div className="site-width service-outcome-grid">
          {service.outcomes.map((outcome, index) => (
            <article key={outcome}><span>0{index + 1}</span><h3>{outcome}</h3></article>
          ))}
        </div>
      </section>

      <section className="service-next">
        <div className="site-width service-next-layout">
          <div>
            <p className="section-index">Start a {service.title.toLowerCase()} conversation</p>
            <h2>Begin with the workflow and the result you need.</h2>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/contact">Discuss this service <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/projects">See related projects <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/solutions">Explore industry solutions <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <Link className="service-next-card" href={nextServiceHref}>
            <span>Next service / {nextService.number}</span>
            <strong>{nextService.title}</strong>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
