import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { IndustryPageClient } from "@/components/media-network/industry-page-client";
import {
  buildIndustryJsonLd,
  buildIndustryMetadata,
} from "@/lib/media-industry-seo";

export const metadata: Metadata = buildIndustryMetadata("fashion-clothing");

export default function FashionClothingIndustryPage() {
  return (
    <>
      <JsonLd
        id="fashion-clothing-industry-schema"
        data={buildIndustryJsonLd("fashion-clothing")}
      />
      <IndustryPageClient slug="fashion-clothing" />
    </>
  );
}
