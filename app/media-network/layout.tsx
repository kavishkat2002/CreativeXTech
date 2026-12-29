import type { Metadata } from "next";

import { MediaShell } from "@/components/media-network/media-shell";
import "./media-network.css";

export const metadata: Metadata = {
  title: {
    default:
      "CreativeX Media | Digital Marketing, Video Production & Social Media Agency Sri Lanka",
    template: "%s | CreativeX Media",
  },
  description:
    "Full-service digital marketing, 4K video production, commercial photography, drone videography, and social media agency in Colombo, Sri Lanka.",
  openGraph: {
    locale: "en_LK",
    siteName: "CreativeX Media",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function MediaNetworkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MediaShell>{children}</MediaShell>;
}
