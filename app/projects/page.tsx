import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ProjectGallery } from "@/components/project-gallery";
import { SeoBreadcrumb } from "@/components/seo-breadcrumb";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getProjects, isExplicitlyHiddenProject } from "@/lib/projects";
import {
  BRAND_NAME,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Projects — AI Agents & Software Case Studies",
  description:
    "Discover CreativeX Technology projects—from enterprise AI business agents and export logistics control towers to smart facility hubs and AI-native SaaS platforms.",
  keywords: [
    "AI Case Studies",
    "Autonomous AI Agent Portfolio",
    "Logistics Control Tower",
    "Smart Facility IoT",
    "AI SaaS Platform",
    "CreativeX Technology Projects",
  ],
  alternates: {
    canonical: `${SITE_URL}/projects`,
    languages: {
      "en-US": `${SITE_URL}/projects`,
      "en-AU": `${SITE_URL}/projects`,
      "en-LK": `${SITE_URL}/projects`,
      "x-default": `${SITE_URL}/projects`,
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
    title: "Projects — AI Agents & Software Case Studies | CreativeX Technology",
    description:
      "Explore operational AI agents, smart facility platforms, logistics control towers, and SaaS product engineering by CreativeX Technology.",
    url: `${SITE_URL}/projects`,
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/brand/creativex-robot-lockup.webp`,
        width: 1200,
        height: 630,
        alt: "CreativeX Technology Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: "Projects — AI Agents & Software Case Studies | CreativeX Technology",
    description:
      "Explore operational AI agents, smart facility platforms, logistics control towers, and SaaS product engineering by CreativeX Technology.",
    images: [`${SITE_URL}/brand/creativex-robot-lockup.webp`],
  },
};

export default async function ProjectsPage() {
  const allProjects = await getProjects();
  const caseStudyProjects = allProjects.filter(
    (project) => project && project.slug && project.hasCaseStudy === true && !isExplicitlyHiddenProject(project)
  );

  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/projects/#webpage`,
        url: `${SITE_URL}/projects`,
        name: "Projects — AI Agents & Software Case Studies | CreativeX Technology",
        description:
          "Enterprise project portfolio covering AI agents, smart facilities, logistics control towers, and SaaS platforms.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/projects/#itemlist`,
        name: "CreativeX Technology Case Studies & Projects",
        description: "Representative systems and published case studies across AI, logistics, connected facilities, and SaaS.",
        itemListElement: caseStudyProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.summary,
          url: `${SITE_URL}/projects/${project.slug}`,
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ],
        `${SITE_URL}/projects/#breadcrumb`
      ),
    ],
  };

  return (
    <main id="top" className="site-shell projects-page">
      <a className="skip-link" href="#projects-content">Skip to projects</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectsJsonLd) }} />
      <SiteHeader activeSection="projects" />
      <div id="projects-content">
        <section className="projects-page-hero">
          <div className="projects-page-grid" aria-hidden="true" />
          <div className="site-width projects-page-hero-inner">
            <p className="section-index">CreativeX Technology projects / 2026</p>
            <div>
              <SeoBreadcrumb
                tone="dark"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Projects" },
                ]}
              />
              <p className="projects-hero-kicker">AI systems · Software products · Connected operations</p>
              <h1>Work designed to operate.</h1>
              <p>
                Explore representative systems across AI, logistics, connected facilities, retail, and SaaS. Open an available case study for the full product story.
              </p>
              <a className="contact-action" href="#project-gallery">Browse projects <ArrowDownRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="projects-page-word" aria-hidden="true">WORK</div>
        </section>

        <div id="project-gallery"><ProjectGallery /></div>

        <section className="projects-page-cta">
          <div className="site-width projects-page-cta-grid">
            <p className="section-index">Have a workflow in mind?</p>
            <div>
              <h2>Let’s design the system behind it.</h2>
              <div className="flex flex-wrap items-center gap-6">
                <Link className="contact-action" href="/contact">Start a project conversation <ArrowUpRight aria-hidden="true" /></Link>
                <Link className="contact-action" href="/services">Explore our services <ArrowUpRight aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
