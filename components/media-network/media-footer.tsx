import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Play } from "lucide-react";

import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";

export function MediaFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#101012] text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Brand Column */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <img
              src="/brand/creativex-logo-light.png"
              alt="CreativeX Technology"
              width={132}
              height={32}
              className="h-7 w-auto object-contain"
            />
            <span className="h-6 w-px bg-white/20" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <span className="flex size-6 items-center justify-center rounded-full border border-[#F2541B] text-[#F2541B]">
                <Play className="ml-0.5 size-3 fill-[#F2541B]" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-tight text-white">
                Media Network
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-white/60">
            Professional media production, performance advertising, and verified
            creator campaigns built for ambitious brands across Sri Lanka and
            global markets.
          </p>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3">
          <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
            Agency
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
            <li>
              <Link href="/media-network#industries" className="transition-colors hover:text-[#F2541B]">
                Industry Solutions
              </Link>
            </li>
            <li>
              <Link href="/media-network/industries/automotive" className="transition-colors hover:text-[#F2541B]">
                Automotive Media
              </Link>
            </li>
            <li>
              <Link href="/media-network/industries/fashion-clothing" className="transition-colors hover:text-[#F2541B]">
                Fashion &amp; Clothing
              </Link>
            </li>
            <li>
              <Link href="/media-network/industries/real-estate-land" className="transition-colors hover:text-[#F2541B]">
                Real Estate &amp; Land
              </Link>
            </li>
            <li>
              <Link href="/media-network/industries/construction" className="transition-colors hover:text-[#F2541B]">
                Construction Media
              </Link>
            </li>
            <li>
              <Link href="/media-network/industries/hotels-hospitality" className="transition-colors hover:text-[#F2541B]">
                Hotels &amp; Hospitality
              </Link>
            </li>
            <li>
              <Link href="/media-network/industries/interior-exterior" className="transition-colors hover:text-[#F2541B]">
                Interior &amp; Exterior
              </Link>
            </li>
            <li>
              <Link href="/media-network#services" className="transition-colors hover:text-[#F2541B]">
                Media Services
              </Link>
            </li>
            <li>
              <Link href="/media-network#packages" className="transition-colors hover:text-[#F2541B]">
                Media Packages
              </Link>
            </li>
            <li>
              <Link href="/media-network#creators" className="transition-colors hover:text-[#F2541B]">
                Creator Network
              </Link>
            </li>
            <li>
              <Link href="/media-network/dashboard" className="transition-colors hover:text-[#F2541B]">
                Client &amp; Funnel Dashboard
              </Link>
            </li>
          </ul>
        </div>

        {/* CreativeX Ecosystem */}
        <div className="md:col-span-2">
          <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
            Ecosystem
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
            <li>
              <Link href="/lab" className="transition-colors hover:text-[#F2541B]">
                CreativeX Lab
              </Link>
            </li>
            <li>
              <Link href="/lab/seo-services" className="transition-colors hover:text-[#F2541B]">
                SEO &amp; AEO
              </Link>
            </li>
            <li>
              <Link href="/" className="transition-colors hover:text-[#F2541B]">
                CreativeX Tech
              </Link>
            </li>
            <li>
              <Link href="/store" className="transition-colors hover:text-[#F2541B]">
                CreativeX Store
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
            Colombo Studio
          </h3>
          <ul className="mt-4 space-y-3 text-[13.5px] text-white/75">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#F2541B]" aria-hidden="true" />
              <span>166 / B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-[#F2541B]" aria-hidden="true" />
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="transition-colors hover:text-[#F2541B]"
              >
                076 2345 336
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-[#F2541B]" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-[#F2541B]"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-5 pr-20 text-[12px] text-white/50 sm:px-6 sm:pr-24 lg:px-8 lg:pr-24">
          <p>
            © {new Date().getFullYear()} CreativeX Media Network · A division of
            CreativeX Technology (Pvt) Ltd.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
