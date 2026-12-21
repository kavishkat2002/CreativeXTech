import Link from "next/link";
import { ArrowRight, Building2, FileText, ShieldCheck, Wrench } from "lucide-react";
import { HeroCarousel } from "@/components/store/hero-carousel";
import { PartnerBrandsMarquee } from "@/components/store/partner-brands-marquee";
import { CategoryStrip } from "@/components/store/category-strip";
import { FeaturedProducts } from "@/components/store/featured-products";
import { getCategoryBySlug, getFeaturedProducts } from "@/lib/store/catalog";
import { buildProductSchema, STORE_FAQS } from "@/lib/store/seo-data";
import { JsonLd } from "@/components/seo/json-ld";
import {
  buildBreadcrumbJsonLd,
  canonicalUrl,
  ORG_ID,
  SITE_URL,
} from "@/lib/seo";

export default function StoreHomePage() {
  const featuredHardware = getFeaturedProducts("all");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OnlineStore",
        "@id": `${canonicalUrl("/store")}#store`,
        name: "Creative Store by CreativeX Technology (Pvt) Ltd",
        url: canonicalUrl("/store"),
        description:
          "Creative Store by CreativeX Technology (Pvt) Ltd — Sri Lanka's B2B & retail storefront for XCard NFC business cards, robotics, IoT gateways, AI surveillance cameras, edge compute, POS terminals, and CreativeOS licenses.",
        parentOrganization: { "@id": ORG_ID },
        areaServed: ["Sri Lanka", "Worldwide"],
        logo: `${SITE_URL}/brand/creativex-wordmark.webp`,
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl("/store")}#featured`,
        name: "Featured Robotics, IoT & Enterprise Hardware",
        itemListElement: featuredHardware.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: buildProductSchema(
            product,
            getCategoryBySlug(product.categorySlug)
          ),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: STORE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Store", path: "/store" },
      ]),
    ],
  };

  return (
    <div className="pb-6">
      <JsonLd data={jsonLd} id="creative-store-jsonld" />
      <HeroCarousel />
      <PartnerBrandsMarquee />
      <CategoryStrip />
      <FeaturedProducts />

      {/* Enterprise B2B Hardware Procurement Strip */}
      <section className="cx-store-container mt-14">
        <div className="rounded-2xl border border-[#E7E5E4] bg-[#F4F3F1] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
                <Building2 className="size-3.5" />
                Enterprise &amp; B2B Procurement
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
                Deploying hardware across multiple branches or factory lines?
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#57534E]">
                Get volume pricing, official VAT invoicing, corporate PO terms,
                and on-site installation from CreativeX Technology engineers in
                Colombo.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-white p-3">
                  <FileText className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                  <div>
                    <p className="text-xs font-bold text-[#141413]">
                      Formal Proforma Quotes
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Same-day PDF quotations for finance &amp; procurement.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-white p-3">
                  <Wrench className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                  <div>
                    <p className="text-xs font-bold text-[#141413]">
                      On-Site Commissioning
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Robotics, LoRaWAN &amp; CreativeOS setup support.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl border border-[#E7E5E4] bg-white p-3">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#EA580C]" />
                  <div>
                    <p className="text-xs font-bold text-[#141413]">
                      Local Warranty SLA
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#57534E]">
                      Direct replacement &amp; spare parts stocked in Sri Lanka.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                href="/store/checkout?mode=quote"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                Request Corporate Quote
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/store/products"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#D6D3D1] bg-white px-6 text-sm font-semibold text-[#141413] transition-colors hover:border-[#141413]"
              >
                Browse All Hardware
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Store Buyer & B2B Procurement FAQ */}
      <section
        className="cx-store-container mt-14 mb-8"
        aria-labelledby="store-faq-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#EA580C] uppercase">
            Procurement &amp; Delivery Answers
          </p>
          <h2
            id="store-faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl"
          >
            Store &amp; B2B Buyer FAQ
          </h2>
        </div>

        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
          {STORE_FAQS.map((faq) => (
            <article
              key={faq.q}
              className="rounded-2xl border border-[#E7E5E4] bg-white p-5"
            >
              <h3 className="text-sm font-bold text-[#141413]">{faq.q}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                {faq.a}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
