import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Return & Refund Policy | CreativeX Store",
  description:
    "Official Return, Exchange, and Refund Policy for CreativeX Store hardware, robotics, IoT devices, software licenses, and XCard NFC products in Sri Lanka.",
};

const HIGHLIGHTS = [
  {
    icon: Clock,
    title: "7-Day Return Window",
    desc: "Eligible standard hardware and accessories can be returned or exchanged within 7 calendar days of delivery.",
  },
  {
    icon: ShieldCheck,
    title: "48-Hour DOA Protection",
    desc: "Report dead-on-arrival or transit-damaged items within 48 hours for priority replacement at no extra cost.",
  },
  {
    icon: CreditCard,
    title: "5–7 Day Refunds",
    desc: "Approved refunds are processed within 5–7 business days via bank transfer, original payment method, or store credit.",
  },
  {
    icon: PackageCheck,
    title: "Local Colombo Support",
    desc: "Direct inspection, warranty servicing, and drop-off at our Rajagiriya, Colombo engineering studio.",
  },
];

export default function StoreReturnPolicyPage() {
  return (
    <div className="bg-[#FAF9F7] text-[#141413]">
      {/* Header */}
      <section className="border-b border-[#E7E5E4] bg-white py-9 sm:py-12 lg:py-16">
        <div className="cx-store-container max-w-4xl px-4 sm:px-6">
          <p className="text-[10px] font-bold tracking-[0.18em] text-[#EA580C] uppercase sm:text-[11px]">
            CreativeX Store &middot; Customer Protection
          </p>
          <h1 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight text-[#141413] sm:text-4xl">
            Return &amp; Refund Policy
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            At CreativeX Technology (Pvt) Ltd, we stand behind the quality of
            every hardware unit, IoT module, robotics kit, and digital product
            sold through CreativeX Store. This policy explains your return,
            exchange, warranty, and refund rights clearly and transparently.
          </p>
          <p className="mt-4 text-xs font-medium text-[#78716C]">
            Effective Date: December 2026 &middot; Applies to all orders placed
            via CreativeX Store (Sri Lanka &amp; International)
          </p>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="cx-store-container max-w-4xl px-4 py-7 sm:px-6 sm:py-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-xs sm:p-5"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#EA580C]">
                  <Icon className="size-4" />
                </div>
                <h2 className="mt-3 text-xs font-bold text-[#141413] sm:text-sm">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#57534E] sm:text-xs">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Policy Body */}
        <div className="mt-6 space-y-6 rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:mt-8 sm:rounded-3xl sm:p-10">
          <div>
            <h2 className="text-lg font-bold text-[#141413]">
              1. Eligibility for Returns &amp; Exchanges
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              You may request a return or exchange within{" "}
              <strong className="text-[#141413]">7 calendar days</strong> of
              receiving your order if the item meets all of the following
              conditions:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#57534E]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#15803D]" />
                <span>
                  The product is unused, in its original condition, and free
                  from physical scratches, liquid exposure, or unauthorized
                  modifications.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#15803D]" />
                <span>
                  All original packaging, manuals, cables, power adapters,
                  warranty seals, and serial number labels are intact.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#15803D]" />
                <span>
                  Valid proof of purchase (order number, invoice, or payment
                  receipt) is provided.
                </span>
              </li>
            </ul>
          </div>

          <hr className="border-[#E7E5E4]" />

          <div>
            <h2 className="text-lg font-bold text-[#141413]">
              2. Damaged, Defective, or Incorrect Items (48-Hour DOA Policy)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              If your order arrives damaged in transit, dead on arrival (DOA),
              or different from what you ordered, please notify us within{" "}
              <strong className="text-[#141413]">48 hours of delivery</strong>{" "}
              with clear photos or a short unboxing video. Once verified by our
              technical team, we will arrange a{" "}
              <strong className="text-[#141413]">
                free replacement or full refund
              </strong>
              , including return courier costs.
            </p>
          </div>

          <hr className="border-[#E7E5E4]" />

          <div>
            <h2 className="text-lg font-bold text-[#141413]">
              3. Non-Returnable &amp; Custom Items
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              To maintain quality and licensing integrity, the following items
              are not eligible for change-of-mind returns:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#57534E]">
              <li className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  <strong className="text-[#141413]">
                    Custom-Branded &amp; Personalized Products:
                  </strong>{" "}
                  Custom-printed or laser-engraved XCard NFC cards, branded
                  stands, and bespoke hardware builds once artwork approval and
                  production have commenced (defective or misprinted units are
                  always replaced free of charge).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  <strong className="text-[#141413]">
                    Digital Products &amp; Software Licenses:
                  </strong>{" "}
                  Activated CreativeOS licenses, digital downloads, API credits,
                  and custom engineering deployments.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  Items with broken warranty seals, physical/impact damage,
                  improper voltage usage, or missing core components.
                </span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-[#57534E]">
              Looking specifically for XCard NFC business card return terms?{" "}
              <Link
                href="/xcard/return-policy"
                className="font-semibold text-[#EA580C] underline underline-offset-2 hover:text-[#C2410C]"
              >
                View the XCard Return &amp; Replacement Policy &rarr;
              </Link>
            </p>
          </div>

          <hr className="border-[#E7E5E4]" />

          <div>
            <h2 className="text-lg font-bold text-[#141413]">
              4. How to Initiate a Return
            </h2>
            <ol className="mt-3 space-y-2.5 text-sm text-[#57534E]">
              <li>
                <strong className="text-[#141413]">Step 1 — Contact Us:</strong>{" "}
                Email{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-[#EA580C] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                or WhatsApp{" "}
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="font-medium text-[#EA580C] hover:underline"
                >
                  {CONTACT_PHONE}
                </a>{" "}
                with your Order ID, item name, and reason for return (plus
                photos if damaged/defective).
              </li>
              <li>
                <strong className="text-[#141413]">
                  Step 2 — Authorization:
                </strong>{" "}
                Our team will review your request within 1 business day and
                issue a Return Merchandise Authorization (RMA) with drop-off or
                courier instructions.
              </li>
              <li>
                <strong className="text-[#141413]">
                  Step 3 — Inspection &amp; Resolution:
                </strong>{" "}
                Upon receiving the item at our Rajagiriya studio, our engineers
                inspect it within 2 business days and process your replacement,
                store credit, or refund.
              </li>
            </ol>
          </div>

          <hr className="border-[#E7E5E4]" />

          <div>
            <h2 className="text-lg font-bold text-[#141413]">
              5. Refund Methods &amp; Shipping Costs
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#57534E]">
              <li className="flex items-start gap-2.5">
                <RefreshCw className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  Approved refunds are issued within{" "}
                  <strong className="text-[#141413]">5–7 business days</strong>{" "}
                  to your original payment method or Sri Lankan bank account
                  (LKR/USD). Instant CreativeX Store credit is also available.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <RefreshCw className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                <span>
                  For defective, damaged, or wrong items, CreativeX Technology
                  covers all return and re-delivery courier fees. For
                  change-of-mind returns on eligible standard items, return
                  shipping is borne by the customer.
                </span>
              </li>
            </ul>
          </div>

          <hr className="border-[#E7E5E4]" />

          {/* Contact Box */}
          <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F7] p-5">
            <h3 className="text-sm font-bold text-[#141413]">
              Need help with a return or warranty claim?
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              Our Colombo support team is available Monday to Saturday, 9:00 AM
              – 6:00 PM (IST).
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-xs font-medium text-[#141413] sm:flex-row sm:flex-wrap sm:gap-4">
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
          </div>
        </div>
      </section>
    </div>
  );
}
