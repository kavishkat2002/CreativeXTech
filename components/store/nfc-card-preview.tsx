"use client";

import React, { useMemo, useState } from "react";
import { RotateCw, Wifi } from "lucide-react";

export type NfcCardFinish = "metal" | "pvc" | "bamboo" | "orange";

export interface NfcCardPreviewProps {
  finish: NfcCardFinish;
  fullName?: string;
  jobTitle?: string;
  company?: string;
  flipped?: boolean;
  onToggleFlip?: () => void;
  theme?: "light" | "dark";
  customDesignUrl?: string | null;
  customDesignMode?: "full" | "logo";
  showTextOnCustomDesign?: boolean;
}

const FINISH_STYLES: Record<
  NfcCardFinish,
  {
    label: string;
    materialTag: string;
    productId: string;
  }
> = {
  metal: {
    label: "Matte Obsidian Metal",
    materialTag: "Brushed Stainless Steel",
    productId: "cx-nfc-matte-metal",
  },
  pvc: {
    label: "Custom Matte PVC",
    materialTag: "Multi-Tone Matte PVC",
    productId: "cx-nfc-custom-pvc",
  },
  bamboo: {
    label: "Natural Laser Bamboo",
    materialTag: "Engraved Natural Wood",
    productId: "cx-nfc-bamboo-eco",
  },
  orange: {
    label: "Signature Orange PVC",
    materialTag: "Tactile Signal PVC",
    productId: "cx-nfc-custom-pvc",
  },
};

export function getFinishMeta(finish: NfcCardFinish) {
  return FINISH_STYLES[finish];
}

function XCardWordmark({
  textClass,
  xClass,
  waveClass,
}: {
  textClass: string;
  xClass: string;
  waveClass: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 select-none">
      <span
        className={`text-[15px] font-black tracking-tight sm:text-base ${textClass}`}
      >
        <span className={xClass}>X</span>Card
      </span>
      <Wifi className={`size-4 rotate-90 ${waveClass}`} strokeWidth={2.3} />
    </span>
  );
}

function RealisticQrMatrix({
  fg = "#141413",
  bg = "#FFFFFF",
}: {
  fg?: string;
  bg?: string;
}) {
  const cells = 15;
  const rects = useMemo(() => {
    const out: Array<{ r: number; c: number }> = [];
    const inFinder = (r: number, c: number) =>
      (r < 6 && c < 6) ||
      (r < 6 && c >= cells - 6) ||
      (r >= cells - 6 && c < 6);

    const isFinderPixel = (r: number, c: number, r0: number, c0: number) => {
      const lr = r - r0;
      const lc = c - c0;
      if (lr < 0 || lr > 4 || lc < 0 || lc > 4) return false;
      return (
        lr === 0 || lr === 4 || lc === 0 || lc === 4 || (lr === 2 && lc === 2)
      );
    };

    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const finder =
          isFinderPixel(r, c, 0, 0) ||
          isFinderPixel(r, c, 0, cells - 5) ||
          isFinderPixel(r, c, cells - 5, 0);
        if (finder) {
          out.push({ r, c });
        } else if (!inFinder(r, c) && ((r * 7 + c * 13 + r * c) % 5 === 0 || (r * 3 + c * 11) % 5 === 2)) {
          out.push({ r, c });
        }
      }
    }
    return out;
  }, []);

  return (
    <div
      className="rounded-lg p-1.5 shadow-sm"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 15 15"
        className="size-16 sm:size-[72px]"
        shapeRendering="crispEdges"
        aria-label="XCard QR Code"
      >
        {rects.map(({ r, c }) => (
          <rect
            key={`${r}-${c}`}
            x={c}
            y={r}
            width={1}
            height={1}
            fill={fg}
          />
        ))}
      </svg>
    </div>
  );
}

export function NfcCardPreview({
  finish,
  fullName = "Kavishka Perera",
  jobTitle = "Executive Director",
  company = "CreativeX Technology",
  flipped = false,
  onToggleFlip,
  theme = "light",
  customDesignUrl = null,
  customDesignMode = "full",
  showTextOnCustomDesign = true,
}: NfcCardPreviewProps) {
  const style = FINISH_STYLES[finish];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 30 });

  const displayName = (fullName.trim() || "Kavishka Perera").toUpperCase();
  const displayRole = (jobTitle.trim() || "Executive Director").toUpperCase();
  const displayCompany = (company.trim() || "CreativeX Technology").toUpperCase();
  const isDarkStage = theme === "dark";
  const hasFullCustom = Boolean(customDesignUrl && customDesignMode === "full");
  const hasCustomLogo = Boolean(customDesignUrl && customDesignMode === "logo");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 13,
      sx: Math.round(px * 100),
      sy: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, sx: 50, sy: 30 });

  return (
    <div className="mx-auto w-full max-w-[416px] select-none">
      {/* 3D Perspective Stage */}
      <div
        className="relative py-2"
        style={{ perspective: "1200px" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        {/* Soft Elliptical Ground Shadow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none mx-auto mt-1 h-4 w-[82%] rounded-full blur-lg transition-transform duration-300 ${
            isDarkStage ? "bg-black/75" : "bg-black/20"
          }`}
          style={{
            position: "absolute",
            bottom: "-4px",
            left: "9%",
            transform: `translateX(${tilt.ry * -0.7}px) scale(${1 - Math.abs(tilt.rx) * 0.008})`,
          }}
        />

        {/* Tilt + 180deg Flip Wrapper */}
        <div
          onClick={onToggleFlip}
          role={onToggleFlip ? "button" : undefined}
          tabIndex={onToggleFlip ? 0 : undefined}
          onKeyDown={
            onToggleFlip
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onToggleFlip();
                  }
                }
              : undefined
          }
          aria-label={
            onToggleFlip ? "Click to flip physical XCard" : undefined
          }
          className={`relative aspect-[1.586/1] w-full ${
            onToggleFlip ? "cursor-pointer" : ""
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${(tilt.ry + (flipped ? 180 : 0)).toFixed(2)}deg)`,
            transition:
              "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* ================= FRONT FACE ================= */}
          <div
            className={`absolute inset-0 overflow-hidden rounded-[18px] shadow-2xl ${
              finish === "metal"
                ? "border border-white/15 bg-[#151517] text-white"
                : finish === "pvc"
                  ? "border border-[#E5E4DF] bg-[#F4F3F0] text-[#18181B]"
                  : finish === "bamboo"
                    ? "border border-[#B38E63] bg-[#D6BA96] text-[#261C15]"
                    : "border border-[#EA580C] bg-[#EA580C] text-white"
            }`}
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Material Surface Layers */}
            {finish === "metal" && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px), linear-gradient(135deg, #1E1E22 0%, #111113 55%, #1A1A1E 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/10"
                />
              </>
            )}

            {!hasFullCustom && finish === "pvc" && (
              <svg
                viewBox="0 0 400 252"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon points="246,0 400,0 400,122 296,122" fill="#D94E07" />
                <polygon points="296,122 400,0 400,252 332,252" fill="#F16A21" />
                <polygon points="296,122 332,252 178,252" fill="#EA580C" />
                <polygon points="246,0 296,122 224,186" fill="#C84605" opacity="0.22" />
              </svg>
            )}

            {finish === "bamboo" && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(1.5deg, rgba(120,82,42,0.10) 0px, rgba(120,82,42,0.10) 2px, transparent 2px, transparent 9px), repeating-linear-gradient(-1deg, rgba(255,244,225,0.18) 0px, rgba(255,244,225,0.18) 1px, transparent 1px, transparent 17px)",
                }}
              />
            )}

            {!hasFullCustom && finish === "orange" && (
              <svg
                viewBox="0 0 400 252"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon points="255,0 400,0 400,135 305,135" fill="#DC4C08" />
                <polygon points="305,135 400,0 400,252 338,252" fill="#F97316" opacity="0.45" />
                <polygon points="305,135 338,252 195,252" fill="#C2410C" opacity="0.55" />
              </svg>
            )}

            {/* Uploaded Full-Bleed Custom Artwork with Automatic Material Finish */}
            {hasFullCustom && customDesignUrl && (
              <>
                <img
                  src={customDesignUrl}
                  alt="Custom XCard design"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
                    finish === "bamboo"
                      ? "opacity-85 mix-blend-multiply grayscale contrast-125"
                      : ""
                  }`}
                />
                {finish === "metal" && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(0deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1px, transparent 1px, transparent 3px)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[18px] ring-2 ring-inset ring-white/15"
                    />
                  </>
                )}
                {finish === "orange" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[18px] ring-2 ring-inset ring-[#EA580C]"
                  />
                )}
                {finish === "pvc" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset ring-black/10"
                  />
                )}
              </>
            )}

            {/* Dynamic Specular Sheen Following Cursor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                background: `radial-gradient(circle 220px at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,${
                  finish === "metal"
                    ? hasFullCustom
                      ? "0.18"
                      : "0.13"
                    : finish === "pvc"
                      ? "0.28"
                      : "0.12"
                }), transparent 70%)`,
              }}
            />

            {/* Authentic Card Layout */}
            {hasFullCustom ? (
              showTextOnCustomDesign ? (
                <div
                  className={`relative z-10 flex h-full flex-col justify-between p-6 ${
                    finish === "bamboo"
                      ? "bg-gradient-to-b from-[#D6BA96]/55 via-transparent to-[#D6BA96]/75 text-[#22170F]"
                      : "bg-gradient-to-b from-black/50 via-black/10 to-black/80 text-white"
                  }`}
                >
                  {/* Top Row: Embossed Customer Company Name */}
                  <div className="flex items-start justify-between">
                    <span
                      className={`truncate text-[9.5px] font-bold tracking-[0.18em] uppercase ${
                        finish === "bamboo" ? "text-[#3B2A1C]" : "text-white/90"
                      }`}
                    >
                      {displayCompany}
                    </span>
                  </div>

                  {/* Bottom Row: Embossed Name, Role & XCard Mark */}
                  <div className="flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p
                        className={`truncate text-[17px] leading-tight font-extrabold tracking-wide sm:text-[18px] ${
                          finish === "bamboo" ? "text-[#22170F]" : "text-white"
                        }`}
                      >
                        {displayName}
                      </p>
                      <p
                        className={`mt-0.5 truncate text-[10px] font-medium tracking-[0.12em] ${
                          finish === "bamboo"
                            ? "text-[#4E3926]"
                            : "text-white/85"
                        }`}
                      >
                        {displayRole}
                      </p>
                    </div>
                    <XCardWordmark
                      textClass={
                        finish === "bamboo" ? "text-[#22170F]" : "text-white"
                      }
                      xClass={
                        finish === "bamboo"
                          ? "text-[#22170F]"
                          : "text-[#EA580C]"
                      }
                      waveClass={
                        finish === "bamboo"
                          ? "text-[#22170F]"
                          : "text-[#EA580C]"
                      }
                    />
                  </div>
                </div>
              ) : null
            ) : finish === "pvc" ? (
              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                <div>
                  {hasCustomLogo && customDesignUrl ? (
                    <img
                      src={customDesignUrl}
                      alt="Uploaded brand logo"
                      className="max-h-9 max-w-[136px] object-contain"
                    />
                  ) : (
                    <XCardWordmark
                      textClass="text-[#18181B]"
                      xClass="text-[#EA580C]"
                      waveClass="text-[#18181B]"
                    />
                  )}
                </div>
                <div className="max-w-[66%] space-y-0.5">
                  <p className="truncate text-[17px] leading-tight font-extrabold tracking-tight text-[#141413] sm:text-[19px]">
                    {displayName}
                  </p>
                  <p className="truncate text-[10.5px] font-semibold tracking-wider text-[#57534E]">
                    {displayRole}
                  </p>
                  <p className="truncate pt-1 text-[9px] font-bold tracking-[0.14em] text-[#78716C]">
                    {displayCompany}
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative z-10 flex h-full flex-col justify-between p-6">
                {/* Subtle Top Corner Brand Cue or Uploaded Logo */}
                <div className="flex items-start justify-between">
                  {hasCustomLogo && customDesignUrl ? (
                    <img
                      src={customDesignUrl}
                      alt="Uploaded brand logo"
                      className={`max-h-9 max-w-[136px] object-contain ${
                        finish === "bamboo"
                          ? "mix-blend-multiply grayscale contrast-125"
                          : ""
                      }`}
                    />
                  ) : (
                    <span
                      className={`text-[9.5px] font-bold tracking-[0.18em] uppercase ${
                        finish === "metal"
                          ? "text-[#A1A1AA]"
                          : finish === "bamboo"
                            ? "text-[#5C432D]"
                            : "text-white/85"
                      }`}
                    >
                      {displayCompany}
                    </span>
                  )}
                </div>

                {/* Bottom Row: Engraved Name Left + XCard NFC Mark Bottom-Right */}
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p
                      className={`truncate text-[17px] leading-tight font-extrabold tracking-wide sm:text-[18px] ${
                        finish === "metal"
                          ? "text-[#F5F5F4]"
                          : finish === "bamboo"
                            ? "text-[#22170F]"
                            : "text-white"
                      }`}
                    >
                      {displayName}
                    </p>
                    <p
                      className={`mt-0.5 truncate text-[10px] font-medium tracking-[0.12em] ${
                        finish === "metal"
                          ? "text-[#A1A1AA]"
                          : finish === "bamboo"
                            ? "text-[#4E3926]"
                            : "text-[#FFEDD5]"
                      }`}
                    >
                      {displayRole}
                    </p>
                    {hasCustomLogo && (
                      <p
                        className={`mt-1 truncate text-[9px] font-bold tracking-[0.14em] ${
                          finish === "metal"
                            ? "text-[#D4D4D8]"
                            : finish === "bamboo"
                              ? "text-[#5C432D]"
                              : "text-white/90"
                        }`}
                      >
                        {displayCompany}
                      </p>
                    )}
                  </div>

                  <XCardWordmark
                    textClass={
                      finish === "bamboo" ? "text-[#22170F]" : "text-white"
                    }
                    xClass={
                      finish === "orange"
                        ? "text-white"
                        : finish === "bamboo"
                          ? "text-[#22170F]"
                          : "text-[#EA580C]"
                    }
                    waveClass={
                      finish === "bamboo"
                        ? "text-[#22170F]"
                        : finish === "orange"
                          ? "text-white"
                          : "text-[#EA580C]"
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {/* ================= BACK FACE (QR + URL) ================= */}
          <div
            className={`absolute inset-0 overflow-hidden rounded-[18px] shadow-2xl ${
              finish === "bamboo"
                ? "border border-[#B38E63] bg-[#D6BA96] text-[#261C15]"
                : finish === "orange"
                  ? "border border-[#3F3F46] bg-[#161619] text-white"
                  : "border border-white/15 bg-[#141417] text-white"
            }`}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {finish === "bamboo" && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(1.5deg, rgba(120,82,42,0.10) 0px, rgba(120,82,42,0.10) 2px, transparent 2px, transparent 9px)",
                }}
              />
            )}

            {finish === "orange" && (
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-[#EA580C]"
              />
            )}

            <div className="relative z-10 flex h-full flex-col justify-between p-6">
              <div className="flex items-start justify-between">
                <XCardWordmark
                  textClass={
                    finish === "bamboo" ? "text-[#22170F]" : "text-white"
                  }
                  xClass={
                    finish === "bamboo" ? "text-[#22170F]" : "text-[#EA580C]"
                  }
                  waveClass={
                    finish === "bamboo" ? "text-[#22170F]" : "text-[#EA580C]"
                  }
                />
                <span
                  className={`rounded-full border px-2 py-0.5 text-[8.5px] font-bold tracking-[0.14em] uppercase ${
                    finish === "bamboo"
                      ? "border-[#8E6A41] text-[#3B2A1C]"
                      : "border-white/15 text-[#A1A1AA]"
                  }`}
                >
                  Tap / Scan
                </span>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="shrink-0">
                  <RealisticQrMatrix
                    fg={finish === "bamboo" ? "#22170F" : "#141413"}
                    bg={finish === "bamboo" ? "#E8D4B7" : "#FFFFFF"}
                  />
                </div>
                <div className="min-w-0 text-right">
                  <p
                    className={`truncate text-[10px] font-bold tracking-wider uppercase ${
                      finish === "bamboo" ? "text-[#22170F]" : "text-white"
                    }`}
                  >
                    {displayName}
                  </p>
                  <p
                    className={`mt-0.5 text-[9.5px] font-medium ${
                      finish === "bamboo" ? "text-[#4E3926]" : "text-[#A1A1AA]"
                    }`}
                  >
                    Instant Smart Profile
                  </p>
                  <p
                    className={`mt-1.5 text-[9.5px] font-semibold ${
                      finish === "bamboo" ? "text-[#22170F]" : "text-[#EA580C]"
                    }`}
                  >
                    xcard.creativextechnology.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls Bar Underneath */}
      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <div>
          <p
            className={`text-xs font-bold ${
              isDarkStage ? "text-white" : "text-[#141413]"
            }`}
          >
            {style.label}
          </p>
          <p
            className={`text-[10.5px] ${
              isDarkStage ? "text-[#A1A1AA]" : "text-[#57534E]"
            }`}
          >
            {style.materialTag}
          </p>
        </div>

        {onToggleFlip && (
          <button
            type="button"
            onClick={onToggleFlip}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 transition-colors ${
              isDarkStage
                ? "border-white/15 bg-[#141518] text-white hover:border-[#EA580C] hover:text-[#EA580C]"
                : "border-[#E7E5E4] bg-white text-[#141413] hover:border-[#EA580C] hover:text-[#EA580C]"
            }`}
          >
            <RotateCw className="size-3 shrink-0" />
            <span className="text-[11px] font-semibold leading-none">
              {flipped ? "View Front" : "Flip to QR Back"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
