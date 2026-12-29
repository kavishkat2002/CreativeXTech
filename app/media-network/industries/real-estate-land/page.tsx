import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { IndustryPageClient } from "@/components/media-network/industry-page-client";
import {
  buildIndustryJsonLd,
  buildIndustryMetadata,
} from "@/lib/media-industry-seo";

export const metadata: Metadata = buildIndustryMetadata("real-estate-land");

export default function RealEstateLandIndustryPage() {
  return (
    <>
      <JsonLd
        id="real-estate-land-industry-schema"
        data={buildIndustryJsonLd("real-estate-land")}
      />
      <IndustryPageClient slug="real-estate-land" />
    </>
  );
}
