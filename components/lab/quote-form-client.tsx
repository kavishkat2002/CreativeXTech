"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Paperclip } from "lucide-react";

import { CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

const SERVICE_OPTIONS = [
  "Web Design & Development",
  "E-Commerce Website",
  "Web Hosting Sri Lanka",
  "SEO & AEO Services",
  "Website Maintenance & Security",
  "Business Systems (CRM / POS / HR / ERP)",
  "Digital Marketing & Media (CreativeX Media Network)",
  "Custom Software / AI Automation",
];

const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under LKR 35,000",
  "LKR 35,000 – LKR 75,000",
  "LKR 75,000 – LKR 185,000",
  "LKR 185,000 – LKR 350,000+",
];

export function QuoteFormClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("Not sure yet");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [details, setDetails] = useState("");
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const waDigits = CONTACT_PHONE.replace(/\D/g, "");

  const buildWaMessage = () => {
    const lines = [
      "Hello CreativeX Lab — Free Quotation Request",
      `Name: ${name}`,
      `WhatsApp/Mobile: ${phone}`,
      `Service: ${service}`,
      `Estimated Budget: ${budget}`,
      email ? `Email: ${email}` : "",
      business ? `Business: ${business}` : "",
      details ? `Project Details: ${details}` : "",
      fileNames.length ? `Attached Files to Share: ${fileNames.join(", ")}` : "",
    ].filter(Boolean);
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !service || !agreed) return;
    setSubmitted(true);
    window.open(buildWaMessage(), "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF4EE] p-7 text-center sm:p-9">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#EA580C] text-white">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-extrabold text-[#141413]">
          Quotation Request Ready!
        </h3>
        <p className="mt-2 text-sm text-[#57534E]">
          Thank you, <strong>{name}</strong>. Your quotation summary for{" "}
          <strong>{service}</strong> has been prepared for our Colombo studio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={buildWaMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#EA580C] px-5 text-xs font-bold !text-white hover:bg-[#C2410C]"
          >
            <WhatsAppIcon className="size-4" />
            <span>Open in WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex h-11 items-center rounded-xl border border-[#D6D3D1] bg-white px-5 text-xs font-semibold text-[#141413] hover:border-[#EA580C] cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_14px_34px_-18px_rgba(20,20,19,0.12)] sm:p-8"
    >
      <h2 className="text-xl font-extrabold tracking-[-0.02em] text-[#141413] sm:text-2xl">
        Tell Us About Your Project
      </h2>
      <p className="mt-1 text-xs text-[#57534E]">
        Only 3 fields are required — takes less than 60 seconds.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-[#141413]">
            Your Name <span className="text-[#EA580C]">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kasun Perera"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] placeholder:text-[#A8A29E] focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#141413]">
            WhatsApp / Mobile Number <span className="text-[#EA580C]">*</span>
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07X XXX XXXX"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] placeholder:text-[#A8A29E] focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#141413]">
            What do you need? <span className="text-[#EA580C]">*</span>
          </label>
          <select
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
          >
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#141413]">
            Estimated Budget <span className="font-normal text-[#78716C]">(optional)</span>
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3 text-sm text-[#141413] focus:border-[#EA580C] focus:bg-white focus:outline-none"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#141413]">
            Email <span className="font-normal text-[#78716C]">(optional)</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.lk"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] placeholder:text-[#A8A29E] focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#141413]">
            Business Name / Type <span className="font-normal text-[#78716C]">(optional)</span>
          </label>
          <input
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="e.g. Kandy hotel, clothing shop"
            className="mt-1.5 h-11 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] px-3.5 text-sm text-[#141413] placeholder:text-[#A8A29E] focus:border-[#EA580C] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-bold text-[#141413]">
          Tell us about your project <span className="font-normal text-[#78716C]">(optional)</span>
        </label>
        <textarea
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Pages you need, features, reference websites, deadline..."
          className="mt-1.5 w-full rounded-xl border border-[#D6D3D1] bg-[#FAF9F7] p-3.5 text-sm text-[#141413] placeholder:text-[#A8A29E] focus:border-[#EA580C] focus:bg-white focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label className="block text-xs font-bold text-[#141413]">
          Attach Files <span className="font-normal text-[#78716C]">(optional)</span>
        </label>
        <label className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#D6D3D1] bg-[#FAF9F7] px-4 py-3 text-xs text-[#57534E] hover:border-[#EA580C]">
          <Paperclip className="size-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
          <span className="truncate">
            {fileNames.length ? fileNames.join(", ") : "Choose files (brief, logo, or reference PDF)"}
          </span>
          <input
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []).map((f) => f.name);
              setFileNames(files);
            }}
          />
        </label>
      </div>

      <label className="mt-5 flex items-start gap-2.5 text-xs text-[#57534E] cursor-pointer">
        <input
          type="checkbox"
          required
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 size-4 accent-[#EA580C]"
        />
        <span>
          I agree to the{" "}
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

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 text-sm font-bold text-white transition-colors hover:bg-[#C2410C] cursor-pointer"
      >
        <span>Request Free Quotation</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
