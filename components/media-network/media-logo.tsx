import React from "react";
import Link from "next/link";

export interface MediaLogoProps {
  variant?: "dark" | "light";
  asLink?: boolean;
  className?: string;
  imgClassName?: string;
}

export function MediaLogo({
  variant = "dark",
  asLink = true,
  className = "",
  imgClassName = "h-9 w-auto object-contain sm:h-10",
}: MediaLogoProps) {
  const image = (
    <img
      src={
        variant === "light"
          ? "/brand/creativex-media-logo-light.png"
          : "/brand/creativex-media-logo-dark.png"
      }
      alt="CreativeX Media"
      width={150}
      height={40}
      decoding="async"
      className={imgClassName}
    />
  );

  if (!asLink) {
    return image;
  }

  return (
    <Link
      href="/media-network"
      aria-label="CreativeX Media Home"
      className={`inline-flex shrink-0 items-center ${className}`.trim()}
    >
      {image}
    </Link>
  );
}
