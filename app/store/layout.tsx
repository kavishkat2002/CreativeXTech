import type { Metadata } from "next";
import { StoreProvider } from "@/components/store/store-provider";
import { StoreHeader } from "@/components/store/store-header";
import { StoreFooter } from "@/components/store/store-footer";
import { CartDrawer } from "@/components/store/cart-drawer";
import { canonicalUrl } from "@/lib/seo";
import "./store.css";

export const metadata: Metadata = {
  title: {
    default: "Creative Store by CreativeX Technology | Sri Lanka",
    template: "%s | Creative Store by CreativeX Technology",
  },
  description:
    "Creative Store by CreativeX Technology (Pvt) Ltd: XCard NFC business cards, robotics, IoT gateways, edge AI, and POS hardware with island-wide Sri Lanka delivery.",
  keywords: [
    "Creative Store",
    "Creative Store by CreativeX Technology",
    "XCard NFC business card Sri Lanka",
    "buy industrial robotics Sri Lanka",
    "IoT gateways Colombo",
    "AI surveillance cameras Sri Lanka",
    "edge AI computers Sri Lanka",
    "POS hardware Sri Lanka",
    "CreativeOS enterprise software",
  ],
  alternates: {
    canonical: canonicalUrl("/store"),
  },
  openGraph: {
    title: "Creative Store by CreativeX Technology (Pvt) Ltd",
    description:
      "XCard NFC business cards, industrial robots, IoT smart devices, edge compute hardware, and business automation — Creative Store by CreativeX Technology (Pvt) Ltd.",
    url: canonicalUrl("/store"),
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Creative Store by CreativeX Technology (Pvt) Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Store by CreativeX Technology (Pvt) Ltd",
    description:
      "XCard NFC business cards, robotics, IoT gateways & B2B hardware with island-wide Sri Lanka delivery.",
    images: ["/og.png"],
  },
};

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="cx-store-root min-h-screen bg-[#FAF9F7] text-[#141413]">
      <StoreProvider>
        <StoreHeader />
        <main className="min-h-[calc(100vh-72px)]">{children}</main>
        <StoreFooter />
        <CartDrawer />
      </StoreProvider>
    </div>
  );
}
