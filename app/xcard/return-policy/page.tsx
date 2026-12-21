import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Return & Replacement Policy | XCard Sri Lanka",
  description:
    "Official Return, Replacement, and NFC Warranty Policy for XCard Smart NFC Business Cards, Review Stands, and Corporate Team Packs by CreativeX Technology.",
};

const XCARD_GUARANTEES = [
  {
    icon: Wifi,
    title: "1-Year NFC Chip Warranty",
    desc: "Every XCard NXP NTAG215 chip is covered against manufacturing defects or tap failure for 12 months.",
  },
  {
    icon: ShieldCheck,
    title: "Free Misprint Replacement",
    desc: "If your delivered card has a print, engraving, or QR defect, we reprint and ship a replacement free.",
  },
  {
    icon: Clock,
    title: "7-Day Standard Returns",
    desc: "Unopened, non-personalized XCard products and stands can be returned or exchanged within 7 days.",
  },
  {
    icon: RefreshCw,
    title: "Zero-Reprint Profile Edits",
    desc: "Changed your number or job title? Update your XCard profile online anytime — no return needed.",
  },
];

export default function XCardReturnPolicyPage() {
  return (
    <div className="bg-[#080808] text-white">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#0D0E0D] py-9 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EA580C]/30 bg-[#EA580C]/10 px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EA580C] uppercase sm:text-[11px]">
            <Wifi className="size-3.5 rotate-90" />
            <span>XCard Protection</span>
          </div>
          <h1 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
            XCard Return &amp; Replacement Policy
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8A29E] sm:text-base">
            Every XCard smart business card, tap-to-review stand, and corporate
            team pack is precision-engineered and quality-checked in Colombo
            before dispatch. Here is how returns, replacements, and NFC chip
            warranty claims work.
          </p>
          <p className="mt-4 text-xs text-[#78716C]">
            Effective Date: December 2026 &middot; CreativeX Technology (Pvt)
            Ltd
          </p>
        </div>
      </section>

      {/* Guarantees */}
      <section className="mx-auto max-w-4xl px-4 py-7 sm:px-6 sm:py-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {XCARD_GUARANTEES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#121312] p-4 sm:p-5"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#EA580C]/15 text-[#EA580C]">
                  <Icon className="size-4" />
                </div>
                <h2 className="mt-3 text-xs font-bold text-white sm:text-sm">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#A8A29E] sm:text-xs">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Policy Details */}
        <div className="mt-6 space-y-6 rounded-2xl border border-white/10 bg-[#121312] p-5 sm:mt-8 sm:rounded-3xl sm:p-10">
          <div>
            <h2 className="text-lg font-bold text-white">
              1. Standard (Non-Personalized) XCard Products
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
              Non-personalized XCard products—including standard PVC cards,
              blank bamboo cards, and standard Tap-to-Review stands—may be
              returned or exchanged within{" "}
              <strong className="text-white">7 calendar days</strong> of
              delivery, provided the item is unused, unlinked/unactivated, and
              in its original packaging with proof of purchase.
            </p>
          </div>

          <hr className="border-white/10" />

          <div>
            <h2 className="text-lg font-bold text-white">
              2. Custom-Printed &amp; Laser-Engraved XCards
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
              Because custom XCards (Matte Obsidian Metal, Custom PVC, Natural
              Bamboo, and Corporate Team Packs) are individually printed or
              laser-engraved with your name, logo, and QR code, they are{" "}
              <strong className="text-white">
                non-refundable once artwork is approved and production begins
              </strong>
              .
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#A8A29E]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  <strong className="text-white">
                    Free Replacement Guarantee:
                  </strong>{" "}
                  If your custom XCard arrives with a print error, laser
                  engraving flaw, damaged finish, non-working QR code, or faulty
                  NFC chip, report it within{" "}
                  <strong className="text-white">7 days of delivery</strong> and
                  we will reprint and deliver a replacement completely free of
                  charge.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#F59E0B]" />
                <span>
                  Please double-check spelling, logos, and artwork during proof
                  approval. Reprints due to customer-approved spelling errors
                  can be reordered at a discounted reprint rate.
                </span>
              </li>
            </ul>
          </div>

          <hr className="border-white/10" />

          <div>
            <h2 className="text-lg font-bold text-white">
              3. 12-Month NFC Chip Warranty
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
              Every XCard includes a{" "}
              <strong className="text-white">
                12-month warranty on the embedded NFC chip
              </strong>
              . If the NFC chip stops responding under normal use (excluding
              severe bending, crushing, extreme heat, or intentional physical
              damage), we will replace your card at no cost.
            </p>
          </div>

          <hr className="border-white/10" />

          <div>
            <h2 className="text-lg font-bold text-white">
              4. Order Cancellations &amp; Refunds
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#A8A29E]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  Custom orders may be cancelled for a full refund{" "}
                  <strong className="text-white">
                    before artwork approval / production start
                  </strong>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  Approved refunds are processed within{" "}
                  <strong className="text-white">5–7 business days</strong> to
                  your original payment method or Sri Lankan bank account.
                </span>
              </li>
            </ul>
          </div>

          <hr className="border-white/10" />

          <div>
            <h2 className="text-lg font-bold text-white">
              5. How to Request a Return or Replacement
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A8A29E]">
              Send your Order ID along with a photo or short video of the issue
              to our XCard support team. We respond within 1 business day and
              coordinate islandwide pickup or priority replacement dispatch.
            </p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#080808] p-4 sm:p-5">
              <div className="flex flex-col gap-2.5 text-xs font-medium text-[#D6D3D1] sm:flex-row sm:flex-wrap sm:gap-4">
                <span className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]" />
                  <span>166 / B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka</span>
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 py-0.5 break-all hover:text-[#EA580C]"
                >
                  <Mail className="size-3.5 shrink-0 text-[#EA580C]" />
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="inline-flex items-center gap-2 py-0.5 hover:text-[#EA580C]"
                >
                  <Phone className="size-3.5 shrink-0 text-[#EA580C]" />
                  {CONTACT_PHONE}
                </a>
              </div>
              <p className="mt-3 text-xs text-[#78716C]">
                Purchased general hardware or IoT equipment?{" "}
                <Link
                  href="/store/return-policy"
                  className="font-semibold text-[#EA580C] underline underline-offset-2 hover:text-[#F97316]"
                >
                  View the CreativeX Store Return Policy &rarr;
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
