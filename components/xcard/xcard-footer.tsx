import Link from "next/link";
import { Mail, MapPin, Phone, Wifi } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";

export function XCardFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] text-[#A8A29E]">
      <div className="mx-auto max-w-[1280px] px-5 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/xcard"
              className="inline-flex items-center"
              aria-label="XCard Home"
            >
              <img
                src="/store/xcard-logo.png"
                alt="XCard"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#A8A29E]">
              Sri Lanka&apos;s smart NFC &amp; QR business card platform by
              CreativeX Technology. One card for a lifetime of connections.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              XCard Products
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/xcard?card=cx-nfc-matte-metal#lineup"
                  className="hover:text-[#EA580C]"
                >
                  Matte Obsidian Metal Card
                </Link>
              </li>
              <li>
                <Link
                  href="/xcard?card=cx-nfc-custom-pvc#lineup"
                  className="hover:text-[#EA580C]"
                >
                  Custom PVC Smart Card
                </Link>
              </li>
              <li>
                <Link
                  href="/xcard?card=cx-nfc-bamboo-eco#lineup"
                  className="hover:text-[#EA580C]"
                >
                  Natural Bamboo Eco Card
                </Link>
              </li>
              <li>
                <Link
                  href="/xcard?card=cx-nfc-review-stand#lineup"
                  className="hover:text-[#EA580C]"
                >
                  Tap-to-Review Counter Stand
                </Link>
              </li>
              <li>
                <Link
                  href="/xcard/teams"
                  className="hover:text-[#EA580C]"
                >
                  XCard Teams Bundle
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Ecosystem
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/xcard/teams" className="hover:text-[#EA580C]">
                  XCard for Teams
                </Link>
              </li>
              <li>
                <Link
                  href="/xcard/custom-solutions"
                  className="hover:text-[#EA580C]"
                >
                  Custom NFC Projects
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-[#EA580C]">
                  CreativeX Store
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-[#EA580C]">
                  CreativeX Technology
                </Link>
              </li>
              <li>
                <Link href="/creativeos" className="hover:text-[#EA580C]">
                  CreativeOS Platform
                </Link>
              </li>
              <li>
                <Link href="/store/track-order" className="hover:text-[#EA580C]">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link
                  href="/store/checkout?mode=quote&product=cx-nfc-team-pack"
                  className="hover:text-[#EA580C]"
                >
                  Request Corporate Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Colombo Studio
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]" />
                <span>166 / B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-3.5 shrink-0 text-[#EA580C]" />
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="hover:text-white"
                >
                  {CONTACT_PHONE}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-3.5 shrink-0 text-[#EA580C]" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs sm:flex-row sm:text-left">
          <p>
            &copy; {Math.max(2027, new Date().getFullYear())} CreativeX Technology (Pvt) Ltd. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/xcard/return-policy" className="hover:text-white">
              Return Policy
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
