import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { IndustryPageClient } from "@/components/media-network/industry-page-client";
import {
  buildIndustryJsonLd,
  buildIndustryMetadata,
} from "@/lib/media-industry-seo";

export const metadata: Metadata = buildIndustryMetadata("construction");

export default function ConstructionIndustryPage() {
  return (
    <>
      <JsonLd
        id="construction-industry-schema"
        data={buildIndustryJsonLd("construction")}
      />
      <IndustryPageClient slug="construction" />
    </>
  );
}
