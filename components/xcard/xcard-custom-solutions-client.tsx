"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Hotel,
  Loader2,
  Send,
  ShoppingBag,
  Stethoscope,
  Ticket,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import { CONTACT_PHONE } from "@/lib/seo";
import { XCARD_CUSTOM_SOLUTIONS_FAQS } from "@/lib/store/xcard-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ProductOption {
  id: string;
  title: string;
  description: string;
  image: string;
}

const CUSTOM_PRODUCT_OPTIONS: ProductOption[] = [
  {
    id: "Smart Wristbands",
    title: "Smart Wristbands",
    description:
      "Waterproof silicone and woven bands for events, pools, gyms, and resorts.",
    image: "/store/xcard-custom-wristbands.jpg",
  },
  {
    id: "Table & Counter Stands",
    title: "Table & Counter Stands",
    description:
      "Custom branded stands for digital menus, instant Wi-Fi, and Google Reviews.",
    image: "/store/xcard-black-stand-custom.png",
  },
  {
    id: "Access & Team Cards",
    title: "Access & Team Cards",
    description:
      "Door entry, student IDs, VIP passes, and smart business cards in one tap.",
    image: "/store/xcard-team-tpl-creativex.jpg",
  },
  {
    id: "Smart Stickers & Tags",
    title: "Smart Stickers & Tags",
    description:
      "3M adhesive tags for product packaging, counters, and authenticity checks.",
    image: "/store/xcard-review-sticker.png",
  },
];

const INDUSTRY_CARDS = [
  {
    title: "Education",
    icon: GraduationCap,
    summary:
      "Smart student IDs, quick attendance tap-in, and campus access.",
  },
  {
    title: "Hospitality",
    icon: Hotel,
    summary:
      "Contactless room keys, table menus, and one-tap guest reviews.",
  },
  {
    title: "Events & VIP",
    icon: Ticket,
    summary:
      "Branded VIP passes, wristbands, and fast entry check-in.",
  },
  {
    title: "Retail & Packaging",
    icon: ShoppingBag,
    summary:
      "Tap-to-verify product tags, loyalty rewards, and brand stories.",
  },
  {
    title: "Healthcare",
    icon: Stethoscope,
    summary:
      "Fast patient check-in, staff badges, and equipment logs.",
  },
  {
    title: "Corporate Offices",
    icon: Building2,
    summary:
      "One smart card for office doors, visitors, and networking.",
  },
];

const SIMPLE_STEPS = [
  {
    step: "1",
    title: "Share Your Idea",
    description:
      "Tell us what you want to happen on tap — no technical background needed.",
  },
  {
    step: "2",
    title: "Approve Your Sample",
    description:
      "We design and test a real physical sample with your branding before full production.",
  },
  {
    step: "3",
    title: "Delivered Ready to Tap",
    description:
      "Every card, band, or stand arrives pre-programmed and ready to use right out of the box.",
  },
];

const TOPIC_PILLS = [
  "Smart Wristbands",
  "Table & Counter Stands",
  "Access & Team Cards",
  "Smart Stickers & Tags",
  "Custom Industry Project",
];

export function XCardCustomSolutionsClient() {
  const [selectedTopic, setSelectedTopic] = useState<string>("Smart Wristbands");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [submitError, setSubmitError] = useState("");

  const cleanWaDigits = CONTACT_PHONE.replace(/[^\d]/g, "");

  const jumpToInquiry = (topic: string) => {
    setSelectedTopic(topic);
    const el = document.getElementById("contact-project");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setSubmitStatus("error");
      setSubmitError(
        "Please enter your name, email address, and what you would like to create."
      );
      return;
    }

    setSubmitting(true);
    setSubmitStatus("idle");
    setSubmitError("");

    const messageBody = [
      `Selected Solution: ${selectedTopic}`,
      `Company / Phone: ${companyPhone.trim() || "Not provided"}`,
      "",
      "Project Idea:",
      details.trim(),
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: `Custom NFC Project — ${selectedTopic}`,
          message: messageBody,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setSubmitStatus("error");
        setSubmitError(
          data.error ||
            "Could not send your message right now. Please chat with us on WhatsApp below."
        );
      } else {
        setSubmitStatus("success");
      }
    } catch {
      setSubmitStatus("error");
      setSubmitError(
        "Network error while sending. You can chat with our team directly on WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    `Hello CreativeX, I would like to discuss a Custom NFC Project (${selectedTopic}).`
  )}`;

  const whatsappBriefUrl = `https://wa.me/${cleanWaDigits}?text=${encodeURIComponent(
    `Hello CreativeX, here is our custom NFC idea:\n\nTopic: ${selectedTopic}\nName: ${
      name.trim() || "-"
    }\nEmail: ${email.trim() || "-"}\nCompany / Phone: ${
      companyPhone.trim() || "-"
    }\n\nIdea:\n${details.trim() || "Let's discuss"}`
  )}`;

  return (
    <div className="min-h-screen bg-[#080808] text-[#FAF9F7]">
      {/* 1. CLEAN HERO */}
      <section className="bg-[#080808] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              Custom NFC Projects
            </h1>
            <p className="mt-4 text-lg font-semibold text-[#F5F5F4] sm:text-xl">
              Tailored Solutions for Forward-Thinking Industries
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              At CreativeX, we create custom NFC cards, wristbands, passes, and
              smart stands built around your business. From education and
              hospitality to events and retail, we make every tap effortless and
              memorable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact-project"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EA580C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                <span>Start a Project</span>
                <ArrowRight className="size-4" />
              </a>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 text-sm font-semibold text-white transition-colors hover:border-[#EA580C]"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-6">
            <img
              src="/store/xcard-custom-nfc-hero.png"
              alt="Custom NFC hardware including USB reader, VIP lanyard pass, and wristband check-in terminal"
              className="w-full max-w-[580px] object-contain select-none"
              draggable={false}
            />
          </div>
        </div>
      </section>

      {/* 2. WHAT WE CAN BUILD — VISUAL PRODUCT SHOWCASE */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Custom Branded Hardware
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What We Can Build
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              Pick a starting format below and we will tailor the print, design,
              and tap experience to match your brand.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOM_PRODUCT_OPTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToInquiry(item.id)}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111214] p-4 text-left transition-all hover:-translate-y-1 hover:border-[#EA580C]/60"
              >
                <div className="h-44 w-full overflow-hidden rounded-2xl bg-[#080808]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C]">
                    <span>Request Quote</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MADE FOR EVERY INDUSTRY */}
      <section className="border-t border-white/10 bg-[#080808] py-16 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Practical Everyday Uses
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Made for Every Industry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8A29E] sm:text-base">
              Simple tap experiences designed around how your guests, students,
              or customers already use their phones.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_CARDS.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.title}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111214] p-6 transition-colors hover:border-white/25"
                >
                  <div>
                    <div className="flex size-11 items-center justify-center rounded-2xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#EA580C]">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
                      {ind.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {ind.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => jumpToInquiry("Custom Industry Project")}
                      className="inline-flex items-center gap-1.5 text-[#D7BA96] transition-colors hover:text-[#EA580C]"
                    >
                      <span className="text-xs font-semibold">Inquire</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS — SIMPLE 3-STEP FLOW */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
              Simple Process
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How It Works
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SIMPLE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/10 bg-[#111214] p-7"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#EA580C] text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EFFORTLESS QUICK INQUIRY CARD */}
      <section
        id="contact-project"
        className="border-t border-white/10 bg-[#080808] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-3xl border border-white/10 bg-[#111214] p-6 sm:p-10">
            <div className="text-center">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#EA580C] uppercase">
                Start Today
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Tell Us About Your Project
              </h2>
              <p className="mt-2 text-sm text-[#A8A29E]">
                Get a friendly recommendation and quote within 1 business day.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Simple Topic Pills */}
              <div>
                <p className="text-xs font-semibold text-[#D6D3D1]">
                  What are you looking to create?
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {TOPIC_PILLS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`rounded-full border px-4 py-1.5 transition-colors ${
                          active
                            ? "border-[#EA580C] bg-[#EA580C] text-white"
                            : "border-white/15 bg-[#0B0C0B] text-[#A8A29E] hover:text-white"
                        }`}
                      >
                        <span className="text-xs font-medium">{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="simple-name"
                    className="block text-xs font-semibold text-[#D6D3D1]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="simple-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kavishka Perera"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-[#0B0C0B] px-3.5 text-sm text-white placeholder:text-[#57534E] focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="simple-email"
                    className="block text-xs font-semibold text-[#D6D3D1]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="simple-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-[#0B0C0B] px-3.5 text-sm text-white placeholder:text-[#57534E] focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="simple-company-phone"
                  className="block text-xs font-semibold text-[#D6D3D1]"
                >
                  Company or Phone (Optional)
                </label>
                <input
                  id="simple-company-phone"
                  type="text"
                  value={companyPhone}
                  onChange={(e) => setCompanyPhone(e.target.value)}
                  placeholder="Business name and/or WhatsApp number"
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-[#0B0C0B] px-3.5 text-sm text-white placeholder:text-[#57534E] focus:border-[#EA580C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="simple-details"
                  className="block text-xs font-semibold text-[#D6D3D1]"
                >
                  What would you like to create? *
                </label>
                <textarea
                  id="simple-details"
                  required
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share roughly how many cards, bands, or stands you need and how you plan to use them..."
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0C0B] p-3.5 text-sm text-white placeholder:text-[#57534E] focus:border-[#EA580C] focus:outline-none"
                />
              </div>

              {submitStatus === "success" && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#16A34A]/40 bg-[#16A34A]/10 p-3.5 text-xs text-[#4ADE80]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                  <div>
                    <p className="font-bold">Thank you! Inquiry Received</p>
                    <p className="mt-0.5 text-[#D1FAE5]">
                      We will get back to you at {email} within 1 business day.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="rounded-xl border border-[#EA580C]/40 bg-[#EA580C]/10 p-3.5 text-xs text-[#FDBA74]">
                  {submitError}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#EA580C] px-8 text-white transition-colors hover:bg-[#C2410C] disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}
                  <span className="text-sm font-semibold">
                    {submitting ? "Sending..." : "Send Project Idea"}
                  </span>
                </button>

                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition-colors hover:border-[#25D366]"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  <span>Or Chat on WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 6. SIMPLE FAQS */}
      <section className="border-t border-white/10 bg-[#0D0E0D] py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {XCARD_CUSTOM_SOLUTIONS_FAQS.map((faq, idx) => (
              <AccordionItem
                key={faq.q}
                value={`custom-faq-${idx}`}
                className="rounded-2xl border border-white/10 bg-[#111214] px-5"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-semibold text-white hover:no-underline sm:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#A8A29E]">
                  <p>{faq.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
