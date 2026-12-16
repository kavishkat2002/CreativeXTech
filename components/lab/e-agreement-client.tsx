"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FileCheck2, Printer } from "lucide-react";

import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

const AGREEMENT_SERVICES = [
  "Website Design & Development",
  "E-Commerce Website Package",
  "Web Hosting Sri Lanka",
  "SEO & AEO Services",
  "Website Maintenance & Security",
  "Business Systems (CRM / POS / HR / ERP)",
  "Custom Software / AI Automation",
];

export function EAgreementClient() {
  const [clientName, setClientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [nicOrBr, setNicOrBr] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(AGREEMENT_SERVICES[0]);
  const [quotationRef, setQuotationRef] = useState("");
  const [projectTotal, setProjectTotal] = useState("");
  const [signature, setSignature] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPayment, setAcceptPayment] = useState(false);
  const [signedAt, setSignedAt] = useState<string | null>(null);

  const waDigits = CONTACT_PHONE.replace(/\D/g, "");

  const handleSign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !phone.trim() || !signature.trim() || !acceptTerms || !acceptPayment) return;
    setSignedAt(
      new Date().toLocaleString("en-GB", {
        timeZone: "Asia/Colombo",
        dateStyle: "medium",
        timeStyle: "short",
      })
    );
  };

  const waConfirmHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    [
      "CreativeX Lab — Signed Client eAgreement",
      `Client: ${clientName}${companyName ? ` (${companyName})` : ""}`,
      `ID / BR: ${nicOrBr || "N/A"}`,
      `Phone: ${phone}`,
      `Email: ${email || "N/A"}`,
      `Service: ${service}`,
      `Quotation Ref: ${quotationRef || "Pending"}`,
      `Agreed Amount: ${projectTotal || "Per Quotation"}`,
      `Digital Signature: ${signature}`,
      `Signed At (Colombo): ${signedAt || ""}`,
    ].join("\n")
  )}`;

  if (signedAt) {
    return (
      <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E5E4] pb-5">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-[#EA580C] text-white">
              <CheckCircle2 className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                Digitally Executed eAgreement
              </p>
              <h2 className="text-xl font-extrabold text-[#141413]">
                CreativeX Lab Service Agreement Confirmed
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-1 font-mono text-[11px] text-[#57534E]">
            {signedAt} (LK)
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div className="rounded-xl bg-[#FAF9F7] p-3.5">
            <dt className="text-[11px] font-semibold text-[#78716C] uppercase">Authorized Signatory</dt>
            <dd className="mt-0.5 font-bold text-[#141413]">{clientName}</dd>
          </div>
          <div className="rounded-xl bg-[#FAF9F7] p-3.5">
            <dt className="text-[11px] font-semibold text-[#78716C] uppercase">Company / Organization</dt>
            <dd className="mt-0.5 font-bold text-[#141413]">{companyName || "Individual Client"}</dd>
          </div>
          <div className="rounded-xl bg-[#FAF9F7] p-3.5">
            <dt className="text-[11px] font-semibold text-[#78716C] uppercase">Selected Service</dt>
            <dd className="mt-0.5 font-bold text-[#141413]">{service}</dd>
          </div>
          <div className="rounded-xl bg-[#FAF9F7] p-3.5">
            <dt className="text-[11px] font-semibold text-[#78716C] uppercase">Quotation Ref / Value</dt>
            <dd className="mt-0.5 font-bold text-[#141413]">
              {quotationRef || "Standard Scope"} · {projectTotal || "Per Approved Quotation"}
            </dd>
          </div>
          <div className="rounded-xl border border-[#FED7AA] bg-[#FFF4EE] p-3.5 sm:col-span-2">
            <dt className="text-[11px] font-semibold text-[#EA580C] uppercase">Digital Signature</dt>
            <dd className="mt-1 font-serif text-xl italic text-[#141413]">{signature}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
          <a
            href={waConfirmHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#EA580C] px-5 text-xs font-bold !text-white hover:bg-[#C2410C]"
          >
            <WhatsAppIcon className="size-4" />
            <span>Send Signed Copy to CreativeX Lab</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D6D3D1] bg-white px-5 text-xs font-semibold text-[#141413] hover:border-[#EA580C] cursor-pointer"
          >
            <Printer className="size-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSign}
      className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-center gap-2.5 border-b border-[#E7E5E4] pb-4">
        <FileCheck2 className="size-5 text-[#EA580C]" aria-hidden="true" />
        <h2 className="text-lg font-extrabold text-[#141413] sm:text-xl">
          Client Project eAgreement Form
        </h2>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-[#141413]">Full Name *</label>
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Authorized signatory full name"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">Business / Company Name</label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Optional for individuals"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">WhatsApp / Contact Number *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07X XXX XXXX"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.lk"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">NIC / Business Reg. No (optional)</label>
          <input
            type="text"
            value={nicOrBr}
            onChange={(e) => setNicOrBr(e.target.value)}
            placeholder="For formal invoicing"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">Service / Package *</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          >
            {AGREEMENT_SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">Quotation / Proposal Reference</label>
          <input
            type="text"
            value={quotationRef}
            onChange={(e) => setQuotationRef(e.target.value)}
            placeholder="e.g. CXL-2026-042"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#141413]">Agreed Total (LKR)</label>
          <input
            type="text"
            value={projectTotal}
            onChange={(e) => setProjectTotal(e.target.value)}
            placeholder="e.g. LKR 58,500"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] p-4 text-xs leading-relaxed text-[#57534E]">
        <p className="font-bold text-[#141413]">Key Agreement Summary</p>
        <ul className="mt-2 list-disc space-y-1 pl-4">
          <li>50% advance payment confirms project commencement unless stated otherwise in your quotation.</li>
          <li>Final balance is payable within three (3) days of the final invoice prior to final handover.</li>
          <li>Governed by the laws of Sri Lanka and CreativeX Lab&apos;s published Terms &amp; Conditions and Privacy Policy.</li>
        </ul>
      </div>

      <div className="mt-5">
        <label className="block text-xs font-bold text-[#141413]">
          Digital Signature (Type Full Legal Name) *
        </label>
        <input
          type="text"
          required
          value={signature}
          onChange={(e) => setSignature(e.target.value)}
          placeholder="Type your full name as your electronic signature"
          className="mt-1.5 h-12 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-4 font-serif text-lg italic text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="mt-4 space-y-2.5 text-xs text-[#57534E]">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={acceptPayment}
            onChange={(e) => setAcceptPayment(e.target.checked)}
            className="mt-0.5 size-4 accent-[#EA580C]"
          />
          <span>I confirm that I am authorized to enter this agreement and accept the project scope &amp; 50% advance payment terms.</span>
        </label>
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-0.5 size-4 accent-[#EA580C]"
          />
          <span>
            I have read and agree to the CreativeX Lab{" "}
            <Link href="/lab/terms" className="font-semibold text-[#EA580C] underline">
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link href="/lab/privacy-policy" className="font-semibold text-[#EA580C] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#EA580C] px-6 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
      >
        Sign &amp; Execute eAgreement
      </button>
    </form>
  );
}
