import type { Metadata } from "next";
import { StoreProvider } from "@/components/store/store-provider";
import { CartDrawer } from "@/components/store/cart-drawer";
import { XCardHeader } from "@/components/xcard/xcard-header";
import { XCardFooter } from "@/components/xcard/xcard-footer";
import { canonicalUrl } from "@/lib/seo";
import "@/app/store/store.css";

export const metadata: Metadata = {
  title: {
    default: "XCard | Sri Lanka's Smart NFC Business Card by CreativeX",
    template: "%s | XCard by CreativeX",
  },
  description:
    "Tap Once. Connect Instantly. Share your contact details, social links, and company profile with a single tap or scan using XCard — Metal, Custom PVC, Bamboo & Team Bundles.",
  keywords: [
    "NFC business card Sri Lanka",
    "smart business card Colombo",
    "XCard CreativeX",
    "metal NFC business card Sri Lanka",
    "digital business card Sri Lanka",
    "NFC Google review stand Sri Lanka",
    "NFC business card for teams",
  ],
  alternates: {
    canonical: canonicalUrl("/xcard"),
  },
  openGraph: {
    title: "XCard — Sri Lanka's Smart NFC Business Card",
    description:
      "One smart card for a lifetime of connections. Works on iOS & Android with no app required.",
    url: canonicalUrl("/xcard"),
    type: "website",
    images: [
      {
        url: "/store/xcard-metal.png",
        alt: "XCard Matte Obsidian Metal NFC Business Card by CreativeX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "XCard — Sri Lanka's Smart NFC Business Card",
    description:
      "Metal, Custom PVC, Bamboo & Team NFC cards with zero monthly fees and 1–3 day delivery in Sri Lanka.",
    images: ["/store/xcard-metal.png"],
  },
};

export default function XCardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="cx-xcard-shell min-h-screen bg-[#FAF9F7] text-[#141413] antialiased transition-colors duration-300">
      <StoreProvider>
        <XCardHeader />
        <main className="min-h-[calc(100vh-72px)]">{children}</main>
        <XCardFooter />
        <CartDrawer />
      </StoreProvider>
    </div>
  );
}
