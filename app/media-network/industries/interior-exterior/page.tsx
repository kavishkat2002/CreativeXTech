import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { IndustryPageClient } from "@/components/media-network/industry-page-client";
import {
  buildIndustryJsonLd,
  buildIndustryMetadata,
} from "@/lib/media-industry-seo";

export const metadata: Metadata = buildIndustryMetadata("interior-exterior");

export default function InteriorExteriorIndustryPage() {
  return (
    <>
      <JsonLd
        id="interior-exterior-industry-schema"
        data={buildIndustryJsonLd("interior-exterior")}
      />
      <IndustryPageClient slug="interior-exterior" />
    </>
  );
}
