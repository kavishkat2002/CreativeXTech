"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface EcommerceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ECOMMERCE_FAQS: EcommerceFaqItem[] = [
  {
    id: "q1",
    question: "Q1: Can I manage products, inventory, and orders myself?",
    answer:
      "Yes. Every store includes a clean, intuitive store admin dashboard where your team can add or edit products, update stock levels, run discount codes, print invoices/packing slips, and update order statuses from desktop or phone — plus a guided handover session from CreativeX Lab.",
  },
  {
    id: "q2",
    question: "Q2: How do shipping and delivery fee calculations work?",
    answer:
      "We configure flexible shipping rules tailored to Sri Lankan and international logistics — including flat-rate islandwide delivery, Colombo vs. outstation district-wise rates, weight-based courier slabs, free-shipping cart thresholds, and local in-store pickup.",
  },
  {
    id: "q3",
    question: "Q3: Which payment gateways and checkout methods do you support?",
    answer:
      "We integrate Sri Lankan card and wallet gateways (PayHere, WebXPay, OnePay), Buy-Now-Pay-Later options (Koko, Mintpay), direct bank transfer with slip upload, Cash on Delivery (with COD verification controls), and international Stripe/PayPal gateways where applicable.",
  },
  {
    id: "q4",
    question: "Q4: Does CreativeX Lab charge any monthly commission on our sales?",
    answer:
      "Zero commission. You keep 100% of your store revenue (aside from standard processing fees charged directly by your chosen bank or payment gateway). You retain full ownership of your domain, product catalog, and customer database.",
  },
  {
    id: "q5",
    question: "Q5: Can we upgrade our store later with SMS alerts, courier APIs, or ERP sync?",
    answer:
      "Absolutely. Every CreativeX Lab e-commerce build uses modular architecture so you can start on Store Launch or Commerce Growth and add automated SMS notifications, domestic courier waybill APIs, POS/ERP inventory sync, or multi-currency checkout as order volume grows.",
  },
];

export function EcommerceFaqClient() {
  const [openId, setOpenId] = useState<string | null>("q1");

  return (
    <div className="mt-7 space-y-3">
      {ECOMMERCE_FAQS.map((item) => {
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
