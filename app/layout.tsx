import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SiteLoader } from "@/components/site-loader";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ChristmasAmbiance } from "@/components/christmas-ambiance";
import { Toaster } from "@/components/ui/sonner";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LEGAL_NAME,
  LOGO_URL,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  SOCIAL_PROFILES,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0c0b",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
    template: "%s | CreativeX Technology",
  },
  description:
    "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
  applicationName: BRAND_NAME,
  authors: [{ name: LEGAL_NAME, url: SITE_URL }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  category: "Technology — AI & Enterprise Software Engineering",
  referrer: "origin-when-cross-origin",
  verification: {
    google: [
      "GVZZ1telPd2vPJ5mQlTB7Up1pyeP94YYIVAL0UfYwqc",
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "vb3sWn18iqKIyBI2czOJNniLqFLtlg2mJBl6uxgQkLg",
    ],
    other: {
      "msvalidate.01": "BCF31216FC65CB0D5A1BBDC8BB3E4983",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
    description:
      "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
    type: "website",
    url: `${SITE_URL}/`,
    siteName: BRAND_NAME,
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1730,
        height: 909,
        alt: "CreativeX Technology - AI & Software Engineering in Sri Lanka",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    creator: "@creativex_tech",
    title: "CreativeX Technology | AI & Software Engineering in Sri Lanka",
    description:
      "CreativeX Technology is a Sri Lankan AI and software engineering company building custom AI agents, business automation, ERP systems, and web and mobile platforms for businesses locally and worldwide.",
    images: [{ url: "/og.png", alt: BRAND_NAME }],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  other: {
    "og:locale:alternate": ["en_LK", "en_GB", "en_AU"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: BRAND_NAME,
        legalName: LEGAL_NAME,
        alternateName: [
          "CreativeX Technology",
          "Creativex Technology",
          "CreativeX Tech",
          "CreativeX Technology (Pvt) Ltd",
          "CreativeX AI Solutions",
        ],
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: LOGO_URL,
          contentUrl: LOGO_URL,
          width: 400,
          height: 100,
          caption: "CreativeX Technology Logo",
        },
        image: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1730,
          height: 909,
        },
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        description:
          "CreativeX Technology (Pvt) Ltd is an AI and software engineering company headquartered in Rajagiriya, Colombo, Sri Lanka, delivering custom AI agents, business automation, ERP platforms, cloud solutions, and web and mobile applications across Sri Lanka, Australia, UAE, Malaysia, Singapore, and global markets.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "166 / B Perera Mawatha",
          addressLocality: "Rajagiriya",
          addressRegion: "Western Province",
          postalCode: "10100",
          addressCountry: "LK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 6.9069,
          longitude: 79.8974,
        },
        areaServed: [
          { "@type": "Country", name: "Sri Lanka" },
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Malaysia" },
          { "@type": "Country", name: "Singapore" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United States" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        knowsAbout: [
          "AI Automation & Autonomous Agents",
          "Custom Software Development",
          "Enterprise ERP Systems",
          "Data & Predictive Analytics",
          "IoT & Smart Operations",
          "Cloud Solutions & Infrastructure",
          "Web & Mobile Product Engineering",
          "AI Business Consultation",
        ],
        knowsLanguage: ["en", "si", "ta"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "CreativeX Technology Engineering Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI Automation & Agents",
                url: `${SITE_URL}/services/ai-automation-agents`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Data & Predictive Analytics",
                url: `${SITE_URL}/services/data-predictive-analytics`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "IoT & Smart Operations",
                url: `${SITE_URL}/services/iot-smart-operations`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Web & Mobile Product Engineering",
                url: `${SITE_URL}/services/web-mobile-product-engineering`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Cloud Solutions & Infrastructure",
                url: `${SITE_URL}/services/cloud-solutions`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI Business Consultation",
                url: `${SITE_URL}/services/ai-business-consultation`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Software Development",
                url: `${SITE_URL}/services/custom-software-development`,
              },
            },
          ],
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            email: CONTACT_EMAIL,
            telephone: CONTACT_PHONE,
            contactType: "customer service",
            availableLanguage: [
              { "@type": "Language", name: "English" },
              { "@type": "Language", name: "Sinhala" },
              { "@type": "Language", name: "Tamil" },
            ],
            areaServed: "Worldwide",
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "09:00",
              closes: "18:00",
            },
          },
          {
            "@type": "ContactPoint",
            email: CONTACT_EMAIL,
            telephone: CONTACT_PHONE,
            contactType: "sales",
            availableLanguage: [
              { "@type": "Language", name: "English" },
              { "@type": "Language", name: "Sinhala" },
            ],
            areaServed: "Worldwide",
          },
          {
            "@type": "ContactPoint",
            contactType: "technical support",
            email: CONTACT_EMAIL,
            areaServed: "Worldwide",
            availableLanguage: [{ "@type": "Language", name: "English" }],
          },
        ],
        founder: {
          "@type": "Person",
          "@id": `${SITE_URL}/#founder`,
          name: "Kavishka Thilakarathna",
          jobTitle: "Executive Director & Technology Lead",
          worksFor: { "@id": ORG_ID },
        },
        foundingDate: "2024",
        foundingLocation: {
          "@type": "Place",
          name: "Rajagiriya, Colombo, Sri Lanka",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Rajagiriya",
            addressRegion: "Western Province",
            addressCountry: "LK",
          },
        },
        sameAs: [...SOCIAL_PROFILES],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: BRAND_NAME,
        alternateName: ["CreativeX Tech", "CreativeX AI Solutions"],
        description:
          "AI and software engineering company in Sri Lanka building custom AI agents, ERP systems, business automation, cloud platforms, and web and mobile products worldwide.",
        publisher: { "@id": ORG_ID },
        inLanguage: ["en-US", "en-LK"],
        copyrightYear: new Date().getFullYear(),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#navigation`,
        name: "Primary Site Navigation",
        description: "Core pages and primary sections of CreativeX Technology",
        itemListElement: [
          {
            "@type": "SiteNavigationElement",
            position: 1,
            name: "About Us",
            description: "Learn about CreativeX Technology, our Colombo engineering studio, and the markets we serve.",
            url: `${SITE_URL}/about`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 2,
            name: "Our Services",
            description: "Explore AI automation, predictive analytics, IoT operations, cloud infrastructure, and custom software development.",
            url: `${SITE_URL}/services`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 3,
            name: "Our Solutions",
            description: "Industry-tailored AI automation, enterprise ERP software, and connected operations systems.",
            url: `${SITE_URL}/solutions`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 4,
            name: "CreativeX Store",
            description: "Shop robotics, IoT gateways, surveillance systems, edge compute, and CreativeOS licenses.",
            url: `${SITE_URL}/store`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 5,
            name: "Projects",
            description: "Representative engineering projects and verified AI and software case studies.",
            url: `${SITE_URL}/projects`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 6,
            name: "Insights",
            description: "Engineering field notes on AI systems, technical SEO, structured data, and software architecture.",
            url: `${SITE_URL}/blog`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 7,
            name: "Careers",
            description: "Explore open AI engineering, software engineering, and product design roles at CreativeX Technology.",
            url: `${SITE_URL}/careers`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 8,
            name: "Contact Us",
            description: "Talk to our engineering team in Colombo about your AI, ERP, or custom software project.",
            url: `${SITE_URL}/contact`,
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <meta name="google-site-verification" content="GVZZ1telPd2vPJ5mQlTB7Up1pyeP94YYIVAL0UfYwqc" />
        <meta name="codex-preview" content="development" />
        <meta name="format-detection" content="telephone=no" />
        {/* Core Web Vitals — resource hints */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {/* AEO/GEO — LLM manifests for AI crawlers */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Summary (Compact)" />
        {/* Canonical brand identity */}
        <link rel="me" href="https://www.linkedin.com/company/creativex-technology" />
        <link rel="me" href="https://twitter.com/creativex_tech" />
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('creativex-loader-seen')==='true')document.documentElement.classList.add('cx-loader-seen')}catch(e){}",
          }}
        />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="antialiased">
        <SiteLoader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
        />
        {children}
        <Toaster position="top-center" />
        <WhatsAppButton />
        <ChristmasAmbiance />
      </body>
    </html>
  );
}
