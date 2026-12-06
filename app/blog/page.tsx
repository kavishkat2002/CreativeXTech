import type { Metadata } from "next";
import { ArrowDownRight, ArrowUpRight, BookOpen, Braces, ChartNoAxesCombined, Gauge, Network, ScanSearch } from "lucide-react";
import Link from "next/link";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { SeoBreadcrumb } from "@/components/seo-breadcrumb";
import { getArticles, formatArticleDate } from "@/lib/articles";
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
  title: "Insights — AI, Technical SEO & Software Engineering",
  description:
    "Practical research and engineering field notes from CreativeX Technology on AI system design, Generative Engine Optimization (GEO), technical SEO, structured data, and web performance.",
  keywords: [
    "Generative Engine Optimization",
    "GEO",
    "Technical SEO",
    "AI Agents",
    "Structured Data",
    "Software Engineering",
    "CreativeX Technology",
  ],
  alternates: {
    canonical: `${SITE_URL}/blog`,
    languages: { "en-US": `${SITE_URL}/blog`, "x-default": `${SITE_URL}/blog` },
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
    title: "Insights — AI, Technical SEO & Software Engineering | CreativeX Technology",
    description:
      "Practical research and engineering field notes on AI system design, Generative Engine Optimization (GEO), technical SEO, structured data, and web performance.",
    url: `${SITE_URL}/blog`,
    siteName: BRAND_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1730,
        height: 909,
        alt: "CreativeX Technology Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: "Insights — AI, Technical SEO & Software Engineering | CreativeX Technology",
    description:
      "Practical research and engineering field notes on AI system design, Generative Engine Optimization (GEO), technical SEO, structured data, and web performance.",
    images: [OG_IMAGE_URL],
  },
};

const icons = [ScanSearch, Network, Braces, BookOpen, Gauge, ChartNoAxesCombined];

export default async function BlogPage() {
  const articles = await getArticles();
  const featured = articles[0];
  const rest = articles.slice(1);

  if (!featured) {
    return null;
  }

  const FeaturedIcon = icons[0];
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "CreativeX Technology Insights",
        description:
          "Original, evidence-led articles about AI products, technical SEO, generative engine optimization, structured data, performance, and dependable software.",
        url: `${SITE_URL}/blog`,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
        blogPost: articles.map((article) => ({
          "@type": "BlogPosting",
          headline: article.title,
          description: article.excerpt,
          url: `${SITE_URL}/blog/${article.slug}`,
          datePublished: article.publishedDate,
          dateModified: article.updatedDate,
          author: { "@id": ORG_ID },
        })),
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
        ],
        `${SITE_URL}/blog/#breadcrumb`
      ),
    ],
  };

  return (
    <main id="top" className="site-shell blog-page">
      <a className="skip-link" href="#blog-content">Skip to articles</a>
      <SiteHeader activeSection="blog" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(blogJsonLd) }} />

      <section className="blog-hero">
        <div className="blog-grid-overlay" aria-hidden="true" />
        <div className="site-width blog-hero-layout">
          <p className="section-index">CreativeX Technology field notes / 2026</p>
          <div>
            <SeoBreadcrumb
              tone="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Insights" },
              ]}
            />
            <p className="blog-kicker">Technology · Search · Generative discovery</p>
            <h1>Ideas for discoverable, useful technology.</h1>
            <p>Clear, evidence-led thinking for teams building AI products, digital platforms, and the content systems people use to understand them.</p>
            <a href="#blog-content">Explore the library <ArrowDownRight aria-hidden="true" /></a>
          </div>
        </div>
        <span className="blog-hero-word" aria-hidden="true">SIGNAL</span>
      </section>

      <section id="blog-content" className="blog-library">
        <div className="site-width">
          <div className="blog-library-head">
            <div>
              <p className="section-index">Featured perspective</p>
              <h2>Start with the signal.</h2>
            </div>
            <p>Original explainers grounded in primary documentation and current research. No ranking promises. No manufactured certainty.</p>
          </div>

          <Link className="blog-feature-card" href={`/blog/${featured.slug}`}>
            <div className="blog-feature-visual" style={{ position: "relative" }}>
              {featured.media_url && (
                <img
                  src={featured.media_url}
                  alt={featured.title}
                  width={800}
                  height={450}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0, opacity: 0.8 }}
                />
              )}
              <span style={{ zIndex: 5 }}>{featured.number} / {String(articles.length).padStart(2, "0")}</span>
              {!featured.media_url && (
                <>
                  <FeaturedIcon aria-hidden="true" />
                  <i aria-hidden="true" />
                </>
              )}
              <small style={{ zIndex: 5 }}>Research note · {featured.category}</small>
            </div>
            <div className="blog-feature-copy">
              <div className="blog-card-meta">
                <span>{featured.category}</span>
                <time dateTime={featured.publishedDate}>{formatArticleDate(featured.publishedDate)}</time>
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <div className="blog-tag-list">{featured.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="blog-card-action"><span>{featured.readTime}</span><strong>Read article <ArrowUpRight aria-hidden="true" /></strong></div>
            </div>
          </Link>

          <div className="blog-card-grid">
            {rest.map((article, index) => {
              const Icon = icons[(index + 1) % icons.length];
              return (
                <Link className="blog-card" href={`/blog/${article.slug}`} key={article.slug}>
                  <div className="blog-card-visual" style={{ position: "relative" }}>
                    {article.media_url && (
                      <img
                        src={article.media_url}
                        alt={article.title}
                        width={800}
                        height={450}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0, opacity: 0.9 }}
                      />
                    )}
                    <span style={{ zIndex: 5 }}>{article.number}</span>
                    {!article.media_url && (
                      <>
                        <Icon aria-hidden="true" />
                        <i aria-hidden="true" />
                      </>
                    )}
                  </div>
                  <div className="blog-card-copy">
                    <div className="blog-card-meta"><span>{article.category}</span><time dateTime={article.publishedDate}>{formatArticleDate(article.publishedDate)}</time></div>
                    <h3>{article.title}</h3>
                    <p>{article.excerpt}</p>
                    <div className="blog-card-action"><span>{article.readTime}</span><strong>Read <ArrowUpRight aria-hidden="true" /></strong></div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="blog-cta">
        <div className="site-width blog-cta-layout">
          <p className="section-index">Turn knowledge into an operating advantage</p>
          <div>
            <h2>Make your expertise easier to find—and trust.</h2>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/contact">Plan your discoverability system <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/services">Explore engineering services <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
