import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CONTACT_EMAIL, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";

export const metadata: Metadata = {
  title: "Terms & Conditions | CreativeX Lab",
  description:
    "CreativeX Lab Terms & Conditions governing websites, software, SaaS platforms, AI solutions, hosting, and professional services.",
  alternates: { canonical: `${SITE_URL}/lab/terms` },
  openGraph: {
    title: "Terms & Conditions | CreativeX Lab",
    description:
      "CreativeX Lab Terms & Conditions governing websites, software, SaaS platforms, AI solutions, hosting, and professional services.",
    url: `${SITE_URL}/lab/terms`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Terms & Conditions | CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | CreativeX Lab",
    description:
      "CreativeX Lab Terms & Conditions governing websites, software, SaaS platforms, AI solutions, hosting, and professional services.",
    images: ["/og.png"],
  },
};

const TERMS_SECTIONS = [
  {
    title: "1. Eligibility and General Responsibilities",
    bullets: [
      "You must be at least 18 years old or legally authorized to enter into a binding agreement.",
      "You must provide accurate, complete and up-to-date personal and business information.",
      "You are responsible for maintaining the confidentiality of your account credentials and passwords.",
      "You must not use our website, products or services for illegal, fraudulent or unauthorized activities.",
      "If representing an organization, you confirm authority to accept these terms on its behalf.",
    ],
  },
  {
    title: "2. Our Services",
    bullets: [
      "2.1 Website Design & Development: business/corporate websites, e-commerce, portfolios, custom web apps, redesign, maintenance and support.",
      "2.2 Software & SaaS Solutions: custom software, CRM & business management systems, enterprise software, subscription platforms and API integrations.",
      "2.3 AI & Business Automation: AI-powered business solutions, WhatsApp Business API integrations, customer communication and workflow automation.",
      "2.4 Digital Marketing & Creative Services: social media management, SEO, digital advertising, graphic design, branding, content, photography and videography.",
    ],
    body: "Exact scope, deliverables, pricing, timelines and support arrangements are specified in the relevant quotation, proposal, subscription or project agreement.",
  },
  {
    title: "3. Project Agreements and Development Responsibilities",
    bullets: [
      "3.1 Project Confirmation: Projects commence after quotation approval and agreed initial payment. Out-of-scope additions require mutual agreement and may incur additional charges.",
      "3.2 Client Responsibilities: Supply accurate requirements, content, branding assets, credentials and timely approvals. Delays in client materials may extend delivery dates.",
      "3.3 Revisions: Included revisions are specified in the approved quotation; extra revisions or new features may require a separate quotation and revised timeline.",
      "3.4 Delivery & Acceptance: Final delivery, source-code handover, credentials and deployment follow agreed project terms once outstanding payments are settled.",
    ],
  },
  {
    title: "4. Payments and Billing",
    bullets: [
      "4.1 Initial Payment: Unless otherwise specified, a 50% advance payment is required to commence a website or custom software project.",
      "4.2 Final Payment: Remaining balance is payable within three (3) days of the final invoice date. CreativeX Lab may suspend delivery/hosting if overdue, and terminate after 30 days unpaid following notice.",
      "4.3 Additional Charges: Out-of-scope features, third-party APIs, premium licences, domains, hosting upgrades and extra maintenance are communicated prior to work.",
      "4.4 Taxes & Transaction Fees: Applicable taxes and payment processing charges may be added where required or communicated.",
    ],
  },
  {
    title: "5. Project Delays, Cancellation and Termination",
    bullets: [
      "5.1 Client Delays: Timelines may be extended; payment obligations remain tied to agreed milestones and completed work.",
      "5.2 Cancellation by Client: Must be submitted in writing. Completed work, approved milestones, licences and non-refundable third-party costs remain payable; advance payments are not automatically refundable.",
      "5.3 Cancellation by CreativeX Lab: We may terminate for repeated violations, unpaid balances, unlawful requests, extended inactivity, or legal/security risks, with reasonable notice where possible.",
    ],
  },
  {
    title: "6. Hosting and Domain Services",
    bullets: [
      "6.1 Domain Registration: Subject to registrar availability and policies; clients are responsible for timely renewals before expiry.",
      "6.2 Hosting Services: Specifications, storage, bandwidth and backups depend on the selected package and acceptable-use policies.",
      "6.3 Backups & Recovery: CreativeX Lab maintains agreed backup arrangements, while clients are encouraged to keep independent backups.",
      "6.4 Hosting Suspension: Hosting may be suspended for overdue payments, unlawful content, security threats or policy violations.",
    ],
  },
  {
    title: "7. SaaS Products and Subscription Services",
    bullets: [
      "Users must provide accurate registration details, protect credentials, and follow fair usage rules (no unauthorized access, reverse-engineering, account sharing or malicious uploads).",
      "Subscriptions follow monthly/annual billing cycles; unpaid accounts may be restricted or suspended.",
      "Temporary interruptions may occur for scheduled maintenance or infrastructure updates; material feature changes will be communicated with reasonable notice.",
    ],
  },
  {
    title: "8. AI Solutions and Third-Party Integrations",
    body: "Functionality involving AI APIs, WhatsApp Business, Meta, payment gateways and external platforms depends on third-party providers and their terms. AI-generated outputs should be reviewed by clients before business, financial, legal or operational decisions.",
  },
  {
    title: "9. Digital Marketing and SEO Services",
    body: "Advertising budgets and third-party platform fees may be separate from CreativeX Lab service fees. Because rankings and campaign outcomes depend on competition, algorithms and market conditions, CreativeX Lab does not guarantee specific rankings, traffic, ad approvals or sales unless explicitly stated in writing.",
  },
  {
    title: "10. Intellectual Property Rights",
    bullets: [
      "10.1 CreativeX Lab IP: Proprietary platforms, SaaS products, frameworks, internal tools and branding remain CreativeX Lab property unless agreed otherwise in writing.",
      "10.2 Client Ownership: Upon full payment, ownership or usage rights to agreed final deliverables transfer per the project agreement, excluding third-party plugins, open-source components, licensed assets and pre-existing CreativeX Lab frameworks.",
      "10.3 Client-Supplied Materials: Clients warrant they hold rights to all supplied logos, images and content.",
    ],
  },
  {
    title: "11. Prohibited Activities",
    body: "Services must not be used for illegal activities, fraud, malware, phishing, cyberattacks, pirated software, unlawful adult content, spam or any activity threatening system security or integrity.",
  },
  {
    title: "12. Confidentiality, 13. Refund Policy & 14. Limitation of Liability",
    body: "Both parties protect confidential business information in line with our Privacy Policy. Advance payments and completed work are generally non-refundable; third-party licences and domains are non-recoverable. To the extent permitted by law, CreativeX Lab is not liable for third-party outages, compromised client credentials, or business decisions made solely on AI outputs.",
  },
  {
    title: "15. Force Majeure, 16. Changes & 17. Governing Law",
    body: "CreativeX Lab is not liable for delays beyond reasonable control (natural disasters, power/telecom outages, regulatory actions or external cloud outages). Updated terms are published on this page with a revised Last Updated date. These Terms & Conditions are governed by the laws of Sri Lanka; disputes shall first be addressed through good-faith discussion before referral to competent courts in Sri Lanka.",
  },
];

export default function LabTermsPage() {
  const schema = buildLabPageGraph({
    path: "/lab/terms",
    name: "Terms & Conditions | CreativeX Lab",
    description:
      "CreativeX Lab Terms & Conditions governing websites, software, SaaS platforms, AI solutions, hosting, and professional services.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Terms & Conditions", path: "/lab/terms" },
    ],
  });

  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#141413]">
      <JsonLd id="lab-terms-schema" data={schema} />
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[960px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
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

      <article className="mx-auto max-w-[900px] px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="rounded-3xl border border-[#E7E5E4] bg-white p-7 sm:p-11">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#EA580C] uppercase">
            Last Updated: 17 December 2026
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
            CreativeX Lab – Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
            Welcome to CreativeX Lab. These Terms &amp; Conditions govern your access to and use of the CreativeX Lab website, products, platforms and professional services. By accessing our website, requesting our services, purchasing a product, subscribing to a platform or entering into a project agreement, you agree to comply with these terms.
          </p>

          <div className="mt-8 space-y-7">
            {TERMS_SECTIONS.map((s) => (
              <section key={s.title} className="border-t border-[#F4F3F1] pt-6">
                <h2 className="text-lg font-extrabold text-[#141413]">{s.title}</h2>
                {s.body && <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{s.body}</p>}
                {s.bullets && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#44403C]">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </section>
            ))}

            <section className="border-t border-[#E7E5E4] pt-6">
              <h2 className="text-lg font-extrabold text-[#141413]">18. Contact Us</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                <strong>Company:</strong> Creativex Lab Technologies (Pvt) Ltd ·{" "}
                <strong>Website:</strong> https://www.creativextechnology.com ·{" "}
                <strong>Email:</strong> {CONTACT_EMAIL} ·{" "}
                <strong>Hotline:</strong> +94 76 234 5336 ·{" "}
                <strong>Registered Office:</strong> 166 / B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4F3F1] pt-4 text-xs text-[#78716C]">
                <span>Creativex Lab Technologies (Pvt) Ltd — <em>Building Digital Experiences. Empowering SME Businesses.</em></span>
                <Link href="/lab/e-agreement" className="font-semibold text-[#EA580C] hover:underline">
                  Proceed to Client eAgreement →
                </Link>
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
