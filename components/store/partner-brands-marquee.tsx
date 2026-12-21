"use client";

import Link from "next/link";

const PARTNER_BRANDS = [
  {
    name: "Baseus",
    tagline: "Smart Charging & Audio",
    logo: "/store/brand-baseus.png",
    href: "/store/products?q=Baseus",
    dark: false,
    roundedLogo: true,
  },
  {
    name: "UGREEN",
    tagline: "GaN Chargers & Hubs",
    logo: "/store/brand-ugreen.png",
    href: "/store/products?q=UGREEN",
    dark: false,
    roundedLogo: false,
  },
  {
    name: "EZVIZ",
    tagline: "Smart Security Cameras",
    logo: "/store/brand-ezviz.png",
    href: "/store/products?brand=EZVIZ",
    dark: false,
    roundedLogo: false,
  },
  {
    name: "XCard",
    tagline: "Smart NFC Business Cards",
    logo: "/store/brand-xcard.png",
    href: "/xcard",
    dark: true,
    roundedLogo: false,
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
    <section aria-label="Partner Brands" className="cx-store-container mt-7">
      <style>{`
        @keyframes cxBrandMarqueeRtl {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cx-brand-marquee-track {
          display: flex;
          width: max-content;
          animation: cxBrandMarqueeRtl 28s linear infinite;
        }
        .cx-brand-marquee-wrap:hover .cx-brand-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="rounded-2xl border border-[#E7E5E4] bg-white px-5 py-5 shadow-xs sm:px-6">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="h-4 w-1 rounded-full bg-[#EA580C]" />
          <p className="text-xs font-bold tracking-[0.14em] text-[#141413] uppercase">
            Official Partner Brands
          </p>
        </div>

        <div className="cx-brand-marquee-wrap relative overflow-hidden py-1">
          {/* Left & Right soft edge fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent"
          />

          <div className="cx-brand-marquee-track gap-4">
            {trackItems.map((brand, idx) => (
              <Link
                key={`${brand.name}-${idx}`}
                href={brand.href}
                className={`group flex h-[74px] min-w-[235px] shrink-0 items-center gap-3.5 rounded-2xl border px-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  brand.dark
                    ? "border-[#27272A] bg-[#0B0B0C] text-white hover:border-[#EA580C]"
                    : "border-[#E7E5E4] bg-white text-[#141413] hover:border-[#EA580C]/60"
                }`}
              >
                <div
                  className={`flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
                    brand.dark ? "bg-black px-1" : "bg-white"
                  }`}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className={`max-h-10 max-w-full object-contain ${
                      brand.roundedLogo ? "rounded-lg" : ""
                    } ${brand.dark ? "" : "mix-blend-multiply"}`}
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-bold leading-tight ${
                      brand.dark
                        ? "text-white group-hover:text-[#EA580C]"
                        : "text-[#141413] group-hover:text-[#EA580C]"
                    }`}
                  >
                    {brand.name}
                  </p>
                  <p
                    className={`mt-0.5 truncate text-[11px] ${
                      brand.dark ? "text-[#A1A1AA]" : "text-[#78716C]"
                    }`}
                  >
                    {brand.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
