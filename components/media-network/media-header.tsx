"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CircleUserRound,
  Menu,
  Play,
  Search,
} from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Industries", href: "/media-network#industries" },
  { label: "Services", href: "/media-network#services" },
  { label: "Packages", href: "/media-network#packages" },
  { label: "Creators", href: "/media-network#creators" },
  { label: "Client Hub", href: "/media-network/dashboard" },
];

export function MediaHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waDigits = CONTACT_PHONE.replace(/\D/g, "");

  const dispatchSearch = () => {
    window.dispatchEvent(new CustomEvent("cx-media-open-search"));
  };

  const dispatchQuote = (preset?: string) => {
    window.dispatchEvent(
      new CustomEvent("cx-media-open-quote", { detail: { preset } })
    );
  };

  return (
    <header className="cx-media-main-header sticky top-0 z-40 border-b border-[#E8E5DF] bg-white/95 backdrop-blur-md transition-opacity duration-300">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6 lg:px-8">
        {/* Dual Brand Lockup: CreativeX Technology | ▶ Media Network */}
        <Link
          href="/media-network"
          aria-label="CreativeX Media Network Home"
          className="inline-flex shrink-0 items-center gap-3 sm:gap-3.5"
        >
          <img
            src="/brand/creativex-logo-dark.png"
            alt="CreativeX Technology"
            width={136}
            height={34}
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span
            aria-hidden="true"
            className="h-6 w-px bg-[#D5D0C7] sm:h-7"
          />
          <span className="inline-flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#F2541B] text-[#F2541B] sm:size-[30px]">
              <Play
                className="ml-0.5 size-3.5 fill-[#F2541B]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            <span className="text-[14.5px] font-extrabold tracking-[-0.02em] text-[#121211] sm:text-[17px]">
              Media Network
            </span>
          </span>
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="CreativeX Media Network navigation"
          className="hidden items-center gap-6 text-[13.5px] font-semibold text-[#524F49] lg:flex"
        >
          {NAV_ITEMS.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:!text-[#F2541B]"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#F2541B]"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={dispatchSearch}
            aria-label="Search industries, services, and packages"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-[#121211] transition-colors hover:bg-[#F2EFE9] hover:text-[#F2541B]"
          >
            <Search className="size-[19px]" strokeWidth={1.9} aria-hidden="true" />
          </button>

          <Link
            href="/media-network/dashboard"
            aria-label="Open Client & Sales Lead Funnel Dashboard"
            title="Client & Sales Funnel Dashboard"
            className="inline-flex size-9 items-center justify-center rounded-full !text-[#121211] transition-colors hover:bg-[#F2EFE9] hover:!text-[#F2541B]"
          >
            <CircleUserRound
              className="size-[20px]"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => dispatchQuote("General Media Inquiry")}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#F2541B] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_20px_-8px_rgba(242,84,27,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#D84310] sm:inline-flex"
          >
            <span>Get a Free Quote</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>

          {/* Menu Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open Media Network menu"
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-[#121211] transition-colors hover:bg-[#F2EFE9] lg:hidden"
              >
                <Menu className="size-[21px]" strokeWidth={2} aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="cx-media-shell w-[310px] border-l border-[#E8E5DF] bg-white p-0 text-[#121211]"
            >
              <SheetHeader className="border-b border-[#E8E5DF] p-5 text-left">
                <SheetTitle className="flex items-center gap-2.5 text-[#121211]">
                  <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#F2541B] text-[#F2541B]">
                    <Play className="ml-0.5 size-3.5 fill-[#F2541B]" />
                  </span>
                  <span className="text-base font-extrabold tracking-[-0.02em]">
                    Media Network
                  </span>
                </SheetTitle>
                <SheetDescription className="text-xs text-[#7B766E]">
                  Digital Media, Advertising &amp; Creator Agency by CreativeX
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-1.5 p-5">
                {NAV_ITEMS.map((item) => (
                  <SheetClose asChild key={item.href}>
                    {item.href.startsWith("/") ? (
                      <Link
                        href={item.href}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold !text-[#121211] transition-colors hover:bg-[#FFF3ED] hover:!text-[#F2541B]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="size-4 text-[#F2541B]" />
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold text-[#121211] transition-colors hover:bg-[#FFF3ED] hover:text-[#F2541B]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="size-4 text-[#A8A29E]" />
                      </a>
                    )}
                  </SheetClose>
                ))}

                <SheetClose asChild>
                  <button
                    type="button"
                    onClick={() => dispatchQuote("General Media Inquiry")}
                    className="mt-3 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-5 text-sm font-bold text-white transition-colors hover:bg-[#D84310]"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowUpRight className="size-4" />
                  </button>
                </SheetClose>

                <a
                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                    "Hi CreativeX Media Network, I'd like to discuss a campaign or production shoot."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#E8E5DF] bg-[#F8F7F4] px-5 text-xs font-bold !text-[#121211] transition-colors hover:border-[#F2541B]"
                >
                  <WhatsAppIcon className="size-4 text-[#16A34A]" />
                  <span>WhatsApp Studio Team</span>
                </a>

                <div className="mt-5 border-t border-[#E8E5DF] pt-4">
                  <p className="px-3 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#7B766E] uppercase">
                    CreativeX Ecosystem
                  </p>
                  <div className="mt-2 flex flex-col gap-1">
                    <SheetClose asChild>
                      <Link
                        href="/lab"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-[#524F49] hover:bg-[#F2EFE9] hover:text-[#F2541B]"
                      >
                        CreativeX Lab (Web &amp; SEO)
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-[#524F49] hover:bg-[#F2EFE9] hover:text-[#F2541B]"
                      >
                        CreativeX Technology
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/store"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-[#524F49] hover:bg-[#F2EFE9] hover:text-[#F2541B]"
                      >
                        CreativeX Store
                      </Link>
                    </SheetClose>
                  </div>
                  <p className="mt-4 px-3 text-[11px] text-[#7B766E]">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
