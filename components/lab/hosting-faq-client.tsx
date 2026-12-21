"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface HostingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOSTING_FAQS: HostingFaqItem[] = [
  {
    id: "hq1",
    question: "Q1: Is 1st-year hosting really free when CreativeX Lab builds our website?",
    answer:
      "Yes. Every standard website built by CreativeX Lab includes our Cloud Launch Hosting plan (LKR 9,500/yr value) free for the first 12 months — complete with free SSL, business email, and weekly cloud backups. From year two onward, it renews transparently at the published annual rate.",
  },
  {
    id: "hq2",
    question: "Q2: Why do you host in Singapore and USA data centers for Sri Lankan websites?",
    answer:
      "Singapore Tier-3+ cloud nodes deliver ~35–45 ms sub-regional network latency to Sri Lankan ISPs (Dialog, SLT Fibre, Mobitel, Hutch) with superior international submarine cable redundancy, while USA nodes serve North American and European audiences with 99.9% uptime.",
  },
  {
    id: "hq3",
    question: "Q3: Which plan is recommended for WooCommerce online stores or LMS portals?",
    answer:
      "For corporate sites, blogs, and landing pages, Cloud Launch (LKR 9,500/yr) or Cloud Growth (LKR 14,500/yr with NVMe storage & daily backups) is ideal. For active WooCommerce stores, multi-instructor LMS academies, or high-concurrency traffic, we recommend Cloud Scale (LKR 26,500/yr) with 4 GB RAM and 2 vCPU cores.",
  },
  {
    id: "hq4",
    question: "Q4: Can CreativeX Lab migrate our existing WordPress website without downtime?",
    answer:
      "Yes. Our engineering team handles full zero-downtime migration — files, database, SSL certificates, DNS cutover, and business email routing — and verifies site performance before switching live traffic.",
  },
  {
    id: "hq5",
    question: "Q5: Can we upgrade from Cloud Launch to Cloud Growth or Cloud Scale anytime?",
    answer:
      "Anytime. Upgrades happen seamlessly in place without rebuilding your site or changing DNS — you simply pay the pro-rated difference for the remaining billing period.",
  },
];

export function HostingFaqClient() {
  const [openId, setOpenId] = useState<string | null>("hq1");

  return (
    <div className="mt-7 space-y-3">
      {HOSTING_FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border bg-white transition-colors ${
              isOpen
                ? "border-[#141413]/30"
                : "border-[#E7E5E4] hover:border-[#D6D3D1]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
            >
              <span className="text-[14.5px] font-bold tracking-[-0.01em] text-[#141413] sm:text-[15.5px]">
                {item.question}
              </span>
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#EA580C] bg-[#EA580C] text-white"
                    : "border-[#E7E5E4] bg-[#FAF9F7] text-[#141413]"
                }`}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="size-3.5" strokeWidth={2.4} />
                ) : (
                  <Plus className="size-3.5" strokeWidth={2.4} />
                )}
              </span>
            </button>

            <div
              hidden={!isOpen}
              className="border-t border-[#F4F3F1] px-5 pt-3.5 pb-5 text-[13.5px] leading-relaxed text-[#57534E] sm:px-6"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
