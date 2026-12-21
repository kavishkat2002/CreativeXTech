import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Tag,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";
import { QuoteFormClient } from "@/components/lab/quote-form-client";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export const metadata: Metadata = {
  title: "Request a Free Website & Software Quote | CreativeX Lab",
  description:
    "Tell CreativeX Lab what you need in under 60 seconds and receive a transparent, no-obligation quotation for your website, online store, hosting, or business system.",
  alternates: { canonical: `${SITE_URL}/lab/quote` },
  openGraph: {
    title: "Request a Free Website & Software Quote | CreativeX Lab",
    description:
      "Tell CreativeX Lab what you need in under 60 seconds and receive a transparent, no-obligation quotation for your website, online store, hosting, or business system.",
    url: `${SITE_URL}/lab/quote`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Request a Free Quote | CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Request a Free Website & Software Quote | CreativeX Lab",
    description:
      "Tell CreativeX Lab what you need in under 60 seconds and receive a transparent, no-obligation quotation for your website, online store, hosting, or business system.",
    images: ["/og.png"],
  },
};

const HIGHLIGHTS = [
  { icon: CheckCircle2, text: "100% free & no obligation" },
  { icon: Clock, text: "Initial reply within 2–24 working hours" },
  { icon: Tag, text: "Transparent LKR pricing with zero hidden fees" },
  { icon: ShieldCheck, text: "Built by CreativeX Lab Colombo engineering team" },
];

export default function LabQuotePage() {
  const waDigits = CONTACT_PHONE.replace(/\D/g, "");
  const directWaHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    "Hello CreativeX Lab,\nI would like to request a free project quotation."
  )}`;

  const schema = buildLabPageGraph({
    path: "/lab/quote",
    name: "Request a Free Website & Software Quote | CreativeX Lab",
    description:
      "Tell CreativeX Lab what you need in under 60 seconds and receive a transparent, no-obligation quotation for your website, online store, hosting, or business system.",
    pageType: "ContactPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Request a Quote", path: "/lab/quote" },
    ],
  });

  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#141413]">
      <JsonLd id="lab-quote-schema" data={schema} />
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <LabLogo />
            <Link
              href="/lab"
              className="hidden items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-1 text-xs font-medium text-[#57534E] hover:text-[#141413] sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Lab Home</span>
            </Link>
          </div>
          <Link
            href="/lab/e-agreement"
            className="text-xs font-semibold text-[#57534E] hover:text-[#EA580C]"
          >
            Client eAgreement
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
              <span className="h-[2px] w-6 bg-[#EA580C]" aria-hidden="true" />
              Free Quotation
            </p>
            <h1 className="mt-3 text-3xl leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-4xl lg:text-[42px]">
              Request a Free <span className="text-[#EA580C]">Project Quote</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
              Tell us what you need in under a minute. Our Sri Lankan engineering
              studio will send you a clear, no-obligation quotation for your
              website, online store, hosting, SEO, or custom SME system.
            </p>

            <ul className="mt-7 space-y-3">
              {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm font-medium text-[#141413]">
                  <Icon className="size-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-[#E7E5E4] bg-white p-5">
              <p className="text-sm font-extrabold text-[#141413]">Prefer to talk instead?</p>
              <p className="mt-1 text-xs text-[#57534E]">
                Chat directly with our Colombo team on WhatsApp or email {CONTACT_EMAIL}.
              </p>
              <a
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 text-xs font-bold !text-[#15803D] hover:bg-[#DCFCE7]"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                <span>WhatsApp CreativeX Lab</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteFormClient />
          </div>
        </div>
      </section>
    </main>
  );
}
