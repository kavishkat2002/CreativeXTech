import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check, Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { SeoBreadcrumb } from "@/components/seo-breadcrumb";
import { getArticles, getArticle, getArticleSlugs, formatArticleDate } from "@/lib/articles";
import {
  BRAND_NAME,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }
  const canonical = `${SITE_URL}/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    authors: [{ name: BRAND_NAME, url: SITE_URL }],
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
      title: `${article.title} | ${BRAND_NAME}`,
      description: article.excerpt,
      type: "article",
      url: canonical,
      siteName: BRAND_NAME,
      locale: "en_US",
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate,
      authors: [BRAND_NAME],
      tags: article.tags,
      images: [
        {
          url: article.media_url || OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: article.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@creativex_tech",
      title: `${article.title} | ${BRAND_NAME}`,
      description: article.excerpt,
      images: [article.media_url || OG_IMAGE_URL],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const allArticles = await getArticles();
  const articleIndex = allArticles.findIndex((item) => item.slug === article.slug);
  const nextArticle = allArticles[(articleIndex + 1) % allArticles.length];
  const articleUrl = `${SITE_URL}/blog/${article.slug}`;

  const articleGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}/#article`,
        headline: article.title,
        description: article.excerpt,
        image: article.media_url ? [article.media_url] : [`${SITE_URL}/brand/creativex-robot-lockup.webp`],
        datePublished: article.publishedDate,
        dateModified: article.updatedDate || article.publishedDate,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${articleUrl}/#webpage`,
          url: articleUrl,
          isPartOf: { "@id": WEBSITE_ID },
        },
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        keywords: article.tags.join(", "),
        articleSection: article.category,
        inLanguage: "en-US",
        isAccessibleForFree: true,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".article-hero", ".article-body > section:first-of-type"],
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ],
        `${articleUrl}/#breadcrumb`
      ),
    ],
  };

  return (
    <main id="top" className="site-shell article-page">
      <a className="skip-link" href="#article-content">Skip to article</a>
      <SiteHeader activeSection="blog" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleGraphJsonLd) }} />

      <article>
        <header className="article-hero">
          <div className="article-grid-overlay" aria-hidden="true" />
          <div className="site-width">
            <SeoBreadcrumb
              tone="dark"
              items={[
                { label: "Home", href: "/" },
                { label: "Insights", href: "/blog" },
                { label: article.title },
              ]}
            />
            <Link className="article-back" href="/blog"><ArrowLeft aria-hidden="true" /> All field notes</Link>
            <div className="article-hero-layout">
              <div className="article-number"><span>{article.number}</span><small>Research note</small></div>
              <div>
                <p className="section-index">{article.category}</p>
                <h1>{article.title}</h1>
                <p className="article-deck">{article.excerpt}</p>
                <div className="article-byline">
                  <span>CreativeX Technology Editorial</span>
                  <time dateTime={article.publishedDate}>{formatArticleDate(article.publishedDate)}</time>
                  <span><Clock3 aria-hidden="true" /> {article.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div id="article-content" className="site-width article-layout">
          <aside className="article-toc" aria-label="On this page">
            <p>On this page</p>
            <nav>{article.sections.map((section, index) => <a href={`#${section.id}`} key={section.id}><span>0{index + 1}</span>{section.heading}</a>)}</nav>
            <div><span>Topics</span>{article.tags.map((tag) => <small key={tag}>{tag}</small>)}</div>
          </aside>

          <div className="article-body">
            {article.sections.map((section, index) => (
              <section id={section.id} className="article-section" key={section.id}>
                <div className="article-section-label"><span>0{index + 1}</span><i /></div>
                <h2>{section.heading}</h2>
                {section.media_url && (
                  <div style={{ margin: "24px 0", borderRadius: "8px", overflow: "hidden" }}>
                    <img
                      src={section.media_url}
                      alt={section.heading}
                      width={1200}
                      height={675}
                      style={{ width: "100%", height: "auto", display: "block", borderRadius: "8px" }}
                    />
                  </div>
                )}
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}><Check aria-hidden="true" /> <span>{bullet}</span></li>)}</ul>}
              </section>
            ))}

            <section className="article-takeaways">
              <p className="section-index">Working summary</p>
              <h2>What to carry forward</h2>
              <ol>{article.takeaways.map((takeaway, index) => <li key={takeaway}><span>0{index + 1}</span><p>{takeaway}</p></li>)}</ol>
            </section>

            <section className="article-references">
              <p className="section-index">Primary reading</p>
              <h2>Sources and further reading</h2>
              <div>
                {article.references.map((reference, index) => (
                  <a href={reference.href} target="_blank" rel="noreferrer" key={reference.href}>
                    <span>0{index + 1}</span>
                    <strong>{reference.label}</strong>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
              <p>Guidance and platform behavior can change. Review the linked primary sources before making high-impact implementation decisions.</p>
            </section>
          </div>
        </div>
      </article>

      <section className="article-next">
        <div className="site-width article-next-layout">
          <p className="section-index">Next field note / {nextArticle.number}</p>
          <Link href={`/blog/${nextArticle.slug}`}>
            <span>{nextArticle.category}</span>
            <h2>{nextArticle.title}</h2>
            <strong>Continue reading <ArrowUpRight aria-hidden="true" /></strong>
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
