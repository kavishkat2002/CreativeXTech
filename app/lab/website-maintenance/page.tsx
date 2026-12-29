import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  DatabaseBackup,
  Gauge,
  Mail,
  MapPin,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/lib/seo";
import { buildLabPageGraph } from "@/lib/lab-seo";
import { JsonLd } from "@/components/seo/json-ld";
import { LabLogo } from "@/components/lab/lab-logo";
import { MAINTENANCE_FAQS } from "@/lib/lab-faqs";
import { MaintenanceInteractiveClient } from "@/components/lab/maintenance-interactive-client";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export const metadata: Metadata = {
  title: {
    absolute: "Website Maintenance & Security Sri Lanka | CreativeX Lab",
  },
  description:
    "WordPress and website maintenance in Sri Lanka from LKR 5,500/month — safe updates, 2FA, WAF security hardening, automated backups, and speed checks.",
  alternates: { canonical: `${SITE_URL}/lab/website-maintenance` },
  openGraph: {
    title: "Website Maintenance & Security Sri Lanka | CreativeX Lab",
    description:
      "WordPress and website maintenance in Sri Lanka from LKR 5,500/month — safe updates, 2FA, WAF security hardening, automated backups, and speed checks.",
    url: `${SITE_URL}/lab/website-maintenance`,
    type: "website",
    siteName: "CreativeX Lab",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Website Maintenance & Security Sri Lanka | CreativeX Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Maintenance & Security Sri Lanka | CreativeX Lab",
    description:
      "WordPress and website maintenance in Sri Lanka from LKR 5,500/month — safe updates, 2FA, WAF security hardening, automated backups, and speed checks.",
    images: ["/og.png"],
  },
};

const PILLARS = [
  { icon: RefreshCw, label: "Safe Updates", detail: "Core, themes & plugins tested before going live" },
  { icon: ShieldCheck, label: "Security Hardening", detail: "2FA, WAF, login protection & malware monitoring" },
  { icon: DatabaseBackup, label: "Automated Backups", detail: "Weekly or daily with 1-click restore" },
  { icon: Gauge, label: "Speed & Uptime", detail: "Core Web Vitals tune-ups & uptime alerts" },
];

export default function LabWebsiteMaintenancePage() {
  const wa = CONTACT_PHONE.replace(/\D/g, "");
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(
    "Hello CreativeX Lab,\nI'd like a free website health & security audit."
  )}`;

  const schema = buildLabPageGraph({
    path: "/lab/website-maintenance",
    name: "Website Maintenance & Security in Sri Lanka — 2027 Care Plans | CreativeX Lab",
    description:
      "WordPress & website maintenance in Sri Lanka by CreativeX Lab — updates, security hardening, 2FA, WAF, backups, and edits from LKR 5,500/month.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "CreativeX Lab", path: "/lab" },
      { name: "Website Maintenance", path: "/lab/website-maintenance" },
    ],
    service: {
      path: "/lab/website-maintenance",
      name: "Website Maintenance & Security",
      serviceType: "Website Maintenance & Security Hardening",
      description:
        "WordPress & website maintenance in Sri Lanka by CreativeX Lab — updates, security hardening, 2FA, WAF, backups, and edits from LKR 5,500/month.",
    },
    faqs: MAINTENANCE_FAQS,
  });

  return (
    <main className="min-h-screen bg-white text-[#141413]">
      <JsonLd id="lab-maintenance-schema" data={schema} />
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <LabLogo />
            <Link
              href="/lab#services"
              className="hidden items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-1 text-xs font-medium text-[#57534E] transition-colors hover:border-[#D6D3D1] hover:text-[#141413] sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>All Lab Services</span>
            </Link>
          </div>
          <nav
            aria-label="Website maintenance navigation"
            className="hidden items-center gap-6 text-[13px] font-medium text-[#44403C] md:flex"
          >
            <a href="#plans" className="transition-colors hover:text-[#EA580C]">Care Plans</a>
            <a href="#faq" className="transition-colors hover:text-[#EA580C]">FAQ</a>
            <Link href="/lab/seo-services" className="transition-colors hover:text-[#EA580C]">SEO &amp; AEO</Link>
            <Link href="/lab/web-hosting" className="transition-colors hover:text-[#EA580C]">Web Hosting</Link>
          </nav>
          <Link
            href="/contact?subject=CreativeX+Lab+Website+Maintenance"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C]"
          >
            Free Health Check <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#E7E5E4] bg-[#FAF9F7]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E7E5E4 1px, transparent 1px), linear-gradient(to bottom, #E7E5E4 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden text-center font-extrabold tracking-[0.06em] text-[#141413]/[0.035] uppercase"
          style={{ fontSize: "clamp(3.5rem, 9.5vw, 8rem)", lineHeight: 1 }}
        >
          CARE &amp; SECURITY
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-14 pb-14 sm:px-6 sm:pt-18 sm:pb-16 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#57534E] uppercase">
            <Link href="/lab" className="hover:text-[#EA580C]">CreativeX Lab</Link>
            <span className="text-[#A8A29E]">/</span>
            <span className="text-[#EA580C]">2027 Website Care</span>
          </div>
          <h1 className="mt-4 max-w-[800px] text-[2.4rem] leading-[1.05] font-extrabold tracking-[-0.035em] sm:text-[3.35rem] lg:text-[3.85rem]">
            Website <span className="text-[#EA580C]">Maintenance</span> &amp; Security
          </h1>
          <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-[#57534E] sm:text-base">
            Regular updates, security hardening, backups, and performance
            tuning — so your website stays fast, protected, and earning while
            you focus on the business.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#plans"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EA580C] px-6 text-xs font-semibold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13px]"
            >
              Compare Care Plans <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact?subject=CreativeX+Lab+Hacked+Site+Recovery"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 text-xs font-semibold !text-[#141413] transition-colors hover:border-[#EA580C] hover:bg-[#FFF4EE] hover:!text-[#EA580C] sm:text-[13px]"
            >
              Site Hacked? Get Help Now <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E7E5E4] bg-white" aria-label="Maintenance highlights">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#E7E5E4] px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {PILLARS.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex items-start gap-3.5 py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] font-bold">{label}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-[#57534E]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MaintenanceInteractiveClient />

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#262625] bg-[#1C1C1B] p-7 text-white sm:p-9 lg:flex-row lg:items-center lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 hidden h-full w-48 -skew-x-[18deg] bg-[#EA580C]/14 lg:block" />
          <div className="relative z-10 max-w-[680px]">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FB923C] uppercase">
              <span className="h-[2px] w-5 bg-[#EA580C]" aria-hidden="true" />
              Free Website Health Audit
            </span>
            <h2 className="mt-2.5 text-2xl leading-tight font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[34px]">
              Keep Your Website <span className="text-[#EA580C]">Safe &amp; Fast</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[14.5px]">
              Send us your URL and we&apos;ll check outdated plugins, security
              gaps, backups, and speed — then recommend the right plan.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?subject=CreativeX+Lab+Website+Maintenance"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EA580C] px-7 text-xs font-bold !text-white transition-colors hover:bg-[#C2410C] sm:text-[13.5px]"
            >
              Get Free Audit <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 text-xs font-semibold !text-white transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/10 sm:text-[13px]"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
              WhatsApp Studio
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E7E5E4] bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-5 py-10 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-4">
            <LabLogo />
            <p className="mt-3 text-[13px] leading-relaxed text-[#57534E]">Digital Innovation Studio<br />Sri Lanka</p>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider uppercase">Quick links</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-[13px] text-[#57534E]">
              <li><Link href="/lab" className="hover:text-[#EA580C]">Lab Home</Link></li>
              <li><Link href="/lab/web-design" className="hover:text-[#EA580C]">Web Packages</Link></li>
              <li><Link href="/lab/ecommerce" className="hover:text-[#EA580C]">E-Commerce Plans</Link></li>
              <li><Link href="/lab/web-hosting" className="hover:text-[#EA580C]">Web Hosting</Link></li>
              <li><Link href="/lab/seo-services" className="hover:text-[#EA580C]">SEO &amp; AEO</Link></li>
              <li><Link href="/contact" className="hover:text-[#EA580C]">Contact</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wider uppercase">Get in touch</h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#57534E]">
              <li className="flex items-center gap-2">
                <Mail className="size-3.5 text-[#EA580C]" aria-hidden="true" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#EA580C]">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-3.5 text-[#EA580C]" aria-hidden="true" />
                Rajagiriya, Colombo, Sri Lanka
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#E7E5E4]">
          <p className="mx-auto max-w-[1200px] px-5 py-4 text-[12px] text-[#78716C] sm:px-6 lg:px-8">
            © {Math.max(2027, new Date().getFullYear())} CreativeX Lab. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
