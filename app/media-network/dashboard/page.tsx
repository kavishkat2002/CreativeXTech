import type { Metadata } from "next";

import { MediaDashboardApp } from "@/components/media-network/dashboard/media-dashboard-app";

export const metadata: Metadata = {
  title: {
    absolute: "Client Dashboard & Sales Lead Funnel | CreativeX Media Network",
  },
  description:
    "Interactive client campaign performance portal and sales lead funnel CRM for CreativeX Media Network partners.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MediaDashboardPage() {
  return <MediaDashboardApp />;
}
