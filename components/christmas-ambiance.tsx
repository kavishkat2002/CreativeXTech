"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

type MotionMode = "on" | "off";
type MotionSnapshot = MotionMode | "ssr";
type ParticleKind = "orb" | "crystal" | "sparkle";
type ParticleTone = "ivory" | "gold" | "coral";

const CHRISTMAS_PREF_KEY = "creativex_christmas_pref_v1";

interface SnowParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  spin: number;
  opacity: number;
  depth: number;
  kind: ParticleKind;
  tone: ParticleTone;
}

interface GarlandBulb {
  color: string;
  glow: string;
  delay: string;
  duration: string;
  mobileVisible: boolean;
}

const GARLAND_COLORS = [
  { color: "#fbbf24", glow: "rgba(251, 191, 36, 0.72)" }, // warm gold
  { color: "#ef4444", glow: "rgba(239, 68, 68, 0.72)" },  // festive red
  { color: "#10b981", glow: "rgba(16, 185, 129, 0.72)" }, // pine green
  { color: "#e0f2fe", glow: "rgba(224, 242, 254, 0.78)" }, // frost white
  { color: "#ff5a36", glow: "rgba(255, 90, 54, 0.72)" },  // CreativeX coral
];

const GARLAND_BULBS: GarlandBulb[] = Array.from({ length: 18 }, (_, i) => {
  const palette = GARLAND_COLORS[i % GARLAND_COLORS.length];
  return {
    color: palette.color,
    glow: palette.glow,
    delay: `${((i * 0.4) % 2.8).toFixed(2)}s`,
    duration: `${(2.2 + (i % 4) * 0.45).toFixed(2)}s`,
    mobileVisible: i % 2 === 0,
  };
});

function subscribeMotionStore(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getMotionClientSnapshot(): MotionSnapshot {
  if (typeof window === "undefined") {
    return "ssr";
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
}

function getMotionServerSnapshot(): MotionSnapshot {
  return "ssr";
}

function createParticle(index: number, width: number, height: number, scatterY: boolean): SnowParticle {
  // ~28% crystal, ~14% sparkle, ~58% orb
  const bucket = index % 25;
  const kind: ParticleKind =
    bucket < 7 ? "crystal" : bucket < 11 ? "sparkle" : "orb";

  const depth = 0.55 + (index % 5) * 0.14; // 0.55 .. 1.11 parallax factor

  let tone: ParticleTone = "ivory";
  if (kind === "sparkle") {
    tone = index % 2 === 0 ? "gold" : "coral";
  } else if (kind === "crystal" && index % 4 === 0) {
    tone = "gold";
  }

  const radius =
    kind === "crystal"
      ? 4.2 + Math.random() * 3.3
      : kind === "sparkle"
        ? 2.8 + Math.random() * 2.2
        : 1.8 + Math.random() * 2.2;

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -12 - Math.random() * 24,
    radius,
    speedY: (kind === "crystal" ? 0.55 : kind === "sparkle" ? 0.35 : 0.48) + Math.random() * 0.65 * depth,
    swayAmp: 0.28 + Math.random() * 0.55,
    swayFreq: 0.0007 + Math.random() * 0.0014,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.012,
    opacity: kind === "sparkle" ? 0.65 + Math.random() * 0.32 : 0.52 + Math.random() * 0.38,
    depth,
    kind,
    tone,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  flake: SnowParticle,
  strokeStyle: string,
  lineWidth: number
): void {
  const r = flake.radius;
  const branchPos = r * 0.6;
  const branchLen = r * 0.36;

  ctx.save();
  ctx.translate(flake.x, flake.y);
  ctx.rotate(flake.rotation);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  ctx.beginPath();
  for (let arm = 0; arm < 3; arm += 1) {
    const angle = (arm * Math.PI) / 3;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    ctx.moveTo(-cos * r, -sin * r);
    ctx.lineTo(cos * r, sin * r);

    const perpX = -sin;
    const perpY = cos;

    for (const dir of [-1, 1] as const) {
      const tipBaseX = cos * branchPos * dir;
      const tipBaseY = sin * branchPos * dir;
      const tipOutX = cos * (branchPos + branchLen * 0.72) * dir;
      const tipOutY = sin * (branchPos + branchLen * 0.72) * dir;

      ctx.moveTo(tipBaseX, tipBaseY);
      ctx.lineTo(tipOutX + perpX * branchLen * 0.72, tipOutY + perpY * branchLen * 0.72);
      ctx.moveTo(tipBaseX, tipBaseY);
      ctx.lineTo(tipOutX - perpX * branchLen * 0.72, tipOutY - perpY * branchLen * 0.72);
    }
  }
  ctx.stroke();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  sparkle: SnowParticle,
  elapsedMs: number
): void {
  const twinkle = 0.5 + 0.5 * Math.sin(elapsedMs * 0.004 + sparkle.phase);
  const alpha = Math.max(0.2, Math.min(1, sparkle.opacity * (0.45 + 0.55 * twinkle)));
  const r = sparkle.radius * (0.85 + 0.25 * twinkle);
  const inner = r * 0.26;

  ctx.save();
  ctx.translate(sparkle.x, sparkle.y);
  ctx.rotate(sparkle.rotation * 0.5);

  ctx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const outerAngle = (i * Math.PI) / 2;
    const innerAngle = outerAngle + Math.PI / 4;
    const ox = Math.cos(outerAngle) * r;
    const oy = Math.sin(outerAngle) * r;
    const ix = Math.cos(innerAngle) * inner;
    const iy = Math.sin(innerAngle) * inner;
    if (i === 0) {
      ctx.moveTo(ox, oy);
    } else {
      ctx.lineTo(ox, oy);
    }
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();

  const fillRgb = sparkle.tone === "coral" ? "255, 90, 54" : "251, 191, 36";
  ctx.fillStyle = `rgba(${fillRgb}, ${alpha.toFixed(3)})`;
  ctx.shadowColor = `rgba(${fillRgb}, ${(alpha * 0.7).toFixed(3)})`;
  ctx.shadowBlur = 6;
  ctx.fill();
  ctx.restore();
}

export function ChristmasAmbiance() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerTargetDriftRef = useRef(0);
  const pointerCurrentDriftRef = useRef(0);

  const motionMode = useSyncExternalStore(
    subscribeMotionStore,
    getMotionClientSnapshot,
    getMotionServerSnapshot
  );

  const [userDisabled, setUserDisabled] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHRISTMAS_PREF_KEY);
      if (saved === "off") {
        setUserDisabled(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const shouldHide = Boolean(
    pathname?.startsWith("/admin") || pathname?.startsWith("/employee")
  );

  const isEffectActive = motionMode === "on" && !userDisabled && !shouldHide;

  const handleToggleHolidayMode = () => {
    setUserDisabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(CHRISTMAS_PREF_KEY, next ? "off" : "on");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (!isEffectActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();

    const targetCount = width >= 768 ? 72 : 34;
    const particles: SnowParticle[] = Array.from({ length: targetCount }, (_, i) =>
      createParticle(i, width, height, true)
    );

    let rafId = 0;
    let lastTime = performance.now();
    let elapsedMs = 0;

    const handleResize = () => {
      syncCanvasSize();
      const desiredCount = width >= 768 ? 72 : 34;
      if (particles.length < desiredCount) {
        for (let i = particles.length; i < desiredCount; i += 1) {
          particles.push(createParticle(i, width, height, true));
        }
      } else if (particles.length > desiredCount) {
        particles.length = desiredCount;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (width <= 0) return;
      const normalized = (e.clientX / width) * 2 - 1; // -1 .. +1
      pointerTargetDriftRef.current = normalized * 0.28;
    };

    const renderFrame = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const deltaMs = Math.max(0, now - lastTime);
      lastTime = now;
      const dt = Math.min(deltaMs / 16.667, 2.5);
      elapsedMs += Math.min(deltaMs, 42);

      // Smooth pointer parallax easing & ambient breeze
      pointerCurrentDriftRef.current +=
        (pointerTargetDriftRef.current - pointerCurrentDriftRef.current) * 0.04;
      const windBreeze = Math.sin(elapsedMs * 0.00035) * 0.25;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.y += p.speedY * dt;
        p.x +=
          (Math.sin(elapsedMs * p.swayFreq + p.phase) * p.swayAmp +
            (windBreeze + pointerCurrentDriftRef.current) * p.depth) *
          dt;
        p.rotation += p.spin * dt;

        if (p.y > height + 14) {
          p.y = -12;
          p.x = Math.random() * width;
        } else if (p.x < -14) {
          p.x = width + 14;
        } else if (p.x > width + 14) {
          p.x = -14;
        }

        if (p.kind === "orb") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(255, 255, 255, ${p.opacity.toFixed(3)})`);
          grad.addColorStop(0.65, `rgba(250, 248, 243, ${(p.opacity * 0.85).toFixed(3)})`);
          grad.addColorStop(1, `rgba(250, 248, 243, ${(p.opacity * 0.12).toFixed(3)})`);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.lineWidth = 0.65;
          ctx.strokeStyle = "rgba(71, 85, 105, 0.25)";
          ctx.stroke();
        } else if (p.kind === "crystal") {
          drawCrystal(
            ctx,
            p,
            "rgba(15, 23, 42, 0.28)",
            1.65
          );
          const foreground =
            p.tone === "gold"
              ? `rgba(245, 199, 107, ${p.opacity.toFixed(3)})`
              : `rgba(255, 255, 255, ${p.opacity.toFixed(3)})`;
          drawCrystal(ctx, p, foreground, 0.95);
        } else {
          drawSparkle(ctx, p, elapsedMs);
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && rafId === 0) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      ctx.clearRect(0, 0, width, height);
    };
  }, [isEffectActive]);

  if (shouldHide || motionMode !== "on") {
    return null;
  }

  return (
    <>
      {isEffectActive && (
        <>
          <style>{`
            @keyframes cx-bulb-twinkle {
              0%, 100% {
                opacity: 1;
                transform: scale(1);
              }
              50% {
                opacity: 0.55;
                transform: scale(0.88);
              }
            }
            @keyframes cx-garland-sway {
              0%, 100% {
                transform: translateY(0px);
              }
              50% {
                transform: translateY(1px);
              }
            }
          `}</style>

          {/* 1. Multi-Depth Snowfall & Holiday Sparkles Canvas */}
          <canvas
            ref={canvasRef}
            className="cx-christmas-canvas"
            style={{ zIndex: 55 }}
            aria-hidden="true"
          />

          {/* 2. Top Viewport Festive Fairy-Lights Garland Strand */}
          <div
            className="fixed top-0 inset-x-0 h-8 pointer-events-none z-[65] overflow-hidden select-none"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1200 18"
              preserveAspectRatio="none"
              className="w-full h-4 block"
            >
              <path
                d="M0 3 Q33 13 66 3 T132 3 T198 3 T264 3 T330 3 T396 3 T462 3 T528 3 T594 3 T660 3 T726 3 T792 3 T858 3 T924 3 T990 3 T1056 3 T1122 3 T1188 3 L1200 5"
                fill="none"
                stroke="rgba(28, 42, 34, 0.55)"
                strokeWidth="1.35"
              />
            </svg>
            <div
              className="flex justify-between px-3 sm:px-6 -mt-3.5"
              style={{ animation: "cx-garland-sway 5s ease-in-out infinite" }}
            >
              {GARLAND_BULBS.map((bulb, idx) => (
                <div
                  key={idx}
                  className={`${bulb.mobileVisible ? "flex" : "hidden sm:flex"} flex-col items-center`}
                >
                  <span className="w-1.5 h-1 rounded-t-[2px] bg-[#1c2a22]/85 block" />
                  <span
                    className="w-2 h-2.5 rounded-full block"
                    style={{
                      backgroundColor: bulb.color,
                      boxShadow: `0 0 8px 2px ${bulb.glow}`,
                      animation: `cx-bulb-twinkle ${bulb.duration} ease-in-out ${bulb.delay} infinite`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* 3. Interactive Bottom-Left Holiday Mode Toggle Pill */}
      <button
        type="button"
        onClick={handleToggleHolidayMode}
        aria-pressed={isEffectActive}
        title="Toggle Christmas lights & snowfall"
        className="fixed bottom-6 left-5 z-[998] inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111312]/88 px-3.5 py-2 text-[11px] font-medium text-[#f6f3eb] shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md hover:border-[#ff5a36]/55 transition-all cursor-pointer"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isEffectActive ? "#fbbf24" : "#979a91"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
        </svg>
        <span>{isEffectActive ? "Holiday Mode" : "Snow Off"}</span>
        {isEffectActive && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#fbbf24] shadow-[0_0_6px_rgba(251,191,36,0.9)]"
            aria-hidden="true"
          />
        )}
      </button>
    </>
  );
}
