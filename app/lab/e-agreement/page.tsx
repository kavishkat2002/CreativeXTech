import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EAgreementClient } from "@/components/lab/e-agreement-client";
import { LabLogo } from "@/components/lab/lab-logo";

export const metadata: Metadata = {
  title: "Client eAgreement Form | CreativeX Lab",
  description:
    "Review and digitally execute your CreativeX Lab project service agreement online.",
  alternates: { canonical: `${SITE_URL}/lab/e-agreement` },
  openGraph: {
    title: "Client eAgreement Form | CreativeX Lab",
    description:
      "Review and digitally execute your CreativeX Lab project service agreement online.",
    url: `${SITE_URL}/lab/e-agreement`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Client eAgreement Form | CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client eAgreement Form | CreativeX Lab",
    description:
      "Review and digitally execute your CreativeX Lab project service agreement online.",
    images: ["/og.png"],
  },
};

export default function LabEAgreementPage() {
  const schema = buildLabPageGraph({
    path: "/lab/e-agreement",
    name: "Client eAgreement Form | CreativeX Lab",
    description:
      "Review and digitally execute your CreativeX Lab project service agreement online.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Client eAgreement", path: "/lab/e-agreement" },
    ],
  });

  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#141413]">
      <JsonLd id="lab-e-agreement-schema" data={schema} />
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm print:hidden">
        <div className="mx-auto flex h-[68px] max-w-[1000px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <LabLogo />
          <Link
            href="/lab"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-1 text-xs font-medium text-[#57534E] hover:text-[#141413]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to CreativeX Lab</span>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-[820px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#EA580C] uppercase">
          Digital Onboarding · Sri Lanka
        </p>
        <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          CreativeX Lab <span className="text-[#EA580C]">eAgreement</span>
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
          Confirm your approved quotation, review key payment and delivery terms,
          and sign digitally to kick off your project with CreativeX Lab.
        </p>

        <div className="mt-8">
          <EAgreementClient />
        </div>
      </section>
    </main>
  );
}
