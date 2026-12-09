import type { Metadata } from "next";
import { CheckoutClient } from "@/components/store/checkout-client";
import type { CheckoutMode } from "@/lib/store/types";

export const metadata: Metadata = {
  title: "Checkout & Corporate Quotes",
  description:
    "Place a hardware order or request a formal B2B proforma quote from CreativeX Store.",
  robots: { index: false, follow: true },
};

type SearchParams = Promise<{
  mode?: string;
  product?: string;
}>;

export default async function StoreCheckoutPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const initialMode: CheckoutMode = sp.mode === "quote" ? "quote" : "order";

  return (
    <CheckoutClient initialMode={initialMode} preselectedSlug={sp.product} />
  );
}
