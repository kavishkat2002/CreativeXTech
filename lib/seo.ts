export const SITE_URL = "https://www.creativextechnology.com";
export const BRAND_NAME = "CreativeX Technology";
export const LEGAL_NAME = "CreativeX Technology (Pvt) Ltd";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = `${SITE_URL}/brand/creativex-wordmark.webp`;
export const OG_IMAGE_URL = `${SITE_URL}/og.png`;
export const CONTACT_EMAIL = "info@creativexlab.online";
export const CONTACT_PHONE = "+94762345336";

export const SOCIAL_PROFILES = [
  "https://www.linkedin.com/company/creativex-technology",
  "https://www.facebook.com/CreativeTechlk",
  "https://www.instagram.com/creativex_tech/",
  "https://www.tiktok.com/@creativex_techno",
  "https://www.youtube.com/@CreativeXTech",
  "https://twitter.com/creativex_tech",
] as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[], id?: string) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
