import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LEGAL_NAME,
  LOGO_URL,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  canonicalUrl,
  type BreadcrumbItem,
} from "@/lib/seo";

export const LAB_URL = `${SITE_URL}/lab`;
export const LAB_ORG_ID = `${SITE_URL}/lab#organization`;
export const LAB_LOGO_URL = `${SITE_URL}/brand/creativex-lab-wordmark.webp`;

export interface LabFaqItem {
  question: string;
  answer: string;
}

export function buildLabWebPageNode(params: {
  path: string;
  name: string;
  description: string;
  pageType?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage";
}) {
  const url = canonicalUrl(params.path);
  return {
    "@type": params.pageType ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function buildLabServiceNode(params: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areaServed?: string[];
  offers?: Array<{
    name: string;
    price: string;
    priceCurrency?: string;
    description?: string;
  }>;
}) {
  const url = canonicalUrl(params.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url,
    provider: { "@id": ORG_ID },
    brand: {
      "@type": "Brand",
      name: "CreativeX Lab",
      logo: LAB_LOGO_URL,
    },
    areaServed: (params.areaServed ?? ["Sri Lanka", "Worldwide"]).map((area) => ({
      "@type": area === "Sri Lanka" ? "Country" : "Place",
      name: area,
    })),
    ...(params.offers && params.offers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${params.name} Packages`,
            itemListElement: params.offers.map((offer) => ({
              "@type": "Offer",
              name: offer.name,
              price: offer.price,
              priceCurrency: offer.priceCurrency ?? "LKR",
              ...(offer.description ? { description: offer.description } : {}),
              availability: "https://schema.org/InStock",
              url,
            })),
          },
        }
      : {}),
  };
}

export function buildLabFaqNode(path: string, faqs: LabFaqItem[]) {
  const url = canonicalUrl(path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildLabPageGraph(params: {
  path: string;
  name: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  pageType?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage";
  service?: Parameters<typeof buildLabServiceNode>[0];
  faqs?: LabFaqItem[];
  extraNodes?: Record<string, unknown>[];
}) {
  const url = canonicalUrl(params.path);
  const graph: Record<string, unknown>[] = [
    buildLabWebPageNode({
      path: params.path,
      name: params.name,
      description: params.description,
      pageType: params.pageType,
    }),
    buildBreadcrumbJsonLd(params.breadcrumbs, `${url}#breadcrumb`),
  ];

  if (params.service) {
    graph.push(buildLabServiceNode(params.service));
  }

  if (params.faqs && params.faqs.length > 0) {
    graph.push(buildLabFaqNode(params.path, params.faqs));
  }

  if (params.extraNodes) {
    graph.push(...params.extraNodes);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildLabHubGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${LAB_URL}#webpage`,
        url: LAB_URL,
        name: "Web Design & Software Company in Sri Lanka | CreativeX Lab",
        description:
          "CreativeX Lab is a Sri Lankan digital innovation studio building websites, e-commerce stores, hosting, SEO & AEO, maintenance, and business systems.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": LAB_ORG_ID },
        inLanguage: "en",
      },
      {
        "@type": "ProfessionalService",
        "@id": LAB_ORG_ID,
        name: "CreativeX Lab",
        url: LAB_URL,
        logo: {
          "@type": "ImageObject",
          url: LAB_LOGO_URL,
          width: 150,
          height: 40,
        },
        image: OG_IMAGE_URL,
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        parentOrganization: {
          "@id": ORG_ID,
          name: BRAND_NAME,
          legalName: LEGAL_NAME,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "166 / B Perera Mawatha",
          addressLocality: "Rajagiriya",
          addressRegion: "Western Province",
          postalCode: "10100",
          addressCountry: "LK",
        },
        description:
          "CreativeX Lab is a digital innovation studio by CreativeX Technology (Pvt) Ltd building websites, e-commerce stores, managed web hosting, SEO & AEO services, website maintenance, and SME business systems in Sri Lanka.",
      },
      {
        "@type": "Service",
        "@id": `${LAB_URL}#service`,
        name: "CreativeX Lab Digital & Software Services",
        serviceType: "Web Design, E-Commerce, Web Hosting, SEO & AEO, Website Maintenance, Business Systems, and Digital Marketing",
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "Country", name: "Sri Lanka" },
          { "@type": "Place", name: "Worldwide" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "CreativeX Lab Service Catalog",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Design & Development",
                url: `${SITE_URL}/lab/web-design`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "E-Commerce Websites",
                url: `${SITE_URL}/lab/ecommerce`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Web Hosting Sri Lanka",
                url: `${SITE_URL}/lab/web-hosting`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "SEO & AEO Services",
                url: `${SITE_URL}/lab/seo-services`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Maintenance",
                url: `${SITE_URL}/lab/website-maintenance`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Business Systems",
                url: `${SITE_URL}/lab/business-systems`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Digital Marketing & Media Production (CreativeX Media Network)",
                url: `${SITE_URL}/media-network`,
              },
            },
          ],
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "CreativeX Lab", path: "/lab" },
        ],
        `${LAB_URL}#breadcrumb`
      ),
    ],
  };
}

export { LOGO_URL, OG_IMAGE_URL, ORG_ID, SITE_URL, WEBSITE_ID };
