import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailClient } from "@/components/project-detail-client";
import { staticProjects, getProjects, isExplicitlyHiddenProject } from "@/lib/projects";
import {
  BRAND_NAME,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const dynamicParams = true;
export const revalidate = 0;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalized = decodeURIComponent(slug).toLowerCase().trim();
  const projects = await getProjects();
  const project =
    projects.find((p) => p.slug?.toLowerCase().trim() === normalized) ||
    staticProjects.find((p) => p.slug?.toLowerCase().trim() === normalized);

  if (!project || isExplicitlyHiddenProject(project)) {
    return {
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const ogImage = (project as { media_url?: string }).media_url || `${SITE_URL}/brand/creativex-robot-lockup.webp`;
  const canonical = `${SITE_URL}/projects/${project.slug}`;

  return {
    title: `${project.title} — Case Study`,
    description: project.headline || project.summary,
    keywords: project.tags,
    alternates: {
      canonical,
      languages: {
        "en-US": canonical,
        "x-default": canonical,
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
      title: `${project.title} — Case Study | ${BRAND_NAME}`,
      description: project.headline || project.summary,
      url: canonical,
      type: "article",
      siteName: BRAND_NAME,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@creativex_tech",
      title: `${project.title} — Case Study | ${BRAND_NAME}`,
      description: project.headline || project.summary,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalized = decodeURIComponent(slug).toLowerCase().trim();
  const projects = await getProjects();
  const project =
    projects.find((p) => p.slug?.toLowerCase().trim() === normalized) ||
    staticProjects.find((p) => p.slug?.toLowerCase().trim() === normalized) ||
    null;

  if (!project || isExplicitlyHiddenProject(project)) {
    notFound();
  }

  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const projectImage = (project as { media_url?: string }).media_url || `${SITE_URL}/brand/creativex-robot-lockup.webp`;

  const projectGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${projectUrl}/#article`,
        headline: project.title,
        description: project.summary || project.headline,
        url: projectUrl,
        image: projectImage,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        author: { "@id": ORG_ID },
        about: {
          "@type": "SoftwareApplication",
          name: project.title,
          applicationCategory: project.category || "BusinessApplication",
          operatingSystem: "Cloud / Web / AI",
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ],
        `${projectUrl}/#breadcrumb`
      ),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectGraphJsonLd) }}
      />
      <ProjectDetailClient initialProject={project} />
    </>
  );
}
