import type { Metadata } from "next";
import { StoreProvider } from "@/components/store/store-provider";
import { StoreHeader } from "@/components/store/store-header";
import { StoreFooter } from "@/components/store/store-footer";
import { CartDrawer } from "@/components/store/cart-drawer";
import { canonicalUrl } from "@/lib/seo";
import "./store.css";

export const metadata: Metadata = {
  title: {
    default: "CreativeX Store | Robotics, IoT & Enterprise Hardware in Sri Lanka",
    template: "%s | CreativeX Store",
  },
  description:
    "Shop industrial robotics, IoT gateways, AI surveillance cameras, fanless edge compute, POS terminals, and CreativeOS enterprise licenses with islandwide Sri Lanka delivery.",
  keywords: [
    "CreativeX Store",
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
    title: "CreativeX Store | Robotics, IoT & Enterprise Hardware",
    description:
      "Industrial robots, IoT smart devices, edge compute hardware, and business automation systems — backed by CreativeX Technology.",
    url: canonicalUrl("/store"),
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "CreativeX Store — Robotics, IoT & Enterprise Hardware",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CreativeX Store | Robotics, IoT & Enterprise Hardware",
    description:
      "Industrial robotics, IoT gateways, edge AI hardware & B2B procurement with islandwide Sri Lanka delivery.",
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
