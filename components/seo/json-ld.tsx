import { serializeJsonLd } from "@/lib/seo";

interface JsonLdProps {
  data: unknown;
  id?: string;
}

/**
 * Reusable server-side JSON-LD script injector.
 * Safely serializes structured data (Organization, Product, Offer, FAQPage, etc.)
 * into an inline <script type="application/ld+json"> tag.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
