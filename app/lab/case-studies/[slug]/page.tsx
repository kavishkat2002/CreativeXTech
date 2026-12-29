import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
} from "lucide-react";

import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";
import { getLabCaseStudy, LAB_CASE_STUDIES } from "@/lib/lab-case-studies";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export function generateStaticParams() {
  return LAB_CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getLabCaseStudy(slug);
  if (!cs) return { title: "Case Study Not Found | CreativeX Lab" };

  return {
    title: `${cs.title} Case Study — ${cs.category} | CreativeX Lab`,
    description: cs.aeoSummary,
    alternates: { canonical: `${SITE_URL}/lab/case-studies/${cs.slug}` },
    openGraph: {
      title: `${cs.title} — CreativeX Lab Case Study`,
      description: cs.aeoSummary,
      url: `${SITE_URL}/lab/case-studies/${cs.slug}`,
      type: "article",
      siteName: "CreativeX Lab",
      images: [{ url: "/og.png", width: 1730, height: 909, alt: `${cs.title} — CreativeX Lab Case Study` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} — CreativeX Lab Case Study`,
      description: cs.aeoSummary,
      images: ["/og.png"],
    },
  };
}

export default async function LabCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getLabCaseStudy(slug);
  if (!cs) notFound();

  const wa = CONTACT_PHONE.replace(/\D/g, "");
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(
    `Hello CreativeX Lab,\nWe read the ${cs.title} case study and would like to build a similar solution.`
  )}`;

  const caseUrl = `${SITE_URL}/lab/case-studies/${cs.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${caseUrl}#article`,
        headline: `${cs.title}: ${cs.headline}`,
        description: cs.aeoSummary,
        image: OG_IMAGE_URL,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
        mainEntityOfPage: caseUrl,
        inLanguage: "en",
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: "CreativeX Lab", path: "/lab" },
          { name: cs.title, path: `/lab/case-studies/${cs.slug}` },
        ],
        `${caseUrl}#breadcrumb`
      ),
      {
        "@type": "FAQPage",
        "@id": `${caseUrl}#faq`,
        mainEntity: cs.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id={`lab-case-study-${cs.slug}-schema`} data={jsonLd} />

      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <LabLogo />
            <Link
              href="/lab#work"
              className="hidden items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-1 text-xs font-medium text-[#57534E] transition-colors hover:border-[#D6D3D1] hover:text-[#141413] sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to Selected Work</span>
            </Link>
          </div>
          <Link
            href={`/contact?subject=${encodeURIComponent(`CreativeX Lab — Similar to ${cs.title}`)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
          >
            Build Similar System <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="border-b border-[#E7E5E4] bg-[#FAF9F7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">
            Case Study · {cs.category}
          </p>
          <h1 className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-4 max-w-[740px] text-base leading-relaxed text-[#57534E] sm:text-lg">
            {cs.headline}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-[#57534E]">
            <span className="rounded-full border border-[#E7E5E4] bg-white px-3.5 py-1.5">
              Client: <strong className="text-[#141413]">{cs.client}</strong>
            </span>
            <span className="rounded-full border border-[#E7E5E4] bg-white px-3.5 py-1.5">
              Location: <strong className="text-[#141413]">{cs.location}</strong>
            </span>
            <span className="rounded-full border border-[#E7E5E4] bg-white px-3.5 py-1.5">
              Delivery: <strong className="text-[#141413]">{cs.timeline}</strong>
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cs.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
                <p className="text-2xl font-extrabold tracking-[-0.02em] text-[#EA580C] tabular-nums sm:text-3xl">
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#57534E]">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] space-y-10 px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
        {cs.slug === "omniconnect" && (
          <figure className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] shadow-[0_18px_40px_-20px_rgba(20,20,19,0.18)]">
            <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-white px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#EF4444]" />
                <span className="size-2.5 rounded-full bg-[#F59E0B]" />
                <span className="size-2.5 rounded-full bg-[#22C55E]" />
              </div>
              <span className="font-mono text-[11px] font-medium text-[#78716C]">
                omniconnect.creativeos.app — Live Workspace Overview
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>
            <img
              src="/images/omniconnect-dashboard.jpg"
              alt="OmniConnect by CreativeOS unified social inbox and analytics dashboard"
              decoding="async"
              className="w-full object-cover"
            />
          </figure>
        )}

        <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF4EE] p-6 sm:p-7">
          <p className="font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
            Executive Summary
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-[#141413]">{cs.aeoSummary}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6">
            <h2 className="text-lg font-extrabold">The Challenge</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{cs.challenge}</p>
          </div>
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6">
            <h2 className="text-lg font-extrabold">The Solution</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{cs.solution}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-6 sm:p-7">
          <h2 className="text-lg font-extrabold">Key Deliverables</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {cs.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm text-[#141413]">
                <Check className="mt-0.5 size-4 shrink-0 text-[#EA580C]" strokeWidth={2.5} aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-extrabold">Frequently Asked Questions</h2>
          {cs.faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-[#E7E5E4] bg-white p-5">
              <h3 className="text-sm font-bold text-[#141413]">{f.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-[#1C1C1B] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-xl font-extrabold sm:text-2xl">
              Want a system like <span className="text-[#EA580C]">{cs.title}</span>?
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Talk to our Colombo engineering team for a tailored scope &amp; quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={`/contact?subject=${encodeURIComponent(`CreativeX Lab — ${cs.title} Case Study Inquiry`)}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-bold !text-white hover:bg-[#C2410C]"
            >
              Start a Project <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 text-xs font-semibold !text-white hover:border-[#25D366]/60"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7E5E4] bg-white">
        <div className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[#57534E] sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Mail className="size-3.5 text-[#EA580C]" aria-hidden="true" />
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#EA580C]">{CONTACT_EMAIL}</a>
            <MapPin className="size-3.5 text-[#EA580C]" aria-hidden="true" />
            <span>Rajagiriya, Colombo, Sri Lanka</span>
          </div>
          <span>© {Math.max(2027, new Date().getFullYear())} CreativeX Lab.</span>
        </div>
      </footer>
    </main>
  );
}
