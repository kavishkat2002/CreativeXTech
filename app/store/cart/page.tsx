import type { Metadata } from "next";
import { CartPageClient } from "@/components/store/cart-page-client";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your selected CreativeX Store hardware and proceed to checkout or B2B quote.",
  robots: { index: false, follow: true },
};

export default function StoreCartPage() {
  return <CartPageClient />;
}
