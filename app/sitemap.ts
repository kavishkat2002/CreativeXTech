import type { MetadataRoute } from "next";

import { getArticles } from "@/lib/articles";
import { getJobs } from "@/lib/careers";
import { LAB_CASE_STUDIES } from "@/lib/lab-case-studies";
import { getProjects, isExplicitlyHiddenProject } from "@/lib/projects";
import { getServices } from "@/lib/services";
import { STORE_PRODUCTS } from "@/lib/store/catalog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const CORE_LAST_MODIFIED = new Date("2026-12-10T00:00:00.000Z");
const MEDIA_LAST_MODIFIED = new Date("2026-12-30T00:00:00.000Z");
const siteFallbackDate = new Date("2026-09-12T00:00:00.000Z");

/**
 * XML Sitemap Generator — Canonical & Deduplicated
 *
 * Includes ONLY 200 OK canonical, indexable URLs on https://www.creativextechnology.com.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const corePaths: Array<{ path: string; date: Date }> = [
    { path: "/", date: CORE_LAST_MODIFIED },
    { path: "/about", date: CORE_LAST_MODIFIED },
    { path: "/services", date: CORE_LAST_MODIFIED },
    { path: "/solutions", date: CORE_LAST_MODIFIED },
    { path: "/creativeos", date: CORE_LAST_MODIFIED },
    { path: "/store", date: CORE_LAST_MODIFIED },
    { path: "/xcard", date: CORE_LAST_MODIFIED },
    { path: "/xcard/teams", date: CORE_LAST_MODIFIED },
    { path: "/xcard/custom-solutions", date: CORE_LAST_MODIFIED },
    { path: "/store/products", date: CORE_LAST_MODIFIED },
    { path: "/projects", date: CORE_LAST_MODIFIED },
    { path: "/blog", date: CORE_LAST_MODIFIED },
    { path: "/careers", date: CORE_LAST_MODIFIED },
    { path: "/careers/talent-pool", date: CORE_LAST_MODIFIED },
    { path: "/contact", date: CORE_LAST_MODIFIED },
    { path: "/lab", date: CORE_LAST_MODIFIED },
    { path: "/media-network", date: MEDIA_LAST_MODIFIED },
    { path: "/media-network/industries/automotive", date: MEDIA_LAST_MODIFIED },
    { path: "/media-network/industries/fashion-clothing", date: MEDIA_LAST_MODIFIED },
    { path: "/media-network/industries/real-estate-land", date: MEDIA_LAST_MODIFIED },
    { path: "/media-network/industries/construction", date: MEDIA_LAST_MODIFIED },
    { path: "/media-network/industries/hotels-hospitality", date: MEDIA_LAST_MODIFIED },
    { path: "/media-network/industries/interior-exterior", date: MEDIA_LAST_MODIFIED },
    { path: "/lab/web-design", date: CORE_LAST_MODIFIED },
    { path: "/lab/ecommerce", date: CORE_LAST_MODIFIED },
    { path: "/lab/web-hosting", date: CORE_LAST_MODIFIED },
    { path: "/lab/seo-services", date: CORE_LAST_MODIFIED },
    { path: "/lab/website-maintenance", date: CORE_LAST_MODIFIED },
    { path: "/lab/business-systems", date: CORE_LAST_MODIFIED },
    { path: "/lab/quote", date: CORE_LAST_MODIFIED },
    { path: "/lab/e-agreement", date: CORE_LAST_MODIFIED },
    { path: "/lab/privacy-policy", date: new Date("2026-09-01T00:00:00.000Z") },
    { path: "/lab/terms", date: new Date("2026-09-01T00:00:00.000Z") },
    { path: "/privacy-policy", date: new Date("2026-09-01T00:00:00.000Z") },
    { path: "/terms-and-conditions", date: new Date("2026-09-01T00:00:00.000Z") },
  ];

  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  const addEntry = (
    url: string,
    lastModified: Date,
    options?: {
      changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
      priority?: number;
    }
  ) => {
    const normalized = url === `${SITE_URL}/` ? url : url.replace(/\/+$/, "");
    if (!deduped.has(normalized)) {
      deduped.set(normalized, {
        url: normalized,
        lastModified,
        ...options,
      });
    }
  };

  const highPriorityRoutes = new Set(["/", "/store", "/xcard", "/lab", "/media-network"]);
  const enterpriseStoreRoutes = new Set([
    "/xcard/teams",
    "/xcard/custom-solutions",
    "/store/products",
    "/media-network/industries/automotive",
    "/media-network/industries/fashion-clothing",
    "/media-network/industries/real-estate-land",
    "/media-network/industries/construction",
    "/media-network/industries/hotels-hospitality",
    "/media-network/industries/interior-exterior",
    "/lab/web-design",
    "/lab/ecommerce",
    "/lab/web-hosting",
    "/lab/seo-services",
    "/lab/website-maintenance",
    "/lab/business-systems",
  ]);

  for (const { path, date } of corePaths) {
    const isHigh = highPriorityRoutes.has(path);
    const isEnterpriseStore = enterpriseStoreRoutes.has(path);
    addEntry(`${SITE_URL}${path}`, date, {
      ...(isHigh || isEnterpriseStore ? { changeFrequency: "weekly" as const } : {}),
      ...(isHigh ? { priority: 0.9 } : isEnterpriseStore ? { priority: 0.85 } : {}),
    });
  }

  for (const product of STORE_PRODUCTS) {
    if (product.categorySlug === "nfc-business-cards") continue;
    addEntry(`${SITE_URL}/store/products/${product.slug}`, CORE_LAST_MODIFIED, {
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const caseStudy of LAB_CASE_STUDIES) {
    addEntry(`${SITE_URL}/lab/case-studies/${caseStudy.slug}`, CORE_LAST_MODIFIED, {
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  try {
    const [articles, projects, services, jobs] = await Promise.all([
      getArticles(),
      getProjects(),
      getServices(),
      getJobs(),
    ]);

    for (const service of services || []) {
      if (service?.slug) {
        addEntry(`${SITE_URL}/services/${service.slug}`, CORE_LAST_MODIFIED);
      }
    }

    for (const project of projects || []) {
      if (
        project?.slug &&
        project.hasCaseStudy === true &&
        !isExplicitlyHiddenProject(project)
      ) {
        addEntry(`${SITE_URL}/projects/${project.slug}`, siteFallbackDate);
      }
    }

    for (const article of articles || []) {
      if (article?.slug) {
        const dateStr = article.updatedDate || article.publishedDate;
        const parsedDate = dateStr ? new Date(dateStr) : siteFallbackDate;
        const validDate = isNaN(parsedDate.getTime()) ? siteFallbackDate : parsedDate;
        addEntry(`${SITE_URL}/blog/${article.slug}`, validDate);
      }
    }

    for (const job of jobs || []) {
      if (job?.slug) {
        const dateStr = job.updated_at || job.created_at;
        const parsedDate = dateStr ? new Date(dateStr) : siteFallbackDate;
        const validDate = isNaN(parsedDate.getTime()) ? siteFallbackDate : parsedDate;
        addEntry(`${SITE_URL}/careers/${job.slug}`, validDate);
      }
    }
  } catch (error) {
    console.error("Error generating dynamic sitemap entries:", error);
  }

  return Array.from(deduped.values());
}
