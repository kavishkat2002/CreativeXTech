"use client";

import { Wifi } from "lucide-react";

/** Crisp, realistic high-density QR code SVG (looks like an actual printed/etched QR). */
function RealisticQr({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 25 25"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect width="25" height="25" fill="#FFFFFF" />
      {/* Top-left finder */}
      <path
        fill="#141413"
        d="M1 1h7v7H1V1zm1 1v5h5V2H2zm1 1h3v3H3V3z"
      />
      {/* Top-right finder */}
      <path
        fill="#141413"
        d="M17 1h7v7h-7V1zm1 1v5h5V2h-5zm1 1h3v3h-3V3z"
      />
      {/* Bottom-left finder */}
      <path
        fill="#141413"
        d="M1 17h7v7H1v-7zm1 1v5h5v-5H2zm1 1h3v3H3v-3z"
      />
      {/* Dense data modules */}
      <path
        fill="#141413"
        d="M10 1h2v2h-2V1zm3 0h2v1h-2V1zm-3 3h1v2h-1V4zm2 0h3v1h-3V4zm-2 3h2v2h-2V7zm3-1h2v3h-2V6zM1 10h2v1H1v-1zm3 0h3v2H4v-2zm4 0h2v1H8v-1zm3 0h2v2h-2v-2zm3 0h2v1h-2v-1zm3 0h3v2h-3v-2zm4 0h3v1h-3v-1zM1 12h2v3H1v-3zm3 1h2v2H4v-2zm3 0h3v1H7v-1zm4 0h2v3h-2v-3zm3-1h2v2h-2v-2zm3 1h2v2h-2v-2zm3-1h4v2h-4v-2zM1 15h3v1H1v-1zm5 0h2v1H6v-1zm3 0h2v2H9v-2zm5 0h2v2h-2v-2zm3 0h3v1h-3v-1zm4 0h3v2h-3v-2zM10 17h2v2h-2v-2zm3 0h3v1h-3v-1zm4 0h2v3h-2v-3zm3 1h2v2h-2v-2zm3 0h1v2h-1v-2zM10 20h3v1h-3v-1zm4-1h2v3h-2v-3zm3 2h2v3h-2v-3zm3 0h4v1h-4v-1zm-10 1h2v2h-2v-2zm3 1h3v1h-3v-1zm7 0h2v1h-2v-1zm3 0h1v1h-1v-1z"
      />
    </svg>
  );
}

/**
 * Pure-white studio product showcases for dark-material XCard products in Light Mode,
 * with realistic card materials, beveled edges, brushed metal sheen, and dense QR codes.
 */
export function XCardLightShowcase({ imagePath }: { imagePath: string }) {
  if (imagePath === "/store/xcard-classic-black.png") {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-white">
        {/* Soft studio shadow */}
        <div className="pointer-events-none absolute bottom-2 h-5 w-48 rounded-full bg-black/18 blur-lg" />
        {/* Back matte PVC card (matches actual photo pose, tilted clockwise +18deg) */}
        <div
          data-nfc-card-face="true"
          className="absolute translate-x-3 translate-y-8 rotate-[18deg] flex h-[106px] w-[172px] flex-col justify-end rounded-[11px] border border-white/12 p-2.5 shadow-xl"
          style={{
            background:
              "linear-gradient(145deg, #2D2D32 0%, #161619 58%, #0E0E10 100%)",
          }}
        >
          <div className="ml-auto rounded-[4px] bg-white p-1 shadow-xs">
            <RealisticQr className="size-8" />
          </div>
        </div>
        {/* Front matte PVC card (matches actual photo pose, tilted clockwise +18deg) */}
        <div
          data-nfc-card-face="true"
          className="relative -translate-x-2 -translate-y-4 rotate-[18deg] flex h-[112px] w-[182px] flex-col justify-end overflow-hidden rounded-[11px] border border-white/18 p-3.5 shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg, #35353B 0%, #1D1D21 52%, #111114 100%)",
          }}
        >
          {/* Subtle satin studio sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.1) 0%, transparent 48%, rgba(255,255,255,0.03) 100%)",
            }}
          />
          <div className="relative z-10 flex items-end justify-between gap-2">
            <div className="text-left">
              <p className="text-[9.5px] font-bold tracking-[0.06em] text-white">
                KAVISHKA PERERA
              </p>
              <p className="text-[6.5px] tracking-[0.12em] text-[#A1A1AA] uppercase">
                Managing Director
              </p>
            </div>
            <div className="flex flex-col items-end">
              <Wifi className="mb-0.5 size-3.5 rotate-90 text-[#EA580C]" />
              <span className="text-[10.5px] leading-none font-extrabold tracking-tight text-[#EA580C]">
                XCard
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (imagePath === "/store/xcard-metal.png") {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-white">
        <div className="pointer-events-none absolute bottom-3 h-5 w-52 rounded-full bg-black/18 blur-lg" />
        {/* Back brushed metal card */}
        <div
          data-nfc-card-face="true"
          className="absolute translate-x-9 translate-y-4 -rotate-[18deg] flex h-[108px] w-[172px] flex-col justify-start overflow-hidden rounded-[11px] border border-[#71717A]/70 p-2.5 shadow-lg"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px), linear-gradient(145deg, #2A2A2F 0%, #111113 55%, #1E1E22 100%)",
          }}
        >
          <div className="ml-auto rounded-[4px] bg-white p-1 shadow-xs">
            <RealisticQr className="size-8" />
          </div>
        </div>
        {/* Front brushed metal card */}
        <div
          data-nfc-card-face="true"
          className="relative -translate-x-5 -translate-y-2 -rotate-[16deg] flex h-[114px] w-[182px] flex-col justify-between overflow-hidden rounded-[11px] border border-[#A1A1AA]/65 p-3.5 shadow-2xl"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px), linear-gradient(135deg, #3A3A42 0%, #151518 48%, #26262C 100%)",
          }}
        >
          {/* Metallic specular highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, transparent 22%, rgba(255,255,255,0.14) 46%, transparent 66%)",
            }}
          />
          <div className="relative z-10 flex justify-end">
            <Wifi className="size-3.5 rotate-90 text-white" />
          </div>
          <div className="relative z-10 my-auto text-center">
            <span className="text-[17px] font-extrabold tracking-tight text-white">
              Creative<span className="text-[#EA580C]">X</span>
            </span>
          </div>
          <div className="h-1" />
        </div>
      </div>
    );
  }

  if (imagePath === "/store/xcard-black-stand-custom.png") {
    return (
      <div
        className="relative flex h-full w-full flex-col items-center justify-center bg-white"
        style={{ perspective: "700px" }}
      >
        <div className="pointer-events-none absolute bottom-3 h-4 w-36 rounded-full bg-black/20 blur-md" />
        {/* 3D Angled Matte Black Acrylic Plaque */}
        <div
          data-nfc-card-face="true"
          className="relative z-10 flex h-[138px] w-[98px] flex-col items-center justify-between overflow-hidden rounded-t-[10px] rounded-b-[2px] border border-[#3F3F46] px-3 py-3.5 shadow-2xl"
          style={{
            transform: "rotateY(-12deg) rotateX(4deg)",
            background:
              "linear-gradient(150deg, #2C2C31 0%, #141416 55%, #0C0C0E 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(255,255,255,0.08) 0%, transparent 45%)",
            }}
          />
          <span className="relative z-10 inline-flex items-center gap-0.5 text-[10px] font-extrabold text-white">
            <span className="text-[#EA580C]">X</span>Card
            <Wifi className="ml-0.5 size-2.5 rotate-90 text-[#EA580C]" />
          </span>
          <div className="relative z-10 rounded-[6px] bg-white p-1.5 shadow-sm">
            <RealisticQr className="size-11" />
          </div>
          <span className="relative z-10 text-[7px] font-semibold tracking-[0.14em] text-white uppercase">
            Tap or Scan
          </span>
        </div>
        {/* Weighted 3D Tabletop Base */}
        <div
          data-nfc-card-face="true"
          className="relative z-20 -mt-1.5 flex h-4 w-[116px] flex-col justify-end overflow-hidden rounded-[5px] border border-[#3F3F46] shadow-lg"
          style={{
            transform: "rotateY(-12deg)",
            background: "linear-gradient(180deg, #27272A 0%, #111113 100%)",
          }}
        >
          <div className="h-[2.5px] w-full bg-[#EA580C]" />
        </div>
      </div>
    );
  }

  if (imagePath === "/store/xcard-team-pack.png") {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-white">
        <div className="pointer-events-none absolute bottom-3 h-5 w-52 rounded-full bg-black/15 blur-lg" />
        {/* White card back */}
        <div className="absolute -translate-x-9 -translate-y-4 -rotate-[18deg] h-[100px] w-[158px] rounded-[11px] border border-[#D6D3D1] bg-gradient-to-br from-white to-[#F4F3F1] shadow-md" />
        {/* Orange card middle */}
        <div className="absolute -translate-x-1 -translate-y-1 -rotate-[12deg] h-[104px] w-[164px] rounded-[11px] border border-[#FB923C]/50 bg-gradient-to-br from-[#F97316] to-[#EA580C] shadow-lg" />
        {/* Obsidian card front */}
        <div
          data-nfc-card-face="true"
          className="relative translate-x-6 translate-y-3 -rotate-[8deg] flex h-[108px] w-[172px] flex-col justify-between overflow-hidden rounded-[11px] border border-[#52525B] p-3 shadow-2xl"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px), linear-gradient(135deg, #2E2E34 0%, #141416 55%, #1E1E22 100%)",
          }}
        >
          <div className="flex justify-center">
            <Wifi className="size-3.5 rotate-90 text-white" />
          </div>
          <div className="my-auto text-center">
            <span className="text-[15px] font-extrabold tracking-tight text-white">
              Creative<span className="text-[#EA580C]">X</span>
            </span>
          </div>
          <div className="h-1" />
        </div>
      </div>
    );
  }

  return null;
}

export const LIGHT_SHOWCASE_PATHS = new Set([
  "/store/xcard-classic-black.png",
  "/store/xcard-metal.png",
  "/store/xcard-black-stand-custom.png",
  "/store/xcard-team-pack.png",
]);
