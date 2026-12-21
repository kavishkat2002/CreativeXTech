"use client";

import Link from "next/link";

const PARTNER_BRANDS = [
  {
    name: "Baseus",
    logo: "/store/brand-baseus.png",
    href: "/store/products?q=Baseus",
    dark: false,
  },
  {
    name: "UGREEN",
    logo: "/store/brand-ugreen.png",
    href: "/store/products?q=UGREEN",
    dark: false,
  },
  {
    name: "EZVIZ",
    logo: "/store/brand-ezviz.png",
    href: "/store/products?brand=EZVIZ",
    dark: false,
  },
  {
    name: "XCard",
    logo: "/store/brand-xcard.png",
    href: "/xcard",
    dark: true,
  },
];

export function PartnerBrandsMarquee() {
  // Duplicate enough times for a seamless continuous right-to-left loop
  const trackItems = [
    ...PARTNER_BRANDS,
    ...PARTNER_BRANDS,
    ...PARTNER_BRANDS,
    ...PARTNER_BRANDS,
  ];

  return (
    <section
      aria-label="Partner Brands"
      className="cx-store-container mt-7"
    >
      <style>{`
        @keyframes cxBrandMarqueeRtl {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cx-brand-marquee-track {
          display: flex;
          width: max-content;
          animation: cxBrandMarqueeRtl 24s linear infinite;
        }
        .cx-brand-marquee-wrap:hover .cx-brand-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="rounded-2xl border border-[#E7E5E4] bg-white px-4 py-4 shadow-xs sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#78716C] uppercase">
            Official Partner Brands
          </p>
          <span className="text-[11px] font-medium text-[#A8A29E]">
            Genuine Warranty &middot; Sri Lanka
          </span>
        </div>

        <div className="cx-brand-marquee-wrap relative overflow-hidden">
          {/* Left & Right edge fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent"
          />

          <div className="cx-brand-marquee-track gap-4">
            {trackItems.map((brand, idx) => (
              <Link
                key={`${brand.name}-${idx}`}
                href={brand.href}
                className={`flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border px-4 transition-transform hover:-translate-y-0.5 ${
                  brand.dark
                    ? "border-[#27272A] bg-[#0B0B0C]"
                    : "border-[#E7E5E4] bg-[#FAF9F7] hover:border-[#EA580C]/40"
                }`}
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-10 max-w-[116px] object-contain"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
