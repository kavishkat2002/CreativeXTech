import React from "react";
import Link from "next/link";

export interface LabLogoProps {
  className?: string;
}

export function LabLogo({ className = "" }: LabLogoProps) {
  return (
    <Link
      href="/lab"
      className={`inline-flex shrink-0 items-center ${className}`.trim()}
      aria-label="CreativeX Lab home"
    >
      <img
        src="/brand/creativex-lab-wordmark.webp"
        alt="CreativeX Lab"
        width={150}
        height={40}
        decoding="async"
        className="h-9 w-auto object-contain sm:h-10"
      />
    </Link>
  );
}
