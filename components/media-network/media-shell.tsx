"use client";

import React from "react";
import { usePathname } from "next/navigation";

import { MediaHeader } from "@/components/media-network/media-header";
import { MediaFooter } from "@/components/media-network/media-footer";

export function MediaShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/media-network/dashboard");

  if (isDashboard) {
    return (
      <div className="min-h-screen bg-[#0A0A0D] text-white antialiased">
        {children}
      </div>
    );
  }

  return (
    <div className="cx-media-shell min-h-screen bg-[#F8F7F4] text-[#121211] antialiased">
      <MediaHeader />
      <main className="min-h-[calc(100vh-74px)]">{children}</main>
      <MediaFooter />
    </div>
  );
}
