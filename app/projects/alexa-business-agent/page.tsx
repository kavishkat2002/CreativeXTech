import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Bot, Check, CircleDot, MessageCircleMore, Network, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { staticProjects as projects } from "@/lib/projects";
import {
  BRAND_NAME,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const project = projects[0];
const pageUrl = `${SITE_URL}/projects/alexa-business-agent`;

export const metadata: Metadata = {
  title: "Alexa AI Business Agent — Case Study",
  description:
    "A CreativeX Technology product concept for an omnichannel AI agent that captures leads, follows up, tracks orders, and keeps people in control.",
  alternates: {
    canonical: pageUrl,
    languages: {
      "en-US": pageUrl,
      "x-default": pageUrl,
    },
  },
  openGraph: {
    title: "Alexa AI Business Agent — Case Study | CreativeX Technology",
    description:
      "An omnichannel AI agent concept for leads, follow-ups, orders, and human-controlled decisions.",
    url: pageUrl,
    siteName: BRAND_NAME,
    type: "article",
    images: [{ url: OG_IMAGE_URL, width: 1730, height: 909, alt: "Alexa AI Business Agent" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@creativex_tech",
    title: "Alexa AI Business Agent — Case Study | CreativeX Technology",
    description:
      "An omnichannel AI agent concept for leads, follow-ups, orders, and human-controlled decisions.",
    images: [OG_IMAGE_URL],
  },
};

const workflow = [
  ["01", "Connect", "Bring WhatsApp, Facebook, Instagram, TikTok, and website enquiries into one operating queue."],
  ["02", "Understand", "Identify intent, customer context, lead quality, and the next useful action."],
  ["03", "Act", "Answer, qualify, schedule a follow-up, update an order, or create a task within defined permissions."],
  ["04", "Escalate", "Route exceptions, sensitive requests, and low-confidence decisions to the right person."],
];

export default function AlexaCaseStudyPage() {
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}/#work`,
        name: project.title,
        headline: project.headline,
        description:
          "A CreativeX Technology product concept for an omnichannel AI business agent that captures enquiries, qualifies leads, schedules follow-ups, tracks orders, and escalates important decisions to people.",
        url: pageUrl,
        isPartOf: { "@id": WEBSITE_ID },
        creator: { "@id": ORG_ID },
        about: ["AI agents", "omnichannel customer operations", "lead management", "human-in-the-loop automation"],
        genre: "Product concept case study",
        inLanguage: "en",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: "/projects/alexa-business-agent" },
        ],
        `${pageUrl}/#breadcrumb`
      ),
    ],
  };

  return (
    <main id="top" className="site-shell case-study-page">
      <a className="skip-link" href="#case-study-content">Skip to case study</a>
      <SiteHeader activeSection="projects" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd) }} />
      <div id="case-study-content">
        <section className="case-study-hero">
          <div className="case-study-grid" aria-hidden="true" />
          <div className="site-width">
            <Link className="case-study-back" href="/projects"><ArrowLeft aria-hidden="true" /> All projects</Link>
            <div className="case-study-hero-layout">
              <div className="case-study-mark" aria-hidden="true"><Bot /><span>01 / CX</span></div>
              <div>
                <p className="section-index">CreativeX Technology product concept · AI automation &amp; agents</p>
                <h1>{project.title}</h1>
                <p>{project.headline} A practical omnichannel agent designed to turn customer conversations into traceable business action—with people kept in control.</p>
                <div className="case-study-pills">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="case-study-intro">
          <div className="site-width case-study-two-col">
            <p className="section-index">The opportunity / 01</p>
            <div>
              <h2>Customer demand arrives everywhere. The operating view should not.</h2>
              <p>Business teams often manage enquiries, follow-ups, and orders across disconnected inboxes. Alexa is a product direction for giving that work one controlled flow: persistent context, clear ownership, and a reliable path from conversation to action.</p>
              <aside style={{ display: "block" }}>
                <span>This case study describes CreativeX Technology’s product direction and interaction model. It does not claim a named client deployment or fabricated performance results.</span>
              </aside>
            </div>
          </div>
        </section>

        <section className="case-study-workflow">
          <div className="site-width">
            <div className="case-study-section-head">
              <p className="section-index">Connected workflow / 02</p>
              <h2>From first message to accountable next step.</h2>
            </div>
            <div className="case-study-workflow-grid">
              {workflow.map(([number, title, copy]) => (
                <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="case-study-system">
          <div className="site-width case-study-system-grid">
            <div>
              <p className="section-index">System direction / 03</p>
              <h2>One workspace. Clear evidence. Human authority.</h2>
              <p>The interface is designed around the work people need to review—not around an abstract chat window.</p>
            </div>
            <div className="case-study-console" role="region" aria-label="Illustrative Alexa agent workspace">
              <div className="case-study-console-top"><span><i /> ALEXA / LIVE WORKSPACE</span><strong>Human review on</strong></div>
              <div className="case-study-console-body">
                <div className="case-study-console-nav"><MessageCircleMore /><Network /><ShieldCheck /></div>
                <div>
                  <p>Lead review queue</p>
                  <h3>New wholesale enquiry</h3>
                  <ul>
                    <li><CircleDot /> Intent identified: product availability</li>
                    <li><CircleDot /> Customer context linked from CRM</li>
                    <li><CircleDot /> Follow-up draft ready for approval</li>
                  </ul>
                  <button type="button">Review suggested action <ArrowUpRight /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="case-study-capabilities">
          <div className="site-width case-study-capabilities-grid">
            <p className="section-index">Designed capabilities / 04</p>
            <div>
              {project.capabilities.concat(project.outcomes).map((item, index) => (
                <div key={item}><span>0{index + 1}</span><Check /><strong>{item}</strong></div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-study-next">
          <div className="site-width">
            <p className="section-index">Build your version</p>
            <h2>Connect the channels. Keep the judgment.</h2>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/contact">Discuss an AI agent project <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/services/ai-automation-agents">Explore AI Automation &amp; Agents <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
