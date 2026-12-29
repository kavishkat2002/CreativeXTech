import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { IndustryPageClient } from "@/components/media-network/industry-page-client";
import {
  buildIndustryJsonLd,
  buildIndustryMetadata,
} from "@/lib/media-industry-seo";

export const metadata: Metadata = buildIndustryMetadata("hotels-hospitality");

export default function HotelsHospitalityIndustryPage() {
  return (
    <>
      <JsonLd
        id="hotels-hospitality-industry-schema"
        data={buildIndustryJsonLd("hotels-hospitality")}
      />
      <IndustryPageClient slug="hotels-hospitality" />
    </>
  );
}
