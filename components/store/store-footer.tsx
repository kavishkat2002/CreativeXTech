"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getAllCategories } from "@/lib/store/catalog";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/seo";

export function StoreFooter() {
  const [catTick, setCatTick] = useState(0);

  useEffect(() => {
    setCatTick(1);
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cx_admin_store_categories_v1") {
        setCatTick((t) => t + 1);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  void catTick;
  const visibleCategories = getAllCategories();

  return (
    <footer className="mt-16 border-t border-[#E7E5E4] bg-white text-[#141413]">
      <div className="cx-store-container py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Address */}
          <div>
            <Link href="/store" className="inline-flex items-center">
              <img
                src="/store/creative-store-logo.jpg"
                alt="Creative Store"
                className="h-12 w-[136px] object-cover object-center mix-blend-multiply"
              />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
              Your trusted Sri Lankan destination for smart security cameras,
              XCard NFC business solutions, IoT devices, robotics, and modern
              business technology — backed by official local warranty and
              islandwide delivery.
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#57534E]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#EA580C]" />
                <span>166 / B Perera Mawatha, Rajagiriya, Colombo, Sri Lanka</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-3.5 shrink-0 text-[#EA580C]" />
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="hover:text-[#EA580C]"
                >
                  {CONTACT_PHONE}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-3.5 shrink-0 text-[#EA580C]" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#EA580C]"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#141413] uppercase">
              Shop Categories
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#57534E]">
              {visibleCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={
                      cat.slug === "nfc-business-cards"
                        ? "/xcard"
                        : `/store/products?category=${cat.slug}`
                    }
                    className="transition-colors hover:text-[#EA580C]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#141413] uppercase">
              Customer Care &amp; B2B
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#57534E]">
              <li>
                <Link
                  href="/store/products"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Full Hardware Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/store/checkout?mode=quote"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Request Corporate Quote
                </Link>
              </li>
              <li>
                <Link
                  href="/store/cart"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Shopping Cart &amp; Checkout
                </Link>
              </li>
              <li>
                <Link
                  href="/store/wishlist"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/store/track-order"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link
                  href="/store/return-policy"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?subject=CreativeX+Store+Support"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Warranty &amp; Technical Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#141413] uppercase">
              CreativeX Ecosystem
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#57534E]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#EA580C]">
                  CreativeX Technology Corporate
                </Link>
              </li>
              <li>
                <Link
                  href="/creativeos"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  CreativeOS Enterprise Platform
                </Link>
              </li>
              <li>
                <Link
                  href="/services/iot-smart-operations"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  IoT &amp; Smart Operations Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="transition-colors hover:text-[#EA580C]"
                >
                  Industry Solutions
                </Link>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-[#FAF9F7] px-3 py-2.5 text-[11px] text-[#57534E]">
              <ShieldCheck className="size-4 shrink-0 text-[#15803D]" />
              <span>Official Sri Lanka warranty &amp; local engineering SLA.</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E7E5E4] pt-6 text-xs text-[#78716C] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} CreativeX Technology (Pvt) Ltd. All
            rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/store/return-policy" className="hover:text-[#141413]">
              Return Policy
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#141413]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#141413]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
