"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Globe,
  Mail,
  MapPin,
  Phone,
  UserPlus,
  Wifi,
} from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

export interface XCardPhoneMockupProps {
  fullName: string;
  jobTitle: string;
  company: string;
  phone: string;
  email: string;
  website?: string;
  address?: string;
}

type PhoneTab = "contact" | "company" | "cards";

export function XCardPhoneMockup({
  fullName,
  jobTitle,
  company,
  phone,
  email,
  website = "creativextechnology.com",
  address = "Rajagiriya, Colombo, Sri Lanka",
}: XCardPhoneMockupProps) {
  const [activeTab, setActiveTab] = useState<PhoneTab>("contact");

  const initials = (fullName.trim() || "CX")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="mx-auto w-full max-w-[300px] select-none sm:max-w-[330px]">
      {/* Matte Titanium iPhone Shell */}
      <div className="relative rounded-[38px] border-[5px] border-[#27272A] bg-[#0B0C0B] p-1.5 shadow-2xl sm:rounded-[46px] sm:border-[6px] sm:p-2">
        {/* Screen */}
        <div className="overflow-hidden rounded-[30px] bg-[#FAF9F7] text-[#141413] sm:rounded-[36px]">
          {/* Obsidian Top Cover */}
          <div className="h-[92px] bg-[#171716] px-5 pt-3 text-white">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#A1A1AA]">
              <span>9:41</span>
              <span className="h-4 w-20 rounded-full bg-black" />
              <span>5G</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[15px] font-extrabold tracking-tight">
                Creative<span className="text-[#EA580C]">X</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#EA580C]">
                XCard
                <Wifi className="size-3 rotate-90" />
              </span>
            </div>
          </div>

          {/* Overlapping Executive Avatar & Identity */}
          <div className="-mt-8 flex flex-col items-center px-5 text-center">
            <div className="relative flex size-16 items-center justify-center rounded-full border-[3px] border-[#FAF9F7] bg-[#141413] text-lg font-extrabold text-white ring-2 ring-[#EA580C]">
              {initials}
              <BadgeCheck className="absolute -right-0.5 -bottom-0.5 size-5 fill-[#EA580C] text-white" />
            </div>

            <p className="mt-2.5 w-full truncate text-base leading-tight font-bold tracking-tight text-[#141413]">
              {fullName.trim() || "Your Name"}
            </p>
            <p className="mt-0.5 w-full truncate text-xs font-medium text-[#57534E]">
              {jobTitle.trim() || "Role"} &middot;{" "}
              {company.trim() || "Company"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#78716C]">
              Colombo, Sri Lanka
            </p>
          </div>

          {/* Balanced 2-Pill Primary Actions */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 px-4">
            <button
              type="button"
              onClick={() => toast.success("vCard contact preview saved (.vcf)")}
              className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#EA580C] text-white transition-colors hover:bg-[#C2410C]"
            >
              <UserPlus className="size-3.5 shrink-0" />
              <span className="text-xs font-semibold leading-none">
                Save Contact
              </span>
            </button>
            <button
              type="button"
              onClick={() => toast.info("WhatsApp chat preview opened")}
              className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white text-[#141413] transition-colors hover:border-[#EA580C]"
            >
              <WhatsAppIcon className="size-3.5 shrink-0 text-[#25D366]" />
              <span className="text-xs font-semibold leading-none">
                WhatsApp
              </span>
            </button>
          </div>

          {/* Clean Segmented Tab Switcher */}
          <div className="mx-4 mt-4 grid grid-cols-3 gap-1 rounded-full bg-[#E7E5E4]/80 p-1">
            {(
              [
                { id: "contact", label: "Contact" },
                { id: "company", label: "Company" },
                { id: "cards", label: "Cards" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex h-7 items-center justify-center rounded-full transition-colors ${
                  activeTab === tab.id
                    ? "bg-white text-[#141413] shadow-2xs"
                    : "text-[#57534E] hover:text-[#141413]"
                }`}
              >
                <span className="text-[11px] font-semibold leading-none">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          {/* Airy iOS Grouped Content Card */}
          <div className="min-h-[234px] px-4 pt-3.5 pb-2">
            {activeTab === "contact" && (
              <div className="divide-y divide-[#F4F3F1] rounded-2xl border border-[#E7E5E4] bg-white">
                <div className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FFF2EB] text-[#EA580C]">
                    <Phone className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold tracking-wider text-[#78716C] uppercase">
                      Mobile
                    </p>
                    <p className="truncate text-xs font-semibold text-[#141413]">
                      {phone.trim() || "+94 76 234 5336"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FFF2EB] text-[#EA580C]">
                    <Mail className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold tracking-wider text-[#78716C] uppercase">
                      Email
                    </p>
                    <p className="truncate text-xs font-semibold text-[#141413]">
                      {email.trim() || "info@creativexlab.online"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FFF2EB] text-[#EA580C]">
                    <Globe className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold tracking-wider text-[#78716C] uppercase">
                      Website
                    </p>
                    <p className="truncate text-xs font-semibold text-[#141413]">
                      {website}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-3.5 py-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FFF2EB] text-[#EA580C]">
                    <MapPin className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold tracking-wider text-[#78716C] uppercase">
                      Location
                    </p>
                    <p className="truncate text-xs font-semibold text-[#141413]">
                      {address}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "company" && (
              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-4 text-left">
                <p className="text-xs font-bold text-[#141413]">
                  {company.trim() || "CreativeX Technology (Pvt) Ltd"}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#57534E]">
                  AI automation, CreativeOS ERP, IoT smart operations &amp;
                  enterprise hardware engineering in Rajagiriya, Colombo.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["AI Systems", "CreativeOS", "IoT", "XCard"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-[10px] font-semibold text-[#EA580C]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "cards" && (
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    src: "/store/xcard-classic-white.png",
                    label: "Classic White",
                  },
                  {
                    src: "/store/xcard-classic-black.png",
                    label: "Classic Black",
                  },
                  {
                    src: "/store/xcard-bamboo.png",
                    label: "Natural Bamboo",
                  },
                  {
                    src: "/store/xcard-metal.png",
                    label: "Obsidian Metal",
                  },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#111214] p-1.5 text-center"
                  >
                    <img
                      src={c.src}
                      alt={c.label}
                      className="mx-auto h-16 w-full object-contain"
                    />
                    <p className="mt-1 text-[9.5px] font-semibold text-white">
                      {c.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Minimal iOS Home Indicator */}
          <div className="flex justify-center pt-1.5 pb-2.5">
            <span className="h-1 w-24 rounded-full bg-[#D6D3D1]" />
          </div>
        </div>
      </div>
    </div>
  );
}
