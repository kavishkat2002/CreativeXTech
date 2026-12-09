import type { Metadata } from "next";
import { WishlistClient } from "@/components/store/wishlist-client";

export const metadata: Metadata = {
  title: "Saved Wishlist",
  description: "Your saved hardware and software items in CreativeX Store.",
  robots: { index: false, follow: true },
};

export default function StoreWishlistPage() {
  return <WishlistClient />;
}
