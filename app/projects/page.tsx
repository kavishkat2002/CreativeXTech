import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ProjectGallery } from "@/components/project-gallery";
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
    <main id="top" className="min-h-screen bg-[#FAF9F7] text-[#141413]">
      <a className="skip-link" href="#projects-content">
        Skip to projects
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectsJsonLd) }}
      />
      <SiteHeader activeSection="projects" />

      <div id="projects-content">
        {/* Swiss Editorial Hero */}
        <section className="relative overflow-hidden border-b border-[#E7E5E4]/80 bg-[#FAF9F7]">
          {/* Right-side Architectural Facade & Solid Orange Geometric Chevrons */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[420px] select-none md:block lg:w-[500px]"
          >
            <img
              src="/images/ems-hq-building.jpg"
              alt=""
              className="h-full w-full object-cover object-center grayscale opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F7] via-[#FAF9F7]/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF9F7] to-transparent" />
            {/* Solid Signal Orange Diagonal Ribbon */}
            <div
              className="absolute -top-6 right-[32%] h-52 w-12 -skew-x-[28deg] bg-[#EA580C]"
            />
            {/* Solid Signal Orange Architectural Triangle */}
            <div
              className="absolute bottom-0 right-[22%] h-24 w-40 bg-[#EA580C]"
              style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#78716C] uppercase">
              <Link href="/" className="transition-colors hover:text-[#141413]">
                CreativeX
              </Link>
              <span className="text-[#D6D3D1]">/</span>
              <span className="text-[#141413]">Projects</span>
              <span className="text-[#D6D3D1]">/</span>
              <span>2026</span>
            </nav>

            <h1 className="mt-4 max-w-[560px] text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-[#141413] sm:text-[3.5rem] lg:text-[4.1rem]">
              Work designed
              <br />
              to operate<span className="text-[#EA580C]">.</span>
            </h1>

            <div className="mt-5 flex max-w-[500px] items-start gap-3.5">
              <span
                className="mt-2.5 h-[2px] w-7 shrink-0 bg-[#EA580C]"
                aria-hidden="true"
              />
              <p className="text-[15px] leading-relaxed text-[#57534E]">
                Explore representative systems across AI, logistics, connected
                facilities, retail, and SaaS.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Bar + Featured #01 + 3-Col Gallery Grid */}
        <div
          id="project-gallery"
          className="mx-auto max-w-[1200px] px-5 py-8 sm:px-6 sm:py-10 lg:px-8"
        >
          <ProjectGallery />
        </div>

        {/* Bottom Editorial CTA Banner */}
        <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#F4F3F1] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-8">
            {/* Subtle Monochrome X Watermark */}
            <svg
              viewBox="0 0 140 120"
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-1/2 h-36 w-40 -translate-y-1/2 text-[#141413]/[0.05]"
            >
              <path
                d="M12 10 H42 L70 50 L98 10 H128 L84 62 L130 112 H100 L70 72 L40 112 H10 L56 62 Z"
                fill="currentColor"
              />
            </svg>

            <div className="relative z-10 flex items-start gap-4">
              <span
                className="mt-1 h-11 w-2.5 shrink-0 -skew-x-[20deg] rounded-[2px] bg-[#EA580C]"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-xl font-extrabold tracking-[-0.02em] text-[#141413] sm:text-2xl">
                  Have a workflow in mind?
                </h2>
                <p className="mt-0.5 text-sm text-[#57534E] sm:text-[15px]">
                  Let’s design the system behind it.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="relative z-10 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
