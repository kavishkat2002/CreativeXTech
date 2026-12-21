import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { CONTACT_EMAIL, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";

export const metadata: Metadata = {
  title: "Privacy Policy | CreativeX Lab",
  description:
    "CreativeX Lab Privacy Policy — how we collect, use, store, process, and protect your personal and business information.",
  alternates: { canonical: `${SITE_URL}/lab/privacy-policy` },
  openGraph: {
    title: "Privacy Policy | CreativeX Lab",
    description:
      "CreativeX Lab Privacy Policy — how we collect, use, store, process, and protect your personal and business information.",
    url: `${SITE_URL}/lab/privacy-policy`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Privacy Policy | CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | CreativeX Lab",
    description:
      "CreativeX Lab Privacy Policy — how we collect, use, store, process, and protect your personal and business information.",
    images: ["/og.png"],
  },
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: [
      "We may collect different categories of information depending on how you interact with CreativeX Lab.",
    ],
    subsections: [
      {
        heading: "1.1 Personal Information",
        bullets: [
          "Full name",
          "Contact number and WhatsApp number",
          "Email address",
          "Business or organization name",
          "Job title or professional information, where relevant",
          "Social media profile links, where provided",
          "Billing and payment-related information",
        ],
      },
      {
        heading: "1.2 Business and Project Information",
        bullets: [
          "Business name and industry",
          "Business registration documents, where required",
          "Project requirements and specifications",
          "Branding materials, logos and business assets",
          "Website content, images and other supplied materials",
          "Domain and hosting information",
          "Technical configurations and integration requirements",
        ],
        note: "Identity documents and business registration documents are requested only when reasonably necessary for a particular service, registration or verification process.",
      },
      {
        heading: "1.3 Website and Technical Information",
        bullets: [
          "IP address, browser type and version, device and operating system information",
          "Pages visited, browsing activity, referring website or traffic source",
          "Date and time of website visits, cookies and relevant technical identifiers",
        ],
        note: "This information helps us maintain website functionality, improve user experience and protect our digital infrastructure.",
      },
      {
        heading: "1.4 Facebook and Instagram Lead Forms",
        bullets: [
          "Full name, contact number, email address and business or organization name",
          "Required website or software solution, selected service or package, estimated project requirements and budget",
        ],
        note: "We use these details to respond to your enquiry, discuss project requirements, prepare quotations and contact you via telephone, WhatsApp or email. Information submitted through Meta lead forms may also be processed under Meta's applicable privacy policies and terms.",
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    bullets: [
      "Delivering website design, software development and other requested services.",
      "Preparing quotations, proposals and project estimates.",
      "Communicating with customers, managing accounts and responding to enquiries.",
      "Registering domains, arranging hosting and facilitating payment gateway or third-party registrations.",
      "Providing technical support, maintenance, troubleshooting and developing AI-powered and SaaS solutions.",
      "Improving our website, monitoring performance, preventing fraud and meeting legal obligations.",
    ],
  },
  {
    title: "3. AI Services and Third-Party Integrations",
    body: [
      "CreativeX Lab may use third-party technologies and AI services including AI APIs, Cloudflare security, hosting and cloud infrastructure, domain registrars, payment gateways, Meta platforms, WhatsApp Business API, and analytics tools.",
      "Where required to deliver a requested service or integration, relevant information may be processed by these providers under their respective privacy policies.",
    ],
  },
  {
    title: "4. Sharing and Disclosure of Information",
    body: [
      "CreativeX Lab does not sell, rent or trade customers' personal information to third parties for their independent marketing purposes.",
    ],
    bullets: [
      "Trusted Service Providers: domain registrars, hosting/cloud providers, payment gateways, AI/API providers, Cloudflare, communication and analytics providers.",
      "Customer Authorization: when you explicitly authorize us to connect an external platform, register a domain, or set up a payment gateway.",
      "Legal Requirements: when required by applicable law, court orders, regulatory authorities or lawful government requests.",
    ],
  },
  {
    title: "5. Data Security and Retention",
    body: [
      "We apply SSL/TLS encryption, Cloudflare protection, access restrictions, secure hosting/database configurations, and authentication controls.",
    ],
    bullets: [
      "Identity and Business Documents: deleted after verification/service completion unless legally required.",
      "Business Enquiries: retained while active; deletion may be requested subject to legal and operational requirements.",
      "Project Information: retained for the duration of the service, support, maintenance or contractual obligations.",
      "Financial and Transaction Records: retained for the period required by applicable accounting, tax and legal rules.",
    ],
  },
  {
    title: "6. Cookies and Browser Storage",
    body: [
      "Our website may use Cloudflare Turnstile to protect against automated spam and essential technical cookies for security, functionality, and session management. You can manage cookies in your browser settings.",
    ],
  },
  {
    title: "7. Client Data and Third-Party Customer Information",
    body: [
      "When CreativeX Lab provides websites, SaaS platforms, CRM systems or automation, customers are responsible for ensuring they have the right to provide end-user data and for their own privacy notices. CreativeX Lab processes such data only as necessary to deliver agreed services.",
    ],
  },
  {
    title: "8. International Data Transfers",
    body: [
      "Some third-party hosting, AI and cloud service providers operate infrastructure outside Sri Lanka. Where applicable, we aim to use appropriate safeguards when information is transferred internationally.",
    ],
  },
  {
    title: "9. Your Privacy Rights",
    bullets: [
      "Request access to, correction of, or deletion of your personal information.",
      "Withdraw consent, object to certain processing, or opt out of promotional communications.",
    ],
    body: [
      "We aim to respond to privacy-related requests within 30 days and may request reasonable identity verification.",
    ],
  },
  {
    title: "10. Children's Privacy & 11. Third-Party Websites",
    body: [
      "Our services are intended for businesses and individuals legally capable of entering service agreements. We do not knowingly collect children's personal information without proper authorization. External links are governed by their own privacy policies.",
    ],
  },
  {
    title: "12. Changes to This Privacy Policy",
    body: [
      "CreativeX Lab may update this Privacy Policy to reflect operational, technical or legal changes. Updates will be published on this page with the revised Last Updated date.",
    ],
  },
];

export default function LabPrivacyPolicyPage() {
  const schema = buildLabPageGraph({
    path: "/lab/privacy-policy",
    name: "Privacy Policy | CreativeX Lab",
    description:
      "CreativeX Lab Privacy Policy — how we collect, use, store, process, and protect your personal and business information.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Privacy Policy", path: "/lab/privacy-policy" },
    ],
  });

  return (
    <main className="min-h-screen bg-[#FAF9F7] text-[#141413]">
      <JsonLd id="lab-privacy-schema" data={schema} />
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
            CreativeX Lab – Privacy Policy
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
            At <strong>CreativeX Lab</strong>, we value your privacy and are committed to protecting the personal information of our customers, business partners, website visitors and users of our digital services. This Privacy Policy explains how CreativeX Lab collects, uses, stores, processes and protects your personal information across our website design, software development, SaaS, AI automation, digital marketing, hosting and related technology services.
          </p>

          <div className="mt-8 space-y-8">
            {SECTIONS.map((s) => (
              <section key={s.title} className="border-t border-[#F4F3F1] pt-6">
                <h2 className="text-lg font-extrabold text-[#141413]">{s.title}</h2>
                {s.body?.map((p) => (
                  <p key={p} className="mt-2.5 text-sm leading-relaxed text-[#57534E]">{p}</p>
                ))}
                {s.bullets && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#44403C]">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                {s.subsections?.map((sub) => (
                  <div key={sub.heading} className="mt-4">
                    <h3 className="text-sm font-bold text-[#141413]">{sub.heading}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#44403C]">
                      {sub.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                    {sub.note && <p className="mt-2 text-xs leading-relaxed text-[#78716C]">{sub.note}</p>}
                  </div>
                ))}
              </section>
            ))}

            <section className="border-t border-[#E7E5E4] pt-6">
              <h2 className="text-lg font-extrabold text-[#141413]">13. Contact Us</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                <strong>Company:</strong> Creativex Lab Technologies (Pvt) Ltd ·{" "}
                <strong>Website:</strong> https://www.creativextechnology.com ·{" "}
                <strong>Email:</strong> {CONTACT_EMAIL} ·{" "}
                <strong>Hotline:</strong> +94 76 234 5336 ·{" "}
                <strong>Registered Office:</strong> 166 / B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka
              </p>
              <p className="mt-2 text-xs text-[#78716C]">
                For privacy-related requests, please include &ldquo;Privacy Policy Request&rdquo; in your email subject line.
              </p>
              <p className="mt-5 text-sm font-bold text-[#141413]">
                Creativex Lab Technologies (Pvt) Ltd — <span className="font-normal italic text-[#57534E]">Building Digital Experiences. Empowering SME Businesses.</span>
              </p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
